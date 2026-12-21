import { ChevronsLeftRight } from "lucide-react";
import { useState } from "react";
import { archiveImage, homeImages } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

export function BeforeAfter() {
  const { language } = useLanguage();
  const [position, setPosition] = useState(50);
  return (
    <figure>
      <div
        className="mb-4 flex flex-wrap gap-2"
        aria-label={language === "ka" ? "ხედის არჩევა" : "Choose a view"}
      >
        {[
          { value: 0, ka: "ძველი ხედი · 1934", en: "Past view · 1934" },
          { value: 50, ka: "შედარება", en: "Compare" },
          { value: 100, ka: "თანამედროვე ხედი", en: "Modern view" },
        ].map((view) => (
          <button
            key={view.value}
            type="button"
            aria-pressed={position === view.value}
            onClick={() => setPosition(view.value)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold ${position === view.value ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-primary"}`}
          >
            {language === "ka" ? view.ka : view.en}
          </button>
        ))}
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-primary sm:aspect-[16/10]">
        <img
          src={archiveImage}
          alt={
            language === "ka"
              ? "ლაგოდეხის ნაკრძალი 1934 წელს — არქივული ფოტო"
              : "Lagodekhi Reserve in 1934 — archival photograph"
          }
          className="absolute inset-0 size-full object-cover"
          loading="lazy"
        />
        <img
          src={homeImages.protected}
          alt={
            language === "ka"
              ? "ლაგოდეხის თანამედროვე ტყის ლანდშაფტი"
              : "Lagodekhi’s present-day forest landscape"
          }
          className="absolute inset-0 size-full object-cover"
          loading="lazy"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-primary-foreground shadow-md"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-primary-foreground/50 bg-background text-primary shadow-xl">
            <ChevronsLeftRight className="size-5" />
          </span>
        </div>
        <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-primary/80 px-3 py-1.5 text-xs font-bold text-primary-foreground backdrop-blur-md">
          1934 · {language === "ka" ? "წარსული" : "PAST"}
        </span>
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1.5 text-xs font-bold text-primary backdrop-blur-md">
          {language === "ka" ? "დღეს · აწმყო" : "TODAY · PRESENT"}
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={
            language === "ka"
              ? "წარსულისა და აწმყოს ფოტოების შედარება"
              : "Compare past and present photographs"
          }
          suppressHydrationWarning
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-4 text-xs leading-5 text-muted-foreground">
        {language === "ka"
          ? "აირჩიე ძველი ხედი ან გადააწიე გამყოფი. ფოტოები სხვადასხვა ადგილიდანაა გადაღებული; ეს არ არის ერთი ადგილის აღდგენილი ძველი სახე."
          : "Choose a view or drag the divider. The photographs were taken at different locations; they do not reconstruct the past appearance of a single site."}
      </figcaption>
    </figure>
  );
}
