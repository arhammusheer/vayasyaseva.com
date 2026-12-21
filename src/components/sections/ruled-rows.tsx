import Link from "@/components/i18n/link";
import { topicParts } from "@/content/reference-links";

/**
 * Ruled rows: a title and one line each, all visible. Topic names in a
 * title (EPF, ESIC, Professional Tax, Labour Welfare Fund) link to their
 * reference pages where `topics` is set.
 */
export function RuledRows({ items, topics = false }: { items: { title: string; text: string }[]; topics?: boolean }) {
  return (
    <ul className="jobs-work">
      {items.map((r) => (
        <li key={r.title}>
          <h3>
            {topics
              ? topicParts(r.title).map((part, i) =>
                  part.href ? (
                    <Link key={i} href={part.href} className="dues-name-link">
                      {part.text}
                    </Link>
                  ) : (
                    part.text
                  ),
                )
              : r.title}
          </h3>
          <p>{r.text}</p>
        </li>
      ))}
    </ul>
  );
}
