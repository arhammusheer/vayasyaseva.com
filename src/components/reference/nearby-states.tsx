import { Fragment } from "react";
import Link from "@/components/i18n/link";
import { nearbyStateLinks } from "@/content/registry/state-topics";

/**
 * "Holiday list of nearby states: Punjab, Haryana, Uttarakhand." Under a
 * state page's questions, for a reader with units in more than one state.
 * It is also how a small state's page is reached from more than its hub.
 */
export function NearbyStates({ path }: { path: string }) {
  const near = nearbyStateLinks(path);
  if (!near) return null;
  return (
    <p className="ref-nearby">
      {near.label}:{" "}
      {near.links.map((l, i) => (
        <Fragment key={l.href}>
          {i > 0 && ", "}
          <Link href={l.href} className="wage-inline-link">
            <span className="sr-only">{near.topic} in </span>
            {l.name}
          </Link>
        </Fragment>
      ))}
    </p>
  );
}
