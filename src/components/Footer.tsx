import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { language, t } = useLanguage();
  return (
    <footer className="bg-primary text-primary-foreground print:hidden">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 border-b border-primary-foreground/20 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo inverted />
            <p className="mt-6 max-w-sm text-sm leading-7 text-primary-foreground/70">
              {language === "ka"
                ? "ლაგოდეხის ბუნება, ისტორია და ტრადიციები — ერთ ინტერაქტიულ სივრცეში. აირჩიე, შეადარე და დაგეგმე საკუთარი მოგზაურობა."
                : "Lagodekhi’s nature, history and traditions in one interactive space. Explore, compare and plan your own journey."}
            </p>
            <a
              href="https://www.openstreetmap.org/search?query=Lagodekhi%20Georgia"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-primary-foreground/85 underline-offset-4 hover:underline"
            >
              <MapPin className="size-4 text-accent" />{" "}
              {language === "ka" ? "კახეთი, საქართველო" : "Kakheti, Georgia"}
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/50">
              {language === "ka" ? "გაიცანი" : "Explore"}
            </h2>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm">
              <Link
                className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                to="/places"
              >
                {t("places")}
              </Link>
              <Link
                className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                to="/history"
              >
                {t("history")}
              </Link>
              <Link
                className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                to="/planner"
              >
                {t("planner")}
              </Link>
            </div>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/50">
              {language === "ka" ? "სასარგებლო" : "Useful"}
            </h2>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm">
              <a
                className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                href="https://apa.gov.ge/en/protected-areas/cattestone/lagodexis-daculi-teritoriebis-administracia"
                target="_blank"
                rel="noreferrer"
              >
                {language === "ka"
                  ? "დაცული ტერიტორიების ადმინისტრაცია"
                  : "Protected Areas Administration"}
              </a>
              <Link
                className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                to="/sources"
              >
                {language === "ka" ? "წყაროები და ფოტოების ავტორები" : "Sources & photo credits"}
              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-primary-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()}{" "}
            {language === "ka" ? "აღმოაჩინე ლაგოდეხი" : "Discover Lagodekhi"}
          </p>
          <p>
            {language === "ka"
              ? "იმოგზაურე პასუხისმგებლიანად. დატოვე ბუნება ისეთივე, როგორიც იპოვე."
              : "Travel responsibly. Leave nature as you found it."}
          </p>
        </div>
      </div>
    </footer>
  );
}
