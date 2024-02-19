import Brands, { BrandsProps } from "@/components/Brands";
import DynamicComponent from "@/components/DynamicComponent";
import Hero, { HeroProps } from "@/components/Hero";
import TextSection, { TextSectionProps } from "@/components/TextSection";
import { GetStaticProps } from "next";
import React from "react";
import nav from "@/data/nav.json";
import home from "@/data/home.json";

interface HomeProps {
  sections: Array<HeroProps | BrandsProps | TextSectionProps>;
}

const componentTypes = {
  brands: Brands,
  text: TextSection,
  hero: Hero,
};

export default function Home({ sections }: HomeProps) {
  return (
    <>
      {sections.map((props, index) => (
        <DynamicComponent
          key={index}
          _componentTypes={componentTypes}
          {...props}
        />
      ))}
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: {
      nav,
      sections: home,
    },
  };
};
