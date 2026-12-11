"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import type { NavNode } from "@/lib/sidebar";

export function LeftNav({ nodes }: { nodes: NavNode[] }) {
  const pathname = usePathname().replace(/\/$/, "");
  const treeId = useId();
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, {
    open: boolean;
    pathname: string;
  }>>({});

  function renderNode(node: NavNode, depth: number) {
    const path = encodeURI(node.path);
    const active = pathname === path || pathname === node.path;
    const inActiveBranch =
      active || pathname.startsWith(`${path}/`) || pathname.startsWith(`${node.path}/`);
    const hasChildren = Boolean(node.children?.length);
    const preference = expanded[node.path];
    const open = inActiveBranch && preference?.pathname !== pathname
      ? true
      : (preference?.open ?? depth < 2);
    const childrenId = `${treeId}-${path}`;
    const toggle = () =>
      setExpanded((current) => ({
        ...current,
        [node.path]: { open: !open, pathname },
      }));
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
                onNavigate={() => setMobileOpen(false)}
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
    <div
      className="site-navigation"
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileOpen) {
          setMobileOpen(false);
          mobileToggle.current?.focus();
        }
      }}
    >
      <button
        ref={mobileToggle}
        className="mobile-nav-toggle"
        type="button"
        aria-expanded={mobileOpen}
        aria-controls={treeId}
        onClick={() => setMobileOpen((open) => !open)}
      >
        <span className="nav-chevron" aria-hidden="true" />
        目录
      </button>
      <nav
        id={treeId}
        className="left-nav scroll-pane scroll-pane--nav"
        aria-label="知识库目录"
        data-mobile-open={mobileOpen || undefined}
      >
        <ul>{nodes.map((node) => renderNode(node, 0))}</ul>
      </nav>
    </div>
  );
}
