import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Camera, Info } from "lucide-react";
import { heritageSource, places } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

const researchSources = [
  {
    name: {
      ka: "ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები — 2021",
      en: "Historical Heritage of Lagodekhi Municipality — 2021",
    },
    url: heritageSource,
    note: {
      ka: "ქეთევან დიღმელაშვილი და დავით ყვავაძე. ძეგლების აღწერები და დათარიღება; გვერდები მითითებულია ადგილის აღწერაში.",
      en: "Ketevan Digmelashvili and David Kvavadze. Monument descriptions and dating; printed page numbers are given on each place page.",
    },
  },
  {
    name: {
      ka: "საქართველოს დაცული ტერიტორიების სააგენტო — ლაგოდეხი",
      en: "Agency of Protected Areas of Georgia — Lagodekhi",
    },
    url: "https://apa.gov.ge/en/protected-areas/cattestone/lagodexis-daculi-teritoriebis-administracia",
    note: {
      ka: "დაცული ტერიტორიები, ვიზიტორთა ცენტრი და ზოგადი ინფორმაცია",
      en: "Protected areas, visitor centre and general information",
    },
  },
  {
    name: {
      ka: "დაცული ტერიტორიების სააგენტო — ლაგოდეხის ბილიკები",
      en: "APA — Lagodekhi tourist trails",
    },
    url: "http://apa.gov.ge/en/eco-tourism/Trails/lagodexis-daculi-teritoriebis-turistuli-bilikebi",
    note: {
      ka: "ბილიკების მანძილი, ხანგრძლივობა და სირთულე",
      en: "Trail distances, duration and difficulty",
    },
  },
  {
    name: { ka: "საქართველოს ტურისტული პორტალი — ლაგოდეხი", en: "Georgia Travel — Lagodekhi" },
    url: "https://georgia.travel/cities-towns/lagodekhi",
    note: {
      ka: "მდებარეობა, ისტორია და ძირითადი ღირსშესანიშნაობები",
      en: "Location, history and principal sights",
    },
  },
  {
    name: {
      ka: "ლაგოდეხის მუნიციპალიტეტი — ტრადიციები",
      en: "Lagodekhi Municipality — Traditions",
    },
    url: "https://lagodekhi.gov.ge/ge/tradiciebi-da-dgesascaulebi-municipalitetshi",
    note: {
      ka: "ადგილობრივი დღესასწაულები და ტრადიციები",
      en: "Local celebrations and traditions",
    },
  },
  {
    name: {
      ka: "საქართველოს ეროვნული ბიბლიოთეკა — 1934 წლის ფოტო",
      en: "National Library of Georgia — 1934 archive",
    },
    url: "https://dspace.nplg.gov.ge/handle/1234/244692",
    note: {
      ka: "ლაგოდეხის ნაკრძალის არქივული ფოტო და მისი აღწერა",
      en: "Archival photograph of Lagodekhi Reserve and its record",
    },
  },
  {
    name: {
      ka: "საქართველოს ტურისტული გზამკვლევი — ლაგოდეხი",
      en: "Georgian Travel Guide — Lagodekhi",
    },
    url: "https://georgiantravelguide.com/en/lagodekhi",
    note: {
      ka: "ისტორიული სახელწოდებები და წერილობითი ხსენება",
      en: "Historical names and written mention",
    },
  },
];

