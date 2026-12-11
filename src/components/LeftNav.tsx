"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import type { NavNode } from "@/lib/sidebar";

export function LeftNav({ nodes }: { nodes: NavNode[] }) {
  const pathname = usePathname().replace(/\/$/, "");

  return <NavigationTree key={pathname} nodes={nodes} pathname={pathname} />;
}

function NavigationTree({ nodes, pathname }: { nodes: NavNode[]; pathname: string }) {
  const treeId = useId();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  function renderNode(node: NavNode, depth: number) {
    const path = encodeURI(node.path);
    const active = pathname === path || pathname === node.path;
    const inActiveBranch =
      active || pathname.startsWith(`${path}/`) || pathname.startsWith(`${node.path}/`);
    const hasChildren = Boolean(node.children?.length);
    const open = expanded[node.path] ?? (depth === 0 || inActiveBranch);
    const childrenId = `${treeId}-${path}`;
    const toggle = () =>
      setExpanded((current) => ({ ...current, [node.path]: !open }));
    const icon = (
      <span
        className={`nav-icon nav-icon--${node.children ? "folder" : "page"}`}
        aria-hidden="true"
      />
    );
    const label = (
      <>
        {icon}
        <span className="nav-label" title={node.title}>{node.title}</span>
      </>
    );

    return (
      <li key={node.path}>
        <div
          className="nav-row"
          data-current={active || undefined}
          style={{ paddingInlineStart: 4 + depth * 16 }}
        >
          {node.group ? (
            <button
              className="nav-entry nav-entry--group"
              type="button"
              onClick={toggle}
              aria-expanded={open}
              aria-controls={childrenId}
            >
              <span className="nav-chevron" aria-hidden="true" />
              {label}
            </button>
          ) : (
            <>
              {hasChildren ? (
                <button
                  className="nav-disclosure"
                  type="button"
                  onClick={toggle}
                  aria-label={node.title}
                  aria-expanded={open}
                  aria-controls={childrenId}
                >
                  <span className="nav-chevron" aria-hidden="true" />
                </button>
              ) : (
                <span className="nav-disclosure" aria-hidden="true" />
              )}
              <Link
                className="nav-entry"
                href={node.path}
                aria-current={active ? "page" : undefined}
                prefetch={false}
              >
                {label}
              </Link>
            </>
          )}
        </div>
        {hasChildren ? (
          <ul id={childrenId} hidden={!open}>
            {node.children?.map((child) => renderNode(child, depth + 1))}
          </ul>
        ) : null}
      </li>
    );
  }

  return (
    <nav className="left-nav" aria-label="知识库目录">
      <ul>{nodes.map((node) => renderNode(node, 0))}</ul>
    </nav>
  );
}
