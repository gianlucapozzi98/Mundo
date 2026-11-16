import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { GiftQuoteForm } from "@/components/sections/GiftQuoteForm";
import { GIFT_PAGE_PATH } from "@/lib/regali-aziendali";
import { absoluteUrl, pageMetadata, SITE_URL } from "@/lib/seo";

const TITLE = "Confezioni regalo gin per aziende e Natale | Mundo Gin";
const DESCRIPTION =
  "Confezioni regalo gin per aziende e negozi: tubo regalo, box con Mundo Gin, birre e toniche. Regali di Natale e su misura, preventivo gratuito.";
const HERO_IMAGE = "/images/bottiglie-mundo-gin-al-caffe.JPG";

export const metadata: Metadata = {
  ...pageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: GIFT_PAGE_PATH,
    image: {
      url: "/images/bottiglia-mundo-gin- caffe-pack.png",
      alt: "Confezione regalo Mundo Gin: bottiglia con tubo regalo",
    },
  }),
  keywords: [
    "confezioni regalo gin",
    "regali aziendali gin",
    "regali aziendali Natale",
    "confezione regalo gin e tonica",
    "box regalo gin",
    "gin regalo aziende",
    "strenne natalizie aziendali",
    "gin italiano regalo",
  ],
};

const PACKAGES = [
  {
    name: "Tubo regalo Mundo Gin",
    image: "/images/bottiglia-mundo-gin- caffe-pack.png",
    imageAlt: "Bottiglia di Mundo Gin 70 cl con il tubo regalo grafico",
    imageClass: "object-contain p-6 bg-white",
    text: "La bottiglia da 70 cl di Mundo Gin nel suo tubo regalo grafico in bianco e nero. Elegante, compatto e pronto da consegnare: la scelta più semplice per un regalo che si fa notare.",
    idealFor: "Clienti, partner, omaggi singoli",
  },
  {
    name: "Box Gin & Tonic",
    image: "/images/gin tonic.png",
    imageAlt: "Mundo Tonic: gin tonic con Mundo Gin e ghiaccio",
    imageClass: "object-cover",
    text: "Mundo Gin insieme a una selezione di acque toniche: tutto il necessario per preparare a casa un Mundo Tonic perfetto. Il regalo più completo per chi ama i cocktail.",
    idealFor: "Natale, regali premium, team building",
  },
  {
    name: "Box Mundo Gin + Mundo Beer",
    image: "/images/Mundo-beer-lattine.jpg",
    imageAlt: "Lattine di Mundo Beer, birra Pilsner da 33 cl",
    imageClass: "object-cover",
    text: "La bottiglia di Mundo Gin abbinata alle lattine di Mundo Beer, la nostra Pilsner non pastorizzata e non filtrata. Oppure un box di sole birre, per un regalo più informale.",
    idealFor: "Dipendenti, eventi aziendali, welcome kit",
  },
  {
    name: "Confezione su misura",
    image: "/images/gift pack.jpeg",
    imageAlt: "Tubo regalo Mundo Gin con grafica Italian Coffee Dry Gin",
    imageClass: "object-contain p-6 bg-white",
    text: "Hai un'idea diversa? Componiamo insieme la confezione: numero di bottiglie, abbinamenti, biglietto con il vostro messaggio e consegna. Valutiamo ogni richiesta.",
    idealFor: "Progetti speciali, fiere, matrimoni",
  },
];

const AUDIENCES = [
  {
    title: "Aziende",
    text: "Regali di Natale per clienti, fornitori e dipendenti, omaggi per anniversari aziendali, welcome kit e incentive.",
  },
  {
    title: "Negozi ed enoteche",
    text: "Confezioni regalo gin pronte da vendere a scaffale nel periodo natalizio: enoteche, gastronomie, concept store e botteghe.",
  },
  {
    title: "Hotel e ristoranti",
    text: "Omaggi per ospiti e clienti speciali, cadeau di fine cena e confezioni da proporre in vendita al banco.",
  },
  {
    title: "Eventi e agenzie",
    text: "Gift bag per eventi, fiere e convention, bomboniere originali per matrimoni e regali per le feste di fine anno.",
  },
];

