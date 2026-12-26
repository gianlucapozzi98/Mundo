export type AboutChapter = {
  id: string;
  /** Titolo su più righe: su mobile l'ultima entra nella foto. */
  titleLines: string[];
  image: string;
  alt: string;
  imagePosition?: string;
  opening: string;
  paragraphs: string[];
};

export const ABOUT_CHAPTERS: AboutChapter[] = [
  {
    id: "storia",
    titleLines: ["La nostra", "storia"],
    image: "/images/storia-mundo-gin-caffe.jpeg",
    alt: "Il team Mundo di spalle al bancone, con la maglietta Mundo Gin",
    opening:
      "Mundo rappresenta l'incontro tra avventura e raffinatezza.",
    paragraphs: [
      "È l'essenza di chi cerca sempre qualcosa di nuovo, chi ama esplorare orizzonti sconosciuti e scoprire sapori che raccontano storie.",
      "Tradizionalità ed eleganza italiana si fondono con l'innovazione, dando vita a prodotti che trasmettono l'amore per l'artigianato e il design, offrendo sapori audaci e ricchi di sfumature.",
    ],
  },
  {
    id: "distillazione",
    titleLines: ["La", "distillazione"],
    image: "/images/doa.jpg",
    alt: "Lavorazione all'alambicco nella distilleria DOA Orobica",
    imagePosition: "object-[62%_50%]",
    opening:
      "Nel cuore delle valli bergamasche nasce DOA Orobica, distilleria artigianale dove esperienza, passione e innovazione si incontrano.",
    paragraphs: [
      "È proprio qui che prende vita Mundo Gin: da lavorazioni in piccoli lotti e tramite l'utilizzo di materie prime selezionate, nasce un distillato di altissima qualità, autentico e riconoscibile.",
      "Prodotto secondo il metodo London Dry, il caffè, cuore aromatico di Mundo, viene distillato in caldaia e in corrente di vapore insieme ad altre botaniche per preservarne la naturale intensità.",
    ],
  },
  {
    id: "caffe",
    titleLines: ["Il", "caffè"],
    image: "/images/chicchi-caffe-mundo-gin.jpg",
    alt: "Chicchi di caffè appena tostati per Mundo Gin",
    opening:
      "Due caffè specialty di alta qualità provenienti da Cafézal, torrefazione milanese d'eccellenza.",
    paragraphs: [
      "Li abbiamo scelti per arricchire il profilo aromatico di Mundo Gin. Chicchi selezionati e tostati con precisione, capaci di donare profondità, rotondità e carattere al distillato, senza mai sovrastarlo.",
      "Note di cioccolato fondente, mandorla e un delicato retrogusto di mora, si uniscono a note di cioccolato fondente, fave di cacao e frutti di bosco.",
    ],
  },
];
