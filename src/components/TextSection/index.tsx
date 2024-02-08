import React from "react";

export interface TextSectionProps {
  __type: "text";
  title: string;
  content: Array<string>;
  address: boolean;
}

const TextSection = ({ title, content, address }: TextSectionProps) => (
  <section className="relative max-w-screen-lg px-4 pt-20 md:pt-28 pb-14 md:pb-20 w-full before:h-6 before:top-24 md:before:top-34 md:before:h-12 before:w-full before:bg-purple-100 before:block before:absolute before:-z-10 before:right-1/2 ">
    <h2 className="mb-4 md:mb-8" id={title.toLowerCase().replace(" ", "-")}>
      {title}
    </h2>
    <div className="max-w-3xl">
      {content.map((item, index) => (
        <p key={index} className="px-6 sm:px-12 pb-4 last-of-type:pb-0">
          {item}
        </p>
      ))}
      {address && (
        <div className="flex gap-x-4 px-12">
          <a href="https://maps.app.goo.gl/ctxT9KSn7mcgByFP9">Google Maps</a>
          <a href="https://maps.apple.com/?address=3412%20S%20300%20W,%20Suite%20A,%20Salt%20Lake%20City,%20UT%2084115,%20United%20States&auid=5535646742965963152&ll=40.697254,-111.900215&lsp=9902&q=Inside%20Out%20Architecturals">
            Apple Maps
          </a>
        </div>
      )}
    </div>
  </section>
);

export default TextSection;