const OCCASIONS = [
  "Natale",
  "Fine anno",
  "Regali ai clienti",
  "Regali ai dipendenti",
  "Anniversari aziendali",
  "Welcome kit",
  "Fiere e convention",
  "Inaugurazioni",
  "Matrimoni",
  "Festa del papà",
];

const STEPS = [
  {
    title: "Richiesta",
    text: "Compila il modulo qui sotto o scrivi a info@mundogin.com: indicaci tipo di confezione, quantità e data di consegna.",
  },
  {
    title: "Proposta",
    text: "Ti rispondiamo con una proposta su misura e un preventivo in base a quantità e composizione delle confezioni.",
  },
  {
    title: "Conferma",
    text: "Definiamo insieme gli ultimi dettagli: biglietti, messaggi, eventuali personalizzazioni e modalità di consegna.",
  },
  {
    title: "Consegna",
    text: "Prepariamo le confezioni e le spediamo in tutta Italia, alla vostra sede o direttamente ai destinatari.",
  },
];

const FAQS = [
  {
    q: "Che confezioni regalo con gin realizzate?",
    a: "Realizziamo il tubo regalo con la bottiglia di Mundo Gin da 70 cl, il box Gin & Tonic con gin e acque toniche, il box con Mundo Gin e lattine di Mundo Beer, il box di sole birre e confezioni su misura in base alle vostre richieste.",
  },
  {
    q: "Fate confezioni regalo per aziende anche per Natale?",
    a: "Sì. Il Natale è il periodo in cui riceviamo più richieste di regali aziendali: per essere sicuri di ricevere le confezioni in tempo, consigliamo di contattarci il prima possibile, indicando quantità e data di consegna desiderata.",
  },
  {
    q: "C'è un numero minimo di confezioni?",
    a: "Lavoriamo sia con piccoli ordini sia con grandi quantità. Indicaci quante confezioni ti servono nel modulo di richiesta e ti proponiamo la soluzione più adatta.",
  },
  {
    q: "Quanto costa una confezione regalo con gin?",
    a: "Il prezzo dipende dalla composizione della confezione e dalle quantità. Per i regali aziendali e per la rivendita prepariamo un preventivo dedicato: la richiesta è gratuita e senza impegno.",
  },
  {
    q: "Si possono personalizzare le confezioni regalo?",
    a: "Sì, valutiamo ogni richiesta: biglietto con il vostro messaggio, composizione del box, abbinamenti con acque toniche o con Mundo Beer. Raccontaci la tua idea nel modulo.",
  },
  {
    q: "Spedite in tutta Italia? Consegnate a più indirizzi?",
    a: "Spediamo in tutta Italia. Possiamo consegnare alla vostra sede oppure valutare la spedizione diretta a più destinatari: indicalo nella richiesta.",
  },
  {
    q: "Vendete le confezioni regalo anche a negozi ed enoteche?",
    a: "Sì. Enoteche, gastronomie, concept store e negozi possono richiedere le confezioni regalo di Mundo Gin per la rivendita, in particolare per il periodo natalizio.",
  },
  {
    q: "Perché regalare Mundo Gin?",
    a: "Mundo Gin è un Italian Coffee Dry Gin: un London Dry italiano distillato con due caffè specialty della torrefazione milanese Cafézal, prodotto in piccoli lotti nelle valli bergamasche. È un regalo originale, italiano e riconoscibile, perfetto da bere liscio, in un gin tonic o in un Negroni.",
  },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Confezioni regalo gin",
      item: absoluteUrl(GIFT_PAGE_PATH),
    },
  ],
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${absoluteUrl(GIFT_PAGE_PATH)}#service`,
  name: "Confezioni regalo gin per aziende e negozi",
  serviceType: "Regali aziendali e confezioni regalo con gin",
  description:
    "Confezioni regalo con Mundo Gin, Italian Coffee Dry Gin, per aziende, negozi, hotel ed eventi: tubo regalo, box Gin & Tonic con acque toniche, box con Mundo Beer e confezioni su misura. Spedizione in tutta Italia.",
  url: absoluteUrl(GIFT_PAGE_PATH),
  image: absoluteUrl("/images/bottiglia-mundo-gin- caffe-pack.png"),
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "Country", name: "Italia" },
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Aziende, negozi, enoteche, hotel, ristoranti, agenzie eventi",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Confezioni regalo Mundo Gin",
    itemListElement: PACKAGES.map((pkg) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Product",
        name: pkg.name,
        description: pkg.text,
        image: absoluteUrl(pkg.image),
        brand: { "@type": "Brand", name: "Mundo Gin" },
      },
    })),
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

