import { classNames } from "@/utils/classNames";
import Image from "next/image";
import React from "react";

export interface BrandsProps {
  __type: "Brand";
  items: Array<{
    image: string;
    title: string;
    text?: string;
  }>;
  aspectRatio?: keyof typeof ratios;
  alignment?: keyof typeof alignments;
}

const ratios = {
  square: "aspect-square",
  video: "aspect-video",
};

const alignments = {
  center: "self-center",
  start: "self-start",
  end: "self-end",
};

const Brands = ({
  items,
  aspectRatio = "video",
  alignment = "start",
}: BrandsProps) => (
  <section
    className={classNames(
      "w-full grid gap-y-4 px-6 sm:px-12",
      aspectRatio === "square" ? " max-w-screen-xl sm:gap-y-0" : "lg:gap-y-0",
    )}
  >
    {items.map(({ image, title, text }, index) => (
      <div
        key={index}
        className={classNames(
          "relative rounded-md overflow-hidden max-w-full h-[70vh]  even:justify-self-end grid px-12 py-10 first:mt-0",
          ratios[aspectRatio],
          aspectRatio === "square" ? "sm:-mt-5" : "lg:-mt-5",
        )}
      >
        <Image
          src={image}
          alt=""
          fill
          objectFit="cover"
          objectPosition="top center"
        />
        <div
          className={classNames(
            "z-10 grid gap-y-4 justify-items-start",
            alignments[alignment],
          )}
        >
          <h3 className="px-8 py-4 relative after:block after:top-1/2 after:absolute after:w-full after:h-1/2 after:bg-purple-600 after:-z-10 after:left-0">
            {title}
          </h3>
          {text && <p className="text-white">{text}</p>}
        </div>
      </div>
    ))}
  </section>
);

export default Brands;
