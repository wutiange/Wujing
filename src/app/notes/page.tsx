import { NoteCollectionPage } from "@/components/NoteCollectionPage";
import { NOTE_COLLECTIONS } from "@/lib/markdown";

export const metadata = {
  title: NOTE_COLLECTIONS.notes,
  description: "全部学习笔记",
};

export default function NotesIndexPage() {
  return <NoteCollectionPage collection="notes" />;
}
