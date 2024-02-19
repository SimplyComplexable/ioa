import ArrowIcon from "@/icons/arrow";
import PauseIcon from "@/icons/pause";
import { classNames } from "@/utils/classNames";
import Image from "next/image";
import React from "react";

export interface HeroProps {
  __type: "hero";
  slides: Array<{
    image: string;
    title: string;
  }>;
  interval: number;
  autoLoop: boolean;
}

const Hero = ({ slides, interval, autoLoop }: HeroProps) => {
  const ref = React.useRef<HTMLElement>(null);
  const [activeSlide, setActiveSlide] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    const focusInHandler = () => setPaused(true);
    const focusOutHandler = () => setPaused(false);

    el?.addEventListener("focusin", focusInHandler);
    el?.addEventListener("focusout", focusOutHandler);

    return () => {
      el?.removeEventListener("focusin", focusInHandler);
      el?.removeEventListener("focusin", focusOutHandler);
    };
  }, []);
  React.useEffect(() => {
    if (!autoLoop || !slides.length || paused) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveSlide((curr) => (curr === slides.length - 1 ? 0 : curr + 1));
    }, interval);
    return () => window.clearInterval(timer);
  }, [slides.length, autoLoop, paused, interval]);
  return (
    <section
      className="relative w-full h-hero overflow-hidden"
      onFocusCapture={() => setPaused(true)}
      ref={ref}
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={`Showcase of our capabilities`}
    >
      <div>
        <button
          onClick={() => setPaused((curr) => !curr)}
          className="absolute top-4 left-4 z-20 text-white font-bold  p-3 disabled:hidden hover:bg-purple-950 rounded-2xl"
          aria-label="Pause Rotation"
        >
          <span className="w-3 h-3 block rotate-180 mr-px">
            <PauseIcon />
          </span>
        </button>
        <button
          onClick={() =>
            setActiveSlide((curr) =>
              curr === 0 ? slides.length - 1 : curr - 1,
            )
          }
          className="absolute top-1/2 left-4 z-20 text-white font-bold  p-3 disabled:hidden hover:bg-purple-950 rounded-2xl"
          aria-label="Next Slide"
        >
          <span className="w-5 h-5 block rotate-180 mr-px">
            <ArrowIcon />
          </span>
        </button>

        <button
          onClick={() =>
            setActiveSlide((curr) =>
              curr === slides.length - 1 ? 0 : curr + 1,
            )
          }
          className="absolute top-1/2 right-4 z-20 text-white font-bold p-3 disabled:hidden hover:bg-purple-950 rounded-2xl"
          aria-label="Previous Slide"
        >
          <span className="w-5 h-5 block ml-px">
            <ArrowIcon />
          </span>
        </button>
      </div>
      {slides.map(({ image, title }, index) => (
        <div
          role="group"
          aria-roledescription="slide"
          key={index}
          className={classNames(
            "absolute w-full h-full grid place-items-center px-4 transition-transform duration-500",
            index < activeSlide && "-translate-x-full ",
            index > activeSlide && "translate-x-full",
            index === activeSlide && "translate-x-0",
          )}
          aria-labelledby={`slide-${slides[activeSlide].title.replace(" ", "")}`}
        >
          <Image src={image} alt="" fill objectFit="cover" />
          <div
            className={classNames(
              "z-10 transition-transform duration-300",
              index === activeSlide
                ? "translate-y-0  delay-200"
                : "translate-y-1/2 delay-500",
            )}
          >
            <h1
              className="text-center px-8 py-4 relative after:block after:top-1/2 after:absolute after:w-full after:h-1/2 after:bg-purple-900 after:-z-10 after:left-0"
              id={`slide-${title.replace(" ", "")}`}
            >
              {title}
            </h1>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Hero;
