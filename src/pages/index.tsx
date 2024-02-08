import Brands, { BrandsProps } from "@/components/Brands";
import DynamicComponent from "@/components/DynamicComponent";
import Hero, { HeroProps } from "@/components/Hero";
import TextSection, { TextSectionProps } from "@/components/TextSection";
import { GetStaticProps } from "next";
import React from "react";
import nav from "@/data/nav.json";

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
      <section className="bg-purple-100 w-full mt-24">
        <div className="max-w-screen-lg mx-auto py-12 md:py-20 w-full px-4">
          <h2 className="mb-4" id="contact-us">
            Contact Us
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="px-12">
              To hear more about our vast collection give us a call at{" "}
              <a href="tel:8014873274">(801) 487-3274</a> or come see for
              yourself at our store front located at
            </p>
            <p className="px-12 mt-2 mb-4 text-center">
              3410 S 300 W, South Salt Lake, UT 84115
            </p>
            <div className="grid grid-flow-col gap-x-4 px-12 justify-center">
              <a href="https://maps.app.goo.gl/ctxT9KSn7mcgByFP9">
                Google Maps
              </a>
              <a href="https://maps.apple.com/?address=3412%20S%20300%20W,%20Suite%20A,%20Salt%20Lake%20City,%20UT%2084115,%20United%20States&auid=5535646742965963152&ll=40.697254,-111.900215&lsp=9902&q=Inside%20Out%20Architecturals">
                Apple Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: {
      nav,
      sections: [
        { __type: "hero", image: "/images/hero.png", title: "Pure Aesthetic" },
        {
          __type: "text",
          title: "Our Brands",
          content: [
            "Inside Out Architecturals is Utah’s premier decorative tile showroom. Where the function of tile isn’t compromised by an aesthetic that meets your needs, your style.",
            "We source only the highest quality brands with the most stunning and unique designs.",
          ],
        },
        {
          __type: "brands",
          items: [
            {
              title: "First",
              image: "/images/brands/first.png",
            },
            {
              title: "Second",
              image: "/images/brands/third.png",
            },
            {
              title: "Third",
              image: "/images/brands/second.png",
            },
          ],
        },
        {
          __type: "text",
          title: "Our Team",
          content: [
            "We're are a woman-owned small-business founded in 2010. We pride ourselves on building a close relationship with our clients that allows us to create beautiful tile creations together.",
          ],
        },
        {
          __type: "brands",
          aspectRatio: "square",
          alignment: "end",
          items: [
            {
              title: "Leah",
              image: "/images/team/leah.png",
              text: "Xiphiass sunt liberis de bassus tumultumque. Vae, domesticus abactus!",
            },
            {
              title: "Anna",
              image: "/images/team/leah.png",
              text: "Xiphiass sunt liberis de bassus tumultumque. Vae, domesticus abactus!",
            },
            {
              title: "Shelby",
              image: "/images/team/leah.png",
              text: "Xiphiass sunt liberis de bassus tumultumque. Vae, domesticus abactus!",
            },
          ],
        },
      ],
    },
  };
};
