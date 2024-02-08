import nav from "@/data/nav.json";
import React from "react";

const Error = () => (
  <section>
    <h1>Sorry Something went wrong. Please try again later.</h1>
  </section>
);

export default Error;

export const getStaticProps = () => ({
  props: {
    nav,
  },
});
