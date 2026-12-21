import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: React.ReactNode;
  lede?: string;
  tone?: "light" | "dark";
  aside?: React.ReactNode;
  /** A quiet line under the lede, e.g. the job-seeker door on a business page. */
  footnote?: React.ReactNode;
  /** The breadcrumb trail above the H1 (<Breadcrumbs>), on pages two levels down. */
  crumbs?: React.ReactNode;
  /** A smaller H1 and tighter lede, for pages people open for a table: the table shares the first screen. */
  compact?: boolean;
  className?: string;
}

/**
 * Opening band for inner pages. Display type at full strength, lede capped
 * at a readable measure, optional aside column for a fact list or index.
 */
export function PageHero({
  title,
  lede,
  tone = "light",
  aside,
  footnote,
  crumbs,
  compact = false,
  className,
}: PageHeroProps) {
  const dark = tone !== "light";
  // No aside: on wide screens the lede and footnote take the right column,
  // level with the H1's last line, so the hero has no empty right half.
  const split = !aside && Boolean(lede || footnote);
  const body = (
    <>
      {lede && (
        <p
          className={cn(
            "rise rise-2 max-w-2xl",
            compact ? "mt-4 text-[17px] leading-[1.55] sm:text-lg" : "mt-6 text-lg leading-relaxed sm:text-xl",
            split && "xl:mt-0",
            dark ? "text-background/75" : "text-muted-foreground",
          )}
        >
          {lede}
        </p>
      )}
      {footnote && <div className={cn("rise rise-2", compact ? "mt-3" : "mt-4", split && !lede && "xl:mt-0")}>{footnote}</div>}
    </>
  );
  return (
    <section
      data-header-theme={dark ? "dark" : undefined}
      className={cn(
        "pb-14 pt-16 sm:pb-16 sm:pt-24 lg:pb-20 lg:pt-24",
        tone === "dark" && "bg-neutral-900 text-background",
        tone === "light" && "hero-plain",
        className,
      )}
    >
      <div className="site-shell">
        {crumbs}
        <div
          className={cn(
            // A single shrinkable column below the breakpoints: a long word in the
            // title must not widen the lede and buttons past a 320px screen.
            "grid grid-cols-[minmax(0,1fr)] gap-10",
            aside && "lg:grid-cols-12 lg:items-end",
            split && "xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] xl:items-end xl:gap-x-20 xl:gap-y-0",
          )}
        >
          <div className={cn(aside && "lg:col-span-8")}>
            <h1
              className={cn(
                "rise rise-1 max-w-4xl text-balance font-medium tracking-[-0.03em]",
                compact ? "text-[2rem] sm:text-5xl lg:text-[3.5rem]" : "text-[2.5rem] sm:text-6xl lg:text-[4.5rem]",
                // After the size: cn() drops a line height that a later text size could reset.
                "leading-[1.06]",
              )}
            >
              {title}
            </h1>
            {!split && body}
          </div>
          {split && <div className="-mt-10 xl:mt-0 xl:pb-2">{body}</div>}
          {aside && <div className="rise rise-3 lg:col-span-4">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
