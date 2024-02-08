import { classNames } from "@/utils/classNames";
import {
  Roboto,
  Roboto_Condensed,
  Roboto_Mono,
  Roboto_Serif,
  Roboto_Slab,
} from "next/font/google";
import React from "react";
import Nav, { NavProps } from "./Nav";

export interface LayoutProps {
  children: React.ReactNode;
  nav: NavProps;
}

const font = Roboto({ subsets: ["latin"], weight: ["300", "500", "700"] });
const Layout = ({ nav, children }: LayoutProps) => (
  <div className={classNames(font.className)}>
    <Nav {...nav} />
    <main className="grid justify-items-center">{children}</main>
  </div>
);

export default Layout;
