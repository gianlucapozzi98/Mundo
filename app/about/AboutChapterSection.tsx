"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { TwoToneTitle } from "@/components/ui/TwoToneTitle";
import { cn } from "@/lib/utils";
import type { AboutChapter } from "./chapters";

type AboutChapterSectionProps = {
  chapter: AboutChapter;
  photoOnRight: boolean;
};

export function AboutChapterSection({
  chapter,
  photoOnRight,
}: AboutChapterSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const photoScale = useTransform(scrollYProgress, [0, 0.55], [1.18, 1]);

  return (
    <article
      ref={ref}
      id={chapter.id}
      className="border-t border-mundo-black/20 px-4 py-16 sm:px-6 lg:px-10 lg:py-28"
    >
      <div
        className={cn(
          "mx-auto grid max-w-[1500px] items-start lg:grid-cols-12 lg:gap-x-10",
          photoOnRight && "lg:[direction:rtl]",
        )}
      >
        <h2 className="relative z-10 mb-[-11.6vw] font-futura-500 text-[11.4vw] font-medium uppercase leading-none tracking-[-0.03em] lg:hidden">
          {chapter.titleLines.map((line, index) => (
            <span
              key={line}
              className={cn(
                "block",
                index === chapter.titleLines.length - 1 &&
                  "pl-3 text-mundo-white",
              )}
            >
              {line}{" "}
            </span>
          ))}
        </h2>

        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-mundo-black/5 lg:col-span-5 lg:[direction:ltr]">
          <motion.div
            className="absolute inset-0"
            style={reduceMotion ? undefined : { scale: photoScale }}
          >
            <Image
              src={chapter.image}
              alt={chapter.alt}
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className={cn("object-cover", chapter.imagePosition)}
            />
          </motion.div>
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-b from-black/60 to-transparent to-35%",
              photoOnRight ? "lg:bg-gradient-to-r" : "lg:bg-gradient-to-l",
            )}
            aria-hidden
          />
        </div>

        <div className="pt-8 lg:col-span-7 lg:pt-[7%] lg:[direction:ltr]">
          <TwoToneTitle
            lines={chapter.titleLines}
            photoOnRight={photoOnRight}
            className="text-[6.4vw]"
          />
          <p className="font-futura-500 text-2xl leading-tight text-balance lg:max-w-[26ch] lg:text-4xl">
            {chapter.opening}
          </p>
          <div className="mt-6 grid gap-5 font-futura-400 text-lg leading-relaxed text-mundo-black/75 lg:mt-10 lg:grid-cols-2 lg:gap-10">
            {chapter.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
