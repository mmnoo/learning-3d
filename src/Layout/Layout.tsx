import type { ReactNode } from "react";
import componentStyles from "./Layout.module.css";

type LayoutProps = {
  sidebar: ReactNode;
  children: ReactNode;
};

export const Layout = ({ sidebar, children }: LayoutProps) => {
  return (
    <div className={componentStyles.layout}>
      <aside className={componentStyles.sidebar}>{sidebar}</aside>
      <main className={componentStyles.main}>{children}</main>
    </div>
  );
};
