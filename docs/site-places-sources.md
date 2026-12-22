# Site places: sources

Where the industrial areas and cities in `src/markets/site-places/*.json` come from (researched 24 Nov 2026). `scale` and `sectors` are judgement from public knowledge, not measured data.

## Towns (`src/markets/india-towns.json`)

The jobs form's towns, with their positions, districts and Hindi, Punjabi and
Kannada names, come from Wikidata (CC0), read on 22 Dec 2026: every Indian
city, town, census town, municipality and tehsil or mandal seat it lists, and
settlements of 5,000 people or more. A row is `[name, lat, lon, size,
district, other spellings, Hindi, Punjabi, Kannada]`; size is 3 for a metro,
2 for a district seat or a town of a lakh or more, else 1. Edit it by hand to
add or correct a town, then run `node scripts/build-home-places.mjs`.

## north-a



https://siidcul.com : SIIDCUL parks menu: IIEs (Pantnagar, Haridwar, Kotdwar, IT Park, Pharma City Selaqui, Kashipur, Sitarganj Ph II), SIDCs, textile parks, Aroma Park, EMC, Nepa, Charba Pharmacity II
https://siidcul.com/sidc : SIIDCUL SIDC list (Balbhadrapur, Jasodharpur, Muni Ki Reti, Selaqui, Bhimtal, Mohan, Pipalsana, Bajpur 1 and 2, Kashipur, textile parks)
https://siidcul.com/focus-areas : SIIDCUL focus areas with districts (Sitarganj Ph 2, Madan Negi, Nepa Hempur, Escort Farm, Marchula)
https://siidcul.com/plastic-park-sppl : Plastic Park in IIE Sitarganj Phase II (via search summary)
https://niveshmitra.up.nic.in/InvAssis.aspx?ID=prk : UP Nivesh Mitra list of UPSIDA industrial areas with vacant land, by district (52 rows; read in browser pane)
https://nri.up.gov.in/en/article/industrial-infrastructure : UP growth centres, agro parks, EPIPs, IIDCs (Kosi Kotwan, Etah, Banthar, Baghpat, Masuri Gulawati, Kursi Road, Chandauli)
https://en.wikipedia.org/wiki/Uttar_Pradesh_State_Industrial_Development_Corporation : UPSIDC projects (Trans Ganga, Tronica City, Rooma, agro parks, EPIPs, GIDA, SEZ Moradabad, SEZ Bhadohi)
https://knnindia.co.in/news/newsdetails/state/uttar-pradesh/upsida-to-revamp-32-industrial-areas-in-uttar-pradesh-including-in-lucknow-ghaziabad-meerut-districts : Ghaziabad Site 1 to 4, Loni Road, Kavi Nagar; Meerut Udyogpuram, Lohiya Nagar; Lucknow Aishbagh, Sarojini Nagar, Talkatora
https://invest.up.gov.in/wp-content/uploads/2024/10/Maintenance_291024.pdf : Ghaziabad Bulandshahr Road, GT Road, Sahibabad Site 4, Loha Mandi (TOI clipping)
https://cpcb.nic.in/industrial_pollution/New_Action_Plans/CEPI_Action Plan_Ghaziabad.pdf : Ghaziabad Meerut Road, Loni, Loni Road, Kavi Nagar, South Side GT Road, Tronica City (via search summary)
https://cpcb.nic.in/industrial_pollution/New_Action_Plans/CEPI_Action Plan_Kanpur.pdf : Kanpur Dada Nagar, Panki, Fazalganj, Jajmau (via search summary)
https://dcmsme.gov.in/dips/DIP Kanpur Nagar.pdf : Panki Site 1 to 3 (via search summary)
https://cpcb.nic.in/industrial_pollution/New_Action_Plans/CEPI_Action Plan_Agra.pdf : Agra Nunhai, Foundry Nagar, Sikandra (via search summary)
https://agra.nic.in/?p=2748 : Agra Sikandra, Foundry Nagar, Achnera mini industrial estate (via search summary)
https://business-standard.com/article/economy-policy/up-gives-rs-1-cr-for-industrial-areas-108091601045_1.html : Lucknow Amausi, Sarojini Nagar, Chinhat, Kursi Road
https://dcmsme.gov.in/dips/DIP Lucknow.pdf : Lucknow Talkatora, Mohanlalganj (via search summary)
https://dcmsme.gov.in/dips/DIP, CHANDAULI 2209x.pdf : Ramnagar industrial area phases (via search summary)
https://dailypioneer.com/news/ceo-upsida-dr-balkar-singh-inspects-imc-prayagraj : Naini, Saraswati Hi-Tech City
https://en.wikipedia.com/wiki/Economy_of_Uttar_Pradesh : Naini and Phulpur industrial areas
https://invest.up.gov.in/wp-content/uploads/2026/10/3-Eng_PressRelease_UPSIDA_ACEO_08_Oct_2026_121026.pdf : Bharapachpera (Pilibhit), Baheri Food Park (via search summary)
https://cag.gov.in/webroot/uploads/download_audit_report/2025/Performance-Audit-Report--UPSIDA-0699820ec843a03.09443929.pdf : UPSIDA 154 IAs in 55 districts; Food Park Baheri, Agro Park Barabanki, Jainpur
https://www.findeasy.in/noida-sectors/ : Noida industrial phases (Phase 1 sectors 1 to 11, Phase 2 around 80 and 81, Phase 3 sectors 57 to 65)
https://nsez.gov.in/About.aspx : Noida SEZ, Noida Phase II
https://greaternoidaauthority.in/insxist : Greater Noida Ecotech I, II, III, XI, XII and Udyog Vihar (existing industries listings, via search summary)
https://www.yamunaexpresswayauthority.com/property/industrial : YEIDA sectors 28 (Medical Devices Park), 29 (Apparel, MSME, Handicraft), 32, 33 (Toy Park), 24 (EMC)
https://en.wikipedia.org/wiki/List_of_districts_of_Uttar_Pradesh : UP 75 districts (via search summary)
https://industries.delhi.gov.in/industries/north-zone : Delhi North Zone industrial areas (13)
https://industries.delhi.gov.in/industries/south-zone : Delhi South Zone industrial areas
https://industries.delhi.gov.in/industries/west-zone : Delhi West Zone industrial areas
https://industries.delhi.gov.in/industries/east-zone : Delhi East Zone industrial areas
https://industries.delhi.gov.in/industries/industrial-estates-delhi-state-industrial-and-infrastructure-development-corporation : DSIIDC estates and sheds
https://industries.delhi.gov.in/sites/default/files/Industries/circulars-orders/draft_policy_1.pdf : Delhi draft industrial policy Annexure II: 32 planned industrial areas, flatted factories, 27 notified unplanned industrial areas
https://theprint.in/india/delhi-govt-expedites-redevelopment-plan-for-26-non-conforming-industrial-clusters/2189782 : Delhi non-conforming clusters
https://www.oneindia.com/new-delhi/delhi-government-reorganises-revenue-map-adds-three-new-districts-full-list-of-13-districts-7952470.html : Delhi 13 revenue districts (Dec 2025)
https://emerginghimachal.hp.gov.in/themes/backend/uploads/plots-status/QPR-31-12-2025.pdf : HP Industries Dept district-wise industrial areas and estates (status as on 31/12/2025), full list
https://singlewindow.jk.gov.in/land_bank/pdf : J&K land bank, 117 industrial estates by division and district
https://knnindia.co.in/news/newsdetails/msme/digiana-jammu-msmes-hail-govts-decision-to-transfer-industrial-estate-to-sicopsidco : Digiana industrial estate
https://www.indiacustomercare.com/jk-small-scale-industries-development-corp-sicop-contact-no : SICOP office at Industrial Estate Gangyal
https://jkmonitor.org/index.php/dc-budgam-visits-industrial-estate-rangreth-chairs-review-meeting-calls-for-coordinated-efforts-to-resolve-industrial-issues : Rangreth (Budgam district)
https://m.greaterkashmir.com/article/flushing-out-poisonous-waste/336824 : Zainakote and Rangreth estates
https://risingkashmir.com/dc-srinagar-reviews-progress-of-establishment-of-new-industrial-estates/ : Srinagar estates incl. Khonmoh, Shalteng
https://singlewindow.jk.gov.in/assets/pdfs/Plug_and_Play/Plug_and_Play_Indistrial_Estate_Kartholi.pdf : Kartholi plug and play industrial estate
https://m.greaterkashmir.com/article/cpsus-roped-in-to-expedite-development-of-new-industrial-estates-in-jk/252882 : new J&K estates incl. Ompora, Khanmoh Ph III
https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2020/09/2020092627.pdf : Ladakh industrial estates Leh, Pheyang, Kargil, Khaltsi, Chanchik, Nubra (via search summary)
https://reachladakh.com/news/social-news/sidco-leh-inspects-mini-industrial-estate-at-diskit-for-planned-development : Diskit mini industrial estate
https://ladakh.gov.in/l-g-vinai-kumar-saxena-formally-inaugurates-five-new-districts-in-ladakh/ : Ladakh new districts and HQs (Diskit, Khaltse, Nyoma, Padum, Drass)
https://www.deccanchronicle.com/amp/news/current-affairs/ladakh-creates-sankoo-as-new-district-notifies-hill-council-as-uts-administrative-overhaul-expands-1996398 : Sankoo district (via search summary)

