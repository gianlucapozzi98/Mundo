"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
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

/**
 * Titolo desktop a cavallo della foto: nero sul fondo chiaro, bianco sulla foto.
 * È disegnato due volte e ritagliato sul bordo della foto. Il titolo sporge del
 * 14% della colonna (12.28% della propria larghezza) meno i 2.5rem di gap.
 */
function TwoToneTitle({
  lines,
  photoOnRight,
}: {
  lines: string[];
  photoOnRight: boolean;
}) {
  const overPhoto = "calc(12.28% - 2.5rem)";
  const offPhoto = "calc(87.72% + 2.5rem)";
  const clip = (inset: string, fromPhotoSide: boolean) =>
    fromPhotoSide === photoOnRight
      ? `inset(-10% ${inset} -10% -10%)`
      : `inset(-10% -10% -10% ${inset})`;
  const text = lines.map((line) => (
    <span key={line} className="block">
      {line}{" "}
    </span>
  ));

  return (
    <div
      className={cn(
        "relative z-10 mb-14 hidden font-futura-500 text-[6.4vw] font-medium uppercase leading-[0.9] tracking-[-0.03em] lg:block",
        photoOnRight ? "-mr-[14%] text-right" : "-ml-[14%]",
      )}
    >
      <h2 style={{ clipPath: clip(overPhoto, true) }}>{text}</h2>
      <div
        className="absolute inset-0 text-mundo-white"
        style={{ clipPath: clip(offPhoto, false) }}
        aria-hidden
      >
        {text}
      </div>
    </div>
  );
}
