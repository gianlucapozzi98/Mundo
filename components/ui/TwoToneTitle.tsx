import { cn } from "@/lib/utils";

type TwoToneTitleProps = {
  lines: string[];
  photoOnRight: boolean;
  /** Dimensione del testo, es. "text-[6.4vw]". */
  className?: string;
};

/**
 * Titolo desktop a cavallo della foto: nero sul fondo chiaro, bianco sulla foto.
 * È disegnato due volte e ritagliato sul bordo della foto. Il titolo sporge del
 * 14% della colonna (12.28% della propria larghezza) meno i 2.5rem di gap.
 */
export function TwoToneTitle({
  lines,
  photoOnRight,
  className,
}: TwoToneTitleProps) {
  const overPhoto = "calc(12.28% - 2.5rem)";
  const offPhoto = "calc(87.72% + 2.5rem)";
  const clip = (inset: string, fromPhotoSide: boolean) =>
    fromPhotoSide === photoOnRight
      ? `inset(-10% ${inset} -10% -10%)`
      : `inset(-10% -10% -10% ${inset})`;
  const text = lines.map((line) => (
    <span key={line} className="block">
      {line}{" "}
    </span>
  ));

  return (
    <div
      className={cn(
        "relative z-10 mb-14 hidden font-futura-500 font-medium uppercase leading-[0.9] tracking-[-0.03em] lg:block",
        photoOnRight ? "-mr-[14%] text-right" : "-ml-[14%]",
        className,
      )}
    >
      <h2 style={{ clipPath: clip(overPhoto, true) }}>{text}</h2>
      <div
        className="absolute inset-0 text-mundo-white"
        style={{ clipPath: clip(offPhoto, false) }}
        aria-hidden
      >
        {text}
      </div>
    </div>
  );
}
