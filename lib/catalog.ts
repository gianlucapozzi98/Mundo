import {
  MUNDO_BEER_IMAGE,
  MUNDO_BEER_VARIANTS,
} from "@/lib/mundo-beer-product";
import {
  MUNDO_GIN_CARD_IMAGE,
  MUNDO_GIN_PRICE_EUR,
  MUNDO_GIN_PRODUCT_ID,
} from "@/lib/mundo-gin-product";

/**
 * Prodotti acquistabili: unica fonte dei prezzi per carrello e pagamento.
 * Il checkout passa questi importi a Stripe, quindi non servono Price ID.
 * Gin: prezzo in `mundo-gin-product.ts`. Birra: in `mundo-beer-product.ts`.
 */
export type CatalogProduct = {
  /** Nome mostrato nella pagina di pagamento e nella ricevuta. */
  checkoutName: string;
  priceEur: number;
  image: string;
};

export const CATALOG: Record<string, CatalogProduct> = {
  [MUNDO_GIN_PRODUCT_ID]: {
    checkoutName: "Mundo Gin – Italian Coffee Dry Gin 70 cl",
    priceEur: MUNDO_GIN_PRICE_EUR,
    image: MUNDO_GIN_CARD_IMAGE,
  },
  "gift-pack": {
    checkoutName: "Gift Pack",
    priceEur: 4,
    image: "/images/gift%20pack.jpeg",
  },
  "recoaro-x6": {
    checkoutName: "Acqua Brillante Recoaro (Conf. 6 pz)",
    priceEur: 4.5,
    image: "/images/recoaro.png",
  },
  ...Object.fromEntries(
    MUNDO_BEER_VARIANTS.map((variant) => [
      variant.id,
      {
        checkoutName: `Mundo Beer – ${variant.label}`,
        priceEur: variant.priceEur,
        image: MUNDO_BEER_IMAGE,
      },
    ]),
  ),
};

/** Dal catalogo solo per chiave propria: l'id può arrivare dal client. */
export function getCatalogProduct(productId: string) {
  return Object.hasOwn(CATALOG, productId) ? CATALOG[productId] : undefined;
}

export const toCents = (eur: number) => Math.round(eur * 100);

/** Spedizione gratuita da questo totale in su. */
export const FREE_SHIPPING_THRESHOLD_EUR = 55;
