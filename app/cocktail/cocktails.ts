export type Cocktail = {
  id: string;
  /** Ora della serata in cui è ambientato il racconto. */
  time: string;
  name: string;
  image: string;
  author: string;
  authorUrl?: string;
  opening: string;
  story: string;
  ingredients: { name: string; amount?: string }[];
};

/** In ordine di racconto: dall'aperitivo a notte fonda. */
export const COCKTAILS: Cocktail[] = [
  {
    id: "mundo-negroni",
    time: "19:00",
    name: "Mundo Negroni",
    image: "/images/Negroni.jpeg",
    author: "Mundo Gin",
    opening: "La giornata si chiude, la serata si apre.",
    story:
      "Luce bassa, una scorza d'arancia, le prime voci al bancone. L'amaro del bitter incontra il caffè di Mundo e nessuno guarda più l'orologio.",
    ingredients: [
      { name: "Mundo Gin", amount: "30 ml" },
      { name: "Bitter", amount: "30 ml" },
      { name: "Vermouth rosso", amount: "30 ml" },
      { name: "Scorza d'arancia" },
    ],
  },
  {
    id: "mundo-tonic",
    time: "21:30",
    name: "Mundo Tonic",
    image: "/images/gin tonic.png",
    author: "Mundo Gin",
    opening: "Due ingredienti, niente da nascondere.",
    story:
      "Ghiaccio, tonica secca e Mundo. È il bicchiere più semplice della serata, quello in cui il caffè arriva piano, un sorso dopo l'altro.",
    ingredients: [
      { name: "Mundo Gin", amount: "50 ml" },
      { name: "Acqua tonica secca", amount: "150 ml" },
    ],
  },
  {
    id: "espresso-mundo",
    time: "23:45",
    name: "Espresso Mundo",
    image: "/images/espr m.jpeg",
    author: "Mundo Gin",
    opening: "C'è chi chiede un caffè e chi resta ancora un po'.",
    story:
      "Qui non serve scegliere. L'espresso ritrova il caffè che è già dentro al gin, la crema si ferma in superficie e tre chicchi chiudono il discorso.",
    ingredients: [
      { name: "Mundo Gin", amount: "50 ml" },
      { name: "Liquore al caffè", amount: "30 ml" },
      { name: "Sciroppo di zucchero", amount: "10 ml" },
      { name: "Caffè espresso" },
      { name: "3 chicchi di caffè" },
    ],
  },
  {
    id: "dormo-domani",
    time: "02:00",
    name: "Dormo Domani",
    image: "/images/dormo.domani.drink.by.eterno.milano.jpg",
    author: "Eterno Milano",
    authorUrl: "https://www.eternomilano.com/",
    opening: "Il nome dice già tutto.",
    story:
      "La città si è svuotata, la conversazione no. Vermouth, Campari e Mundo: l'ultima storia della notte la firma Eterno Milano.",
    ingredients: [
      { name: "Mundo Gin" },
      { name: "Vermouth" },
      { name: "Campari" },
    ],
  },
];
