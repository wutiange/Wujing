import { SiteFooter } from "@/components/SiteFooter";

export function SiteShell({
  children,
  right,
}: {
  children: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <>
      <div className="scroll-pane scroll-pane--content site-center">
        <div className="site-content">{children}</div>
        <SiteFooter />
      </div>
      <aside
        className="scroll-pane scroll-pane--toc sidebar sidebar-right"
        aria-hidden={right ? undefined : true}
      >
        {right}
      </aside>
    </>
  );
}
