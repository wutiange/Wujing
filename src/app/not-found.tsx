import Link from "next/link";
import { DappledScene } from "@/components/DappledScene";
import { LostNoteScene } from "@/components/LostNoteScene";
import { SiteShell } from "@/components/SiteShell";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "页面未找到",
  description: "这页笔记暂时不在书架上。",
};

export default function NotFound() {
  return (
    <SiteShell>
      <section className="not-found-page">
        <DappledScene />

        <div className="not-found-hero">
          <div className="not-found-copy">
            <p className="not-found-index">
              <span>404</span>
              <span>LOST NOTE</span>
            </p>
            <h1>
              这一页，
              <span>走丢了。</span>
            </h1>
            <p className="not-found-lead">
              地址可能少了一个字符，也可能这篇内容已经换了位置。不用原路折返，从下面继续逛就好。
            </p>
          </div>

          <LostNoteScene />
        </div>

        <nav className="not-found-actions" aria-label="404 页面导航">
          <Link className="not-found-action not-found-action-primary" href="/">
            回到首页
            <span aria-hidden="true">→</span>
          </Link>
          <Link className="not-found-action" href="/notes">
            翻翻学习笔记
          </Link>
          <Link className="not-found-action" href="/companies">
            看看工作经历
          </Link>
        </nav>

        <p className="not-found-help">
          如果你是从站内某个链接来到这里的，欢迎到{" "}
          <a href={siteConfig.github} target="_blank" rel="noreferrer">
            GitHub
          </a>{" "}
          告诉我那个入口。
        </p>
      </section>
    </SiteShell>
  );
}
