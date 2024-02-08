import Image from "next/image";
import React from "react";

export interface HeroProps {
  __type: "hero";
  image: string;
  title: string;
}

const Hero = ({ image, title }: HeroProps) => (
  <section className="relative w-full h-hero grid place-items-center px-4">
    <Image src={image} alt="" fill objectFit="cover" />
    <div className="z-10">
      <h1 className="text-center px-8 py-4 relative after:block after:top-1/2 after:absolute after:w-full after:h-1/2 after:bg-purple-900 after:-z-10 after:left-0">
        {title}
      </h1>
    </div>
  </section>
);

export default Hero;
