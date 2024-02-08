import Image from "next/image";
import Link from "next/link";
import React from "react";

export interface NavItem {
  label: string;
  link: string;
}
export interface NavProps {
  items: Array<NavItem>;
}

const Nav = ({ items }: NavProps) => (
  <nav className="px-6 py-8 bg-white">
    <div className="mx-auto max-w-screen-lg grid grid-flow-col justify-between items-center">
      <Link href="/#hero">
        <Image src="/images/logo.jpeg" alt="logo" width="100" height="150" />
      </Link>
      <ul className="grid grid-flow-col gap-x-4">
        {items.map(({ label, link }) => (
          <li key={label}>
            <a href={link}>{label}</a>
          </li>
        ))}
      </ul>
    </div>
  </nav>
);

export default Nav;