## north-b



https://hsiidc.org.in/activities-and-services/infrastructure-imts - HSIIDC list of IMTs (Manesar, Bawal, Rohtak, Faridabad, Sohna, Kharkhoda)
https://hsiidc.org.in/activities-and-services/infrastructure-development-industrial-estates - HSIIDC list of industrial estates (pages 1 and 2: Udyog Vihar, Faridabad, Kundli, Rai, Barhi, Bahadurgarh, Dharuhera, Karnal, Manakpur, Yamunanagar, Sonepat, Panipat, Narnaul, Saha, Roz-ka-Meo, Sirsa, Barwala, Ambala, Tohana, Jind, Samalkha, Kalka, Kutana, Murthal)
https://hsiidc.org.in/activities-and-services/infrastructure-development-industrial-cluster-or-theme-parks - HSIIDC clusters and theme parks (EMC Sohna, Mega Food Park Barhi, Textile Hub Panipat, IIDC Narwana, Food Park Saha, Footwear Park Bahadurgarh, Apparel Park Barhi, EHTP and EPIP Kundli, Food Park Rai)
https://hsiidc.org.in/activities-and-services/infrastructure-development-special-projects - HSIIDC special projects (IMMLH Nangal Chaudhary, EMC and InDecor City at IMT Sohna in Nuh district)
https://hsiidc.org.in/land-availability/land-availability-land-rates - HSIIDC 2026-27 reserve prices by estate, incl. estates transferred from HSVP (Panchkula Ph I and II, Bhiwani, Sirsa, Karnal, Faridabad sectors 31/58/59, Hisar, Panipat sectors 25/29, Murthal, Rewari, Dharuhera, Roz-ka-Meo, Bahadurgarh MIE)
https://hsiidc.org.in/investor-zone/layout-plans - HSIIDC layout plans pages 1 and 2 (phases of Manesar, Bawal, Rohtak, Kundli, Rai sectors 38/39, Karnal sectors 3/3A/37, Bahadurgarh sectors, Gurugram Udyog Vihar Ph I-VI, sectors 34-35 and 37, Panchkula Ext II, Technology Park Panchkula, Jagadhri)
https://www.jetro.go.jp/ext_images/world/asia/in/industrial_park/pdf/Delhi_list_202605.pdf - JETRO Delhi NCR industrial park list (Neemrana and Ghiloth Japanese zones, Chopanki/Tapukara, Salarpur, Mahindra World City Jaipur, Reliance MET City Jhajjar, HSIIDC IMTs, Rohtak footwear and food parks)
https://psiec.punjab.gov.in/maps-of-focal-points/ - PSIEC focal point layout plan list and zone-wise industrial park list (zones 1 to 6 and 1A: Mohali phases, Derabassi, Ludhiana phases IV-VIII, Tajpur Road, Hi-Tech Valley, Kadiana Khurd, Jalandhar old/expansion/leather/SSGC, Amritsar old/new/expansion, Bathinda old/new/IGC, Goindwal Sahib, Chanalon, Naya Nangal, Wazirabad, Rajpura, Nabha, etc.)
https://psiec.punjab.gov.in/landbank-industrial/ - PSIEC industrial land bank (Mohali Phase VIII A and B; same zone lists)
https://psiec.punjab.gov.in/?p=238 - PSIEC: 50 industrial focal points developed (count only)
https://riico.rajasthan.gov.in/LA.aspx?menu_id=95 - RIICO Land Availability page: unit-wise list of layout plans of industrial areas (33 units, updated 03.09.2026); main source for all RIICO industrial areas
https://riico.rajasthan.gov.in/ - RIICO home (links to JPMIA page, land parcel and land bank pages)
https://nicdc.in/projects/12-new-projects/jodhpur-pali-marwar-rajasthan - JPMIA (Jodhpur Pali Marwar Industrial Area) between Jodhpur and Pali
https://en.wikipedia.org/wiki/Hansi_district - Hansi notified as Haryana's 23rd district (22 Dec 2025), carved from Hisar
https://www.tribuneindia.com/news/haryana/hansi-becomes-haryanas-23rd-district/ - Hansi district notification report
https://www.patrika.com/alwar-news/government-refuses-to-change-the-name-and-headquarters-of-khairthal-tijara-district-19922732 - Khairthal-Tijara not renamed, HQ stays Khairthal (July 2026)
https://www.lokmattimes.com/national/no-decision-on-renaming-khairthal-tijara-district-as-bhartrihari-nagar-rajasthan-govt - no notification renaming Khairthal-Tijara or moving HQ to Bhiwadi
https://drishtiias.com/pdf/1736038032.pdf - Rajasthan reorganisation Dec 2024: 9 districts abolished, 41 districts remain (Balotra, Beawar, Deeg, Didwana-Kuchaman, Kotputli-Behror, Khairthal-Tijara, Phalodi, Salumbar retained)
https://www.tribuneindia.com/news/jalandhar/sukhjit-mega-food-park-comes-up-in-phagwara-175556 - Sukhjit Mega Food Park, Rehana Jattan, Phagwara (Kapurthala)
https://business-standard.com/article/government-press-release/ludhiana-mega-food-park-116092700028_1.html - Ludhiana Mega Food Park (Ladhowal)
https://udaipurtimes.com/business-udaipur/industrial-plots-in-udaipur-e-auction-at-riico-kaladwas/cid2126281.htm - Bhamashah Industrial Area and IID Centre Kaladwas, Udaipur
https://indianspices.com/node/64.html - Marudhar Industrial Area located at Basni Phase I, Jodhpur (business address)
https://theprint.in/india/governance/from-automakers-to-tech-giants-investors-make-a-beeline-for-haryana-industrial-hubs-with-rs-40k-cr-bet/3073421/ - relative size of Haryana IMTs (Manesar, Rohtak, Bawal, Kharkhoda, Faridabad, Sohna) used for scale
https://nominatim.openstreetmap.org/ - OpenStreetMap Nominatim geocoder: lat/lon of district HQs and towns, and district placement of small RIICO and PSIEC locations

