import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/lib/i18n";

export function Mark({ className = "size-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M6 34 18 13l7 11 5-8 12 18H6Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="m13 19 5-6 4 6-4-1.5L13 19Zm14 2 3-5 4 6-4-2-3 1Z" fill="currentColor" />
      <path
        d="M8 39c7-4 12 4 19 0s10 0 13-1"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="36" cy="10" r="3" fill="currentColor" />
    </svg>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  const { language } = useLanguage();
  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-2.5 ${inverted ? "text-primary-foreground" : "text-primary"}`}
      aria-label={language === "ka" ? "აღმოაჩინე ლაგოდეხი — მთავარი" : "Discover Lagodekhi — home"}
    >
      <Mark className="size-10 transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span className="leading-none">
        <span className="block font-display text-[19px] font-semibold tracking-tight">
          {language === "ka" ? "ლაგოდეხი" : "Lagodekhi"}
        </span>
        <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.28em] opacity-70">
          {language === "ka" ? "აღმოაჩინე" : "Discover"}
        </span>
      </span>
    </Link>
  );
}
