"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { getCart } from "@/lib/cart";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Mundo" },
  { href: "/dove-provarci", label: "Dove provarci" },
  { href: "/club", label: "Club" },
  { href: "/shop", label: "Shop" },
  { href: "/contatti", label: "Contatti" },
];

const MOBILE_PANEL =
  "max-md:mx-3 max-md:mt-2 max-md:w-[calc(100%-24px)] max-md:rounded-[1.35rem] max-md:py-3 max-md:border max-md:border-white/50 max-md:bg-gradient-to-b max-md:from-white/45 max-md:via-white/30 max-md:to-white/20 max-md:backdrop-blur-[24px] max-md:backdrop-saturate-[1.75] max-md:shadow-[0_10px_36px_-12px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.75)] max-md:ring-1 max-md:ring-inset max-md:ring-white/20";

const MOBILE_PANEL_GLASS =
  "max-md:from-white/55 max-md:via-white/40 max-md:to-white/30 max-md:backdrop-blur-[30px] max-md:backdrop-saturate-[1.9]";

const svgMask = (paths: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`
  )}")`;

const LOGO_MASK = 'url("/images/logo-mask.png")';
const CART_MASK = svgMask(
  '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>'
);
const MENU_MASK = svgMask('<path d="M4 6h16M4 12h16M4 18h16"/>');
const CLOSE_MASK = svgMask('<path d="M6 18L18 6M6 6l12 12"/>');

const maskStyle = (mask: string) => ({ maskImage: mask, WebkitMaskImage: mask });

/** Su desktop il menu è un riquadro staccato, sotto l'hamburger. */
const DESKTOP_PANEL =
  "md:absolute md:right-6 md:top-full md:w-72 md:rounded-[1.35rem] md:border md:border-white/60 md:bg-white/85 md:px-3 md:backdrop-blur-[24px] md:shadow-[0_14px_44px_-10px_rgba(0,0,0,0.3)] lg:right-10";

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  // Resta true finché il pannello non ha finito di chiudersi.
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("pointerdown", closeOnOutsidePress);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("pointerdown", closeOnOutsidePress);
    };
  }, [menuOpen]);

  useEffect(() => {
    const syncCart = () => {
      try {
        const lines = getCart();
        const total = lines.reduce((sum, line) => sum + line.qty, 0);
        setCartCount(total);
      } catch {
        setCartCount(0);
      }
    };
    syncCart();
    window.addEventListener("mundo-cart-updated", syncCart);
    window.addEventListener("storage", syncCart);
    return () => {
      window.removeEventListener("mundo-cart-updated", syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, []);

  const toggleMenu = () => {
    if (!menuOpen) setIsMenuVisible(true);
    setMenuOpen(!menuOpen);
  };

  // Su mobile il pannello aperto sta dietro ai segni ed è chiaro: restano neri.
  const inkClass = isMenuVisible
    ? "adaptive-ink max-md:bg-mundo-black"
    : "adaptive-ink";

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-[1001] transition-all duration-300"
    >
      <nav
        className={`relative px-4 py-4 transition-all duration-500 ease-out sm:px-6 lg:px-10 ${
          isMenuVisible ? `${MOBILE_PANEL} ${MOBILE_PANEL_GLASS}` : ""
        }`}
      >
        <div className="relative flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center justify-center"
            aria-label="Mundo Gin Home"
          >
            <span
              className={`icon-mask h-8 w-8 md:h-11 md:w-11 ${inkClass}`}
              style={maskStyle(LOGO_MASK)}
            />
          </Link>

          <div className="inline-flex items-center gap-1 md:gap-3">
            <Link
              href="/carrello"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5"
              aria-label="Carrello"
            >
              <span
                className={`icon-mask h-5 w-5 md:h-6 md:w-6 ${inkClass}`}
                style={maskStyle(CART_MASK)}
              />
              {cartCount > 0 && (
                <span className="inline-flex min-w-[18px] items-center justify-center rounded-full bg-mundo-black px-1.5 text-[10px] font-futura-500 leading-none text-mundo-white ring-1 ring-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              aria-label="Menu"
              aria-expanded={menuOpen}
              className="-mr-2.5 shrink-0 p-2.5"
              onClick={toggleMenu}
            >
              <span
                className={`icon-mask h-6 w-6 md:h-7 md:w-7 ${inkClass}`}
                style={maskStyle(menuOpen ? CLOSE_MASK : MENU_MASK)}
              />
            </button>
          </div>
        </div>

        <AnimatePresence onExitComplete={() => setIsMenuVisible(false)}>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className={`overflow-hidden border-t border-white/35 ${DESKTOP_PANEL}`}
            >
              <ul
                className="space-y-1 py-4 font-futura-500 text-base font-medium text-mundo-black"
                style={{ fontFamily: "var(--font-futura), sans-serif" }}
              >
                {NAV_LINKS.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group inline-block rounded-xl border border-transparent px-4 py-2 transition-all duration-300 hover:border-white/45 hover:bg-white/35 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
                      onClick={() => setMenuOpen(false)}
                    >
                      <div className="relative overflow-hidden">
                        <span className="text-sm uppercase tracking-wider block static group-hover:-translate-y-full transition-all duration-500">
                          {label}
                        </span>
                        <span className="text-sm uppercase tracking-wider block absolute bottom-0 left-0 translate-y-full transition-all duration-500 group-hover:translate-y-0 text-mundo-black">
                          {label}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
