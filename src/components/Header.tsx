import { Link } from "@tanstack/react-router";
import { CalendarRange, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { useLanguage } from "@/lib/i18n";

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/" as const, label: t("home") },
    { to: "/places" as const, label: t("places") },
    { to: "/history" as const, label: t("history") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/92 backdrop-blur-xl print:hidden">
      <a
        href="#main-content"
        className="sr-only z-[60] bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {language === "ka" ? "ძირითად შინაარსზე გადასვლა" : "Skip to main content"}
      </a>
      <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Logo />
        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label={language === "ka" ? "მთავარი ნავიგაცია" : "Main navigation"}
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/" }}
              className="relative py-3 text-sm font-medium text-muted-foreground transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-primary hover:after:scale-x-100"
              activeProps={{ className: "text-primary after:scale-x-100" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="flex rounded-full border border-border bg-secondary/70 p-1"
            aria-label={language === "ka" ? "ენის არჩევა" : "Language selection"}
          >
            {(["ka", "en"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setLanguage(item)}
                aria-pressed={language === item}
                className={`h-7 min-w-8 rounded-full px-2 text-[11px] font-bold tracking-wide transition-all ${language === item ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-primary"}`}
              >
                {item === "ka" ? "ქარ" : "EN"}
              </button>
            ))}
          </div>
          <Link
            to="/planner"
            className="hidden h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:bg-primary/90 sm:inline-flex"
          >
            <CalendarRange className="size-4" />
            {t("planner")}
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-border text-primary lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={
              open
                ? language === "ka"
                  ? "მენიუს დახურვა"
                  : "Close menu"
                : language === "ka"
                  ? "მენიუს გახსნა"
                  : "Open menu"
            }
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-background px-5 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <nav
            className="mx-auto flex max-w-[1440px] flex-col"
            aria-label={language === "ka" ? "მობილური ნავიგაცია" : "Mobile navigation"}
          >
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                activeOptions={{ exact: link.to === "/" }}
                onClick={() => setOpen(false)}
                className="border-b border-border/70 py-4 font-display text-xl text-primary"
                activeProps={{ className: "font-semibold" }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/planner"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground"
            >
              <CalendarRange className="size-4" /> {t("planTrip")}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
