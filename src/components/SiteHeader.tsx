import Link from "next/link";
import { SiteWordmark } from "@/components/SiteWordmark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <div className="site-header">
      <h1 className="page-title">
        <Link href="/" aria-label={siteConfig.name}>
          <SiteWordmark />
        </Link>
      </h1>
      <ThemeToggle />
    </div>
  );
}
