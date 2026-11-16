/** Pagina confezioni regalo per aziende e negozi (B2B). */
export const GIFT_PAGE_PATH = "/confezioni-regalo-gin";

/** Tipologie di confezione selezionabili nel form preventivo. */
export const GIFT_PACKAGE_OPTIONS = [
  { id: "tubo", label: "Tubo regalo con Mundo Gin" },
  { id: "box-gin-tonic", label: "Box Gin & Tonic (gin + acque toniche)" },
  { id: "box-gin-beer", label: "Box Mundo (gin + Mundo Beer)" },
  { id: "box-beer", label: "Box Mundo Beer" },
  { id: "su-misura", label: "Confezione su misura / altra richiesta" },
] as const;

/** Fasce di quantità indicativa (numero di confezioni). */
export const GIFT_QUANTITY_OPTIONS = [
  "Fino a 10 confezioni",
  "10–50 confezioni",
  "50–100 confezioni",
  "Oltre 100 confezioni",
  "Da definire",
] as const;

/** Profilo di chi richiede il preventivo. */
export const GIFT_CUSTOMER_OPTIONS = [
  "Azienda (regali a clienti o dipendenti)",
  "Negozio, enoteca o gastronomia (rivendita)",
  "Hotel, ristorante o locale",
  "Agenzia, eventi o wedding planner",
  "Altro",
] as const;