## west



https://land.midcindia.org/plotrate/index : MIDC Land Rates page; its Industrial Area dropdown lists all MIDC industrial areas (370 options)
https://land.midcindia.org/PlotRate/GetIndustrialAreas?DistrictId=<1-35,608> : MIDC per-district industrial area list with regional office (used to map every MIDC area to its district)
https://midc.maharashtra.gov.in/en/?p=19 : MIDC head office page linking the land bank, land rates and GIS portals
https://egov.gidcgujarat.org/gidcgg/LandEstateDetails.aspx : GIDC Sector-Wise Estate Details, all 14 regions (241 estate rows: estate name, district, region, plots, area, as on Nov-2026)
https://gidc.gujarat.gov.in/ : GIDC home page (link to the estate details system; 239 estates stated)
https://gidc.gujarat.gov.in/pdf/gidc-presentation/GIDC_Saykha_Industrial_Estate_27-10.pdf : Saykha estate, part of Gujarat PCPIR (search snippet)
https://gidc.gujarat.gov.in/pdf/gidc-presentation/GIDC_Dahej Industrial Estate.pdf : Dahej-I, II, III, Vilayat and Saykha estates in the PCPIR, Bharuch (search snippet)
https://environmentclearance.nic.in/writereaddata/Online/TOR/21_Mar_2022_12582788053149055Pre-feasibilityReport_DSL_compressed.pdf : PCPIR Dahej covers Dahej-I/II/III, SEZ-I/II, Vilayat, Saykha (search snippet)
https://deshgujarat.com/2025/09/25/gujarat-govt-notifies-creation-of-vav-tharad-district-new-district-to-comprise-8-talukas/ : Vav-Tharad district (HQ Tharad) and its talukas (Deodar moves to it)
https://en.wikipedia.org/wiki/Vav-Tharad_district : Vav-Tharad district, effective 2 Oct 2025
https://navhindtimes.in/goanews/new-year-gift-govt-notifies-goas-third-district-kushavati/ : Goa's third district Kushavati (HQ Quepem; Quepem, Sanguem, Dharbandora, Canacona talukas)
https://en.wikipedia.org/wiki/Kushavati_district : Kushavati district notified 31 Dec 2025
https://dip.goa.gov.in/igood/viewSubCategoryOneDetails/MTAx : Goa government list of industrial estates (Bicholim, Canacona, Colvale, Corlim, Cuncolim, Honda, Kakoda, Kundaim, Mapusa, Margao, Pilerne, Pissurlem, Sancoale, Tivim, Tuem) (search snippet)
https://www.indiacustomercare.com/goa-industrial-development-corporation-contact-details : Goa IDC estate office directory (Bethora, Corlim, Cuncolim, Honda, Kakoda, Kundaim, Madkaim, Mapusa, Margao, Pilerne, Sancoale, Tuem, Tivim, Verna) (search snippet)
https://ditc.goa.gov.in/industrial-estate : Goa industries department estate map (Shiroda, Sanguem, Verna, Madkaim and others) (search snippet; site not reachable directly)
https://thegoan.net/goa-news/%EF%BB%BF24-industrial-estates-to-be-covered-under-disaster-management-plan/129266.html : Goa has 24 IDC estates; Verna and Kundaim
https://www.mapsofindia.com/dadra-nagar-haveli/business-economy.html : DNH estates: Silvassa I, Silvassa II at Amli and Khadoli, Masat
https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/mar/doc2026320830901.pdf : units at Naroli, Piparia industrial estate, Masat (DNH); Kachigam, Dabhel, Bhimpore (Panchal Udyog Nagar), Kadaiya (Daman) (search snippet)
https://dcmsme.gov.in/old/dips/state_wise_profile_16-17/2. Daman and Diu State Profile 2016.17.pdf : Daman estates: OIDC Ringanwada, Mahatma Gandhi Udyog Nagar Dabhel, Daman Industrial Estate Somnath; belt around Dabhel, Kadaiya, Somnath, Bhimpore (search snippet)
https://cdnbbsr.s3waas.gov.in/s371e09b16e21f7b6919bbfc43f6a5b2f0/uploads/2025/06/202506161172836648.pdf : DNH gazette, development of industrial estate at village Velugam (search snippet)

