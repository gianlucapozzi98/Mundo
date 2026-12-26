import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { CocktailChapter } from "./CocktailChapter";
import { CocktailHero } from "./CocktailHero";
import { COCKTAILS } from "./cocktails";

export const metadata: Metadata = pageMetadata({
  title: "Cocktail con gin al caffè | Ricette Mundo Gin",
  description:
    "Ricette cocktail con Mundo Gin: Mundo Tonic, Mundo Negroni, Espresso Mundo e Dormo Domani. Ingredienti e dosi per prepararli a casa.",
  path: "/cocktail",
});

const BAR_GALLERY = [
  "/images/negroni-cocktail-evento-mundo-gin.jpg",
  "/images/cock7.jpeg",
  "/images/cock4.jpg",
  "/images/cock5.jpeg",
  "/images/cock6.jpg",
];

const recipesJsonLd = COCKTAILS.map((cocktail) => ({
  "@context": "https://schema.org",
  "@type": "Recipe",
  name: cocktail.name,
  image: absoluteUrl(cocktail.image),
  url: absoluteUrl(`/cocktail#${cocktail.id}`),
  description: `${cocktail.name}: cocktail con Mundo Gin, Italian Coffee Dry Gin.`,
  recipeCategory: "Cocktail",
  recipeYield: "1 cocktail",
  author: { "@type": "Organization", name: cocktail.author },
  recipeIngredient: cocktail.ingredients.map(({ name, amount }) =>
    amount ? `${amount} ${name}` : name,
  ),
}));

export default function CocktailPage() {
  return (
    <div className="bg-mundo-black text-mundo-white">
      <JsonLd data={recipesJsonLd} />
      <CocktailHero />

      <section className="px-4 py-28 text-center sm:px-6 lg:py-44">
        <p className="mx-auto font-futura-500 text-[8.6vw] uppercase leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-7xl">
          <span className="block">Quattro cocktail,</span>{" "}
          <span className="block">quattro storie,</span>{" "}
          <span className="block">una sola bottiglia.</span>
        </p>
        <p className="mx-auto mt-8 max-w-[46ch] font-futura-400 text-lg leading-relaxed text-mundo-white/75 lg:text-xl">
          Ogni cocktail è un momento della notte, dall&apos;aperitivo
          all&apos;ultimo giro di chiacchiere. In ognuno il caffè di Mundo si fa
          sentire in modo diverso.
        </p>
      </section>

      {COCKTAILS.map((cocktail, index) => (
        <CocktailChapter
          key={cocktail.id}
          cocktail={cocktail}
          photoOnRight={index % 2 === 1}
        />
      ))}

      <section
        className="border-t border-mundo-white/25 py-16 lg:py-28"
        aria-labelledby="dietro-al-bancone"
      >
        <h2
          id="dietro-al-bancone"
          className="px-4 font-futura-500 text-4xl font-medium uppercase tracking-[-0.02em] sm:px-6 lg:px-10 lg:text-6xl"
        >
          Dietro al bancone
        </h2>
        {/* Mobile: slider manuale */}
        <div className="scrollbar-hide mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 lg:hidden">
          {BAR_GALLERY.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`Preparazione di un cocktail con Mundo Gin, foto ${index + 1}`}
              loading="lazy"
              className="aspect-[4/5] w-[74vw] max-w-[320px] shrink-0 snap-center rounded-lg object-cover"
            />
          ))}
        </div>
        {/* Desktop: slider automatico infinito */}
        <div className="mt-12 hidden overflow-hidden lg:block">
          <div className="cock-marquee-track">
            {[...BAR_GALLERY, ...BAR_GALLERY].map((src, index) => (
              <img
                key={`${src}-${index}`}
                src={src}
                alt={
                  index < BAR_GALLERY.length
                    ? `Preparazione di un cocktail con Mundo Gin, foto ${index + 1}`
                    : ""
                }
                loading="lazy"
                className="aspect-[4/5] w-[420px] shrink-0 rounded-lg object-cover"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-mundo-white/25 px-4 py-28 text-center sm:px-6 lg:py-40">
        <h2 className="mx-auto max-w-[14ch] font-futura-500 text-[12vw] font-medium uppercase leading-[0.95] tracking-[-0.03em] text-balance lg:text-8xl">
          La prossima storia la versi tu
        </h2>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/shop/mundo-gin"
            className="inline-flex min-h-[48px] items-center rounded-lg bg-mundo-white px-8 font-futura-500 text-mundo-black transition-colors hover:bg-mundo-white/85"
          >
            Acquista Mundo Gin
          </Link>
          <Link
            href="/dove-provarci"
            className="inline-flex min-h-[48px] items-center rounded-lg border border-mundo-white/40 px-8 font-futura-500 transition-colors hover:border-mundo-white"
          >
            Dove provarlo
          </Link>
        </div>
      </section>
    </div>
  );
}
