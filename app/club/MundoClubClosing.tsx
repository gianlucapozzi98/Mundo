import Image from "next/image";

/** Foto più alta dello schermo che separa gli eventi dal footer. */
export function MundoClubClosing() {
  return (
    <section className="relative h-[125svh] min-h-[640px] md:h-[max(115svh,97vw)] overflow-hidden bg-black">
      <Image
        src="/images/mundo-club-dj-lattine.jpg"
        alt="Lattine di Mundo Beer davanti alla console del DJ a un evento Mundo Club"
        fill
        quality={90}
        sizes="(min-aspect-ratio: 1/1) 100vw, 130vh"
        className="object-cover object-[48%_0%]"
      />
    </section>
  );
}
