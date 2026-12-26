"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

export function StorySection() {
  return (
    <section className="relative z-10 w-full overflow-hidden bg-mundo-black px-4 py-20 text-mundo-white sm:px-6 lg:px-10 lg:py-32">
      <div className="mx-auto grid max-w-[1500px] items-start lg:grid-cols-12 lg:gap-x-10">
        <h2 className="relative z-10 mb-[-14vw] font-futura-500 text-[14vw] font-medium uppercase leading-none tracking-[-0.03em] lg:hidden">
          <span className="block">Il gin che </span>
          <span className="block">racconta </span>
          <span className="block pl-3">il mondo</span>
        </h2>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/5] overflow-hidden rounded-lg lg:order-2 lg:col-span-5"
        >
          <Image
            src="/images/mundo-gin-sabbia.webp"
            alt="Bottiglia di Mundo Gin sulla sabbia"
            fill
            quality={90}
            sizes="(min-width: 1600px) 640px, (min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#2b1a10]/75 to-transparent to-35% lg:bg-gradient-to-r"
            aria-hidden
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 pt-8 lg:order-1 lg:col-span-7 lg:pt-[7%]"
        >
          <h2 className="mb-14 -mr-[14%] hidden text-right font-futura-500 text-[7.6vw] font-medium uppercase leading-[0.9] tracking-[-0.03em] lg:block">
            <span className="block">Il gin che </span>
            <span className="block">racconta </span>
            <span className="block">il mondo</span>
          </h2>
          <div className="grid gap-5 font-futura-400 text-lg leading-relaxed text-mundo-white/75 lg:grid-cols-2 lg:gap-10">
            <p>
              Un gin contemporaneo, autentico, capace di distinguersi al palato
              e alla vista. Mundo vuole raccontare una storia attraverso ogni
              sorso e portare le persone a scoprire nuovi mondi, uno spirito
              alla volta.
            </p>
            <p>
              Ogni bottiglia racchiude un viaggio sensoriale che attraversa
              culture e sapori lontani. Dal caffè alle note botaniche, ogni
              sorso è un invito ad esplorare nuovi orizzonti.
            </p>
          </div>
          <div className="mt-9 flex flex-col items-start gap-6 border-t border-mundo-white/25 pt-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <Link
              href="/shop"
              className="inline-flex min-h-[48px] shrink-0 items-center rounded-lg bg-mundo-white px-8 font-futura-500 text-mundo-black transition-colors hover:bg-mundo-white/85"
            >
              Vai allo shop
            </Link>
            <p className="font-futura-400 text-base tracking-wide text-mundo-white/75">
              Il nostro gin / 45°29&apos; 14.32&apos;&apos; N – 9° 38&apos;
              52.93&apos;&apos; W / la tua avventura
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
