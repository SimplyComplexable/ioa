import nav from "@/data/nav.json";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export interface V2Props {}

const __v2 = ({}: V2Props) => (
  <section className="h-screen grid items-end v2">
    <Image src="/images/hero.png" alt="" fill objectFit="cover" />
    <nav className="z-10 absolute top-0 left-0 px-6 grid w-full">
      <div className=" grid md:justify-end w-full max-w-screen-lg">
        <ul className="grid grid-flow-col gap-x-2">
          {/*<li>*/}
          {/*  <Link*/}
          {/*    href="/brands"*/}
          {/*    className="inline-block px-5 py-3 overflow-hidden relative after:block after:inset-0 after:rounded-b-xl after:bg-stone-500 after:absolute after:-z-10 after:-translate-y-full hover:after:translate-y-0 after:transition-transform after:duration-300 hover:after:shadow-lg after:shadow-stone-100"*/}
          {/*  >*/}
          {/*    Brands*/}
          {/*  </Link>*/}
          {/*</li>*/}
          <li>
            <Link
              href="/brands"
              className="inline-block px-2 py-3 overflow-hidden relative after:block after:top-0 after:left-0 after:w-full after:h-1/3 after:bg-stone-700 after:absolute after:-z-10 after:translate-y-2/3 after:opacity-0 hover:after:opacity-100 hover:after:translate-y-[140%] after:transition-all hover:after:duration-300 hover:after:shadow-lg after:shadow-stone-100 after:rounded "
            >
              Brands
            </Link>
          </li>
          <li>
            <Link
              href="/team"
              className="inline-block px-2 py-3 overflow-hidden relative after:block after:top-0 after:left-0 after:w-full after:h-1/3 after:bg-stone-700 after:absolute after:-z-10 after:translate-y-2/3 after:opacity-0 hover:after:opacity-100 hover:after:translate-y-[140%] after:transition-all hover:after:duration-300 hover:after:shadow-lg after:shadow-stone-100 after:rounded "
            >
              Our Team
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="inline-block px-2 py-3 overflow-hidden relative after:block after:top-0 after:left-0 after:w-full after:h-1/3 after:bg-stone-700 after:absolute after:-z-10 after:translate-y-2/3 after:opacity-0 hover:after:opacity-100 hover:after:translate-y-[140%] after:transition-all hover:after:duration-300 hover:after:shadow-lg after:shadow-stone-100 after:rounded bg-blend-difference"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
    <div className="z-10 grid justify-items-center px-4 mb-20 gap-y-4">
      <h1 className="text-center grid">
        <span className="relative before:-z-10 before:block before:absolute before:inset-0 before:bg-gradient-to-b before:from-transparent before:to-transparent before:via-gray-500 before:via-50% before:opacity-50">
          Inside Out
        </span>
        <span className="relative before:-z-10 before:block before:absolute before:inset-0 before:bg-gradient-to-b before:from-transparent before:to-transparent before:via-gray-500 before:via-50% before:opacity-50">
          Architecturals
        </span>
      </h1>
      <p>Create something beautiful</p>
    </div>
  </section>
);

export default __v2;

export const getStaticProps = () => ({
  props: {},
});
