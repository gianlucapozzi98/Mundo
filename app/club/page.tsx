import { Metadata } from "next";
import { MundoClubHero } from "./MundoClubHero";
import { MundoClubClosing } from "./MundoClubClosing";
import { MundoClubEvents } from "./MundoClubEvents";
import { MundoClubMoments } from "./MundoClubMoments";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Mundo Club | Mundo Gin",
  description:
    "Scopri gli eventi Mundo Club: tasting, serate cocktail e novità del mondo Mundo Gin.",
  path: "/club",
});

export default function MundoClubPage() {
  return (
    <div className="bg-black">
      <MundoClubHero />
      <MundoClubMoments />
      <MundoClubEvents />
      <MundoClubClosing />
    </div>
  );
}
