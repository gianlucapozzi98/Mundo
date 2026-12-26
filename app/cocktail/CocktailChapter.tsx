"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import type { Cocktail } from "./cocktails";

type CocktailChapterProps = { cocktail: Cocktail; photoOnRight: boolean };

export function CocktailChapter({
  cocktail,
  photoOnRight,
}: CocktailChapterProps) {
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
      id={cocktail.id}
      className="border-t border-mundo-white/25 px-4 py-16 sm:px-6 lg:px-10 lg:py-28"
    >
      <div
        className={cn(
          "mx-auto grid max-w-[1500px] items-end lg:grid-cols-12 lg:gap-x-10",
          photoOnRight && "lg:[direction:rtl]",
        )}
      >
        {/* Il titolo entra nella foto: sopra su mobile, di lato su desktop. */}
        <header className="relative z-10 -mb-[9vw] lg:hidden">
          <ChapterTitle cocktail={cocktail} />
        </header>

        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-mundo-white/5 lg:col-span-5 lg:[direction:ltr]">
          <motion.div
            className="absolute inset-0"
            style={reduceMotion ? undefined : { scale: photoScale }}
          >
            <Image
              src={cocktail.image}
              alt={`${cocktail.name}, cocktail con Mundo Gin`}
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </motion.div>
          <div
            className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-black/60 to-transparent lg:hidden"
            aria-hidden
          />
        </div>

        <div className="relative z-10 pt-8 lg:col-span-7 lg:pt-0 lg:[direction:ltr]">
          <header
            className={cn(
              "mb-14 hidden lg:block",
              photoOnRight ? "lg:-mr-[14%] lg:text-right" : "lg:-ml-[14%]",
            )}
          >
            <ChapterTitle cocktail={cocktail} />
          </header>
          <div className="grid gap-9 lg:grid-cols-2 lg:gap-10">
            <div>
              <p className="font-futura-500 text-2xl leading-tight text-balance lg:text-3xl">
                {cocktail.opening}
              </p>
              <p className="mt-4 max-w-[34ch] font-futura-400 text-lg leading-relaxed text-mundo-white/75">
                {cocktail.story}
              </p>
            </div>
            <div>
              <h3 className="font-futura-500 text-xs uppercase tracking-[0.2em] text-mundo-white/65">
                Ingredienti
              </h3>
              <ul className="mt-3 font-futura-400 text-lg">
                {cocktail.ingredients.map(({ name, amount }) => (
                  <li
                    key={name}
                    className="flex justify-between gap-4 border-b border-mundo-white/20 py-2.5"
                  >
                    <span>{name}</span>
                    {amount ? (
                      <span className="shrink-0 tabular-nums text-mundo-white/75">
                        {amount}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
              {cocktail.authorUrl ? (
                <p className="mt-4 font-futura-400 text-base text-mundo-white/75">
                  Ricetta di{" "}
                  <a
                    href={cocktail.authorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-mundo-white underline underline-offset-4"
                  >
                    {cocktail.author}
                  </a>
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function ChapterTitle({ cocktail }: { cocktail: Cocktail }) {
  return (
    <>
      <p className="font-futura-500 text-lg tabular-nums lg:text-2xl">
        {cocktail.time}
      </p>
      <h2 className="mt-2 font-futura-500 text-[16.5vw] font-medium uppercase leading-[0.88] tracking-[-0.03em] lg:text-[8vw]">
        {cocktail.name.split(" ").map((word) => (
          <span key={word} className="block">
            {word}{" "}
          </span>
        ))}
      </h2>
    </>
  );
}
