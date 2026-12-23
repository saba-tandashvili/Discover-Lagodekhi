import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  ExternalLink,
  Footprints,
  Landmark,
  MapPin,
  Mountain,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { HistoricalStages } from "@/components/HistoricalStages";
import { PlaceCard } from "@/components/PlaceCard";
import { getPlace, places } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/places/$slug")({
  loader: ({ params }) => {
    const place = getPlace(params.slug);
    if (!place) throw notFound();
    return { place };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.place.name.ka ?? "ადგილი"} — აღმოაჩინე ლაგოდეხი` },
      {
        name: "description",
        content: loaderData?.place.summary.ka ?? "ლაგოდეხის ღირსშესანიშნაობის დეტალური მეგზური.",
      },
      {
        property: "og:title",
        content: `${loaderData?.place.name.ka ?? "ადგილი"} — აღმოაჩინე ლაგოდეხი`,
      },
      {
        property: "og:description",
        content: loaderData?.place.summary.ka ?? "ლაგოდეხის ღირსშესანიშნაობის დეტალური მეგზური.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlaceDetailsPage,
  notFoundComponent: PlaceNotFound,
});

function PlaceNotFound() {
  const { language, t } = useLanguage();
  return (
    <div className="mx-auto max-w-2xl px-5 py-28 text-center">
      <h1 className="font-display text-4xl font-semibold text-primary">
        {language === "ka" ? "ადგილი ვერ მოიძებნა" : "Place not found"}
      </h1>
      <Link
        to="/places"
        className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
      >
        {t("backToPlaces")}
      </Link>
    </div>
  );
}

function PlaceDetailsPage() {
  const { place } = Route.useLoaderData();
  const { language, local, t } = useLanguage();
  const related = places
    .filter((item) => item.slug !== place.slug && item.category === place.category)
    .slice(0, 2);
  if (related.length < 2)
    related.push(
      ...places
        .filter((item) => item.slug !== place.slug && !related.includes(item))
        .slice(0, 2 - related.length),
    );

  return (
    <>
      <section className="mx-auto max-w-[1440px] px-5 pb-14 pt-8 sm:px-8 lg:px-12 lg:pb-20 lg:pt-10">
        <Link
          to="/places"
          className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          {t("backToPlaces")}
        </Link>
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
              {local(place.eyebrow)}
            </p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.08] tracking-tight text-primary sm:text-6xl">
              {local(place.name)}
            </h1>
            <p className="mt-6 text-base leading-8 text-muted-foreground">{local(place.summary)}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/planner"
                search={{ stops: place.slug }}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5"
              >
                <Plus className="size-4" />
                {t("addToRoute")}
              </Link>
              <a
                href={place.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary/25 px-6 text-sm font-semibold text-primary hover:bg-secondary"
              >
                <MapPin className="size-4" />
                {t("map")}
              </a>
            </div>
          </div>
          {place.image ? (
            <figure className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-muted shadow-[0_30px_60px_-40px_var(--color-primary)]">
                <img
                  src={place.image}
                  alt={local(place.imageAlt)}
                  className="size-full object-cover"
                  fetchPriority="high"
                />
              </div>
              <figcaption className="mt-3 text-right text-[10px] text-muted-foreground">
                {place.imageIsRepresentative &&
                  (language === "ka"
                    ? "საილუსტრაციო ფოტო — ამ ძეგლს არ ასახავს · "
                    : "Representative photo — not this site · ")}
                {t("photo")}:{" "}
                <a
                  href={place.creditUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline-offset-2 hover:underline"
                >
                  {place.credit}
                </a>
              </figcaption>
            </figure>
          ) : (
            <div className="rounded-[2rem] border border-border bg-secondary p-8">
              <Landmark className="size-10 text-accent" />
              <h2 className="mt-5 font-display text-2xl font-semibold text-primary">
                {local(place.location)}
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {language === "ka"
                  ? "აღწერა ეფუძნება 2021 წლის კვლევას. ფოტო არ არის წარმოდგენილი."
                  : "The description is based on the 2021 study. No photograph is provided."}
              </p>
              <a
                href={place.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary underline"
              >
                {t("source")} · 2021 <ExternalLink className="size-4" />
              </a>
            </div>
          )}
        </div>
        <div className="mt-12 grid grid-cols-2 overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-4">
          {[
            {
              icon: Footprints,
              label: t("distance"),
              value:
                place.distanceKm !== null && place.distanceKm > 0
                  ? `${place.distanceKm.toLocaleString(language === "ka" ? "ka-GE" : "en-US")} ${language === "ka" ? "კმ" : "km"}`
                  : language === "ka"
                    ? place.distanceKm === null
                      ? "დაუზუსტებელია"
                      : "ქალაქში"
                    : place.distanceKm === null
                      ? "Not confirmed"
                      : "In town",
            },
            { icon: Clock3, label: t("duration"), value: local(place.duration) },
            {
              icon: Mountain,
              label: t("difficulty"),
              value: place.difficulty
                ? t(place.difficulty)
                : language === "ka"
                  ? "დაუზუსტებელია"
                  : "Not confirmed",
            },
            { icon: CalendarDays, label: t("season"), value: local(place.season) },
          ].map((fact, index) => (
            <div
              key={fact.label}
              className={`p-5 sm:p-6 ${index > 0 ? "border-l border-border" : ""} ${index === 2 ? "max-md:border-l-0 max-md:border-t" : ""} ${index === 3 ? "max-md:border-t" : ""}`}
            >
              <fact.icon className="size-4 text-accent" />
              <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                {fact.label}
              </p>
              <p className="mt-1.5 text-sm font-semibold leading-6 text-primary">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      {place.historyStages && (
        <section className="mx-auto max-w-[1440px] px-5 pb-12 sm:px-8 lg:px-12">
          <HistoricalStages
            key={place.slug}
            stages={place.historyStages}
            sourceUrl={place.sourceUrl}
          />
        </section>
      )}

      <section className="border-y border-border/70 bg-card/55">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:px-12 lg:py-24">
          <div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                01 · {t("aboutPlace")}
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold text-primary">
                {language === "ka" ? "აღწერა" : "Description"}
              </h2>
              <p className="mt-5 text-base leading-8 text-muted-foreground">
                {local(place.description)}
              </p>
            </div>
            <div className="mt-12 border-t border-border pt-12">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                02 · {t("story")}
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold text-primary">
                {language === "ka" ? "წყარო და ისტორია" : "Source and history"}
              </h2>
              <p className="mt-5 text-base leading-8 text-muted-foreground">{local(place.story)}</p>
            </div>
            {place.highlights.length > 0 && (
              <div className="mt-12 border-t border-border pt-12">
                <h2 className="font-display text-3xl font-semibold text-primary">
                  {t("highlights")}
                </h2>
                <ul className="mt-6 grid gap-4">
                  {place.highlights.map((highlight) => (
                    <li
                      key={local(highlight)}
                      className="flex items-start gap-3 text-sm leading-7 text-muted-foreground"
                    >
                      <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                        <Check className="size-3" />
                      </span>
                      {local(highlight)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[1.75rem] bg-primary p-7 text-primary-foreground">
              <ShieldCheck className="size-6 text-accent" />
              <h2 className="mt-5 font-display text-2xl font-semibold">{t("practical")}</h2>
              <ul className="mt-5 space-y-4">
                {place.tips.map((tip) => (
                  <li
                    key={local(tip)}
                    className="border-l border-primary-foreground/20 pl-4 text-sm leading-6 text-primary-foreground/75"
                  >
                    {local(tip)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[1.75rem] border border-border bg-card p-7">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                {place.historyStages
                  ? language === "ka"
                    ? "დასახლება"
                    : "Settlement"
                  : t("startPoint")}
              </h2>
              <p className="mt-2 font-display text-xl font-semibold leading-7 text-primary">
                {local(place.start)}
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {local(place.location)}
              </p>
              <div className="mt-6 space-y-3 border-t border-border pt-5">
                <a
                  href={place.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-4 text-sm font-semibold text-primary hover:underline"
                >
                  <span>{t("source")}</span>
                  <ExternalLink className="size-4 shrink-0" />
                </a>
                <a
                  href={place.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-4 text-sm font-semibold text-primary hover:underline"
                >
                  <span>{t("map")}</span>
                  <ArrowUpRight className="size-4 shrink-0" />
                </a>
              </div>
            </div>
            <p className="px-2 text-xs leading-5 text-muted-foreground">{t("visitorNote")}</p>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="flex items-end justify-between gap-5">
          <h2 className="font-display text-3xl font-semibold text-primary sm:text-4xl">
            {language === "ka" ? "სხვა ადგილები" : "Other places"}
          </h2>
          <Link
            to="/places"
            className="hidden items-center gap-2 text-sm font-semibold text-primary sm:inline-flex"
          >
            {t("backToPlaces")}
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-9 grid gap-6 md:grid-cols-2">
          {related.map((item) => (
            <PlaceCard key={item.slug} place={item} />
          ))}
        </div>
      </section>
    </>
  );
}
