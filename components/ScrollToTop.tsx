"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

/**
 * A ogni cambio pagina si riparte dall'alto (o dall'ancora nell'URL).
 * Passa da Lenis: con window.scrollTo uno scorrimento ancora in corso
 * riporterebbe la nuova pagina alla posizione di quella precedente.
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const anchor = document.getElementById(window.location.hash.slice(1));
    lenis.scrollTo(anchor ?? 0, { immediate: true, force: true });
  }, [pathname, lenis]);

  return null;
}