const h2Class =
  "text-mundo-black font-futura-500 font-medium uppercase text-[34px] leading-[40px] sm:text-[44px] sm:leading-[50px] mb-6";
const bodyClass =
  "font-futura-400 text-mundo-black/80 text-[19px] sm:text-[21px] leading-relaxed";

export default function ConfezioniRegaloGinPage() {
  return (
    <div className="bg-[#F2F2F2]">
      <JsonLd data={[breadcrumbJsonLd, serviceJsonLd, faqJsonLd]} />

      {/* Hero */}
      <section className="relative h-screen min-h-[560px] w-full bg-mundo-black">
        <Image
          src={HERO_IMAGE}
          alt="Bottiglie di Mundo Gin, Italian Coffee Dry Gin, allineate su uno scaffale"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent pt-32 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-7xl">
            <p className="font-futura-500 text-mundo-white/80 uppercase tracking-[0.2em] text-sm mb-4">
              Regali aziendali · Natale · Su misura
            </p>
            <h1 className="text-mundo-white font-futura-500 font-medium uppercase mb-5 text-[40px] leading-[46px] sm:text-[60px] sm:leading-[66px] max-w-4xl">
              Confezioni regalo gin per aziende e negozi
            </h1>
            <p className="font-futura-400 text-mundo-white/90 text-lg sm:text-xl max-w-2xl mb-8">
              Il tubo regalo con Mundo Gin, il box con gin e acque toniche, il
              box con Mundo Beer o una confezione pensata per te. Regali di
              Natale e per tutto l&apos;anno, con spedizione in tutta Italia.
            </p>
            <a
              href="#preventivo"
              className="inline-flex h-14 items-center justify-center rounded border border-mundo-white px-8 font-futura-500 text-mundo-white uppercase tracking-wider transition-colors hover:bg-mundo-white hover:text-mundo-black"
            >
              Richiedi un preventivo
            </a>
          </div>
        </div>
      </section>

      {/* Intro: risposta diretta (GEO) */}
      <section className="py-16 sm:py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-20">
          <div>
            <h2 className={h2Class}>Regali aziendali con un gin italiano</h2>
            <div className={`${bodyClass} space-y-5`}>
              <p>
                <strong className="font-futura-500 text-mundo-black">
                  Mundo Gin realizza confezioni regalo con gin per aziende,
                  negozi, enoteche, hotel e agenzie di eventi.
                </strong>{" "}
                Puoi scegliere il tubo regalo con la bottiglia da 70 cl, un box
                con gin e acque toniche, un box con le lattine di Mundo Beer
                oppure una confezione su misura. Prepariamo un preventivo
                gratuito in base a quantità e composizione e spediamo in tutta
                Italia.
              </p>
              <p>
                Al centro di ogni confezione c&apos;è{" "}
                <Link href="/shop/mundo-gin" className="underline">
                  Mundo Gin
                </Link>
                , un Italian Coffee Dry Gin: un London Dry distillato con caffè
                specialty, con note di cioccolato fondente, mandorla e frutti di
                bosco. Un regalo originale e riconoscibile, che racconta il
                made in Italy e si fa ricordare.
              </p>
            </div>
          </div>
          <dl className="self-start grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-mundo-black/10 border border-mundo-black/10">
            {[
              ["Gin", "Italian Coffee Dry Gin"],
              ["Formato", "70 cl · 40% vol"],
              ["Distillazione", "London Dry, piccoli lotti"],
              ["Produzione", "Valli bergamasche"],
              ["Consegna", "In tutta Italia"],
              ["Preventivo", "Gratuito"],
            ].map(([term, value]) => (
              <div key={term} className="bg-mundo-white p-5">
                <dt className="font-futura-400 text-sm uppercase tracking-wider text-mundo-black/50 mb-1">
                  {term}
                </dt>
                <dd className="font-futura-500 text-mundo-black text-[18px] leading-snug">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Le confezioni */}
      <section className="pb-16 sm:pb-20 lg:pb-28" aria-labelledby="confezioni">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 id="confezioni" className={h2Class}>
            Le nostre confezioni regalo
          </h2>
          <p className={`${bodyClass} max-w-3xl mb-12`}>
            Dalla singola bottiglia nel tubo regalo al box completo per il gin
            tonic: quattro soluzioni, combinabili tra loro, per regali
            aziendali di Natale e per ogni occasione.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PACKAGES.map((pkg) => (
              <article
                key={pkg.name}
                className="flex flex-col overflow-hidden rounded-lg bg-mundo-white shadow-sm"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-mundo-black">
                  <Image
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className={pkg.imageClass}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-futura-500 font-medium text-mundo-black text-[22px] leading-tight mb-3">
                    {pkg.name}
                  </h3>
                  <p className="font-futura-400 text-mundo-black/75 text-[17px] leading-relaxed mb-5 flex-1">
                    {pkg.text}
                  </p>
                  <p className="font-futura-400 text-sm text-mundo-black/60 border-t border-mundo-black/10 pt-4">
                    <span className="uppercase tracking-wider">Ideale per:</span>{" "}
                    {pkg.idealFor}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Per chi */}
      <section className="py-16 sm:py-20 lg:py-28 bg-mundo-black text-mundo-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="font-futura-500 font-medium uppercase text-[34px] leading-[40px] sm:text-[44px] sm:leading-[50px] mb-12">
            Per chi sono pensate
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {AUDIENCES.map((audience) => (
              <div key={audience.title} className="border-t border-mundo-white/25 pt-6">
                <h3 className="font-futura-500 font-medium text-[24px] mb-3">
                  {audience.title}
                </h3>
                <p className="font-futura-400 text-mundo-white/75 text-[17px] leading-relaxed">
                  {audience.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perché Mundo Gin */}
      <section className="py-16 sm:py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative aspect-square w-full max-w-[520px] mx-auto overflow-hidden rounded-lg">
            <Image
              src="/images/mundo-gin-serving-02.png"
              alt="Bottiglia di Mundo Gin, gin italiano al caffè, da regalare"
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className={h2Class}>Perché regalare Mundo Gin</h2>
            <ul className={`${bodyClass} space-y-5`}>
              <li>
                <strong className="font-futura-500 text-mundo-black">
                  Un gin che non si trova ovunque.
                </strong>{" "}
                Italian Coffee Dry Gin distillato con due caffè specialty della
                torrefazione milanese Cafézal.
              </li>
              <li>
                <strong className="font-futura-500 text-mundo-black">
                  Artigianale e italiano.
                </strong>{" "}
                Prodotto in piccoli lotti dalla distilleria DOA Orobica, nelle
                valli bergamasche.{" "}
                <Link href="/about" className="underline">
                  Scopri la nostra storia
                </Link>
                .
              </li>
              <li>
                <strong className="font-futura-500 text-mundo-black">
                  Bello da regalare.
                </strong>{" "}
                Bottiglia satinata con il mondo in trasparenza e tubo regalo
                grafico: non serve altro incarto.
              </li>
              <li>
                <strong className="font-futura-500 text-mundo-black">
                  Versatile.
                </strong>{" "}
                Si beve liscio, in un gin tonic o in un Negroni: nelle
                confezioni possiamo inserire le{" "}
                <Link href="/cocktail" className="underline">
                  ricette dei nostri cocktail
                </Link>
                .
              </li>
              <li>
                <strong className="font-futura-500 text-mundo-black">
                  Sostenibile.
                </strong>{" "}
                L&apos;imbottigliamento è alimentato al 100% da{" "}
                <Link href="/sostenibilita" className="underline">
                  energia solare
                </Link>
                .
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Occasioni */}
      <section className="pb-16 sm:pb-20 lg:pb-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className={h2Class}>Natale e non solo</h2>
          <p className={`${bodyClass} max-w-3xl mb-8`}>
            Le confezioni regalo gin sono la strenna natalizia aziendale per
            eccellenza, ma funzionano tutto l&apos;anno: ogni volta che vuoi
            ringraziare qualcuno con un regalo di qualità.
          </p>
          <ul className="flex flex-wrap gap-3">
            {OCCASIONS.map((occasion) => (
              <li
                key={occasion}
                className="rounded-full border border-mundo-black/25 bg-mundo-white px-5 py-2 font-futura-500 text-mundo-black text-[16px]"
              >
                {occasion}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Come funziona */}
      <section className="py-16 sm:py-20 lg:py-28 bg-mundo-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className={h2Class}>Come funziona</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-10">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <span className="block font-futura-500 text-mundo-black/25 text-[56px] leading-none mb-4">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-futura-500 font-medium text-mundo-black text-[22px] mb-3">
                  {step.title}
                </h3>
                <p className="font-futura-400 text-mundo-black/75 text-[17px] leading-relaxed">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 lg:py-28" aria-labelledby="faq">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 id="faq" className={h2Class}>
            Domande frequenti
          </h2>
          <div className="divide-y divide-mundo-black/15 border-y border-mundo-black/15">
            {FAQS.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-futura-500 font-medium text-mundo-black text-[19px] sm:text-[21px] [&::-webkit-details-marker]:hidden">
                  <h3>{faq.q}</h3>
                  <span
                    aria-hidden
                    className="mt-1 shrink-0 text-2xl leading-none transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 font-futura-400 text-mundo-black/80 text-[17px] sm:text-[19px] leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Form preventivo */}
      <section
        id="preventivo"
        className="scroll-mt-24 py-16 sm:py-20 lg:py-28 bg-mundo-white"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16 items-start">
          <div>
            <h2 className={h2Class}>Richiedi un preventivo</h2>
            <p className={`${bodyClass} mb-6`}>
              Raccontaci di cosa hai bisogno: tipo di confezione, quantità e
              data di consegna. Ti rispondiamo con una proposta su misura,
              gratuita e senza impegno.
            </p>
            <p className={bodyClass}>
              Preferisci scriverci direttamente?
              <br />
              <a
                href="mailto:info@mundogin.com?subject=Confezioni%20regalo%20aziendali"
                className="font-futura-500 text-mundo-black underline"
              >
                info@mundogin.com
              </a>
            </p>
            <p className="mt-8 font-futura-400 text-sm text-mundo-black/50">
              Mundo Gin S.N.C. · Via Leonardo Da Vinci 37, 24043 Caravaggio (BG)
              · P.IVA 04745890162. Vendita riservata ai maggiorenni.
            </p>
          </div>
          <div className="rounded-lg bg-[#F2F2F2] p-6 sm:p-8">
            <GiftQuoteForm />
          </div>
        </div>
      </section>
    </div>
  );
}
