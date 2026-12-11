import { NoteCollectionPage } from "@/components/NoteCollectionPage";
import { NOTE_COLLECTIONS } from "@/lib/markdown";

export const metadata = {
  title: NOTE_COLLECTIONS.thoughts,
  description: "关于自己与日常的思考",
};

export default function ThoughtsIndexPage() {
  return <NoteCollectionPage collection="thoughts" />;
}
