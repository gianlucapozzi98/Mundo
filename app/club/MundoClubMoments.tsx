import Image from "next/image";

/** Due foto sfalsate che staccano l'apertura dagli eventi. */
export function MundoClubMoments() {
  return (
    <section className="flex items-start justify-between gap-4 bg-black px-4 pb-16 pt-20 sm:px-6 lg:px-10 lg:pb-[7vw] lg:pt-[9vw]">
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
      <div className="relative mt-[42vw] aspect-[2/3] w-[38%] lg:mt-[26vw] lg:w-[30%]">
        <Image
          src="/images/mundo-club-20-9-2026-24.jpg"
          alt="Una ragazza gioca con due lattine di Mundo Beer davanti agli occhi"
          fill
          quality={90}
          sizes="(min-width: 1024px) 30vw, 38vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
