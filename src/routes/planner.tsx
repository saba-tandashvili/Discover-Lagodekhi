import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUp,
  CalendarDays,
  Check,
  Clock3,
  Copy,
  Footprints,
  GripVertical,
  Map,
  MapPin,
  Plus,
  Printer,
  Route as RouteIcon,
  Share2,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { places } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";
import {
  calculateRoute,
  getRoutePlaces,
  MAX_ROUTE_STOPS,
  moveStop,
  normalizeStops,
} from "@/lib/route-plan";

const plannerSearchSchema = z.object({
  stops: z.string().optional(),
  name: z.string().optional(),
});

export const Route = createFileRoute("/planner")({
  validateSearch: plannerSearchSchema,
  head: () => ({
    meta: [
      { title: "მარშრუტის დაგეგმვა — აღმოაჩინე ლაგოდეხი" },
      {
        name: "description",
        content:
          "აირჩიე ლაგოდეხის ადგილები, დაალაგე საკუთარი მარშრუტი, გააზიარე ბმული ან შეინახე PDF-ად.",
      },
      { property: "og:title", content: "დაგეგმე საკუთარი მარშრუტი" },
      {
        property: "og:description",
        content: "ინტერაქტიული ტურისტული გეგმა ადგილების, დროისა და მანძილის შეფასებით.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlannerPage,
});

function PlannerPage() {
  const { language, local, t } = useLanguage();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const stops = normalizeStops(search.stops);
  const routePlaces = getRoutePlaces(stops);
  const totals = calculateRoute(routePlaces);
  const routeName = search.name ?? "";

  const updateUrl = (nextStops: string[], nextName = routeName) => {
    void navigate({
      to: "/planner",
      search: {
        stops: nextStops.length ? nextStops.join(",") : undefined,
        name: nextName.trim() ? nextName : undefined,
      },
      replace: true,
    });
  };
  const addStop = (slug: string) => {
    if (stops.includes(slug)) return;
    if (stops.length >= MAX_ROUTE_STOPS) {
      toast.error(
        language === "ka"
          ? `ერთ მარშრუტში მაქსიმუმ ${MAX_ROUTE_STOPS} გაჩერებაა`
          : `A route can contain up to ${MAX_ROUTE_STOPS} stops`,
      );
      return;
    }
    updateUrl([...stops, slug]);
    const place = places.find((item) => item.slug === slug);
    if (place)
      toast.success(
        language === "ka"
          ? `${local(place.name)} მარშრუტში დაემატა`
          : `${local(place.name)} added to your route`,
      );
  };
  const shareRoute = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success(t("copied"));
    } catch {
      toast.error(
        language === "ka"
          ? "ბმულის კოპირება ვერ მოხერხდა — დააკოპირე მისამართი ბრაუზერიდან."
          : "Could not copy the link. Copy the address from your browser.",
      );
    }
  };

  return (
    <>
      <section className="border-b border-border/70 bg-primary text-primary-foreground print-hidden">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end lg:px-12 lg:py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              {language === "ka" ? "მარშრუტის დაგეგმვა" : "Route planning"}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
              {language === "ka" ? "დაგეგმე მარშრუტი" : "Plan your route"}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-primary-foreground/65">
              {language === "ka"
                ? "აირჩიე ადგილები და შეცვალე მათი რიგი. ჯამებში მხოლოდ ცნობილი მონაცემები შედის; ადგილებს შორის გადაადგილება არ ითვლება. გეგმის გაზიარება ბმულით შეგიძლია."
                : "Choose places and arrange their order. Totals include only known data and exclude transfers between places. Share your plan using its link."}
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 px-5 py-4">
            <Map className="size-6 text-accent" />
            <div>
              <p className="font-display text-2xl font-semibold">
                {stops.length}/{MAX_ROUTE_STOPS}
              </p>
              <p className="text-[10px] uppercase tracking-[0.12em] text-primary-foreground/50">
                {language === "ka" ? "გაჩერება არჩეულია" : "stops selected"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:px-12 lg:py-16 print-full print:block">
        <section className="print-hidden">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                01 · {language === "ka" ? "აღმოჩენა" : "Discover"}
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-primary">
                {language === "ka" ? "დაამატე ადგილები" : "Add your places"}
              </h2>
            </div>
            <span className="text-xs text-muted-foreground">
              {places.length} {language === "ka" ? "არჩევანი" : "options"}
            </span>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {places.map((place) => {
              const selected = stops.includes(place.slug);
              return (
                <article
                  key={place.slug}
                  className={`overflow-hidden rounded-3xl border bg-card transition-colors ${selected ? "border-primary/45" : "border-border"}`}
                >
                  <div className="flex gap-4 p-4">
                    {place.image ? (
                      <img
                        src={place.image}
                        alt=""
                        className="size-24 shrink-0 rounded-2xl object-cover sm:size-28"
                        loading="lazy"
                      />
                    ) : (
                      <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-secondary text-primary">
                        <Map className="size-6" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1 py-1">
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-accent">
                        {local(place.eyebrow)}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-semibold leading-6 text-primary">
                        {local(place.name)}
                      </h3>
                      <p className="mt-2 text-[11px] text-muted-foreground">
                        {local(place.duration)} ·{" "}
                        {place.distanceKm !== null && place.distanceKm > 0
                          ? `${place.distanceKm} ${language === "ka" ? "კმ" : "km"}`
                          : local(place.location)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={selected}
                    onClick={() => addStop(place.slug)}
                    className={`flex h-11 w-full items-center justify-center gap-2 border-t text-xs font-semibold transition-colors ${selected ? "border-primary/20 bg-secondary text-primary" : "border-border text-primary hover:bg-primary hover:text-primary-foreground"}`}
                    aria-label={`${selected ? (language === "ka" ? "დამატებულია" : "Added") : t("addToRoute")}: ${local(place.name)}`}
                  >
                    {selected ? <Check className="size-4" /> : <Plus className="size-4" />}
                    {selected
                      ? language === "ka"
                        ? "მარშრუტშია"
                        : "In your route"
                      : t("addToRoute")}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <section className="lg:sticky lg:top-24 lg:self-start print:static">
          <div className="mb-4 flex items-end justify-between gap-4 print-hidden">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                02 · {language === "ka" ? "დაგეგმვა" : "Arrange"}
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-primary">
                {language === "ka" ? "შენი მარშრუტი" : "Your itinerary"}
              </h2>
            </div>
            {stops.length > 0 && (
              <button
                type="button"
                onClick={() => updateUrl([])}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary"
              >
                <Trash2 className="size-3.5" />
                {t("clear")}
              </button>
            )}
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_25px_65px_-48px_var(--color-primary)] print-card">
            <div className="border-b border-border bg-secondary/55 p-6 sm:p-7">
              <label className="block print-hidden">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  {t("routeName")}
                </span>
                <input
                  value={routeName}
                  onChange={(event) => updateUrl(stops, event.target.value)}
                  placeholder={t("routeNamePlaceholder")}
                  className="mt-2 w-full border-0 border-b border-primary/25 bg-transparent px-0 pb-2 font-display text-2xl font-semibold text-primary outline-hidden placeholder:font-sans placeholder:text-sm placeholder:font-normal placeholder:text-muted-foreground focus:border-primary"
                />
              </label>
              <div className="hidden print:block">
                <p className="text-xs uppercase tracking-widest">{t("routeName")}</p>
                <h2 className="mt-2 font-display text-3xl font-semibold">
                  {routeName || t("myRoute")}
                </h2>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-2">
                <div>
                  <p className="font-display text-2xl font-semibold text-primary">{stops.length}</p>
                  <p className="mt-1 text-[10px] leading-4 text-muted-foreground">
                    {language === "ka" ? "გაჩერება" : "stops"}
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-primary">
                    {routePlaces.some((place) => place.distanceKm !== null)
                      ? totals.totalDistance.toLocaleString(language === "ka" ? "ka-GE" : "en-US", {
                          maximumFractionDigits: 1,
                        })
                      : "—"}
                  </p>
                  <p className="mt-1 text-[10px] leading-4 text-muted-foreground">
                    {language === "ka"
                      ? totals.incomplete
                        ? "კმ · ცნობილი ჯამი"
                        : "კმ ბილიკებზე"
                      : totals.incomplete
                        ? "km · known total"
                        : "km on trails"}
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-primary">
                    {totals.incomplete ? "—" : totals.estimatedDays || "—"}
                  </p>
                  <p className="mt-1 text-[10px] leading-4 text-muted-foreground">
                    {language === "ka" ? "საორიენტაციო დღე" : "estimated days"}
                  </p>
                </div>
              </div>
            </div>

            {routePlaces.length > 0 ? (
              <ol className="divide-y divide-border px-5 sm:px-7">
                {routePlaces.map((place, index) => (
                  <li key={place.slug} className="relative flex gap-4 py-5">
                    <div className="flex shrink-0 flex-col items-center">
                      <span className="grid size-8 place-items-center rounded-full bg-primary font-display text-sm font-semibold text-primary-foreground">
                        {index + 1}
                      </span>
                      {index < routePlaces.length - 1 && (
                        <span className="mt-1 h-full w-px bg-border" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-lg font-semibold leading-6 text-primary">
                        {local(place.name)}
                      </h3>
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <Clock3 className="size-3" />
                          {local(place.duration)}
                        </span>
                        {place.distanceKm !== null && place.distanceKm > 0 && (
                          <span className="inline-flex items-center gap-1">
                            <Footprints className="size-3" />
                            {place.distanceKm} {language === "ka" ? "კმ" : "km"}
                          </span>
                        )}
                      </p>
                      <p className="mt-2 text-[10px] leading-5 text-muted-foreground">
                        {local(place.start)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-start gap-1 print-hidden">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => updateUrl(moveStop(stops, index, -1))}
                        aria-label={`${t("moveUp")}: ${local(place.name)}`}
                        className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-primary disabled:opacity-25"
                      >
                        <ArrowUp className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={index === routePlaces.length - 1}
                        onClick={() => updateUrl(moveStop(stops, index, 1))}
                        aria-label={`${t("moveDown")}: ${local(place.name)}`}
                        className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-primary disabled:opacity-25"
                      >
                        <ArrowDown className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateUrl(stops.filter((slug) => slug !== place.slug))}
                        aria-label={`${t("remove")}: ${local(place.name)}`}
                        className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-destructive"
                      >
                        <X className="size-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="px-7 py-14 text-center">
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-secondary text-primary">
                  <RouteIcon className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-primary">
                  {language === "ka" ? "მარშრუტი ცარიელია" : "Your route is empty"}
                </h3>
                <p className="mx-auto mt-3 max-w-xs text-xs leading-6 text-muted-foreground">
                  {language === "ka"
                    ? "მარცხნიდან დაამატე ადგილი — ჩვენ ავტომატურად დავთვლით მანძილსა და საორიენტაციო დროს."
                    : "Add a place from the list and we’ll calculate distance and estimated time automatically."}
                </p>
              </div>
            )}

            {totals.incomplete && (
              <p
                role="status"
                className="mx-5 mb-5 rounded-2xl border border-border bg-secondary p-4 text-xs leading-6 text-primary"
              >
                {language === "ka"
                  ? "სრული დრო და მანძილი უცნობია: ზოგი ძეგლის მონაცემები დაუზუსტებელია. რიცხვებში მხოლოდ ცნობილი მონაცემებია შეჯამებული; ისინი სრული გეგმის ხანგრძლივობას არ აჩვენებენ."
                  : "Full distance and duration are unknown: some monument data is not confirmed. Numbers include only known data, not the duration of the complete itinerary."}
              </p>
            )}

            {totals.includesMultiDay && (
              <div className="mx-5 mb-5 rounded-2xl bg-secondary p-4 sm:mx-7 sm:mb-7">
                <div className="flex gap-3">
                  <CalendarDays className="mt-0.5 size-4 shrink-0 text-accent" />
                  <p className="text-xs leading-5 text-muted-foreground">
                    {language === "ka"
                      ? "მარშრუტში მრავალდღიანი ლაშქრობაა. საერთო დღეები საორიენტაციოა; თავშესაფარი, ტრანსპორტი და რეგისტრაცია ცალკე დაგეგმე."
                      : "This itinerary includes a multi-day trek. Total days are indicative; arrange shelter, transport and registration separately."}
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 border-t border-border p-5 sm:p-7 print-hidden">
              <button
                type="button"
                disabled={!stops.length}
                onClick={() => void shareRoute()}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary text-xs font-semibold text-primary-foreground disabled:opacity-40"
              >
                <Share2 className="size-4" />
                {t("share")}
              </button>
              <button
                type="button"
                disabled={!stops.length}
                onClick={() => window.print()}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-primary/25 text-xs font-semibold text-primary disabled:opacity-40"
              >
                <Printer className="size-4" />
                {t("print")}
              </button>
            </div>
          </div>
          <p className="mt-4 flex gap-2 px-2 text-[11px] leading-5 text-muted-foreground print-hidden">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>
              {t("visitorNote")}{" "}
              {language === "ka"
                ? "გადაადგილების დრო არ შედის ჯამურ ხანგრძლივობაში."
                : "Transfer time is not included in the total."}
            </span>
          </p>
        </section>
      </div>
    </>
  );
}
