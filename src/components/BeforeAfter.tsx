import { ChevronsLeftRight } from "lucide-react";
import { useState } from "react";
import { archiveImage, homeImages } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

export function BeforeAfter() {
  const { language } = useLanguage();
  const [position, setPosition] = useState(50);
  return (
    <figure>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-primary sm:aspect-[16/10]">
        <img
          src={archiveImage}
          alt={
            language === "ka"
              ? "ლაგოდეხის ნაკრძალი 1934 წელს — არქივული ფოტო"
              : "Lagodekhi Reserve in 1934 — archival photograph"
          }
          className="absolute inset-0 size-full object-cover"
        />
        <img
          src={homeImages.protected}
          alt={
            language === "ka"
              ? "ლაგოდეხის თანამედროვე ტყის ლანდშაფტი"
              : "Lagodekhi’s present-day forest landscape"
          }
          className="absolute inset-0 size-full object-cover"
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
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-primary/80 px-3 py-1.5 text-xs font-bold text-primary-foreground backdrop-blur-md">
          1934 · {language === "ka" ? "წარსული" : "PAST"}
        </span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-background/90 px-3 py-1.5 text-xs font-bold text-primary backdrop-blur-md">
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
          ? "გადააწიე გამყოფი. ფოტოები სხვადასხვა პერიოდისა და სხვადასხვა საფოტოგრაფო წერტილისაა; მიზანია დროისა და გარემოს შედარება, არა იდენტური კადრის რეკონსტრუქცია."
          : "Drag the divider. The photographs show different periods and viewpoints; this compares time and environment rather than recreating an identical frame."}
      </figcaption>
    </figure>
  );
}
