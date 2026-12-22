import { createFileRoute } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { z } from "zod";
import { PlaceCard } from "@/components/PlaceCard";
import { places, filterPlaces, type PlaceCategory } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

const searchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  duration: z.string().optional(),
  village: z.string().optional(),
});

export const Route = createFileRoute("/places/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "ღირსშესანიშნაობები — აღმოაჩინე ლაგოდეხი" },
      {
        name: "description",
        content:
          "მოძებნე და გაფილტრე ლაგოდეხის ბუნებრივი, ისტორიული და კულტურული ღირსშესანიშნაობები.",
      },
      { property: "og:title", content: "აღმოაჩინე ლაგოდეხის ღირსშესანიშნაობები" },
      {
        property: "og:description",
        content: "ჩანჩქერები, ტბები, ციხე-სიმაგრეები და კულტურული სივრცეები ერთ გიდში.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlacesPage,
});

function PlacesPage() {
  const { language, local, t } = useLanguage();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const filtered = filterPlaces(search);
  const villages = [
    ...new Map(
      places
        .filter((place) => place.settlement)
        .map((place) => [place.settlement!.ka, place.settlement!]),
    ).values(),
  ].sort((a, b) => a.ka.localeCompare(b.ka, "ka"));
  const hasFilters = Boolean(
    search.q ||
    search.village ||
    (search.category && search.category !== "all") ||
    (search.duration && search.duration !== "all"),
  );
  const update = (values: {
    q?: string | undefined;
    category?: string | undefined;
    duration?: string | undefined;
    village?: string | undefined;
  }) => {
    void navigate({
      to: "/places",
      search: (previous) => ({ ...previous, ...values }),
      replace: true,
    });
  };
  const categories: { value: PlaceCategory | "all"; label: string }[] = [
    { value: "all", label: t("all") },
    { value: "nature", label: t("nature") },
    { value: "history", label: t("heritage") },
    { value: "culture", label: t("culture") },
  ];

  return (
    <>
      <section className="texture-paper border-b border-border/70">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {language === "ka"
              ? "ლაგოდეხის მუნიციპალიტეტის ადგილები"
              : "Places across Lagodekhi municipality"}
          </p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.08] tracking-tight text-primary sm:text-6xl">
              {language === "ka" ? "ლაგოდეხის სანახაობები" : "Lagodekhi sights"}
            </h1>
            <p className="max-w-xl text-base leading-8 text-muted-foreground">
              {language === "ka"
                ? "მოძებნე ადგილი ან სოფელი. კატალოგშია დაცული ტერიტორიების ბილიკები, მუზეუმი და 2021 წლის კვლევაში აღწერილი ძეგლები. ზოგი ადგილის მანძილი, მონახულების დრო და დღევანდელი წვდომა დაუზუსტებელია."
                : "Search by place or village. The catalogue includes protected-area trails, the museum and monuments described in the 2021 study. Some distances, visiting times and current access conditions are unconfirmed."}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="rounded-[1.75rem] border border-border bg-card p-5 sm:p-6">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto_auto] lg:items-center">
            <label className="relative block">
              <span className="sr-only">{t("search")}</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                aria-label={t("search")}
                value={search.q ?? ""}
                onChange={(event) => update({ q: event.target.value || undefined })}
                placeholder={t("search")}
                className="h-12 w-full rounded-full border border-input bg-background pl-11 pr-11 text-sm text-foreground placeholder:text-muted-foreground"
              />
              {search.q && (
                <button
                  type="button"
                  onClick={() => update({ q: undefined })}
                  aria-label={language === "ka" ? "ძიების გასუფთავება" : "Clear search"}
                  className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted"
                >
                  <X className="size-4" />
                </button>
              )}
            </label>
            <div className="flex flex-wrap gap-2" aria-label={t("filters")}>
              {categories.map((category) => (
                <button
                  key={category.value}
                  type="button"
                  aria-pressed={(search.category ?? "all") === category.value}
                  onClick={() =>
                    update({ category: category.value === "all" ? undefined : category.value })
                  }
                  className={`h-10 rounded-full px-4 text-xs font-semibold transition-colors ${(search.category ?? "all") === category.value ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-muted"}`}
                >
                  {category.label}
                </button>
              ))}
            </div>
            <label className="relative flex items-center gap-2">
              <SlidersHorizontal className="size-4 shrink-0 text-muted-foreground" />
              <span className="sr-only">{t("duration")}</span>
              <select
                value={search.duration ?? "all"}
                onChange={(event) =>
                  update({
                    duration: event.target.value === "all" ? undefined : event.target.value,
                  })
                }
                className="h-11 min-w-40 rounded-full border border-input bg-background px-4 text-xs font-semibold text-primary"
              >
                <option value="all">{language === "ka" ? "ნებისმიერი დრო" : "Any duration"}</option>
                <option value="short">{language === "ka" ? "2 საათამდე" : "Up to 2 hours"}</option>
                <option value="day">{language === "ka" ? "ერთდღიანი" : "Day trip"}</option>
                <option value="multi">{language === "ka" ? "მრავალდღიანი" : "Multi-day"}</option>
              </select>
            </label>
          </div>
          <label className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-5 text-sm font-semibold text-primary">
            {language === "ka" ? "ქალაქი / სოფელი" : "Town / village"}
            <select
              aria-label={language === "ka" ? "ქალაქი / სოფელი" : "Town / village"}
              value={search.village ?? ""}
              onChange={(event) => update({ village: event.target.value || undefined })}
              className="h-11 max-w-full rounded-full border border-input bg-background px-4 text-sm"
            >
              <option value="">{language === "ka" ? "ყველა დასახლება" : "All settlements"}</option>
              {villages.map((village) => (
                <option key={village.ka} value={village.ka}>
                  {local(village)}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mb-7 mt-8 flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground" role="status">
            <span className="font-display text-2xl font-semibold text-primary">
              {filtered.length.toString().padStart(2, "0")}
            </span>{" "}
            · {language === "ka" ? "ადგილი" : filtered.length === 1 ? "place" : "places"}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={() => void navigate({ to: "/places", search: {}, replace: true })}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary underline-offset-4 hover:underline"
            >
              <X className="size-3.5" />
              {t("clear")}
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((place, index) => (
              <PlaceCard key={place.slug} place={place} priority={index < 3} />
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] border border-dashed border-primary/25 bg-secondary/40 px-6 py-20 text-center">
            <Search className="mx-auto size-8 text-primary/45" />
            <h2 className="mt-5 font-display text-3xl font-semibold text-primary">
              {t("noResults")}
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">{t("noResultsText")}</p>
            <button
              type="button"
              onClick={() => void navigate({ to: "/places", search: {} })}
              className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
            >
              {t("clear")}
            </button>
          </div>
        )}
      </section>
    </>
  );
}