## south-a



https://www.slideshare.net/slideshow/kiadb-broucher-2016/56691131 : KIADB brochure 2016, district-wise list of KIADB industrial areas (all 30 districts of that time); main source for KA estates
https://www.slideshare.net/sapnasolapure/kssidcc : KSSIDC overview; confirms Rajajinagar Industrial Estate (Bengaluru), 157 KSSIDC estates (no full list)
https://environmentclearance.nic.in/writereaddata/Online/TOR/26_Oct_2016_111808040D7S59OQNAnnexure-KIADBPFR_Kuduthini23062016.pdf : KIADB Kuduthini (Ballari) industrial area pre-feasibility report (search result only)
https://en.wikipedia.org/wiki/Narasapura_Industrial_Area : Narasapura (Kolar) KIADB industrial area (search result)
https://sipcotweb.tn.gov.in/ : SIPCOT home, 28 parks named with district
https://sipcotweb.tn.gov.in/industrial-parks : SIPCOT existing industrial parks list
https://sipcot.tn.gov.in/portal/reports/landdetails : SIPCOT land details table, 63 parks/phases with district; main source for SIPCOT entries
https://en.wikipedia.org/wiki/State_Industries_Promotion_Corporation_of_Tamil_Nadu : SIPCOT estates cross-check
https://cms.tn.gov.in/cms_migrated/document/docfiles/msme_e_pb_2016_17.pdf : TN MSME Dept performance budget 2016-17, Annexure A: 105 SIDCO-managed industrial estates with district, govt estates table, women industrial parks; main source for TANSIDCO entries
https://cms.tn.gov.in/cms_migrated/document/docfiles/msme_e_cc_2018_19.pdf : TN MSME citizen charter 2018-19, SIDCO branch office estates (Kurichi, Semmandalam, K.Pudur, Ariyamangalam, Pettai etc.)
https://en.wikipedia.org/wiki/Tamil_Nadu_Small_Industries_Development_Corporation_Limited : Guindy (1958) and Ambattur (1963) estates
https://ksidc.org/industrial-parks/ : KSIDC infrastructure park list (KSIDC, KINFRA, DIC land), growth centres Kinalur, Kuthuparamba, Cherthala, Kuttiyadi, Angamaly business park, Palakkad investment zone, Life Science Park
https://en.wikipedia.org/wiki/Kerala_Industrial_Infrastructure_Development_Corporation : KINFRA parks by district
https://kinfra.org/wp-content/uploads/2025/01/KINFRA_BROCHURE_25.pdf : KINFRA brochure 2025, current park list (Mundakal, Kuttipuram, Beypore, Nadukani, Rajakumari, Petrochemical Park etc.)
https://www.keralasidco.com/en/industrial-estate-division/ : Kerala SIDCO industrial estates (16 IE) and industrial parks (Thiruvarpu etc.)
https://pipdic.in/allotment : PIPDIC estates: Mettupalayam, Sedarapet (and Phase I), Kirumambakkam, Thirubuvanai, Polagam IGC (Karaikal), IT Park Pillaichavady
https://industry.py.gov.in/industrial-estate : Puducherry Industries Dept estate table incl. Thattanchavady, Kattukuppam (seen via search snippet; direct fetch failed on certificate)
https://andamansheekha.com/161819/ : A&N Directorate of Industries estates at Dollygunj, Garacharama, Mithakhari, Hut Bay, Bakultala, Campbell Bay (search snippet)
https://industries.andamannicobar.gov.in/document/listvacany.pdf : A&N Mithakhari estate plot vacancy list (search snippet)
https://ecostat.andamannicobar.gov.in/basicstatPDF2024_25/12.Industries.pdf : A&N industrial estates by district, 2024-25 (search snippet)

