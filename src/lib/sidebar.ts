import fs from "fs";
import path from "path";
import { tenureSortKey } from "@/lib/dates";
import {
  CATEGORY_LABELS,
  getAllCompanies,
  getAllNotes,
  getAllProjectItems,
  getAllProjects,
  NOTE_COLLECTIONS,
  type NoteCollection,
} from "@/lib/markdown";

export interface NavNode {
  title: string;
  path: string;
  group?: boolean;
  children?: NavNode[];
}

function getFileCreatedDate(fullPath: string): string | undefined {
  try {
    const stats = fs.statSync(fullPath);
    const created = stats.birthtimeMs > 0 ? stats.birthtime : stats.mtime;
    return created.toISOString().slice(0, 10);
  } catch {
    return undefined;
  }
}

export function getSidebarNotes(collection: NoteCollection) {
  const directory = path.join(process.cwd(), "content", collection);

  return getAllNotes(collection)
    .map((note) => ({
      ...note,
      date: note.date || getFileCreatedDate(path.join(directory, `${note.slug}.md`)),
    }))
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}

export function getSidebarCompanies() {
  return getAllCompanies().sort(
    (a, b) => tenureSortKey(b.end, b.start) - tenureSortKey(a.end, a.start),
  );
}

function noteCollectionNode(collection: NoteCollection): NavNode {
  const path = `/${collection}`;
  return {
    title: NOTE_COLLECTIONS[collection],
    path,
    children: getSidebarNotes(collection).map(({ slug, title }) => ({
      title,
      path: `${path}/${slug}`,
    })),
  };
}

function companyNode({ slug, title }: { slug: string; title: string }): NavNode {
  const path = `/companies/${slug}`;
  const children = getAllProjects(slug).map((project) => {
    const projectPath = `${path}/projects/${project.slug}`;
    const groups: NavNode[] = [];

    for (const category of ["problems", "features"] as const) {
      const items = getAllProjectItems(slug, project.slug, category);
      if (items.length === 0) continue;

      const categoryPath = `${projectPath}/${category}`;
      groups.push({
        title: CATEGORY_LABELS[category],
        path: categoryPath,
        group: true,
        children: items.map(({ slug, title }) => ({
          title,
          path: `${categoryPath}/${slug}`,
        })),
      });
    }

    return { title: project.title, path: projectPath, children: groups };
  });

  return { title, path, children };
}

export function getSidebarTree(): NavNode[] {
  return [
    noteCollectionNode("notes"),
    {
      title: "工作经历",
      path: "/companies",
      children: getSidebarCompanies().map(companyNode),
    },
    noteCollectionNode("thoughts"),
  ];
}
