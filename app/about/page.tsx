import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { AboutChapterSection } from "./AboutChapterSection";
import { AboutHero } from "./AboutHero";
import { ABOUT_CHAPTERS } from "./chapters";

export const metadata: Metadata = pageMetadata({
  title: "Il Gin | Italian Coffee Dry Gin Mundo",
  description:
    "Mundo è un London Dry gin italiano distillato con caffè specialty. Storia, botaniche e processo produttivo.",
  path: "/about",
});

const BOTANICALS = [
  { name: "Ginepro", image: "/images/mundo-gin-ginepro.png" },
  { name: "Caffè", image: "/images/Caffe.png" },
  { name: "Cardamomo", image: "/images/Cardamomo.png" },
  { name: "Scorza d'arancia", image: "/images/scorza-arancia.png" },
  { name: "Coriandolo", image: "/images/Coriandolo.png" },
  { name: "Rosmarino", image: "/images/Rosmarino.png" },
  { name: "Liquirizia", image: "/images/Liquirizia.png" },
  { name: "Cannella", image: "/images/Cannella.png" },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F2F2F2] text-mundo-black">
      <AboutHero />

      <section className="px-4 py-28 text-center sm:px-6 lg:py-44">
        <p className="mx-auto font-futura-500 text-[8.6vw] uppercase leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-7xl">
          <span className="block">Una distilleria,</span>{" "}
          <span className="block">una torrefazione,</span>{" "}
          <span className="block">una sola bottiglia.</span>
        </p>
        <p className="mx-auto mt-8 max-w-[46ch] font-futura-400 text-lg leading-relaxed text-mundo-black/75 lg:text-xl">
          Mundo nasce tra le valli bergamasche e Milano: un London Dry gin
          distillato in piccoli lotti insieme a caffè specialty.
        </p>
      </section>

      {ABOUT_CHAPTERS.map((chapter, index) => (
        <AboutChapterSection
          key={chapter.id}
          chapter={chapter}
          photoOnRight={index % 2 === 1}
        />
      ))}

      <section
        id="botaniche"
        className="border-t border-mundo-black/20 py-16 lg:py-28"
        aria-labelledby="titolo-botaniche"
      >
        <h2
          id="titolo-botaniche"
          className="px-4 font-futura-500 text-4xl font-medium uppercase tracking-[-0.02em] sm:px-6 lg:px-10 lg:text-6xl"
        >
          Le botaniche
        </h2>
        {/* Mobile: slider manuale */}
        <div className="scrollbar-hide mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:px-6 lg:hidden">
          {BOTANICALS.map((botanical) => (
            <BotanicalCard key={botanical.name} {...botanical} />
          ))}
        </div>
        {/* Desktop: slider automatico infinito */}
        <div className="mt-12 hidden overflow-hidden lg:block">
          <div className="cock-marquee-track">
            {[...BOTANICALS, ...BOTANICALS].map((botanical, index) => (
              <BotanicalCard
                key={`${botanical.name}-${index}`}
                {...botanical}
                isDuplicate={index >= BOTANICALS.length}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-mundo-black/20 px-4 py-28 text-center sm:px-6 lg:py-40">
        <h2 className="mx-auto max-w-[14ch] font-futura-500 text-[12vw] font-medium uppercase leading-[0.95] tracking-[-0.03em] text-balance lg:text-8xl">
          Il resto si capisce al primo sorso
        </h2>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/shop/mundo-gin"
            className="inline-flex min-h-[48px] items-center rounded-lg bg-mundo-black px-8 font-futura-500 text-mundo-white transition-colors hover:bg-mundo-black/80"
          >
            Acquista Mundo Gin
          </Link>
          <Link
            href="/cocktail"
            className="inline-flex min-h-[48px] items-center rounded-lg border border-mundo-black/40 px-8 font-futura-500 transition-colors hover:border-mundo-black"
          >
            Scopri i cocktail
          </Link>
        </div>
      </section>
    </div>
  );
}

type BotanicalCardProps = {
  name: string;
  image: string;
  isDuplicate?: boolean;
};

function BotanicalCard({ name, image, isDuplicate }: BotanicalCardProps) {
  return (
    <figure
      className="w-[52vw] max-w-[260px] shrink-0 snap-center lg:w-[280px] lg:max-w-none"
      aria-hidden={isDuplicate}
    >
      <Image
        src={image}
        alt=""
        width={280}
        height={350}
        className="aspect-[4/5] w-full rounded-lg object-cover"
      />
      <figcaption className="mt-3 font-futura-500 text-xl">{name}</figcaption>
    </figure>
  );
}