## south-b-central



## District lists
https://en.wikipedia.org/wiki/List_of_districts_of_Andhra_Pradesh - AP 28 districts and HQs (Markapuram and Polavaram added 31 Dec 2025; Polavaram HQ Rampachodavaram)
https://www.thehansindia.com/andhra-pradesh/2-new-districts-created-in-state-total-rises-to-28-1035168 - AP total 28 after Markapuram and Polavaram
https://www.thehansindia.com/andhra-pradesh/madanapalle-becomes-district-headquarters-from-today-1035505 - Annamayya HQ moved from Rayachoti to Madanapalle (31 Dec 2025)
https://www.deccanchronicle.com/southern-states/andhra-pradesh/naidu-orders-certain-changes-in-reorganisation-of-districts-based-on-feedback-1926651 - Gudur segment moved back from Tirupati to Nellore district
https://en.wikipedia.org/wiki/List_of_districts_of_Telangana - TS 33 districts and HQs (commission on reorganisation announced Jan 2026, no change yet)
https://www.siasat.com/telangana-government-to-form-panel-to-review-district-reorganisation-3324840 - TS reorganisation review status
https://en.wikipedia.org/wiki/List_of_districts_of_Chhattisgarh - CG 33 districts and HQs
https://en.wikipedia.org/wiki/List_of_districts_of_Madhya_Pradesh - MP 55 districts and HQs (Maihar, Mauganj, Pandhurna included)
Odisha 30 districts: standard list (unchanged since 1993), HQs from general knowledge

