import type { ReactNode } from "react";
import "./page-layout.scss";

type PageLayoutProps = { title: string; children: ReactNode };

export function PageLayout({ title, children }: PageLayoutProps) {
  return (
    <div className="page-layout">
      <div className="page-layout-header">
        <a className="page-back" href="#/">
          ← На главную
        </a>
      </div>
      <main id="main" tabIndex={-1} className="page-layout-content">
        <h1 tabIndex={-1}>{title}</h1>
        {children}
      </main>
    </div>
  );
}
