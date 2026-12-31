"use client";

import Image from "next/image";
import { motion } from "motion/react";

/** Foto più alta dello schermo: il titolo apre, la frase arriva scorrendo. */
export function MundoClubHero() {
  return (
    <section className="relative h-[135svh] min-h-[760px] overflow-hidden bg-black text-mundo-white md:h-[max(150svh,120vw)]">
      <Image
        src="/images/mundo-club-brindisi.jpg"
        alt="Brindisi a un evento Mundo Club con bicchieri Mundo Gin e una lattina di Mundo Beer"
        fill
        priority
        quality={90}
        sizes="(min-width: 768px) 100vw, 200vw"
        className="cocktail-hero-photo object-cover object-[42%_50%] md:object-[50%_35%]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent via-35% to-black/60"
        aria-hidden
      />

      <div className="relative flex h-full flex-col justify-between px-4 pb-14 pt-24 text-center font-futura-500 font-medium uppercase tracking-[-0.03em] sm:px-6 lg:px-10 lg:pb-24 lg:pt-28">
        <h1 className="text-[23vw] leading-[0.86] md:text-[12.8vw] md:whitespace-nowrap">
          Mundo <span className="block md:inline">Club</span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="text-[11.5vw] leading-[0.92] md:text-[6.8vw]"
        >
          <span className="block text-balance">More than a drink. </span>
          <span className="block text-balance">A world to belong to.</span>
        </motion.p>
      </div>
    </section>
  );
}