export const Route = createFileRoute("/sources")({
  head: () => ({
    meta: [
      { title: "წყაროები და ფოტოების ავტორები — აღმოაჩინე ლაგოდეხი" },
      {
        name: "description",
        content: "ლაგოდეხის ციფრული მეგზურის კვლევითი წყაროები, ფოტოების ავტორები და ლიცენზიები.",
      },
      { property: "og:title", content: "წყაროები და ფოტოების ავტორები" },
      {
        property: "og:description",
        content: "ინფორმაციის წყაროები, ფოტოების ავტორები და ლიცენზიები.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SourcesPage,
});

function SourcesPage() {
  const { language, local } = useLanguage();
  const photoCredits = [
    ...new Map(
      places
        .filter((place) => place.image && place.creditUrl && place.credit)
        .map((place) => [place.creditUrl, place]),
    ).values(),
  ];
  return (
    <div className="mx-auto max-w-[1100px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
        {language === "ka" ? "ინფორმაციის საფუძველი" : "Information sources"}
      </p>
      <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-primary sm:text-6xl">
        {language === "ka" ? "წყაროები და ავტორები" : "Sources and credits"}
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">
        {language === "ka"
          ? "ტურისტული მონაცემები ოფიციალურ და საჯარო წყაროებზეა დაფუძნებული. ბილიკის მდგომარეობა, ფასები და ღონისძიებების პროგრამა შეიძლება შეიცვალოს — წინასწარ შეამოწმე მიმდინარე ინფორმაცია."
          : "Visitor information is based on official and public sources. Trail conditions, prices and event programmes may change, so confirm current details before travelling."}
      </p>

      <section className="mt-8 rounded-2xl border border-border bg-secondary p-6">
        <h2 className="font-display text-2xl font-semibold text-primary">
          {language === "ka" ? "კატალოგის მოცვა" : "Catalogue coverage"}
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {language === "ka"
            ? `კატალოგში ${places.length} ადგილია: დაცული ტერიტორიების ხუთი მონიშნული მარშრუტი, მხარეთმცოდნეობის მუზეუმი და 2021 წლის გამოცემაში აღწერილი ისტორიული ძეგლები. მაჭის ციხე ორივე წყაროში გვხვდება და მხოლოდ ერთხელაა შეტანილი. ეს არ არის მუნიციპალიტეტის ყველა ობიექტის სრული ინვენტარი.`
            : `The catalogue contains ${places.length} places: the five marked protected-area routes, the local history museum and historic monuments described in the 2021 publication. Machi Fortress appears in both sources and is listed only once. This is not a complete inventory of every site in the municipality.`}
        </p>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {language === "ka"
            ? "კვლევა ახსენებს სხვა ფრაგმენტულად შემორჩენილ ნაეკლესიარებს, ნაციხრებსა და არქეოლოგიურ ადგილებსაც, რომელთა შესახებ საკმარისი ინფორმაცია არ მოიპოვება. ისინი მონახულებისთვის დადასტურებულ ადგილებად არ წარმოგვიდგენია. ძეგლების მდგომარეობა აღწერილია წყაროს გამოცემის დროისთვის; დღევანდელი წვდომა ადგილზე უნდა დაზუსტდეს."
            : "The study also mentions fragmentary church ruins, fortress remains and archaeological sites with insufficient information. They are not presented here as confirmed visitor destinations. Monument condition reflects the publication date; current access requires local confirmation."}
        </p>
      </section>

      <section className="mt-14">
        <div className="flex items-center gap-3">
          <BookOpen className="size-5 text-accent" />
          <h2 className="font-display text-3xl font-semibold text-primary">
            {language === "ka" ? "კვლევითი წყაროები" : "Research sources"}
          </h2>
        </div>
        <div className="mt-7 divide-y divide-border rounded-[1.75rem] border border-border bg-card px-6 sm:px-8">
          {researchSources.map((source) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-5 py-6"
            >
              <div>
                <h3 className="font-semibold leading-6 text-primary group-hover:underline">
                  {local(source.name)}
                </h3>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{local(source.note)}</p>
              </div>
              <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="flex items-center gap-3">
          <Camera className="size-5 text-accent" />
          <h2 className="font-display text-3xl font-semibold text-primary">
            {language === "ka" ? "ფოტოების ავტორები" : "Photo credits"}
          </h2>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {photoCredits.map((place) => (
            <a
              key={place.slug}
              href={place.creditUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-border bg-card p-5 transition-colors hover:bg-secondary"
            >
              <p className="text-sm font-semibold text-primary">
                {place.imageIsRepresentative ? local(place.imageAlt) : local(place.name)}
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{place.credit}</p>
            </a>
          ))}
          <a
            href="https://dspace.nplg.gov.ge/handle/1234/244692"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-border bg-card p-5 transition-colors hover:bg-secondary"
          >
            <p className="text-sm font-semibold text-primary">
              {language === "ka" ? "ლაგოდეხის ნაკრძალი, 1934" : "Lagodekhi Reserve, 1934"}
            </p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              {language === "ka"
                ? "საქართველოს ეროვნული ბიბლიოთეკა · ARS"
                : "National Library of Georgia · ARS"}
            </p>
          </a>
        </div>
        <p className="mt-5 text-xs leading-6 text-muted-foreground">
          {language === "ka"
            ? "ფოტოები გამოყენებულია წყაროს გვერდზე მითითებული პირობებით; ავტორის, ლიცენზიისა და წყაროს ბმულები თითოეულ ჩანაწერთანაა მოცემული. ფოტოები ზომისა და ფორმატის ოპტიმიზაციისთვისაა დამუშავებული; შინაარსობრივი ცვლილება არ ჩატარებულა."
            : "Photos are used under the terms on their source pages; each credit lists the creator, licence and source link. Images were resized and optimised for format; no substantive edits were made."}
        </p>
      </section>

      <div className="mt-14 flex gap-4 rounded-2xl bg-secondary p-6">
        <Info className="mt-0.5 size-5 shrink-0 text-primary" />
        <p className="text-xs leading-6 text-muted-foreground">
          {language === "ka"
            ? "„აღმოაჩინე ლაგოდეხი“ არის დამოუკიდებელი საინფორმაციო მეგზური და არ წარმოადგენს დაცული ტერიტორიების ადმინისტრაციის ან მუნიციპალიტეტის ოფიციალურ საიტს. გადაუდებელი და სარეგისტრაციო ინფორმაციისთვის გამოიყენე ოფიციალური წყაროები."
            : "Discover Lagodekhi is an independent visitor guide, not the official website of the protected areas administration or municipality. Use official sources for urgent and registration information."}
        </p>
      </div>
    </div>
  );
}