## Andhra Pradesh (APIIC)
https://apiic.in/wp-content/uploads/2022/06/All-ZMs-IALA-Commissioners-Contact-details.pdf - APIIC zones and IALA-wise list of industrial parks by new district (main source for APIIC parks)
https://apiic.in/sezs-in-andhra-pradesh/ - list of 47 SEZs in AP (APIIC, JV, assisted, private) with location and district
https://www.apiic.in/industrial-clusters/ - APIIC MSE-CDP clusters (Makavarapalem, Kopparthy, Gandrajupalli, Peddapuram, Mangalagiri, Machilipatnam, Palasa, Bethamcherla...)
https://www.apiic.in/ - VCIC cluster names (Atchutapuram and Rambilli, Nakkapalli, Yerpedu-Srikalahasti)

## Telangana (TGIIC)
https://www.tgiic.telangana.gov.in/filePreview/custom/Total%20Industrial%20Parks%20List%20%2008_04_2026?fileName=CMS/File_090420261236097686806358.Total%20Industrial%20Parks%20List.pdf - TGIIC "List of Industrial Parks" (272 entries by zone and district, 08.04.2026; main source for TS)
https://tgiic.telangana.gov.in/showView?div_id=35 - page linking the parks list
https://tgiic.telangana.gov.in/PMVacantPlots/DistWisePMVacantData - district-wise vacant plots (confirms districts with TGIIC parks)

## Odisha (IDCO)
https://www.idco.in/ - IDCO estates and parks named in notices (Indranipatna, Infovalley/EMC Janla, Chhatabar, Chandaka/Ambatota, Ramdaspur, Jayamangal, Bamani, Renua, Mahisapat, Gundichapada, Semiliguda, Dhamnagar, Paradeep Plastic Park, MITS Food Park, Somnathpur IID, Kurlupada, Sodamal, Talamulasasan)
https://industries.odisha.gov.in/sites/default/files/2024-09/Annual%20Activity%20Report%202023-24.pdf - Industries Dept annual report: IDCO 128 estates, MSME parks, EMC, Paradeep Plastic Park, PCPIR, Kalinganagar NIMZ, Angul Aluminium Park, MSE-CDP estates (Jagatpur, Angargadia, Paradeep, Chandaka, Kalunga), Angul, Sambalpur, Choudwar, Indranipatna
https://en.wikipedia.org/wiki/List_of_industrial_estates_in_Odisha - IDCO estates by region (Mancheswar, Rasulgarh, Patia, Jagatpur, Khapuria, Khurda, Balasore, Rourkela, Jharsuguda, Sambalpur, Bargarh, Rayagada, Jeypore, Berhampur)
https://khordha.odisha.gov.in/or/node/108676 - Mancheswar, Khurda, Chandaka estates in Khordha district

