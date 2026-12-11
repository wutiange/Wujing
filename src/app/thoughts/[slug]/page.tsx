import { getNoteMetadata, NotePage } from "@/components/NotePage";
import { getNoteSlugs } from "@/lib/markdown";
import { withStaticExportFallback } from "@/lib/static-params";

export function generateStaticParams() {
  return withStaticExportFallback(getNoteSlugs("thoughts").map((slug) => ({ slug })));
}

export async function generateMetadata({ params }: PageProps<"/thoughts/[slug]">) {
  const { slug } = await params;
  return getNoteMetadata("thoughts", slug);
}

export default async function Page({ params }: PageProps<"/thoughts/[slug]">) {
  const { slug } = await params;
  return <NotePage collection="thoughts" slug={slug} />;
}
