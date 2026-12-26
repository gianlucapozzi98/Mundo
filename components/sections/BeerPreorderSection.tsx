"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { TwoToneTitle } from "@/components/ui/TwoToneTitle";
import {
  MUNDO_BEER_HOME_VIDEO,
  MUNDO_BEER_IMAGE,
  MUNDO_BEER_VARIANTS,
} from "@/lib/mundo-beer-product";

export function BeerPreorderSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const play = () => {
      void video.play().catch(() => {
        /* autoplay blocked until user interaction */
      });
    };

    play();
    video.addEventListener("loadeddata", play);
    return () => video.removeEventListener("loadeddata", play);
  }, []);

  return (
    <section className="relative z-10 w-full overflow-hidden bg-[#F2F2F2] px-4 py-20 text-mundo-black sm:px-6 lg:px-10 lg:py-32">
      <div className="mx-auto grid max-w-[1500px] items-start lg:grid-cols-12 lg:gap-x-10">
        <h2 className="relative z-10 mb-[-15.6vw] font-futura-500 text-[15.6vw] font-medium uppercase leading-none tracking-[-0.03em] lg:hidden">
          <span className="block">Mundo </span>
          <span className="block pl-3 text-mundo-white">Beer</span>
        </h2>

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#1b2636] lg:col-span-5"
        >
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={MUNDO_BEER_IMAGE}
            aria-label="Mundo Beer"
          >
            <source src={MUNDO_BEER_HOME_VIDEO} type="video/mp4" />
          </video>
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#0d1623]/80 to-transparent to-40% lg:bg-gradient-to-l"
            aria-hidden
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 pt-8 lg:col-span-7 lg:pt-[7%]"
        >
          <TwoToneTitle
            lines={["Mundo", "Beer"]}
            photoOnRight={false}
            className="text-[9vw]"
          />
          <p className="font-futura-500 text-2xl leading-tight text-balance lg:text-4xl">
            È finalmente disponibile.
          </p>
          <div className="mt-6 grid gap-9 lg:mt-10 lg:grid-cols-2 lg:gap-10">
            <div className="font-futura-400 text-lg leading-relaxed text-mundo-black/75">
              <p>
                Leggera, rinfrescante e facile da bere, nasce per condividere
                momenti, persone ed esperienze.
              </p>
              <p className="mt-5">
                Scegli il pack che preferisci e scopri il nuovo modo di vivere
                Mundo.
              </p>
            </div>
            <div>
              <h3 className="font-futura-500 text-xs uppercase tracking-[0.2em] text-mundo-black/65">
                I pack
              </h3>
              <ul className="mt-3 font-futura-400 text-lg">
                {MUNDO_BEER_VARIANTS.map(({ id, label, priceDisplay }) => (
                  <li
                    key={id}
                    className="flex justify-between gap-4 border-b border-mundo-black/20 py-2.5"
                  >
                    <span>{label}</span>
                    <span className="tabular-nums text-mundo-black/75">
                      {priceDisplay}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/shop/mundo-beer"
                className="mt-7 inline-flex min-h-[48px] items-center rounded-lg bg-mundo-black px-8 font-futura-500 text-mundo-white transition-colors hover:bg-mundo-black/80"
              >
                Acquista
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
