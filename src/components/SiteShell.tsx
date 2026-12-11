import { LeftNav } from "@/components/LeftNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSidebarTree } from "@/lib/sidebar";

export function SiteShell({
  children,
  right,
  home = false,
}: {
  children: React.ReactNode;
  right?: React.ReactNode;
  home?: boolean;
}) {
  const navigation = getSidebarTree();

  return (
    <div className={`site-root${home ? " is-home" : ""}`}>
      <div className="site-body">
        <aside className="sidebar sidebar-left">
          <SiteHeader />
          <div className="scroll-pane scroll-pane--nav desktop-only-nav">
            <LeftNav nodes={navigation} />
          </div>
          <details className="mobile-nav">
            <summary>目录</summary>
            <LeftNav nodes={navigation} />
          </details>
        </aside>

        <div className="scroll-pane scroll-pane--content site-center">
          {children}
          <SiteFooter />
        </div>

        {right ? (
          <aside className="scroll-pane scroll-pane--toc sidebar sidebar-right">
            {right}
          </aside>
        ) : null}
      </div>
    </div>
  );
}
