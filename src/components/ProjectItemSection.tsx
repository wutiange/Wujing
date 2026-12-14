import Link from "next/link";
import {
  CATEGORY_LABELS,
  type ProjectCategory,
  type ProjectItemMeta,
} from "@/lib/markdown";

export function ProjectItemSection({
  companySlug,
  projectSlug,
  category,
  items,
}: {
  companySlug: string;
  projectSlug: string;
  category: ProjectCategory;
  items: ProjectItemMeta[];
}) {
  const label = CATEGORY_LABELS[category];

  return (
    <section id={category} className="project-item-section">
      <h2 className="section-label">{label}</h2>

      {items.length === 0 ? (
        <p className="empty-hint">暂无{label}</p>
      ) : (
        <ul className="list-stack">
          {items.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/companies/${companySlug}/projects/${projectSlug}/${category}/${item.slug}`}
                className="item-row"
              >
                <h3>{item.title}</h3>
                {item.description ? <p className="recent-desc">{item.description}</p> : null}
                {item.date ? (
                  <time className="article-meta" dateTime={item.date}>
                    {item.date}
                  </time>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
