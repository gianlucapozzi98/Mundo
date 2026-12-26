"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { COCKTAILS } from "./cocktails";

export function CocktailHero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      ref={ref}
      className="relative flex h-[100svh] min-h-[560px] flex-col justify-end overflow-hidden bg-mundo-black text-mundo-white"
    >
      <motion.div
        className="absolute inset-x-0 -top-[19%] bottom-[19%] md:inset-y-0"
        style={reduceMotion ? undefined : { y: photoY }}
      >
        <Image
          src="/images/Negroni.jpeg"
          alt="Mundo Negroni su un bancone, con la bottiglia di Mundo Gin in penombra"
          fill
          priority
          sizes="100vw"
          className="cocktail-hero-photo object-cover object-[58%_72%] md:object-[50%_68%]"
        />
      </motion.div>
      <div
        className="absolute inset-0 bg-gradient-to-t from-black from-20% via-black/20 via-55% to-black/40 md:from-0% md:via-black/25 md:via-45%"
        aria-hidden
      />

      <div className="relative px-4 pb-8 sm:px-6 lg:px-10 lg:pb-10">
        <h1 className="font-futura-500 font-medium uppercase">
          <span className="mb-4 block text-xs tracking-[0.2em] text-mundo-white/80 sm:text-sm">
            I cocktail con gin al caffè
          </span>
          <span className="block text-[16.5vw] leading-[0.86] tracking-[-0.03em] md:text-[8.6vw] md:whitespace-nowrap">
            Una notte <span className="block md:inline">di Mundo</span>
          </span>
        </h1>
        <nav
          aria-label="I quattro cocktail"
          className="mt-7 grid grid-cols-4 gap-3 border-t border-mundo-white/35 pt-4 lg:mt-9"
        >
          {COCKTAILS.map((cocktail) => (
            <a
              key={cocktail.id}
              href={`#${cocktail.id}`}
              className="group font-futura-500 text-sm tabular-nums md:text-base"
            >
              {cocktail.time}
              <span className="sr-only md:not-sr-only md:ml-3 md:text-mundo-white/65 md:transition-colors md:group-hover:text-mundo-white">
                {cocktail.name}
              </span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
