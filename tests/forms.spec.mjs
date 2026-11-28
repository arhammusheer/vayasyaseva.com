import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const origin=process.env.FORM_TEST_ORIGIN ?? 'http://localhost:3000';
const browser=await chromium.launch({...process.env.PLAYWRIGHT_CHROME ? {executablePath:process.env.PLAYWRIGHT_CHROME} : {}});
const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
const errors=[];
let starts=0, startedBodies=[], submits=[], failSubmit=false, expireSubmit=false, failUpload=false, resumes=0;
await context.addInitScript(() => {
  const widgets=new Map();
  window.widgetStats={rendered:0,removed:0,resets:0};
  window.turnstile={
    render:(box,options)=>{const id='widget-'+(++window.widgetStats.rendered);widgets.set(id,options);queueMicrotask(()=>options.callback(id));return id;},
    reset:id=>{if(!widgets.has(id))throw new Error('Resetting a removed widget');window.widgetStats.resets++;queueMicrotask(()=>widgets.get(id)?.callback(id+'-reset'));},
    remove:id=>{widgets.delete(id);window.widgetStats.removed++;},
  };
});
await context.route('**/api/**',r=>r.abort());
await context.route('**/challenges.cloudflare.com/**',r=>r.fulfill({body:'',contentType:'application/javascript'}));
await context.route('**/_t/**',r=>r.abort());
await context.route('**/_vercel/insights/**',r=>r.abort());
await context.route('**/api/jobs/start',r=>{
  starts++;
  const body=r.request().postDataJSON();
  startedBodies.push(body);
  const ref='VS-J-'+String(starts).padStart(6,'0');
  r.fulfill({json:{ref,ticket:'ticket-'+starts,uploads:body.files.map((f,i)=>({key:String(i),url:'https://upload.example.test/'+i,headers:{'Content-Type':f.mime}}))}});
});
await context.route('**/api/jobs/resume',r=>{resumes++;r.fulfill({json:{ref:'VS-J-'+String(starts).padStart(6,'0'),ticket:'ticket-'+starts,uploads:[{key:'0',url:'https://upload.example.test/0',headers:{'Content-Type':'image/png'}}]}});});
await context.route('https://upload.example.test/**',r=>r.fulfill({status:failUpload?503:200,body:''}));
await context.route('**/api/jobs/submit',r=>{submits.push(r.request().postDataJSON()); if(failSubmit){failSubmit=false;return r.abort();}if(expireSubmit){expireSubmit=false;return r.fulfill({status:410,json:{error:'expired'}});}return r.fulfill({status:202,json:{ref:'VS-J-'+String(starts).padStart(6,'0')}});});
const contactBodies=[];
await context.route('**/api/contact',r=>{contactBodies.push(r.request().postDataJSON());r.fulfill({json:{success:true,caseId:'REQ-20261016-1A2B3C4D'}});});
const alertCalls=[];let alertStatus=200;
await context.route('**/api/alerts/*',r=>{alertCalls.push({path:new URL(r.request().url()).pathname,body:r.request().postDataJSON(),headers:r.request().headers()});r.fulfill(alertStatus===200?{json:{success:true,states:['uttarakhand','punjab']}}:{status:alertStatus,json:{error:'This link is no longer valid.'}});});
const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
const complete='?work=any&experience=fresher&education=12th&shift=day&start=now&area=laksar';
async function open(path){await page.goto(origin+path);await page.waitForTimeout(150);}
async function tick(){await page.waitForTimeout(100);}
async function send(){await page.locator('[data-analytics-form=quick] button[type=submit]').click();}
async function fill(){await page.locator('#quick-name').fill('Form Test');await page.locator('#quick-phone').fill('9999900001');await page.locator('[name=agree]').check();}
async function visible(selector){await page.waitForFunction(s=>{const el=document.querySelector(s);return el&&document.activeElement===el&&el.getBoundingClientRect().top>=64&&el.getBoundingClientRect().top<200;},selector,{timeout:8000});}
try {
  // Search landing pages keep their URLs, self-canonicals and useful content.
  for(const [path, title, text] of [
    ['/en-in/jobs', 'Factory, Packing and Warehouse Jobs', 'Apply now'],
    ['/en-in/jobs/packing', 'Packing Job:', 'Packing products into cartons'],
    ['/hi-in/jobs/electrician', 'इलेक्ट्रीशियन', 'वायरमैन'],
    ['/hi-latn-in/jobs/freshers', 'Fresher Job', 'fresher'],
    ['/en-in/jobs/10th-pass', '10th Pass', 'welder, fitter, electrician'],
    ['/en-in/jobs/12th-pass', '12th Pass', 'computer'],
  ]) {
    const response=await context.request.get(origin+path,{maxRedirects:0});
    assert.equal(response.status(),200,path);
    const html=await response.text();
    assert.ok(html.includes(title),path+' unique title');
    assert.ok(html.includes(text),path+' useful content');
    assert.ok(html.includes('rel="canonical" href="https://www.vayasyaseva.com'+path+'"'),path+' self canonical');
    assert.equal(/name="robots" content="[^"]*noindex/.test(html),false);
  }
  // The unprefixed URL is a permanent redirect to the English page, query kept (no picker since 29 Nov 2026).
  const neutral=await context.request.get(origin+'/jobs/packing?utm_source=check',{maxRedirects:0});
  assert.equal(neutral.status(),308);assert.equal(new URL(neutral.headers().location,origin).pathname+new URL(neutral.headers().location,origin).search,'/en-in/jobs/packing?utm_source=check');
  await open('/en-in/jobs');
  assert.equal(await page.locator('main a[href="/en-in/jobs/packing"]').count(),1);
  assert.equal(await page.locator('main a[href="/en-in/jobs/freshers"]').count(),1);
  // Apply renders every market's hub for the visitor context's CSS to choose from (src/context/css.ts): count what shows.
  assert.equal(await page.locator('main a[href="/en-in/jobs/haridwar"]:visible').count(),1);
  for (const id of ['helper','machine','iti','office']) assert.equal(await page.locator('main section#'+id).count(),1,'/jobs #'+id);
  // Every market is listed; with no signal none comes first (alphabetical) and Apply opens the form that asks.
  assert.deepEqual(await page.locator('main .ctx-j > [data-m]').evaluateAll((els)=>els.map((e)=>e.getAttribute('data-m'))),['andhra-pradesh','bengaluru','dehradun','haridwar','hyderabad','jalandhar','kapurthala','punjab','telangana','uttarakhand','visakhapatnam']);
  await page.locator('.jobs-submit:visible').click();await page.waitForURL('**/en-in/jobs/apply');assert.equal(new URL(page.url()).pathname,'/en-in/jobs/apply');
  console.log('Job landing pages preserve self-canonicals, unique content, role links and guided application access');
  await open('/en-in/jobs/apply'+complete);
  await page.locator('#quick-name').waitFor();
  await send();await visible('#quick-name');
  assert.ok(await page.locator('#quick-name-error').isVisible());
  await page.locator('#quick-name').fill('Form Test');
  assert.equal(await page.locator('#quick-name-error').count(),0);
  assert.equal(await page.evaluate(()=>document.activeElement.id),'quick-name');
  await page.locator('#quick-phone').fill('9999900001');
  assert.equal(await page.locator('#quick-phone-error').count(),0);
  await page.locator('[name=agree]').check();assert.equal(await page.locator('#quick-agree-error').count(),0);
  await tick();
  const saved=await page.evaluate(()=>JSON.parse(sessionStorage.getItem('vayasya-quick-apply')));
  assert.equal(saved.name,'Form Test');assert.equal(saved.phone,'9999900001');assert.equal('consent' in saved,false);assert.equal('agreed' in saved,false);
  await page.reload();await page.locator('[data-draft-notice]').waitFor();
  assert.equal(await page.locator('#quick-name').inputValue(),'Form Test');assert.equal(await page.locator('#quick-phone').inputValue(),'9999900001');assert.equal(await page.locator('[name=agree]').isChecked(),false);
  await page.locator('[data-draft-notice]').getByRole('button',{name:'Resume',exact:true}).click();await visible('#quick-q-details');
  await page.locator('[data-draft-notice]').getByRole('button',{name:'Clear draft',exact:true}).click();await visible('#quick-q-work');await tick();
  assert.equal(await page.evaluate(()=>sessionStorage.getItem('vayasya-quick-apply')),null);
  console.log('Inline errors clear without stealing focus; drafts restore all text and require fresh consent');
  // A response is lost after the application was accepted: the retry must
  // use the exact frozen payload, even after reloading the browser tab.
  await open('/en-in/jobs/apply'+complete);await fill();failSubmit=true;
  const before=starts;await send();await page.locator('[data-retry-notice]').waitFor();
  assert.equal(starts,before+1);assert.equal(await page.locator('#quick-phone').isDisabled(),true);
  const original=submits.at(-1);await page.reload();await page.locator('[data-retry-notice]').waitFor();
  await send();await visible('.jobs-done h2');assert.equal(starts,before+1);assert.deepEqual(submits.at(-1),original);
  assert.equal(await page.evaluate(()=>sessionStorage.getItem('vayasya-quick-submission')),null);
  assert.equal(await page.evaluate(()=>sessionStorage.getItem('vayasya-quick-apply')),null);
  console.log('Lost-response retry survives reload and confirms the same reference and payload');
  const rendered=await page.evaluate(()=>window.widgetStats.rendered);
  await page.locator('.jobs-done button').click();await visible('#quick-q-work');await tick();
  assert.ok(await page.evaluate(n=>window.widgetStats.rendered>n,rendered));
  await open('/en-in/jobs/apply'+complete);await fill();await send();await visible('.jobs-done h2');assert.equal(starts,before+2);
  console.log('Send another recreates verification and starts a fresh application');
  // An upload failure keeps its ticket and refreshes expired PUT URLs.
  await open('/en-in/jobs/apply'+complete);await fill();await page.locator('input[type=file]').setInputFiles({name:'test.png',mimeType:'image/png',buffer:Buffer.from('UI upload test')});
  failUpload=true;const uploadBefore=starts;await send();await page.locator('[data-retry-notice]').waitFor({timeout:15000});
  failUpload=false;await send();await visible('.jobs-done h2');assert.equal(starts,uploadBefore+1);assert.equal(resumes,1);
  console.log('Upload retries renew URLs while preserving the original application reference');
  // An expired ticket can never succeed: the form unlocks and the next Send starts a new application.
  await open('/en-in/jobs/apply'+complete);await fill();expireSubmit=true;
  const expiredBefore=starts;await send();await page.locator('#quick-errors').waitFor();assert.match(await page.locator('#quick-errors').textContent(),/timed out/);
  assert.equal(await page.locator('[data-retry-notice]').count(),0);assert.equal(await page.locator('#quick-phone').isDisabled(),false);
  assert.equal(await page.evaluate(()=>sessionStorage.getItem('vayasya-quick-submission')),null);
  await send();await visible('.jobs-done h2');assert.equal(starts,expiredBefore+2);
  console.log('An expired ticket unlocks the form and the next Send starts afresh');
  // The checkbox line opens /jobs/privacy in a new tab; Back to Apply there closes the tab, leaving the form as it was.
  await page.evaluate(()=>sessionStorage.clear());await open('/en-in/jobs/apply'+complete);
  const details=page.locator('#quick-keep a');
  assert.equal(await details.getAttribute('href'),'/en-in/jobs/privacy');assert.equal(await details.getAttribute('target'),'_blank');
  await page.locator('#quick-name').fill('Draft Test');await page.locator('#quick-phone').fill('9999900001');await tick();
  const [notice]=await Promise.all([page.context().waitForEvent('page'),details.click()]);
  await notice.locator('main a.jobs-submit').waitFor();
  await Promise.all([notice.waitForEvent('close',{timeout:5000}),notice.locator('main a.jobs-submit').click()]);
  assert.equal(await page.locator('#quick-name').inputValue(),'Draft Test');assert.equal(await page.locator('#quick-phone').inputValue(),'9999900001');
  // In the same tab, Back to Apply returns to a restored draft.
  await page.goto(origin+'/en-in/jobs/privacy');await page.locator('h1').waitFor();
  assert.equal(await page.locator('main a[href="/en-in/privacy#job-seekers"]').count(),1);
  await page.locator('main a.jobs-submit').click();await page.waitForURL('**/en-in/jobs/apply**');await page.locator('[data-draft-notice]').waitFor();
  assert.equal(await page.locator('#quick-name').inputValue(),'Draft Test');assert.equal(await page.locator('#quick-phone').inputValue(),'9999900001');
  assert.equal(await page.locator('[name=agree]').isChecked(),false);
  // One no-fee line in the page (the form's footer), with no link off the form; the done screen says only what we do if the work fits.
  assert.match(await page.locator('main .quick-note').textContent(),/No fee to apply\./);
  assert.equal(await page.locator('main a[href*="fees-and-fraud"]').count(),0);
  await fill();await send();await visible('.jobs-done h2');
  assert.match(await page.locator('.jobs-done').textContent(),/If the work fits, we call you\./);
  assert.doesNotMatch(await page.locator('.jobs-done').textContent(),/no fee/i);
  assert.equal(await page.locator('.jobs-done a[href*="fees-and-fraud"]').count(),0);
  console.log('The applicant notice opens beside the form, and the draft survives a round trip through it');
  // A role link should override a conflicting saved work preference.
  await open('/en-in/jobs/apply'+complete);await tick();await open('/hi-in/jobs/electrician');
  assert.equal(await page.locator('[data-step=work] .is-selected').textContent(),'आईटीआई ट्रेड');
  assert.ok(await page.locator('[data-step=trade] .is-selected').count());
  for(const locale of ['hi-in','hi-latn-in']) {
    await page.evaluate(()=>sessionStorage.clear());await open('/'+locale+'/jobs/apply'+complete);await page.locator('#quick-name').fill('Draft Test');await page.locator('#quick-phone').fill('9999900001');await tick();await page.reload();await page.locator('[data-draft-notice]').waitFor();assert.equal(await page.locator('#quick-name').inputValue(),'Draft Test');
  }
  // Route props prefill category answers and preserve intake tagging.
  for (const [slug, step, label] of [['freshers','experience','fresher'],['10th-pass','education','10th'],['12th-pass','education','12th']]) {
    await page.evaluate(()=>sessionStorage.clear());await open('/en-in/jobs/'+slug+complete.replace(slug==='freshers'?'&experience=fresher':'&education=12th',''));
    assert.ok((await page.locator('[data-step='+step+'] .is-selected').textContent()).includes(label));
    await fill();await send();await visible('.jobs-done h2');assert.equal(startedBodies.at(-1).hub,slug);
  }
  await page.evaluate(()=>sessionStorage.clear());
  await open('/en-in/jobs/packing'+complete.replace('work=any',''));
  assert.ok((await page.locator('[data-step=work] .is-selected').textContent()).includes('Packing'));
  await fill();await send();await visible('.jobs-done h2');assert.equal(startedBodies.at(-1).role,'packing');
  await page.locator('.jobs-done button').click();await tick();
  assert.ok((await page.locator('[data-step=work] .is-selected').textContent()).includes('Packing'));
  assert.equal(await page.locator('#quick-name').count(),0);
  await open('/en-in/jobs/warehouse');
  assert.ok((await page.locator('[data-step=work] .is-selected').textContent()).includes('Warehouse'));
  console.log('Category and role pages prefill and tag the shared intake; send another retains the page role');
  // A given answer (?work=packing from an ad) is one confirmed line, the next question the active step; "change" reopens the list.
  await page.evaluate(()=>sessionStorage.clear());
  await open('/hi-latn-in/jobs/kapurthala?work=packing&cluster=kapurthala');
  await page.locator('[data-step=work].quick-answered').waitFor();
  assert.match(await page.locator('[data-step=work]').innerText(),/Kaam:\s*Packing\s*·\s*badlein/);
  assert.equal(await page.locator('[data-step=work] .quick-pill').count(),0);
  assert.equal(await page.locator('.quick-question').first().getAttribute('id'),'quick-q-experience');
  await page.locator('[data-step=work] .quick-answered-change').click();await tick();
  assert.equal(await page.evaluate(()=>document.activeElement?.id),'quick-q-work');
  assert.equal(await page.locator('[data-step=work] .quick-pill[aria-pressed=true]').count(),1);
  await page.locator('[data-step=work] .quick-pill',{hasText:'Warehouse'}).click();
  await page.locator('[data-step=work] .jobs-submit').click();await tick();
  assert.match(await page.locator('[data-step=work]').innerText(),/Packing, Warehouse/);
  // The pay line and its breakdown, worked out from the Punjab minimum wage; none on a market without one.
  assert.match(await page.locator('.quick-pay').innerText(),/₹600\+ rozana\s*PF \+ ESI milakar/);
  await page.locator('.quick-pay-how summary').click();
  assert.match(await page.locator('.quick-pay-how').innerText(),/₹519[\s\S]*₹67[\s\S]*₹17[\s\S]*₹603[\s\S]*₹66[\s\S]*₹453/);
  // Uttarakhand's markets: ₹580+ from the factories table (29 Nov 2026); a market whose state has no single rate shows none.
  await open('/hi-in/jobs/haridwar');assert.match(await page.locator('.quick-pay').innerText(),/₹580\+ रोज़ाना/);
  await page.locator('.quick-pay-how summary').click();
  assert.match(await page.locator('.quick-pay-how').innerText(),/₹13,134[\s\S]*₹505[\s\S]*₹66[\s\S]*₹16[\s\S]*₹587[\s\S]*₹64[\s\S]*₹441/);
  await open('/hi-latn-in/jobs/bengaluru');assert.equal(await page.locator('.quick-pay').count(),0);
  // Entry-work role pages list each state's floor, alphabetically; trade pages state none.
  await open('/en-in/jobs/packing');
  assert.deepEqual(await page.locator('.role-pay dl > div').evaluateAll((rows)=>rows.map((r)=>r.innerText.replace(/\s+/g,' ').trim())),['Punjab ₹600+ a day','Uttarakhand ₹580+ a day']);
  await open('/en-in/jobs/electrician');assert.equal(await page.locator('.role-pay').count(),0);
  console.log('Given answers show as confirmed lines with change; Punjab ₹600+ and Uttarakhand ₹580+ with their breakdowns, and on entry role pages');
  // The cluster jobs hub sends "web", its locale, its cluster and its page path.
  for (const [locale, tag] of [['en-in','en-IN'],['hi-latn-in','hi-Latn-IN']]) {
    await page.evaluate(()=>sessionStorage.clear());await open('/'+locale+'/jobs/haridwar'+complete);
    await fill();await send();await visible('.jobs-done h2');
    const body=startedBodies.at(-1);
    assert.equal(body.source,'web');assert.equal(body.locale,tag);assert.equal(body.pageCluster,'haridwar');assert.equal(body.pagePath,'/jobs/haridwar');
  }
  await page.evaluate(()=>sessionStorage.clear());await open('/en-in/jobs/apply'+complete+'&cluster=haridwar');
  await fill();await send();await visible('.jobs-done h2');
  assert.equal(startedBodies.at(-1).pageCluster,'haridwar');assert.equal(startedBodies.at(-1).pagePath,'/jobs/apply');
  await page.evaluate(()=>sessionStorage.clear());await open('/en-in/jobs/apply'+complete+'&cluster=mumbai');
  await fill();await send();await visible('.jobs-done h2');assert.equal(startedBodies.at(-1).pageCluster,null);
  console.log('The Haridwar jobs hub and ?cluster= tag applications with source, locale, cluster and page');
  // Jalandhar and Kapurthala (separate jobs markets since 20 Oct 2026): each hub has its own area
  // answers. /jobs/apply has no market of its own: with nothing decided it asks which market
  // (market:*), in Punjabi too, and sends no page cluster.
  for (const [path, area, tag, label, pageCluster] of [
    ['/en-in/jobs/jalandhar','jalandhar:city','en-IN','Jalandhar city','jalandhar'],
    ['/en-in/jobs/kapurthala','kapurthala:city','en-IN','Kapurthala city','kapurthala'],
    ['/pa-in/jobs/kapurthala','kapurthala:phagwara','pa-IN','ਫਗਵਾੜਾ','kapurthala'],
    ['/pa-in/jobs/apply','market:kapurthala','pa-IN','ਕਪੂਰਥਲਾ / ਫਗਵਾੜਾ',null],
  ]) {
    await page.evaluate(()=>sessionStorage.clear());await open(path+complete.replace('area=laksar','area='+area));
    assert.ok((await page.locator('[data-step=area] .is-selected').textContent()).includes(label), path);
    assert.equal(await page.locator('[data-step=area]').getByText('SIDCUL', {exact:false}).count(),0, path);
    await fill();await send();await visible('.jobs-done h2');
    const body=startedBodies.at(-1);
    assert.equal(body.source,'web');assert.equal(body.locale,tag);assert.equal(body.pageCluster,pageCluster);
  }
  console.log('Jalandhar, Kapurthala and Punjabi: own areas on each hub, market answers on /jobs/apply, pa-IN locale');
  console.log('Role prefills override conflicting saved choices; multilingual drafts restore');
  await page.evaluate(()=>sessionStorage.clear());
  // Request a crew: step 1 the requirement, step 2 who to talk to.
  const pill=(group,label)=>page.locator(`[aria-labelledby=${group}-q] button`,{hasText:label});
  async function requirement(){
    await pill('roles','Packing').click();await pill('headcountBand','50 to 99').click();
    await page.locator('#siteState').selectOption('UK');await page.locator('#siteCity').fill('SIDCUL Haridwar');
    // Start and duration are optional, behind one line (a restored draft that has them shows them already).
    const more=page.locator('.crew-more-open');if(await more.count())await more.click();
    await pill('startWindow','In 2 to 4 weeks').click();await pill('durationBand','Ongoing').click();
  }
  for(const query of ['', '?type=assessment']) {
    await open('/en-in/contact'+query);
    assert.equal(await page.locator('main h1').textContent(),query?'Request a site assessment.':'Request a crew.');
    await page.locator('.crew-form button[type=submit]').click();await visible('#roles');
    assert.ok(await page.locator('#roles-error').isVisible());assert.ok(await page.locator('#siteCity-error').isVisible());
    // Step 1 asks three things: the work (eight choices), how many, and where. The rest waits behind one line.
    assert.equal(await page.locator('[aria-labelledby=roles-q] button').count(),8);
    assert.equal(await pill('roles','Forklift').count(),0);
    for(const id of ['startWindow-q','durationBand-q','shiftPattern-q','sitePincode','details']) assert.equal(await page.locator('#'+id).count(),0,id+' hidden until asked for');
    assert.equal(await page.locator('.crew-form [id$=-error]').count(),4,'only the work, the workers, the state and the city are asked');
    assert.equal(await page.locator('.crew-more-open').getAttribute('aria-expanded'),'false');
    await pill('roles','Packing').click();assert.equal(await page.locator('#roles-error').count(),0);
    assert.equal(await pill('roles','Packing').getAttribute('aria-pressed'),'true');
    await pill('roles','Packing').click();
    await requirement();await tick();
    await page.reload();await page.locator('[data-draft-notice]').waitFor();
    assert.equal(await page.locator('#siteCity').inputValue(),'SIDCUL Haridwar');assert.equal(await pill('roles','Packing').getAttribute('aria-pressed'),'true');
    await page.locator('[data-draft-notice]').getByRole('button',{name:'Clear draft',exact:true}).click();await tick();
    assert.equal(await page.locator('#siteCity').inputValue(),'');
    assert.equal(await page.evaluate(key=>sessionStorage.getItem(key),query?'vayasya-assessment-draft':'vayasya-contact-draft'),null);
    await requirement();await page.locator('.crew-form button[type=submit]').click();await page.locator('#name').waitFor();
    assert.ok((await page.locator('.crew-recap').textContent()).includes('Work: Packing'));
    await page.locator('.crew-form button[type=submit]').click();await visible('#name');
    assert.ok(await page.locator('#company-error').isVisible());
    await page.locator('#name').fill('Contact Test');await page.locator('#company').fill('Test Company');await page.locator('#phone').fill('9999900001');
    // The phone keyboard's Send key on the last field submits (Turnstile's hidden input is not a "next" field).
    await page.locator('#email').fill('buyer@example.test');await page.locator('#email').press('Enter');await visible('[role=status] h2');
    assert.ok((await page.locator('[role=status]').textContent()).includes('REQ-20261016-1A2B3C4D'));
    const body=contactBodies.at(-1);
    assert.deepEqual(body.roles,['packing']);assert.equal(body.headcountBand,'50-99');assert.equal(body.siteState,'UK');assert.equal(body.siteCity,'SIDCUL Haridwar');
    assert.equal(body.startWindow,'2-4-weeks');assert.equal(body.durationBand,'ongoing');assert.equal(body.company,'Test Company');
    assert.equal(body.requestType,query?'site-assessment':undefined);assert.equal(body.details,undefined);
    for(const key of ['qualified','priority','outOfScope']) assert.equal(key in body,false);
    assert.doesNotMatch(await page.locator('main').textContent(),/qualified|out of scope/i);
  }
  // The call back (contract 1.4.0): one button on the page; its four fields open in a dialog, sent as requestType callback.
  await page.evaluate(()=>sessionStorage.clear());
  await open('/en-in/services/factory-labour');
  // A service page's hero now carries Request a crew, not only the job seekers' line.
  await page.locator('main section').first().locator('a[href="/en-in/contact"]').click();await page.waitForURL('**/en-in/contact');
  const callBack=page.getByRole('button',{name:'Request a call back'});
  await callBack.waitFor();
  {
    // The page shows one form: the call-back fields are not on it until asked for.
    assert.equal(await page.locator('#cb-name').count(),0);
    const [cb,full]=await Promise.all([callBack.evaluate(el=>el.getBoundingClientRect().top),page.locator('.crew-form').evaluate(el=>el.getBoundingClientRect().top)]);
    assert.ok(cb<full,'call back before the form on a phone');
    await callBack.click();
    const dialog=page.getByRole('dialog');await dialog.waitFor();
    assert.ok((await dialog.textContent()).includes('within one working day'));
    // The dialog fits the phone screen.
    const box=await dialog.boundingBox();assert.ok(box.x>=0&&box.x+box.width<=390&&box.y>=0,'dialog on screen');
    const before=contactBodies.length;
    await dialog.locator('button[type=submit]').click();
    await page.waitForFunction(()=>document.activeElement?.id==='cb-name');
    for(const id of ['name','company','phone','headcountBand']) assert.ok(await page.locator(`#cb-${id}-error`).isVisible(),id);
    assert.equal(contactBodies.length,before,'nothing sent while invalid');
    // Escape closes it; what was typed is not kept, and the full form is untouched.
    await page.locator('#cb-name').fill('Gone');await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});
    assert.equal(await page.locator('#roles-error').count(),0);
    await callBack.click();await dialog.waitFor();assert.equal(await page.locator('#cb-name').inputValue(),'');
    await page.locator('#cb-name').fill('Callback Test');await page.locator('#cb-company').fill('Callback Company');
    await page.locator('#cb-phone').fill('9999900003');await page.locator('#cb-headcountBand').selectOption('20-49');
    assert.equal(await page.locator('#cb-phone-error').count(),0);
    await dialog.locator('button[type=submit]').click();
    // (The dialog's X is also named Close, so wait for the words, not the button.)
    await dialog.getByText('We will call you.').waitFor();
    const done=await dialog.textContent();
    assert.ok(done.includes('We will call you.'));assert.ok(done.includes('within one working day'));assert.ok(done.includes('REQ-20261016-1A2B3C4D'));
    const body=contactBodies.at(-1);
    assert.deepEqual(body,{requestType:'callback',name:'Callback Test',company:'Callback Company',phone:'9999900003',headcountBand:'20-49'});
    // Closed, the page says it was sent, in place of the button; the full form is still there.
    await dialog.getByRole('button',{name:'Close',exact:true}).first().click();await dialog.waitFor({state:'detached'});
    assert.equal(await callBack.count(),0);
    assert.ok((await page.locator('.callback [role=status]').textContent()).includes('REQ-20261016-1A2B3C4D'));
    assert.ok(await page.locator('.crew-form #roles').isVisible());
  }
  // A place page's link carries its market into the call back too, and the full form still gets its prefill.
  // (Leaves the page first: a URL that differs only in its fragment does not reload it.)
  await page.evaluate(()=>sessionStorage.clear());await page.goto('about:blank');
  await open('/en-in/contact#location=haridwar&name=Callback%20Place');
  await page.waitForFunction(()=>document.querySelector('#siteCity')?.value==='Haridwar');
  await page.getByRole('button',{name:'Request a call back'}).click();
  assert.equal(await page.locator('#cb-name').inputValue(),'Callback Place');
  await page.locator('#cb-company').fill('Place Company');
  await page.locator('#cb-phone').fill('9999900004');await page.locator('#cb-headcountBand').selectOption('50-99');
  await page.getByRole('dialog').locator('button[type=submit]').click();await page.locator('.callback [role=status]').waitFor();
  assert.equal(contactBodies.at(-1).pageCluster,'haridwar');assert.equal(contactBodies.at(-1).requestType,'callback');
  // The other requests have their own questions: no call back there.
  for(const type of ['assessment','compliance']){await open('/en-in/contact?type='+type);await page.locator('.crew-form').waitFor();assert.equal(await page.locator('.callback').count(),0,type);}
  console.log('Call back: a button beside the form opens a dialog with four fields, sent as requestType callback with the page market; service heroes link to Request a crew');
  // Minimum wage rate alerts: a line and a button under the rates; the email field opens in a dialog.
  await open('/en-in/minimum-wages/uttarakhand');
  {
    const ask=page.getByRole('button',{name:'Email me when rates change'});await ask.waitFor();
    assert.equal(await page.locator('#ra-email').count(),0,'no input on the page until asked');
    assert.ok((await page.locator('.rate-alert').textContent()).includes('Uttarakhand'));
    await ask.click();const dialog=page.getByRole('dialog');await dialog.waitFor();
    await dialog.locator('button[type=submit]').click();await page.locator('#ra-email-error').waitFor();
    await page.locator('#ra-email').fill('not an address');await dialog.locator('button[type=submit]').click();await page.locator('#ra-email-error').waitFor();
    assert.equal(alertCalls.length,0,'nothing sent while invalid');
    await page.locator('#ra-email').fill('hr@example.test');await page.locator('#ra-email').press('Enter');
    await dialog.getByText('Check your inbox.').waitFor();
    assert.ok((await dialog.textContent()).includes('hr@example.test'));
    const call=alertCalls.at(-1);
    assert.equal(call.path,'/api/alerts/subscribe');
    assert.deepEqual(call.body,{email:'hr@example.test',states:['uttarakhand'],sourcePath:'/minimum-wages/uttarakhand'});
    assert.ok(call.headers['x-turnstile-token']);
    await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});
    assert.equal(await ask.count(),0);
    assert.ok((await page.locator('.rate-alert [role=status]').textContent()).includes('hr@example.test'));
  }
  // The links in our emails: confirm at once, stop only after a click; the token leaves the address bar.
  const token='hT3kq9ZxW2mVb7PcJ4nRs8Ld6YfGa1Ue0oQiXyNzKw5';
  await page.goto('about:blank');await open('/en-in/alerts#confirm='+token);
  await page.getByRole('heading',{name:'Confirmed.'}).waitFor();
  assert.ok((await page.locator('.alert-link').textContent()).includes('Uttarakhand and Punjab'));
  assert.deepEqual([alertCalls.at(-1).path,alertCalls.at(-1).body],['/api/alerts/confirm',{token}]);
  assert.equal(new URL(page.url()).hash,'');
  await page.goto('about:blank');await open('/en-in/alerts#stop='+token);
  await page.getByRole('heading',{name:'Stop these emails?'}).waitFor();
  assert.equal(alertCalls.at(-1).path,'/api/alerts/confirm','nothing is stopped until asked');
  await page.getByRole('button',{name:'Stop the emails'}).click();await page.getByRole('heading',{name:'Stopped.'}).waitFor();
  assert.deepEqual([alertCalls.at(-1).path,alertCalls.at(-1).body],['/api/alerts/unsubscribe',{token}]);
  alertStatus=404;await page.goto('about:blank');await open('/en-in/alerts#confirm='+token);
  await page.getByRole('heading',{name:'This link is no longer valid.'}).waitFor();alertStatus=200;
  await page.goto('about:blank');await open('/en-in/alerts');
  assert.ok((await page.locator('.alert-link').textContent()).includes('Sign up on the page of the state you follow'));
  {
    const html=await (await context.request.get(origin+'/en-in/alerts')).text();
    assert.match(html,/name="robots" content="[^"]*noindex/);
  }
  console.log('Rate alerts: a button under the rates opens a one-field dialog; the email links confirm at once and stop on a click; /alerts is noindex');
  // Compliance help: its own step 1 (needs, state, workers, where stuck), its own draft, sent as details.
  await page.evaluate(()=>sessionStorage.clear());
  await open('/en-in/contact?type=compliance');
  assert.equal(await page.locator('main h1').textContent(),'Get compliance help.');
  assert.equal(await page.locator('#roles').count(),0);assert.equal(await page.locator('#siteCity').count(),0);
  await page.locator('button[type=submit]').click();await visible('#needs');
  for(const id of ['needs','siteState','details']) assert.ok(await page.locator(`#${id}-error`).isVisible(),id);
  assert.equal(await page.locator('#headcountBand-error').count(),0);
  await pill('needs','EPF').click();await pill('needs','ESIC').click();assert.equal(await page.locator('#needs-error').count(),0);
  await page.locator('#siteState').selectOption('UP');await pill('headcountBand','20 to 49').click();
  await page.locator('#details').fill('Notice from ESIC, six months missed.');await tick();
  assert.notEqual(await page.evaluate(()=>sessionStorage.getItem('vayasya-compliance-draft')),null);
  assert.equal(await page.evaluate(()=>sessionStorage.getItem('vayasya-contact-draft')),null);
  await page.locator('button[type=submit]').click();await page.locator('#name').waitFor();
  const recap=await page.locator('.crew-recap').textContent();
  assert.ok(recap.includes('Request: Compliance help'));assert.ok(recap.includes('Help with: EPF, ESIC'));
  await page.locator('#name').fill('Compliance Test');await page.locator('#company').fill('Compliance Company');await page.locator('#phone').fill('9999900002');
  await page.locator('button[type=submit]').click();await visible('[role=status] h2');
  {
    const body=contactBodies.at(-1);
    assert.equal(body.requestType,'compliance-help');assert.equal(body.siteState,'UP');assert.equal(body.headcountBand,'20-49');
    assert.match(body.details,/^Help with: EPF, ESIC\n/);assert.ok(body.details.endsWith('six months missed.'));
    assert.equal(body.company,'Compliance Company');
    for(const key of ['roles','siteCity','startWindow','durationBand','shiftPattern']) assert.equal(key in body,false,key);
  }
  console.log('Get compliance help: own questions and draft, sent as compliance-help with a Help with: line');
  // Prefilled links: #location= from a location page (in-app navigation) and from AI assistants.
  await page.evaluate(()=>sessionStorage.clear());
  await open('/en-in/contact#location=haridwar&roles=packing,warehouse&headcount=60&start=within-1-week&name=Prefill%20Test');
  await page.waitForFunction(()=>document.querySelector('#siteCity')?.value==='Haridwar');assert.equal(await page.locator('#siteState').inputValue(),'UK');
  assert.equal(await pill('roles','Warehouse').getAttribute('aria-pressed'),'true');assert.equal(await pill('headcountBand','50 to 99').getAttribute('aria-pressed'),'true');
  assert.equal(new URL(page.url()).hash,'');
  // A link that names a start opens the optional answers with it chosen; a kind of work the form no longer lists is still shown when a link chose it.
  assert.equal(await pill('startWindow','Within a week').getAttribute('aria-pressed'),'true');assert.equal(await page.locator('.crew-more-open').count(),0);
  await page.evaluate(()=>sessionStorage.clear());await page.goto('about:blank');
  await open('/en-in/contact#roles=forklift');
  await pill('roles','Forklift').waitFor();assert.equal(await pill('roles','Forklift').getAttribute('aria-pressed'),'true');
  assert.equal(await page.locator('[aria-labelledby=roles-q] button').count(),9);
  await page.evaluate(()=>sessionStorage.clear());
  await open('/en-in/locations/haridwar');
  await page.locator('main a[href="/en-in/contact#location=haridwar"]:visible').first().click();await page.waitForURL('**/en-in/contact');
  await page.locator('#siteCity').waitFor();await page.waitForFunction(()=>document.querySelector('#siteCity')?.value==='Haridwar');
  // The short path: the work and the workers (the place came with the link), nothing else.
  await pill('roles','Packing').click();await pill('headcountBand','20 to 49').click();
  assert.equal(await page.locator('.crew-more-open').count(),1);
  await page.locator('.crew-form button[type=submit]').click();await page.locator('#name').waitFor();
  assert.doesNotMatch(await page.locator('.crew-recap').textContent(),/Start|Duration|Shifts/);
  await page.locator('#name').fill('Hub Test');await page.locator('#company').fill('Hub Company');await page.locator('#phone').fill('9999900001');
  await page.locator('.crew-form button[type=submit]').click();await visible('[role=status] h2');
  assert.equal(contactBodies.at(-1).pageCluster,'haridwar');assert.equal(contactBodies.at(-1).siteState,'UK');
  for(const key of ['startWindow','durationBand','shiftPattern','sitePincode','details']) assert.equal(key in contactBodies.at(-1),false,key);
  // Job seekers who land here get one quiet line to /jobs (every market), in the language they last
  // picked, else English: never the neutral picker URL, which the client router cannot enter.
  await open('/en-in/contact');assert.equal(await page.locator('main a[href="/en-in/jobs"]').count(),1);
  await context.addCookies([{name:'vspl_lang',value:'hi-IN',url:origin}]);
  await open('/en-in/contact');await page.locator('main a[href="/hi-in/jobs"]').waitFor();
  assert.equal(await page.locator('a[href="/jobs"]').count(),0);
  await context.clearCookies({name:'vspl_lang'});
  console.log('Request a crew: two steps, three required answers with the rest behind one line, drafts stay separate, prefills from links and the Haridwar hub, no lead flags on the page');
  // Image metadata varies with public page/role data, never personal prefills.
  const image=await page.goto(origin+'/en-in/jobs/apply?role=packing&name=PrivateName&phone=9999900001');await page.locator('meta[property="og:image"]').waitFor({state:'attached'});
  const packing=await page.locator('meta[property="og:image"]').getAttribute('content');
  assert.match(packing,/jobs-apply-role-packing-/);assert.doesNotMatch(packing,/PrivateName|9999900001/);
  assert.equal(image.status(),200);
  await open('/en-in/services/loading-unloading-labour');assert.match(await page.locator('meta[property="og:image"]').getAttribute('content'),/services-loading-unloading-labour-/);
  console.log('Page and role share images are distinct and exclude personal prefills');
  // The visitor context, not a default, puts a market first (docs/visitor-context.md).
  // Two visitors carry the proxy's vs_geo cookie (decided before paint), one
  // has only the /api/context fallback, one arrives from a Haridwar ad.
  // A guess from the IP alone is "leaning": the market leads the list and the
  // form, Apply stays on the form that asks. An ad makes it "confident": Apply opens the hub.
  for (const [label, cookie, geo, landing, market, apply, areaLabel] of [
    ['Kapurthala visitor', 'IN.PB.kapurthala.c', null, '/en-in/jobs', 'kapurthala', '/en-in/jobs/apply', 'Kapurthala'],
    ['Ludhiana visitor', 'IN.PB.punjab.c', null, '/en-in/jobs', 'punjab', '/en-in/jobs/apply', 'Ludhiana'],
    ['Kapurthala visitor without the cookie', null, {country:'IN',state:'PB',market:'kapurthala',level:'city'}, '/en-in/jobs', 'kapurthala', '/en-in/jobs/apply', 'Kapurthala'],
    ['Haridwar ad click', null, {country:'IN'}, '/en-in/jobs?utm_campaign=search_jobs&cluster=haridwar', 'haridwar', '/en-in/jobs/haridwar', 'Laksar'],
  ]) {
    const visitor=await browser.newContext({viewport:{width:390,height:844}});
    await visitor.route('**/_t/**',r=>r.abort());await visitor.route('**/_vercel/insights/**',r=>r.abort());
    // Outside the 10% holdout, which sees the neutral site (the draw is Math.random at session start).
    await visitor.addInitScript(()=>{Math.random=()=>0.5;});
    await visitor.route('**/api/context',r=>r.fulfill({json:geo ?? {}}));
    if (cookie) await visitor.addCookies([{name:'vs_geo',value:cookie,url:origin}]);
    const v=await visitor.newPage();v.on('pageerror',e=>errors.push(e.message));
    await v.goto(origin+landing);
    // The list's first market on screen (CSS order, not DOM order).
    const first=()=>v.evaluate(()=>[...document.querySelectorAll('main .ctx-j > [data-m]')].sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top)[0]?.getAttribute('data-m'));
    await v.waitForFunction((m)=>[...document.querySelectorAll('main .ctx-j > [data-m]')].sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top)[0]?.getAttribute('data-m')===m,market,{timeout:8000});
    assert.equal(await first(),market,label+': first in the list');
    assert.equal(await v.locator('main a.jobs-submit:visible').getAttribute('href'),apply,label+': Apply');
    assert.equal(await v.locator('main a.jobs-submit:visible').count(),1,label+': one Apply');
    // The form with no market of its own asks the decided market's areas.
    await v.goto(origin+'/en-in/jobs/apply?work=any&experience=fresher&education=12th&shift=day&start=now');
    await v.locator('[data-step=area]').getByText(areaLabel,{exact:false}).first().waitFor({timeout:8000});
    await visitor.close();
  }
  // A tap on the "Jobs in" row is the visitor's pick: the page stays, the form asks that market's areas.
  {
    const visitor=await browser.newContext({viewport:{width:390,height:844}});
    await visitor.route('**/_t/**',r=>r.abort());await visitor.route('**/_vercel/insights/**',r=>r.abort());
    await visitor.route('**/api/context',r=>r.fulfill({json:{}}));
    await visitor.addInitScript(()=>{Math.random=()=>0.5;});
    const v=await visitor.newPage();v.on('pageerror',e=>errors.push(e.message));
    await v.goto(origin+'/en-in/jobs/10th-pass?work=any&experience=fresher&shift=day&start=now');
    assert.equal(await v.locator('.ctx-jrow > [data-m]:visible').count(),11,'every market before anything is known');
    await v.locator('.ctx-jrow > [data-m="bengaluru"]').click();
    assert.equal(new URL(v.url()).pathname,'/en-in/jobs/10th-pass');
    await v.waitForFunction(()=>document.documentElement.getAttribute('data-ctx-band')==='stated');
    assert.equal(await v.locator('.ctx-jrow > [data-m]:visible').count(),1,'only the picked market');
    assert.match(await v.evaluate(()=>document.cookie),/vs_ctx=l\.bengaluru\./);
    await visitor.close();
  }
  console.log('The visitor context orders /jobs, opens Apply, sets the form areas and follows a "Jobs in" pick');
  assert.deepEqual(errors,[]);
  console.log('All form checks passed with mocked APIs; no enquiries or SMS sent.');
} catch (error) {
  console.log(await page.evaluate(()=>({url:location.href,active:document.activeElement?.id,questions:[...document.querySelectorAll('.quick-question')].map(el=>({id:el.id,y:el.getBoundingClientRect().top})),alerts:[...document.querySelectorAll('[role=alert]')].map(el=>el.textContent)})));
  await page.screenshot({path:'.playwright-mcp/form-test-failure.png'});
  throw error;
} finally {await browser.close();}
