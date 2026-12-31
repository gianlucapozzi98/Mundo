"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Showreel delle serate, tra l'apertura e gli eventi. Parte solo quando è
 * visibile e si allarga scorrendo. Con le animazioni ridotte resta fermo sul
 * primo fotogramma.
 */
export function MundoClubReel() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0.2, 1], [0.72, 1]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#EFF1EE] py-16 md:px-6 lg:px-10 lg:py-[7vw]"
    >
      <motion.div
        style={reducedMotion ? undefined : { scale }}
        className="relative aspect-[4/5] overflow-hidden bg-[url(/images/mundo-club-reel-mobile.jpg)] bg-cover md:aspect-video md:bg-[url(/images/mundo-club-reel.jpg)]"
      >
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          aria-label="Montaggio di foto delle serate Mundo Castle e Trendt Vision"
          // Sborda di 2px: agli arrotondamenti la copertina spunterebbe dai bordi.
          className="absolute -inset-0.5 size-[calc(100%+4px)] max-w-none object-cover"
        >
          <source
            src="/videos/mundo-club-reel.mp4"
            type="video/mp4"
            media="(min-width: 768px)"
          />
          <source src="/videos/mundo-club-reel-mobile.mp4" type="video/mp4" />
        </video>
      </motion.div>
    </section>
  );
}
