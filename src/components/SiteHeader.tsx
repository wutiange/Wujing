import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <div className="site-header">
      <h1 className="page-title">
        <Link href="/" aria-label={siteConfig.name}>
          <span className="site-wordmark" aria-hidden="true">
            <span>吴</span>
            <span>敬</span>
            <span>悦</span>
          </span>
        </Link>
      </h1>
      <ThemeToggle />
    </div>
  );
}
