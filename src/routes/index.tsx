import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
  Footprints,
  Landmark,
  Leaf,
  Map,
  Mountain,
  Route as RouteIcon,
  Sparkles,
} from "lucide-react";
import { BeforeAfter } from "@/components/BeforeAfter";
import { PlaceCard } from "@/components/PlaceCard";
import { homeImages, places, traditions } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "აღმოაჩინე ლაგოდეხი — ბუნება, ისტორია და მარშრუტები" },
      {
        name: "description",
        content:
          "გაეცანი ლაგოდეხის ბუნებას, ისტორიასა და ტრადიციებს, შეადარე წარსული და აწმყო და შექმენი საკუთარი ტურისტული მარშრუტი.",
      },
      { property: "og:title", content: "აღმოაჩინე ლაგოდეხი" },
      {
        property: "og:description",
        content: "ინტერაქტიული მეგზური ლაგოდეხის ბუნების, კულტურისა და ისტორიის აღმოსაჩენად.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { language, local, t } = useLanguage();
  const categories = [
    {
      icon: Leaf,
      key: "nature",
      title: language === "ka" ? "გაიგზავნე ტყეში" : "Into the forest",
      text:
        language === "ka"
          ? "ჩანჩქერები, მდინარის ხეობები და ალპური ტბები — მსუბუქი სიარულიდან სამდღიან ლაშქრობამდე."
          : "Waterfalls, river gorges and alpine lakes — from gentle walks to a three-day trek.",
    },
    {
      icon: Landmark,
      key: "history",
      title: language === "ka" ? "გაჰყევი ისტორიას" : "Follow the history",
      text:
        language === "ka"
          ? "ჰერეთის კვალი, შუასაუკუნეების ციხე-სიმაგრეები და ადგილობრივი მუზეუმის ნივთები."
          : "Traces of Hereti, medieval fortresses and objects held by the local museum.",
    },
    {
      icon: BookOpen,
      key: "culture",
      title: language === "ka" ? "გაიცანი ტრადიციები" : "Meet living traditions",
      text:
        language === "ka"
          ? "დღესასწაულები, სუფრის წესები და მოთხრობები, რომლებიც დღესაც ცოცხლობენ."
          : "Festivals, table customs and stories that remain part of everyday life.",
    },
  ];
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-24 top-12 size-[420px] rounded-full border border-primary/10 opacity-70" />
        <div className="pointer-events-none absolute -left-10 top-28 size-[300px] rounded-full border border-primary/10 opacity-70" />
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 pb-14 pt-12 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-12 lg:pb-20 lg:pt-16">
          <div className="relative z-10 animate-rise-in">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-secondary/65 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
              <Sparkles className="size-3.5 text-accent" />
              {language === "ka"
                ? "41.825° N · 46.276° E — კახეთი"
                : "41.825° N · 46.276° E — Kakheti"}
            </div>
            <h1 className="max-w-[750px] font-display text-[clamp(3.1rem,6.1vw,6.3rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-primary">
              {language === "ka" ? (
                <>
                  სადაც ტყე
                  <br />
                  <span className="italic text-primary/65">ისტორიას</span>
                  <br />
                  იმახსოვრებს
                </>
              ) : (
                <>
                  Where the forest
                  <br />
                  <span className="italic text-primary/65">remembers</span>
                  <br />
                  its stories
                </>
              )}
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              {language === "ka"
                ? "აღმოაჩინე ლაგოდეხი ბილიკებზე, ნაგებობებში და ადამიანების მოთხრობებში. შეადარე წარსული და აწმყო, აირჩიე ადგილები და შექმენი შენი მარშრუტი."
                : "Discover Lagodekhi through its trails, monuments and people’s stories. Compare past and present, choose your places and shape your own route."}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/planner"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-[0_14px_32px_-16px_var(--color-primary)] transition-all hover:-translate-y-0.5 hover:bg-primary/90"
              >
                {t("planTrip")} <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/history"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-primary/25 px-7 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
              >
                {language === "ka" ? "წარსულში მოგზაურობა" : "Travel into the past"}{" "}
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
            <a
              href="#featured"
              className="mt-10 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-primary"
            >
              <span className="grid size-9 place-items-center rounded-full border border-border">
                <ArrowDown className="size-4" />
              </span>
              {language === "ka" ? "ქვემოთ, აღმოჩენებისკენ" : "Scroll to discover"}
            </a>
          </div>

          <div className="relative mx-auto w-full max-w-[590px] animate-rise-in animation-delay-150 lg:mx-0">
            <div className="absolute -right-5 -top-5 size-32 rounded-full border border-accent/50 sm:-right-8 sm:-top-8 sm:size-44" />
            <div className="relative ml-auto aspect-[4/5] w-[91%] overflow-hidden rounded-[13rem_13rem_1.75rem_1.75rem] bg-primary shadow-[0_30px_70px_-38px_var(--color-primary)] sm:w-[88%]">
              <img
                src={homeImages.ninoskhevi}
                alt={
                  language === "ka"
                    ? "ნინოსხევის ჩანჩქერი ლაგოდეხის ხეობაში"
                    : "Ninoskhevi Waterfall in Lagodekhi"
                }
                className="size-full object-cover"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-linear-to-t from-primary/65 via-transparent to-transparent" />
              <div className="absolute inset-x-7 bottom-7 text-primary-foreground sm:inset-x-9 sm:bottom-9">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-foreground/70">
                  {language === "ka" ? "დღის აღმოჩენა" : "Today’s discovery"}
                </p>
                <p className="mt-2 font-display text-2xl font-semibold">
                  {language === "ka" ? "ნინოსხევის ჩანჩქერი" : "Ninoskhevi Waterfall"}
                </p>
                <p className="mt-1 text-xs text-primary-foreground/75">
                  {language === "ka" ? "8,5 კმ · 4–6 საათი" : "8.5 km · 4–6 hours"}
                </p>
              </div>
            </div>
            <div className="absolute bottom-16 left-0 max-w-[185px] rounded-2xl border border-border/70 bg-card p-4 shadow-xl sm:bottom-24 sm:max-w-[210px] sm:p-5">
              <div className="flex items-center gap-2 text-primary">
                <RouteIcon className="size-5" />
                <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                  {language === "ka" ? "შენი რიტმი" : "Your pace"}
                </span>
              </div>
              <p className="mt-2 font-display text-lg font-semibold leading-6 text-primary">
                {language === "ka" ? "ერთი დღე თუ სამი?" : "One day or three?"}
              </p>
              <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                {language === "ka"
                  ? "მარშრუტი შენს ინტერესებს მოერგება."
                  : "Shape the journey around your interests."}
              </p>
            </div>
          </div>
        </div>
        <div className="border-y border-border/80 bg-card/55">
          <div className="mx-auto grid max-w-[1440px] grid-cols-3 px-5 sm:px-8 lg:px-12">
            {[
              ["1912", language === "ka" ? "ნაკრძალი დაარსდა" : "Reserve established"],
              ["05", language === "ka" ? "მონიშნული ბილიკი" : "Marked trails"],
              ["590–3500", language === "ka" ? "მეტრი ზღვის დონიდან" : "Metres above sea level"],
            ].map(([value, label], index) => (
              <div
                key={label}
                className={`py-6 sm:py-8 ${index > 0 ? "border-l border-border/80 pl-4 sm:pl-8" : ""}`}
              >
                <p className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-4xl">
                  {value}
                </p>
                <p className="mt-1 text-[10px] leading-4 text-muted-foreground sm:text-xs">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              {language === "ka" ? "აირჩიე მიმართულება" : "Choose your direction"}
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary sm:text-5xl">
              {language === "ka" ? "როგორია შენი ლაგოდეხი?" : "What is your Lagodekhi?"}
            </h2>
          </div>
          <p className="max-w-2xl self-end text-base leading-8 text-muted-foreground">
            {language === "ka"
              ? "ზოგი აქ ჩანჩქერის ხმისთვის მოდის, ზოგი — ქვის კედლების მოთხრობებისთვის. აირჩიე რას გრძნობ, დანარჩენს ერთად დავგეგმავთ."
              : "Some come for the sound of waterfalls, others for stories held in stone. Choose what draws you in; we’ll help with the rest."}
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {categories.map((category, index) => {
            const content = (
              <>
                <span className="absolute right-5 top-4 font-display text-6xl font-semibold text-primary/6">
                  0{index + 1}
                </span>
                <span className="grid size-12 place-items-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <category.icon className="size-5" />
                </span>
                <h3 className="mt-7 font-display text-2xl font-semibold text-primary">
                  {category.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{category.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  {language === "ka" ? "აღმოაჩინე" : "Explore"}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </>
            );
            const className =
              "group relative overflow-hidden rounded-[1.75rem] border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_20px_50px_-35px_var(--color-primary)] sm:p-8";
            return category.key === "culture" ? (
              <Link key={category.key} to="/history" className={className}>
                {content}
              </Link>
            ) : (
              <Link
                key={category.key}
                to="/places"
                search={{ category: category.key }}
                className={className}
              >
                {content}
              </Link>
            );
          })}
        </div>
      </section>

      <section id="featured" className="bg-secondary/55 py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                {language === "ka" ? "პირველი გაჩერებები" : "First stops"}
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
                {language === "ka" ? "ლაგოდეხი, რომლითაც დაიწყება" : "Begin your Lagodekhi"}
              </h2>
            </div>
            <Link
              to="/places"
              className="inline-flex items-center gap-2 self-start text-sm font-semibold text-primary underline-offset-4 hover:underline sm:self-auto"
            >
              {t("explorePlaces")}
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {places.slice(0, 3).map((place, index) => (
              <PlaceCard key={place.slug} place={place} priority={index === 0} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-12 lg:py-28">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {language === "ka" ? "დროის ფენები" : "Layers of time"}
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary sm:text-5xl">
            {language === "ka" ? "ერთი მხარე. სხვადასხვა დრო." : "One place. Different times."}
          </h2>
          <p className="mt-6 text-base leading-8 text-muted-foreground">
            {language === "ka"
              ? "1934 წლის არქივული კადრი თანამედროვე ტყის ხედს ეჯახება. გადააწიე გამყოფი და დააკვირდი, როგორ იცვლება ჩვენი ხედვა იმ სივრცისა, რომელსაც თაობები იცავენ."
              : "An archival frame from 1934 meets a contemporary forest view. Drag the divider and consider how we see the place generations have protected."}
          </p>
          <Link
            to="/history"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            {language === "ka"
              ? "ისტორიისა და ტრადიციების აღმოჩენა"
              : "Explore history and traditions"}
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <BeforeAfter />
      </section>

      <section className="bg-primary py-20 text-primary-foreground lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                {language === "ka" ? "ცოცხალი მემკვიდრეობა" : "Living heritage"}
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                {language === "ka"
                  ? "კალენდარი, რომელიც თაობებს აერთიანებს"
                  : "A calendar that connects generations"}
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-7 text-primary-foreground/70">
                {language === "ka"
                  ? "ადგილობრივი დღესასწაულები ისტორიას სახელებში, სიმღერაში, სპორტში, სუფრასა და საერთო ხსოვნაში აგრძელებს."
                  : "Local celebrations carry history through names, song, sport, shared tables and collective memory."}
              </p>
              <Link
                to="/history"
                className="mt-7 inline-flex h-11 items-center gap-2 rounded-full border border-primary-foreground/30 px-5 text-sm font-semibold transition-colors hover:bg-primary-foreground hover:text-primary"
              >
                {language === "ka" ? "გაიცანი ტრადიციები" : "Meet the traditions"}
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
            <div className="grid content-center gap-4">
              {traditions.slice(0, 3).map((tradition, index) => (
                <div
                  key={local(tradition.name)}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-3xl border border-primary-foreground/15 bg-primary-foreground/5 p-5 sm:gap-6 sm:p-6"
                >
                  <div className="flex size-14 shrink-0 flex-col items-center justify-center gap-1.5 rounded-2xl bg-primary-foreground/5 sm:size-16">
                    <CalendarDays className="size-5 text-accent" />
                    <span className="text-[10px] font-bold tracking-[0.14em] text-primary-foreground/50">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold leading-snug sm:text-2xl">
                      {local(tradition.name)}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-accent">
                      {local(tradition.timing)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="texture-paper px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-accent text-accent-foreground">
            <Map className="size-6" />
          </span>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {language === "ka" ? "ახლა შენი ჯგუფია" : "Now it’s your turn"}
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary sm:text-6xl">
            {language === "ka"
              ? "შენი მარშრუტი იწყება ერთი ადგილით"
              : "Your route starts with one place"}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground">
            {language === "ka"
              ? "დაამატე ღირსშესანიშნაობები, დაალაგე მათი რიგი, ნახე საერთო დრო და მანძილი, შემდეგ კი გააზიარე ან შეინახე PDF-ად."
              : "Add places, arrange their order, see the total time and distance, then share your plan or save it as a PDF."}
          </p>
          <Link
            to="/planner"
            className="mt-8 inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:-translate-y-0.5"
          >
            {t("planTrip")}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
