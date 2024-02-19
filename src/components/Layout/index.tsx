import Footer from "@/components/Layout/Footer";
import { classNames } from "@/utils/classNames";
import { Roboto, Italiana } from "next/font/google";
import React from "react";
import Nav, { NavProps } from "./Nav";

export interface LayoutProps {
  children: React.ReactNode;
  nav: NavProps;
}

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "500", "700"],
  variable: "--font-roboto",
});
const italiana = Italiana({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-italiana",
});
const Layout = ({ nav, children }: LayoutProps) => (
  <div className={classNames(roboto.variable, italiana.variable)}>
    {nav && <Nav {...nav} />}
    <main className="grid justify-items-center">{children}</main>
    <Footer />
  </div>
);

export default Layout;