## Chhattisgarh (CSIDC)
https://csidc.in/infrastructure-and-resources-2/ - CSIDC major industrial areas (IGC Urla, Siltara, Sirgitti, Borai, Bhanpuri-Rawabhata, Tifra, Anjani, IIDC Harinchhapara, Birkoni, Girwarganj) and parks
https://csidc.cgstate.gov.in/website/landexplore - CSIDC land allotment portal: current industrial area dropdown (Abhanpur, Anjani, Bhanpuri, Birkoni, Borai, Engineering Park Hathkhoj Bhilai, Food Park Bagaod, Harinchhapara, Kapan, Korba, Metal Park, Nayanpur-Girwarganj, Plastic Park Sarora, Silpahari, Sirgitti, Siyarpali-Mahuapali, Tendua, Tifra, Tilda, Urla...)
https://dcmsme.gov.in/old/dips/state_wise_profile_16-17/STATE%20INDUSTRIAL%20PROFILE%20OF%20CHHATTISGARH-2016-17.pdf - district-wise established industrial areas, IIDCs with districts (Birkoni, Harinchhapara, Nayanpur-Girwarganj, Kapan, Tifra, Tendua, Bartori Tilda), Metal Park Rawabhata, Bhilai HIA/LIA
https://www.jetro.go.jp/ext_images/world/asia/in/industrial_park/pdf/Chhattisgarh_list_202609.pdf - JETRO list of CSIDC parks (used only as a cross-check; districts not given)

## Madhya Pradesh (MPIDC and MSME Dept)
https://invest.mp.gov.in/wp-content/uploads/2024/07/List-of-notified-areas-under-Madhya-Pradesh-Udyogon-Ki-Sthapna-Evam-Parichalan-Ka-Saralikaran-Adhiniyam-2023-1.pdf - 296 notified industrial areas by district: MPIDC (95), MSME Dept (192), MPSEDC IT parks (9); main source for MP

## Clusters and private parks
Well-known belts (Kalinganagar, Meramandali, Paradip, Jharsuguda, Angul-Talcher, Rourkela, Korba, Raigarh/Punjipathra/Tamnar, Bhilai, Baloda Bazar cement, Nagarnar, Bacheli-Kirandul, Gajuwaka, Visakhapatnam Steel Plant, Krishnapatnam, Kia Penukonda, Sri City, Yerraguntla cement, Mellacheruvu cement, Tandur cement, Sircilla powerloom, Ramagundam, Paloncha, Pithampur, Mandideep, Nagda, Bina, Singrauli, Palda) are from public knowledge of the named plants and were not checked against a single list.

## east-ne



