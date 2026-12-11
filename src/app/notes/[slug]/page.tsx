import { getNoteMetadata, NotePage } from "@/components/NotePage";
import { getNoteSlugs } from "@/lib/markdown";
import { withStaticExportFallback } from "@/lib/static-params";

export function generateStaticParams() {
  return withStaticExportFallback(getNoteSlugs("notes").map((slug) => ({ slug })));
}

export async function generateMetadata({ params }: PageProps<"/notes/[slug]">) {
  const { slug } = await params;
  return getNoteMetadata("notes", slug);
}

export default async function Page({ params }: PageProps<"/notes/[slug]">) {
  const { slug } = await params;
  return <NotePage collection="notes" slug={slug} />;
}
