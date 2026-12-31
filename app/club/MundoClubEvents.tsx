"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getRegisterableEvent, isEventRegistrationOpen } from "@/lib/club/catalog";
import { cn } from "@/lib/utils";
import {
  listClubEvents,
  clubEventDateLabel,
  isClubEventOver,
  type ClubEvent,
} from "./events";

function eventCta(event: ClubEvent) {
  if (!event.href || isClubEventOver(event)) return null;
  const slug = event.href.split("/").filter(Boolean).pop();
  if (!slug) return { href: event.href, label: "Scopri →" };
  const details = getRegisterableEvent(slug);
  if (details?.infoOnly) return { href: event.href, label: "Scopri →" };
  if (isEventRegistrationOpen(details)) {
    return { href: event.href, label: "Registrati →" };
  }
  return null;
}

function EventPoster({ event }: { event: ClubEvent }) {
  const cta = eventCta(event);

  return (
    <li className="w-[76vw] shrink-0 snap-start sm:w-[42vw] lg:w-[27vw]">
      <div className="relative aspect-[4/5] overflow-hidden bg-white/5">
        <Image
          src={event.imageUrl}
          alt={`Locandina ${event.title}`}
          fill
          quality={90}
          sizes="(min-width: 1024px) 27vw, (min-width: 640px) 42vw, 76vw"
          draggable={false}
          className={cn(
            "object-cover",
            event.imageLayout === "fill-bottom" && "object-bottom",
          )}
        />
      </div>
      <h3 className="mt-4 text-balance font-futura-500 text-[7.4vw] font-medium uppercase leading-[0.9] tracking-[-0.03em] sm:text-[4vw] lg:mt-5 lg:text-[2.3vw]">
        {event.title}
      </h3>
      <p className="mt-2 font-futura-400 text-[15px] text-mundo-white/65 lg:text-[17px]">
        {clubEventDateLabel(event)}, {event.location}
      </p>
      {cta ? (
        <Link
          href={cta.href}
          className="inline-flex min-h-11 items-center font-futura-500 text-[17px] underline-offset-4 hover:underline"
        >
          {cta.label}
        </Link>
      ) : null}
    </li>
  );
}

export function MundoClubEvents() {
  const listRef = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const events = listClubEvents();

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () =>
      setEdge({
        start: list.scrollLeft < 8,
        end: list.scrollLeft + list.clientWidth > list.scrollWidth - 8,
      });
    update();
    list.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      list.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const list = listRef.current;
    const poster = list?.firstElementChild;
    if (!list || !poster) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({
      left: direction * poster.clientWidth * 2,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const arrowClass =
    "flex size-12 items-center justify-center transition-opacity disabled:opacity-25";

  return (
    <section
      className="overflow-hidden bg-black pb-20 pt-14 text-mundo-white lg:pb-28 lg:pt-[6vw]"
      aria-labelledby="club-events-title"
    >
      <div className="mb-6 flex items-end justify-between px-4 sm:px-6 lg:mb-[2.4vw] lg:px-10">
        <h2
          id="club-events-title"
          className="font-futura-500 text-[20.8vw] font-medium uppercase leading-[0.88] tracking-[-0.03em] md:text-[13.6vw]"
        >
          Eventi
        </h2>
        <div className="hidden gap-2 md:flex">
          <button
            type="button"
            aria-label="Eventi precedenti"
            disabled={edge.start}
            onClick={() => move(-1)}
            className={arrowClass}
          >
            <ArrowLeft className="size-8" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            aria-label="Eventi successivi"
            disabled={edge.end}
            onClick={() => move(1)}
            className={arrowClass}
          >
            <ArrowRight className="size-8" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <ul
        ref={listRef}
        tabIndex={0}
        aria-label="Locandine degli eventi"
        className="scrollbar-hide flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 sm:scroll-px-6 sm:px-6 lg:scroll-px-10 lg:gap-5 lg:px-10"
      >
        {events.map((event) => (
          <EventPoster key={event.id} event={event} />
        ))}
      </ul>
    </section>
  );
}
