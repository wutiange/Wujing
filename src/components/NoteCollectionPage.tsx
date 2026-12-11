import Link from "next/link";
import { ArticleBreadcrumb } from "@/components/ArticleBreadcrumb";
import { SiteShell } from "@/components/SiteShell";
import { NOTE_COLLECTIONS, type NoteCollection } from "@/lib/markdown";
import { getSidebarNotes } from "@/lib/sidebar";

function formatDisplayDate(date?: string) {
  if (!date) {
    return null;
  }

  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return parsed.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function NoteCollectionPage({ collection }: { collection: NoteCollection }) {
  const notes = getSidebarNotes(collection);
  const title = NOTE_COLLECTIONS[collection];
  const href = `/${collection}`;

  return (
    <SiteShell>
      <div className="page-panel">
        <header className="article-header">
          <ArticleBreadcrumb
            items={[
              { label: "首页", href: "/" },
              { label: title, href },
            ]}
          />
          <h1>{title}</h1>
          <p className="article-desc">共 {notes.length} 篇</p>
        </header>

        {notes.length === 0 ? (
          <p className="empty-hint">暂无文章</p>
        ) : (
          <ul className="list-stack">
            {notes.map((note) => (
              <li key={note.slug}>
                <Link className="list-link" href={`${href}/${note.slug}`}>
                  <h3>{note.title}</h3>
                  {note.description ? <p>{note.description}</p> : null}
                  {note.date ? (
                    <time dateTime={note.date}>{formatDisplayDate(note.date)}</time>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </SiteShell>
  );
}
