"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const HERO_LINKS = [
  { href: "#storia", label: "La nostra storia" },
  { href: "#distillazione", label: "La distillazione" },
  { href: "#caffe", label: "Il caffè" },
  { href: "#botaniche", label: "Le botaniche" },
];

export function AboutHero() {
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
      className="relative flex h-[100svh] min-h-[560px] flex-col justify-end overflow-hidden bg-[#2b1a10] text-mundo-white"
    >
      <motion.div
        className="absolute inset-0"
        style={reduceMotion ? undefined : { y: photoY }}
      >
        <Image
          src="/images/tostatura-caffe-mundo-gin.jpg"
          alt="Tostatura del caffè per Mundo Gin"
          fill
          priority
          sizes="100vw"
          className="cocktail-hero-photo object-cover object-[50%_50%] md:object-[50%_58%]"
        />
      </motion.div>
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#2b1a10] via-[#2b1a10]/45 via-45% to-transparent"
        aria-hidden
      />

      <div className="relative px-4 pb-8 sm:px-6 lg:px-10 lg:pb-10">
        <h1 className="font-futura-500 font-medium uppercase">
          <span className="mb-4 block text-xs tracking-[0.2em] text-mundo-white/85 sm:text-sm">
            Mundo, il gin italiano al caffè
          </span>
          <span className="block text-[16.5vw] leading-[0.86] tracking-[-0.03em] md:text-[8.6vw] md:whitespace-nowrap">
            Nato <span className="block md:inline">dal caffè</span>
          </span>
        </h1>
        <nav
          aria-label="La storia di Mundo"
          className="mt-7 grid grid-cols-2 gap-x-3 border-t border-mundo-white/35 pt-2 md:grid-cols-4 md:pt-3 lg:mt-9"
        >
          {HERO_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="py-2 font-futura-500 text-base text-mundo-white/85 transition-colors hover:text-mundo-white"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
