"use client";

import Image from "next/image";
import { motion } from "motion/react";

/**
 * Foto più alta dello schermo, con la frase che arriva scorrendo. Su mobile il
 * titolo sta in alto, sulla fascia scura della foto. Da tablet in su sta in fondo
 * alla prima schermata e il riquadro della foto sporge sopra la sezione, per
 * tagliare quella fascia (24% della foto).
 */
export function MundoClubHero() {
  return (
    <section className="relative h-[135svh] min-h-[760px] overflow-hidden bg-black text-mundo-white md:h-[max(140svh,112vw)]">
      <div className="absolute inset-x-0 bottom-0 top-0 md:top-[-31.6%]">
        <Image
          src="/images/mundo-club-brindisi.jpg"
          alt="Brindisi a un evento Mundo Club con bicchieri Mundo Gin e una lattina di Mundo Beer"
          fill
          priority
          quality={90}
          sizes="(min-width: 768px) 100vw, 200vw"
          className="cocktail-hero-photo object-cover object-[42%_50%] md:object-center"
        />
      </div>
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/55 md:from-black/30 via-transparent via-20% to-black/60"
        aria-hidden
      />

      <div className="relative flex h-full flex-col justify-between px-4 pb-14 text-center font-futura-500 font-medium uppercase tracking-[-0.03em] sm:px-6 lg:px-10 lg:pb-24">
        <div className="flex shrink-0 justify-center pt-24 md:h-[100svh] md:items-end md:pb-6 md:pt-0 lg:pb-8">
          <h1 className="text-[23vw] leading-[0.86] md:text-[12.8vw] md:whitespace-nowrap">
            Mundo <span className="block md:inline">Club</span>
          </h1>
        </div>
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