https://biada1.bihar.gov.in/AboutBaida.aspx : BIADA cluster-wise list of industrial areas, estates, growth centres and Bihta Mega Industrial Park (Patna, Hajipur, Muzaffarpur, Darbhanga, Begusarai, Bhagalpur, Gaya, Purnea, Saharsa clusters)
https://biada1.bihar.gov.in/Default.aspx : BIADA home, cluster names incl. Motipur (Muzaffarpur) land availability
https://jiada.jharkhand.gov.in/ranchi : JIADA Ranchi region industrial areas (Tupudana, Tatisilwai Ph 1 and 2, Ramgarh, Patratu, Namkum, Lohardaga, Kokar, Hazaribagh, Gumla, Getalsud, Daltonganj, Barhi); read via search snippets only (site TLS certificate fails automated fetch)
https://jiada.jharkhand.gov.in/masterplan : JIADA master plan table (same Ranchi region names); search snippets only
https://jiada.jharkhand.gov.in/ : JIADA home page naming Kulhi, Hotwar, Irba industrial areas; search snippets only
https://jiada.jharkhand.gov.in/adityapur : JIADA Adityapur region (Adityapur Industrial Area, phases 6 and 7); search snippets only
https://jiada.jharkhand.gov.in/bokaro : JIADA Bokaro region (Bokaro/Balidih, Kandra, Sindri, Giridih, Chandankiyari per jiadabokaro.com snippet)
https://jiada.jharkhand.gov.in/santhalpargana : JIADA Santhal Pargana region (27 areas, not itemised)
https://obeta.ttef.in/jharkhand/dhanbad-industries-seek-respite-from-power-cuts/cid/1823989 : Telegraph report, Kandra Industrial Area at Bhitia, Govindpur (Dhanbad) and Sindri park under JIADA
https://jharkhand.gov.in/Home/ViewDoc?id=D014DO002SD00230052019044150377 : Jharkhand Industrial Policy 2016, Devipur industrial estate (Deoghar), Deoghar-Jasidih industrial area
https://en.wikipedia.org/wiki/Adityapur_Industrial_Area : Adityapur scale; Gamharia industrial area (Golmuri article)
https://wbiidc.wb.gov.in/growth-centres : WBIIDC industrial parks with locations (Bishnupur, Bolpur, Coochbehar I/II, Dabgram, Falta III/IV/V, Haldia, Kalyani I/II/III, Kharagpur, Malda I/II, Raninagar, Uluberia)
https://wbiidc.wb.gov.in/status : WBIIDC park status by district (13.03.2026)
https://silpasathi.wb.gov.in/industrial-parks-wbidc : WBIDC industrial parks (Haldia, Haringhata, Rishi Bankim Shilpaudyan, Vidyasagar, Jangal Sundari Karmanagari, Garbeta, Plasto Steel Park Barjora, Durgapur, Kharagpur General, Sahachawk, Panagarh N/S, Hooghly)
https://www.wbidc.com/wbidc-land/availability-of-land-archive : WBIDC parks (Sankrail Food Park III, Paridhan Garment Park, Plasto Steel Park Barjora)
https://wbidc.com/home/industrial-parks/vidyasagar-industrial-park : Vidyasagar Industrial Park, Kharagpur
https://en.wikipedia.org/wiki/List_of_industrial_areas_in_West_Bengal : WB belts (Hooghly, Haldia, Durgapur-Asansol), Raghunathpur, Shalboni, Goaltore, Sankrail food/poly parks, Ankurhati gems park, industrial towns
https://www.aidcltd.com/land_bank-aidc-invest.php : AIDC land bank, district-wise list of AIDC/AIIDC/ASIDC industrial estates, areas, IGCs, IIDCs, EPIP Amingaon, plastic park, Tihu, Jabjabkuchi (main Assam source)
https://industries.assam.gov.in/node/89190 : Assam district-wise industrial infrastructure table (search snippets only; page 404 to fetch)
https://www.nedfi.com/wp-content/uploads/2022/06/COVERES-8.pdf : NEDFI state industrial profiles (Assam IGCs/EPIP/Tihu; Manipur Takyel, Tera Urak, Nilakuthi, Moreh IID, Khunuta Chingjin EPIP, Lamlai-Napet IGC; Meghalaya estates; Mizoram estates and IGC; Nagaland IGC Ganeshnagar, SEZ, Kiruphema IIDC; Sikkim IGCs Samlik-Marchak and Namli, industrial belts; Arunachal IGC Niglok-Ngorlung and IIDCs)
https://chemindia.chemicals.gov.in/Policiespdf/Arunachal Pradesh State Industrial Investment Policy 2020.pdf : Arunachal section 1(3) table of existing industrial estates, growth centre and areas by district
https://megindustry.gov.in/infrastructure.html : Meghalaya industrial estates (Shillong, Tura, Jowai, Williamnagar, Mendipathar, Nongstoin), EPIP Byrnihat, Umiam industrial area
https://morungexpress.com/manipur-districts-get-industrial-estates : Manipur estates Takyelpat, Tera Urak, Kuraopokpi
https://nidc.nagaland.gov.in/?p=406 : NIDC Dimapur old and new industrial estates, IGC Ganeshnagar, EPIP/SEZ (search snippets)
https://industries.tripura.gov.in/iidc-others : Tripura TIDC list of 20 industrial estates with location and district
https://industries.tripura.gov.in/industrial-growth-center : Bodhjungnagar IGC, R.K. Nagar industrial area, bamboo/rubber/food parks, EPIP
https://tidc.tripura.gov.in/industrial-infrastructure : Bodhjungnagar complex and R.K. Nagar areas
https://industries.tripura.gov.in/node/111 : Sabroom SEZ (Paschim Jalefa), notified 16.12.2019, TIDC developer
https://en.wikipedia.org/wiki/Kumrek : Sikkim Kumrek-Rangpo pharma manufacturing stretch
https://pharmchoices.com/full-list-of-biotech-pharmaceutical-companies-in-sikkim-2024 : Sikkim pharma plant locations (Kumrek, Majitar, Bagheykhola, Mamring, Setipool, Ranipool IGC)
https://en.wikipedia.org/wiki/Byrnihat : Byrnihat industrial area (Meghalaya, partly Assam)
