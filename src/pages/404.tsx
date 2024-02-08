import Link from "next/link";
import React from "react";
import nav from "@/data/nav.json";

const NotFound = () => (
  <section>
    <h1>
      Looks like you stumbled on a missing tile. Lets take you back{" "}
      <Link href="/">Home</Link>
    </h1>
  </section>
);

export default NotFound;

export const getStaticProps = () => ({
  props: {
    nav,
  },
});
