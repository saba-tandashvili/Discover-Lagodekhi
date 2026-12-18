import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Language, Localized } from "./content";

const copy = {
  ka: {
    home: "მთავარი",
    places: "აღმოაჩინე",
    history: "ისტორია და კულტურა",
    planner: "მარშრუტი",
    planTrip: "დაგეგმე მოგზაურობა",
    explorePlaces: "აღმოაჩინე ადგილები",
    readMore: "გაგრძელება",
    details: "დეტალურად",
    addToRoute: "მარშრუტში დამატება",
    viewRoute: "მარშრუტის ნახვა",
    nature: "ბუნება",
    culture: "კულტურა",
    heritage: "ისტორია",
    all: "ყველა",
    easy: "მარტივი",
    moderate: "საშუალო",
    challenging: "რთული",
    distance: "მანძილი",
    duration: "ხანგრძლივობა",
    difficulty: "სირთულე",
    location: "მდებარეობა",
    season: "სეზონი",
    startPoint: "საწყისი წერტილი",
    source: "წყარო",
    officialInfo: "ოფიციალური ინფორმაცია",
    map: "რუკაზე ნახვა",
    photo: "ფოტო",
    search: "მოძებნე ადგილი",
    filters: "ფილტრები",
    clear: "გასუფთავება",
    noResults: "ამ პირობებით ადგილი ვერ მოიძებნა",
    noResultsText: "სცადე სხვა საძიებო სიტყვა ან გაასუფთავე ფილტრები.",
    highlights: "რას აღმოაჩენ",
    practical: "სტუმრობის რჩევები",
    aboutPlace: "ადგილის შესახებ",
    story: "ისტორია და კონტექსტი",
    backToPlaces: "ყველა ადგილი",
    share: "გაზიარება",
    copied: "ბმული დაკოპირდა",
    print: "ბეჭდვა / PDF",
    remove: "წაშლა",
    moveUp: "წინ გადატანა",
    moveDown: "უკან გადატანა",
    routeName: "მარშრუტის სახელი",
    routeNamePlaceholder: "მაგ. შემოდგომის ლაგოდეხი",
    myRoute: "ჩემი ლაგოდეხი",
    visitorNote:
      "მონაცემები საორიენტაციოა. წინასწარ შეამოწმე ამინდი, ბილიკის მდგომარეობა და რეგისტრაციის წესები.",
  },
  en: {
    home: "Home",
    places: "Discover",
    history: "History & culture",
    planner: "Trip planner",
    planTrip: "Plan your journey",
    explorePlaces: "Explore places",
    readMore: "Read more",
    details: "View details",
    addToRoute: "Add to route",
    viewRoute: "View route",
    nature: "Nature",
    culture: "Culture",
    heritage: "History",
    all: "All",
    easy: "Easy",
    moderate: "Moderate",
    challenging: "Challenging",
    distance: "Distance",
    duration: "Duration",
    difficulty: "Difficulty",
    location: "Location",
    season: "Season",
    startPoint: "Starting point",
    source: "Source",
    officialInfo: "Official information",
    map: "View on map",
    photo: "Photo",
    search: "Search places",
    filters: "Filters",
    clear: "Clear",
    noResults: "No places match these filters",
    noResultsText: "Try another search term or clear the filters.",
    highlights: "What you’ll discover",
    practical: "Before you visit",
    aboutPlace: "About this place",
    story: "History and context",
    backToPlaces: "All places",
    share: "Share",
    copied: "Link copied",
    print: "Print / PDF",
    remove: "Remove",
    moveUp: "Move earlier",
    moveDown: "Move later",
    routeName: "Route name",
    routeNamePlaceholder: "e.g. Autumn in Lagodekhi",
    myRoute: "My Lagodekhi",
    visitorNote:
      "Distances and times are indicative. Check weather, trail conditions and registration rules before setting out.",
  },
} as const;

type Key = keyof (typeof copy)["ka"];

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: Key) => string;
  local: (value: Localized | string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("ka");

  useEffect(() => {
    const saved = window.localStorage.getItem("lagodekhi-language");
    if (saved === "en" || saved === "ka") setLanguageState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset["language"] = language;
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage: (next) => {
        setLanguageState(next);
        window.localStorage.setItem("lagodekhi-language", next);
      },
      t: (key) => copy[language][key],
      local: (text) => (typeof text === "string" ? text : text[language]),
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
