import { useState } from "react";
import { BookOpen, ExternalLink } from "lucide-react";
import type { Localized } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

export function HistoricalStages({
  stages,
  sourceUrl,
}: {
  stages: { period: Localized; text: Localized }[];
  sourceUrl: string;
}) {
  const { language, local } = useLanguage();
  const [index, setIndex] = useState(0);
  const stage = stages[index] ?? stages[0];
  return (
    <div className="rounded-3xl border border-primary/20 bg-card p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <BookOpen className="size-6 text-accent" />
        <h2 className="font-display text-2xl font-semibold text-primary">
          {language === "ka" ? "ისტორიული ეტაპები" : "Historical stages"}
        </h2>
      </div>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">
        {language === "ka"
          ? "აირჩიე ისტორიული ცნობა ან წყაროს აღწერა. ეს ტექსტური ინფორმაციაა და არა ძეგლის ძველი სახის ვიზუალური აღდგენა."
          : "Choose a historical account or source note. These are text descriptions, not a visual reconstruction of the monument."}
      </p>
      <div
        className="mt-5 flex flex-wrap gap-2"
        role="group"
        aria-label={language === "ka" ? "ისტორიული ეტაპის არჩევა" : "Choose a historical stage"}
      >
        {stages.map((item, i) => (
          <button
            type="button"
            key={local(item.period)}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={`rounded-full border px-4 py-2.5 text-sm font-semibold ${i === index ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-primary"}`}
          >
            {local(item.period)}
          </button>
        ))}
      </div>
      {stage && (
        <div className="mt-6 border-l-2 border-accent pl-5" aria-live="polite">
          <h3 className="font-semibold text-primary">{local(stage.period)}</h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{local(stage.text)}</p>
        </div>
      )}
      <a
        href={sourceUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-primary underline"
      >
        {language === "ka" ? "წყაროს ნახვა" : "View source"}
        <ExternalLink className="size-3.5" />
      </a>
    </div>
  );
}
