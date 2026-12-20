import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Landmark,
  Quote,
  UsersRound,
} from "lucide-react";
import { BeforeAfter } from "@/components/BeforeAfter";
import { archiveImage, timeline, traditions } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "ისტორია და ტრადიციები — აღმოაჩინე ლაგოდეხი" },
      {
        name: "description",
        content:
          "ლაგოდეხის ქრონოლოგია, 1934 წლის არქივული ფოტო, თანამედროვე ხედები და ადგილობრივი ტრადიციები.",
      },
      { property: "og:title", content: "ლაგოდეხის ისტორია და ტრადიციები" },
      {
        property: "og:description",
        content: "შეადარე წარსული და აწმყო და გაეცანი ლაგოდეხის კულტურულ კალენდარს.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HistoryPage,
});

function HistoryPage() {
  const { language, local } = useLanguage();
  return (
    <>
      <section className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20 lg:px-12 lg:py-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {language === "ka" ? "ისტორია და კულტურა" : "History and culture"}
          </p>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.08] tracking-tight text-primary sm:text-6xl">
            {language === "ka" ? "ლაგოდეხის ისტორია" : "History of Lagodekhi"}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">
            {language === "ka"
              ? "გაეცანი ლაგოდეხის ქრონოლოგიას, ნახე საარქივო ფოტო და წაიკითხე ადგილობრივი დღესასწაულების შესახებ."
              : "Read the Lagodekhi timeline, view an archival photograph and learn about local celebrations."}
          </p>
          <a
            href="#timeline"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            {language === "ka" ? "დაიწყე ქრონოლოგიიდან" : "Begin with the timeline"}
            <ArrowRight className="size-4" />
          </a>
        </div>
        <figure>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-secondary p-3 shadow-[0_30px_60px_-40px_var(--color-primary)] sm:p-5">
            <img
              src={archiveImage}
              alt={
                language === "ka"
                  ? "ლაგოდეხის ნაკრძალი, 14 აპრილი 1934 — ადამიანები წყაროსთან"
                  : "Lagodekhi Reserve, 14 April 1934 — people at a spring"
              }
              className="size-full rounded-[1.25rem] object-cover sepia-[0.2]"
              fetchPriority="high"
            />
            <span className="absolute bottom-8 left-8 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground sm:bottom-10 sm:left-10">
              14.04.1934
            </span>
          </div>
          <figcaption className="mt-3 text-xs leading-5 text-muted-foreground">
            {language === "ka"
              ? "„ლაგოდეხის ნაკრძალი“. საქართველოს ეროვნული ბიბლიოთეკის ფოტოარქივი, მფლობელი: ARS."
              : "“Lagodekhi Reserve.” National Library of Georgia photo archive, owner: ARS."}{" "}
            <a
              href="https://dspace.nplg.gov.ge/handle/1234/244692"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-primary underline-offset-2 hover:underline"
            >
              {language === "ka" ? "არქივის ჩანაწერი" : "Archive record"}
            </a>
          </figcaption>
        </figure>
      </section>

      <section id="timeline" className="border-y border-border/70 bg-card/55 py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              {language === "ka" ? "ძირითადი თარიღები" : "Key dates"}
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
              {language === "ka" ? "ლაგოდეხის ქრონოლოგია" : "A Lagodekhi timeline"}
            </h2>
          </div>
          <div className="mt-14">
            {timeline.map((event, index) => (
              <article
                key={local(event.year)}
                className="relative grid gap-4 border-l border-primary/20 pb-12 pl-7 last:pb-0 sm:grid-cols-[150px_1fr] sm:gap-8 sm:pl-10"
              >
                <span
                  className={`absolute -left-[7px] top-1 size-3.5 rounded-full border-[3px] border-background ${index === timeline.length - 1 ? "bg-accent" : "bg-primary"}`}
                />
                <p className="font-display text-2xl font-semibold text-primary/65">
                  {local(event.year)}
                </p>
                <div className="max-w-2xl">
                  <h3 className="font-display text-2xl font-semibold text-primary">
                    {local(event.title)}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {local(event.text)}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-10 border-t border-border pt-6 text-xs leading-5 text-muted-foreground">
            {language === "ka" ? "ქრონოლოგიის საფუძველი:" : "Timeline sources:"}{" "}
            <a
              className="text-primary underline-offset-2 hover:underline"
              href="https://georgia.travel/cities-towns/lagodekhi"
              target="_blank"
              rel="noreferrer"
            >
              Georgia Travel
            </a>{" "}
            ·{" "}
            <a
              className="text-primary underline-offset-2 hover:underline"
              href="https://georgiantravelguide.com/en/lagodekhi"
              target="_blank"
              rel="noreferrer"
            >
              Georgian Travel Guide
            </a>{" "}
            ·{" "}
            <a
              className="text-primary underline-offset-2 hover:underline"
              href="https://apa.gov.ge/en/protected-areas/cattestone/lagodexis-daculi-teritoriebis-administracia"
              target="_blank"
              rel="noreferrer"
            >
              APA
            </a>
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:px-12 lg:py-28">
        <BeforeAfter />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {language === "ka" ? "1934 ↔ დღეს" : "1934 ↔ today"}
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary sm:text-5xl">
            {language === "ka" ? "შეადარე ფოტოები" : "Compare photographs"}
          </h2>
          <p className="mt-6 text-base leading-8 text-muted-foreground">
            {language === "ka"
              ? "არქივული ფოტო ადამიანებს ნაკრძალის წყაროსთან გვიჩვენებს. თანამედროვე ტყის ხედი კი იმ ბუნებრივ გარემოს, რომლის შენარჩუნებაც დაცული ტერიტორიების მთავარი ამოცანაა."
              : "The archival photograph shows people at a spring in the reserve. The contemporary forest view reflects the natural environment that protected-area status seeks to preserve."}
          </p>
          <div className="mt-7 rounded-2xl border border-border bg-card p-5">
            <p className="text-xs leading-6 text-muted-foreground">
              {language === "ka"
                ? "შენიშვნა: ეს არ არის ერთი და იმავე კადრის განმეორება. ორი განსხვავებული წყარო დროისა და ლანდშაფტის შედარების საშუალებას იძლევა."
                : "Note: this is not a repeated photograph of the same frame. Two distinct sources offer a comparison of time and landscape."}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 text-primary-foreground lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                {language === "ka" ? "კულტურული კალენდარი" : "Cultural calendar"}
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                {language === "ka"
                  ? "ადგილობრივი დღესასწაულები"
                  : "Local celebrations"}
              </h2>
            </div>
            <p className="max-w-2xl self-end text-sm leading-7 text-primary-foreground/65">
              {language === "ka"
                ? "დღესასწაულების თარიღები და პროგრამა შეიძლება წლიდან წლამდე იცვლებოდეს. სტუმრობის დასაგეგმად მუნიციპალიტეტის მიმდინარე ანონსები შეამოწმე."
                : "Dates and programmes can change from year to year. Check current municipal announcements when planning a visit."}
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {traditions.map((tradition, index) => (
              <article
                key={local(tradition.name)}
                className="rounded-[1.75rem] border border-primary-foreground/15 bg-primary-foreground/5 p-7 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <CalendarDays className="size-5 text-accent" />
                  <span className="font-display text-4xl text-primary-foreground/15">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-7 font-display text-3xl font-semibold">
                  {local(tradition.name)}
                </h3>
                <p className="mt-2 text-xs font-semibold text-accent">{local(tradition.timing)}</p>
                <p className="mt-4 text-sm leading-7 text-primary-foreground/65">
                  {local(tradition.description)}
                </p>
              </article>
            ))}
          </div>
          <a
            href="https://lagodekhi.gov.ge/ge/tradiciebi-da-dgesascaulebi-municipalitetshi"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground underline-offset-4 hover:underline"
          >
            {language === "ka"
              ? "მუნიციპალიტეტის ტრადიციების გვერდი"
              : "Municipality traditions page"}
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-[2rem] bg-secondary p-8 sm:p-10">
            <UsersRound className="size-6 text-accent" />
            <h2 className="mt-6 font-display text-3xl font-semibold text-primary">
              {language === "ka" ? "სუფრასთან" : "At the supra"}
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              {language === "ka"
                ? "ქართულ სუფრას თამადა უძღვება. სტუმრობისას გაითვალისწინე მასპინძლის წესები და პატივი ეცი სხვა მონაწილეებს."
                : "A Georgian supra is led by a tamada, or toastmaster. Follow the host’s customs and respect the other guests."}
            </p>
          </article>
          <article className="rounded-[2rem] border border-border bg-card p-8 sm:p-10">
            <Landmark className="size-6 text-accent" />
            <h2 className="mt-6 font-display text-3xl font-semibold text-primary">
              {language === "ka" ? "ძეგლებთან" : "Around heritage"}
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              {language === "ka"
                ? "ძეგლების კედლებზე ნუ ახვალ. მოერიდე არამდგრად ნანგრევებს და, სადაც ბილიკი მონიშნულია, მიჰყევი მას."
                : "Do not climb monument walls or approach unstable ruins. Follow marked paths where available."}
            </p>
          </article>
        </div>
        <div className="mt-16 text-center">
          <Link
            to="/places"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground"
          >
            {language === "ka" ? "აღმოაჩინე ისტორიული ადგილები" : "Discover historic places"}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
