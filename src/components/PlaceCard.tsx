import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Landmark, Footprints, Mountain, Plus } from "lucide-react";
import type { Place } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

export function PlaceCard({ place, priority = false }: { place: Place; priority?: boolean }) {
  const { language, local, t } = useLanguage();
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border/80 bg-card shadow-[0_1px_0_var(--color-border)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_55px_-32px_var(--color-primary)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {place.image ? (
          <img
            src={place.image}
            alt={local(place.imageAlt)}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full flex-col justify-center bg-secondary px-6 text-primary">
            <Landmark className="size-8 text-accent" />
            <p className="mt-4 text-sm font-semibold">{local(place.location)}</p>
            <p className="mt-2 text-xs">
              {language === "ka" ? "ისტორიული ძეგლი" : "Historic monument"}
            </p>
          </div>
        )}
        {place.imageIsRepresentative && (
          <span className="absolute bottom-4 left-4 rounded-full bg-background/90 px-3 py-1.5 text-[11px] font-semibold text-primary backdrop-blur-md">
            {language === "ka" ? "საილუსტრაციო ფოტო" : "Representative photo"}
          </span>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-primary backdrop-blur-md">
          {t(place.category === "history" ? "heritage" : place.category)}
        </span>
        {place.visitHours !== null && (
          <span className="absolute bottom-4 right-4 rounded-full bg-primary/85 px-3 py-1.5 text-xs font-medium text-primary-foreground backdrop-blur-md">
            {local(place.duration)}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-muted-foreground">
          {local(place.eyebrow)}
        </p>
        <h3 className="mt-3 font-display text-[26px] font-semibold leading-[1.2] tracking-tight text-card-foreground">
          <Link
            to="/places/$slug"
            params={{ slug: place.slug }}
            className="transition-colors hover:text-primary/70"
          >
            {local(place.name)}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
          {local(place.summary)}
        </p>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Footprints className="size-3.5 text-primary" />
            {place.distanceKm !== null && place.distanceKm > 0
              ? `${place.distanceKm.toLocaleString(language === "ka" ? "ka-GE" : "en-US")} ${language === "ka" ? "კმ" : "km"}`
              : local(place.location)}
          </span>
          {place.difficulty && (
            <span className="inline-flex items-center gap-1.5">
              <Mountain className="size-3.5 text-primary" />
              {t(place.difficulty)}
            </span>
          )}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/80 pt-5">
          <Link
            to="/places/$slug"
            params={{ slug: place.slug }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            {t("details")} <ArrowUpRight className="size-4" />
          </Link>
          <Link
            to="/planner"
            search={{ stops: place.slug }}
            aria-label={`${t("addToRoute")}: ${local(place.name)}`}
            className="grid size-10 place-items-center rounded-full border border-primary/25 text-primary transition-all hover:bg-primary hover:text-primary-foreground"
          >
            <Plus className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
