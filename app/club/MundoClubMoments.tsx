import Image from "next/image";

/** Fascia chiara con due foto sfalsate, che stacca l'apertura dagli eventi. */
export function MundoClubMoments() {
  return (
    <section className="flex items-start justify-between gap-4 bg-[#F2F2F2] px-4 py-16 sm:px-6 lg:px-10 lg:py-[7vw]">
      <div className="relative aspect-[2/3] w-[56%] lg:w-[46%]">
        <Image
          src="/images/mundo-club-20-9-2026-55.jpg"
          alt="Bicchieri Mundo Gin su un tavolo visti dall'alto, a un evento Mundo Club"
          fill
          quality={90}
          sizes="(min-width: 1024px) 46vw, 56vw"
          className="object-cover"
        />
      </div>
      <div className="relative mt-[42vw] aspect-[3/4] w-[38%] lg:mt-[33vw] lg:w-[30%]">
        <Image
          src="/images/tech.jpg"
          alt="Bottiglia di Mundo Gin alzata davanti a un'insegna al neon"
          fill
          quality={90}
          sizes="(min-width: 1024px) 30vw, 38vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
