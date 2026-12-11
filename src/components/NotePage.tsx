import { ArticleBreadcrumb } from "@/components/ArticleBreadcrumb";
import { ArticleToc } from "@/components/ArticleToc";
import { MarkdownContent } from "@/components/MarkdownContent";
import { SiteShell } from "@/components/SiteShell";
import { notFound } from "next/navigation";
import {
  getNoteBySlug,
  getNoteSlugs,
  NOTE_COLLECTIONS,
  type NoteCollection,
} from "@/lib/markdown";

export async function getNoteMetadata(collection: NoteCollection, slug: string) {
  if (!getNoteSlugs(collection).includes(slug)) {
    return { title: "未找到" };
  }

  const note = await getNoteBySlug(collection, slug);

  return {
    title: note.title,
    description: note.description,
  };
}

export async function NotePage({
  collection,
  slug,
}: {
  collection: NoteCollection;
  slug: string;
}) {
  if (!getNoteSlugs(collection).includes(slug)) {
    notFound();
  }

  const note = await getNoteBySlug(collection, slug);
  const href = `/${collection}`;

  return (
    <SiteShell
      right={note.toc.length > 0 ? <ArticleToc items={note.toc} /> : undefined}
    >
      <div className="page-panel">
        <article>
          <header className="article-header">
            <ArticleBreadcrumb
              items={[
                { label: "首页", href: "/" },
                { label: NOTE_COLLECTIONS[collection], href },
                { label: note.title, href: `${href}/${slug}` },
              ]}
            />
            <h1>{note.title}</h1>
            {note.date ? (
              <time dateTime={note.date}>{note.date}</time>
            ) : null}
            {note.description ? (
              <p className="article-desc">{note.description}</p>
            ) : null}
          </header>

          <MarkdownContent html={note.contentHtml} />
        </article>
      </div>
    </SiteShell>
  );
}
