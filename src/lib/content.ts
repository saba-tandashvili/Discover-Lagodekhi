export type Language = "ka" | "en";
export type Localized = Record<Language, string>;
export type PlaceCategory = "nature" | "history" | "culture";
export type Difficulty = "easy" | "moderate" | "challenging";

export interface Place {
  slug: string;
  name: Localized;
  eyebrow: Localized;
  summary: Localized;
  description: Localized;
  story: Localized;
  category: PlaceCategory;
  image: string;
  imageAlt: Localized;
  imageIsRepresentative?: boolean;
  credit: string;
  creditUrl: string;
  distanceKm: number | null;
  visitHours: number | null;
  days?: number;
  difficulty: Difficulty | null;
  duration: Localized;
  location: Localized;
  season: Localized;
  start: Localized;
  highlights: Localized[];
  tips: Localized[];
  mapUrl: string;
  sourceUrl: string;
  settlement?: Localized;
  historyStages?: { period: Localized; text: Localized }[];
}

const images = {
  ninoskhevi: "/ninoskhevi-waterfall.jpg",
  rocho: "/rocho-waterfall.jpg",
  machi: "/machi-fortress.jpg",
  blackRock: "/black-rock-lake.jpg",
  valley: "/lagodekhi-valley.jpg",
  forest: "/lagodekhi-forest.jpg",
  protected: "/lagodekhi-forest.jpg",
  representativeChurch: "/representative-kakheti-church.jpg",
  representativeFortressChurch: "/representative-qachalauri-church.jpg",
  representativeMonastery: "/representative-kakheti-monastery.jpg",
  representativeRuins: "/representative-st-nina-ruins.jpg",
  representativeGremiCitadel: "/representative-gremi-citadel.jpg",
  representativeBenaantTower: "/representative-benaant-tower.jpg",
  representativeLagodekhiTrail: "/representative-lagodekhi-trail.jpg",
  representativeSighnaghiChurch: "/representative-sighnaghi-church.jpg",
  representativeBodbiskheviAscension: "/representative-bodbiskhevi-ascension.jpg",
  representativeSighnaghiStephen: "/representative-sighnaghi-stephen.jpg",
  representativeBodbeMonastery: "/representative-bodbe-monastery.jpg",
  representativeShuamtaMonastery: "/representative-shuamta-monastery.jpg",
  representativeAlaverdiMonastery: "/representative-alaverdi-monastery.jpg",
  representativeNekresiMonastery: "/representative-nekresi-monastery.jpg",
  representativeIkaltoAcademy: "/representative-ikalto-academy.jpg",
  representativeRoadsideChurch: "/representative-roadside-church.jpg",
  representativeShenakoVillage: "/representative-shenako-church.jpg",
  representativeTelaviFortress: "/representative-telavi-fortress.jpg",
  representativeUjarmaFortress: "/representative-ujarma-fortress.jpg",
  representativeSignagiTown: "/representative-signagi-town.jpg",
  representativeDavidGareja: "/representative-david-gareja.jpg",
  representativeLagodekhiGreen: "/representative-lagodekhi-green.jpg",
  representativeRoadChurch: "/representative-road-church.jpg",
} as const;

const representativeImageDetails = {
  church: {
    image: images.representativeChurch,
    scene: { ka: "კახეთის ეკლესიის ფოტო", en: "A church in Kakheti" },
    credit: "DDohler · CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Church_in_Kakheti.jpg",
  },
  fortressChurch: {
    image: images.representativeFortressChurch,
    scene: { ka: "ქაჩალაურის ციხის ეკლესიის ფოტო", en: "The church at Qachalauri Fortress" },
    credit: "Jaba1977 · CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Church_if_Qachalauri_fortress.jpg",
  },
  monastery: {
    image: images.representativeMonastery,
    scene: { ka: "კახეთის მონასტრის ფოტო", en: "A monastery in Kakheti" },
    credit: "Nino Ozbetelashvili · CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Monastery_in_Kakheti.jpg",
  },
  ruins: {
    image: images.representativeRuins,
    scene: {
      ka: "კარდანახთან მდებარე წმინდა ნინოს მონასტრის ნანგრევები",
      en: "Ruined St Nina Monastery near Kardanakhi",
    },
    credit: "Dmitri Yermakov · public domain",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Kakhetia,_Ruined_Monastery_of_St_Nina_near_Kardanakhi.jpg",
  },
  gremiCitadel: {
    image: images.representativeGremiCitadel,
    scene: { ka: "გრემის ციტადელი, თელავთან", en: "Gremi Citadel near Telavi" },
    credit: "Adam Jones · CC BY-SA 2.0",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Gremi_Citadel_-_Near_Telavi_-_Georgia_-_02_(18238885419).jpg",
  },
  benaantTower: {
    image: images.representativeBenaantTower,
    scene: { ka: "ბენაანთის ციხის კოშკი, ზემო მაჩხაანი", en: "Tower of Benaant Castle" },
    credit: "Jelger Groeneveld · CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Tower_of_Benaant_Castle.jpg",
  },
  lagodekhiTrail: {
    image: images.representativeLagodekhiTrail,
    scene: {
      ka: "ეკლესია ლაგოდეხის დაცული ტერიტორიების ბილიკზე",
      en: "A church on a trail in Lagodekhi Protected Areas",
    },
    credit: "Paata vardanashvili · CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Lagodekhi_11.jpg",
  },
  sighnaghiChurch: {
    image: images.representativeSighnaghiChurch,
    scene: { ka: "ძველი ეკლესია სიღნაღთან", en: "An old church near Sighnaghi" },
    credit: "rugbyxm · CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ancient_Church_(sighnaghi).jpg",
  },
  bodbiskheviAscension: {
    image: images.representativeBodbiskheviAscension,
    scene: { ka: "ამაღლების ეკლესია ბოდბისხევში", en: "Ascension Church in Bodbiskhevi" },
    credit: "Jelger Groeneveld · CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ascension_Church_in_Bodbiskhevi.jpg",
  },
  sighnaghiStephen: {
    image: images.representativeSighnaghiStephen,
    scene: {
      ka: "წმინდა სტეფანეს ეკლესია სიღნაღში",
      en: "St Stephen's Church in Sighnaghi",
    },
    credit: "Silber_Mel · CC BY-SA 2.0",
    creditUrl: "https://www.flickr.com/photos/42573295@N02/5214942020",
  },
  bodbeMonastery: {
    image: images.representativeBodbeMonastery,
    scene: { ka: "ბოდბის მონასტერი", en: "Bodbe Monastery" },
    credit: "Carrie Kellenberger · CC BY 2.0",
    creditUrl: "https://www.flickr.com/photos/33726063@N00/7520414738",
  },
  shuamtaMonastery: {
    image: images.representativeShuamtaMonastery,
    scene: { ka: "ახალი შუამთის მონასტერი", en: "Akhali Shuamta Monastery" },
    credit: "shankar s. · CC BY 2.0",
    creditUrl: "https://www.flickr.com/photos/77742560@N06/30802652210",
  },
  alaverdiMonastery: {
    image: images.representativeAlaverdiMonastery,
    scene: { ka: "ალავერდის მონასტერი", en: "Alaverdi Monastery" },
    credit: "Geo Max · CC BY-SA 2.0",
    creditUrl: "https://www.flickr.com/photos/107021564@N05/49742508347",
  },
  nekresiMonastery: {
    image: images.representativeNekresiMonastery,
    scene: { ka: "ნეკრესის სამონასტრო კომპლექსი", en: "Nekresi Monastery Complex" },
    credit: "Geo Max · CC BY-SA 2.0",
    creditUrl: "https://www.flickr.com/photos/107021564@N05/50160624252",
  },
  ikaltoAcademy: {
    image: images.representativeIkaltoAcademy,
    scene: { ka: "იყალთოს მონასტერი და აკადემია", en: "Ikalto Monastery and Academy" },
    credit: "rost8668 · CC BY-SA 2.0",
    creditUrl: "https://www.flickr.com/photos/56938735@N03/18202142595",
  },
  roadsideChurch: {
    image: images.representativeRoadsideChurch,
    scene: { ka: "ძველი ქვის ეკლესია კახეთის გზაზე", en: "An old stone church in Kakheti" },
    credit: "shankar s. · CC BY 2.0",
    creditUrl: "https://www.flickr.com/photos/77742560@N06/31170031875",
  },
  shenakoVillage: {
    image: images.representativeShenakoVillage,
    scene: { ka: "სოფელი შენაქო თუშეთში", en: "Shenako village in Tusheti" },
    credit: "vampa_ · CC BY-SA 2.0",
    creditUrl: "https://www.flickr.com/photos/28163325@N07/8506935302",
  },
  telaviFortress: {
    image: images.representativeTelaviFortress,
    scene: { ka: "თელავის ძველი ციხის ნაშთები", en: "Remains of the old fortress at Telavi" },
    credit: "shankar s. · CC BY 2.0",
    creditUrl: "https://www.flickr.com/photos/77742560@N06/31134073816",
  },
  ujarmaFortress: {
    image: images.representativeUjarmaFortress,
    scene: { ka: "უჯარმის ციხე", en: "Ujarma Fortress" },
    credit: "shankar s. · CC BY 2.0",
    creditUrl: "https://www.flickr.com/photos/77742560@N06/30802662980",
  },
  signagiTown: {
    image: images.representativeSignagiTown,
    scene: { ka: "ხედი სიღნაღზე", en: "A view over Sighnaghi" },
    credit: "Aleksandr Zykov · CC BY-SA 2.0",
    creditUrl: "https://www.flickr.com/photos/84292292@N00/38284314535",
  },
  davidGareja: {
    image: images.representativeDavidGareja,
    scene: { ka: "დავითგარეჯის სამონასტრო კომპლექსი", en: "David Gareja Monastery Complex" },
    credit: "Krzysztof Duda · CC BY 2.0",
    creditUrl: "https://www.flickr.com/photos/8476031@N02/8641248994",
  },
  lagodekhiGreen: {
    image: images.representativeLagodekhiGreen,
    scene: { ka: "მწვანე ტყე ლაგოდეხში", en: "Green forest in Lagodekhi" },
    credit: "peretzp · CC BY-SA 2.0",
    creditUrl: "https://www.flickr.com/photos/68877611@N00/3847020604",
  },
  roadChurch: {
    image: images.representativeRoadChurch,
    scene: { ka: "ეკლესია გზის ბოლოს კახეთში", en: "A church at the end of a road in Kakheti" },
    credit: "shioshvili · CC BY-SA 2.0",
    creditUrl: "https://www.flickr.com/photos/70601645@N00/8299715112",
  },
} as const;

const representativeImagesByPlace: Record<string, keyof typeof representativeImageDetails> = {
  "ganjala-church": "church",
  "gurgeniani-castle-house": "ruins",
  "vardisubani-old-church": "monastery",
  "gurgeniani-st-george": "sighnaghiChurch",
  "tela-archangels": "bodbiskheviAscension",
  "tela-fortress": "gremiCitadel",
  "kabali-caravanserai": "benaantTower",
  "kochalo-basilica": "sighnaghiStephen",
  "leliani-st-theodore": "bodbeMonastery",
  "leliani-chreli-sakdari": "shuamtaMonastery",
  "matsimi-caravanserai": "telaviFortress",
  "mskhalgori-monastery": "nekresiMonastery",
  "lako-st-nino": "ikaltoAcademy",
  "natsiskvilari-st-theodore": "roadsideChurch",
  "onanauri-virgin-mary": "shenakoVillage",
  "salesavi-church": "roadChurch",
  "sakobo-st-george": "ujarmaFortress",
  "fodaani-st-george": "davidGareja",
  "pona-trinity": "alaverdiMonastery",
  "shroma-north-church": "signagiTown",
  "shroma-south-church": "lagodekhiGreen",
  "khoshatiani-virgin-mary": "lagodekhiTrail",
  "lagodekhi-fortress": "fortressChurch",
};

export const archiveImage =
  "/__l5e/assets-v1/19d03ff9-0796-46c7-8aec-a5f6d5aa050b/lagodekhi-archive-1934.webp";

export const places: Place[] = [
  {
    slug: "ninoskhevi-waterfall",
    settlement: { ka: "გურგენიანი", en: "Gurgeniani" },
    name: { ka: "ნინოსხევის ჩანჩქერი", en: "Ninoskhevi Waterfall" },
    eyebrow: { ka: "დიდი ჩანჩქერი • 40 მ", en: "The Great Waterfall • 40 m" },
    summary: {
      ka: "40-მეტრიანი ჩანჩქერი ნინოსხევის ხეობაში. ბილიკი გურგენიანის საინფორმაციო ცენტრიდან იწყება.",
      en: "A 40-metre waterfall in the Ninoskhevi gorge. The trail starts at the Gurgeniani Information Centre.",
    },
    description: {
      ka: "ბილიკი გურგენიანის საინფორმაციო ცენტრიდან მდინარე ნინოსხევის ხეობას მიჰყვება. მარშრუტზე მცირე ჩანჩქერები და ფართოფოთლოვანი ტყეა.",
      en: "The trail starts at the Gurgeniani Information Centre and follows the Ninoskhevi River through broadleaf forest and past small waterfalls.",
    },
    story: {
      ka: "ხეობა რელიქტური ფლორით გამოირჩევა. ოფიციალური ბილიკის აღწერა ლაგოდეხის იშვიათ მცენარეებს ახსენებს. ჩანჩქერის სიმაღლე დაახლოებით 40 მეტრია.",
      en: "The gorge is known for relict flora. The official trail description names Lagodekhi gentian, Lagodekhi snowdrop and other rare plants. The waterfall drops approximately 40 metres.",
    },
    category: "nature",
    image: images.ninoskhevi,
    imageAlt: {
      ka: "ნინოსხევის ჩანჩქერი ხეობაში",
      en: "Ninoskhevi Waterfall in its forested gorge",
    },
    credit: "Paata Vardanashvili · CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ninoskhevi_waterfall_1.jpg",
    distanceKm: 8.5,
    visitHours: 5,
    difficulty: "moderate",
    duration: { ka: "4–6 საათი", en: "4–6 hours" },
    location: { ka: "გურგენიანის ხეობა", en: "Gurgeniani gorge" },
    season: { ka: "გაზაფხული • ზაფხული • შემოდგომა", en: "Spring • summer • autumn" },
    start: { ka: "გურგენიანის საინფორმაციო ცენტრი", en: "Gurgeniani Information Centre" },
    highlights: [
      { ka: "40 მეტრის სიმაღლის ჩანჩქერი", en: "A waterfall around 40 metres high" },
      {
        ka: "რელიქტური მცენარეები და ფართოფოთლოვანი ტყე",
        en: "Relict plants and broadleaf forest",
      },
      { ka: "მდინარის გასწვრივ მონიშნული ბილიკი", en: "A marked trail beside the river" },
    ],
    tips: [
      {
        ka: "წაიღეთ საკვები და სასმელი წყალი. ჩაიცვით სალაშქრო ფეხსაცმელი, რომელსაც მოცურების საწინააღმდეგო ძირი აქვს.",
        en: "Carry food, drinking water and wear non-slip footwear.",
      },
      {
        ka: "წვიმის შემდეგ ბილიკის მდგომარეობა საინფორმაციო ცენტრში შეამოწმეთ.",
        en: "Check trail conditions at the information centre after rain.",
      },
    ],
    mapUrl: "https://www.openstreetmap.org/search?query=Ninoskhevi%20Waterfall%20Lagodekhi",
    sourceUrl:
      "http://apa.gov.ge/en/eco-tourism/Trails/lagodexis-daculi-teritoriebis-turistuli-bilikebi/2-ninosxevis-chanchqeri-didi-chanchqeri",
  },
  {
    slug: "rocho-waterfall",
    settlement: { ka: "ლაგოდეხი", en: "Lagodekhi" },
    name: { ka: "როჭოს ჩანჩქერი", en: "Rocho Waterfall" },
    eyebrow: { ka: "შრომისხევის ხეობა • 6 მ", en: "Shromiskhevi gorge • 6 m" },
    summary: {
      ka: "6-მეტრიანი ჩანჩქერი შრომისხევის ხეობაში. მარშრუტი ვიზიტორთა ცენტრიდან იწყება.",
      en: "A six-metre waterfall in the Shromiskhevi gorge. The trail starts at the visitor centre.",
    },
    description: {
      ka: "ბილიკი ვიზიტორთა ცენტრიდან შრომისხევის მიმართულებით გადის. ჯაგრცხილის კორომი თანდათან წიფლის შერეულ ტყეში გადადის, ბილიკი კი მდინარის გასწვრივ, ნინიგორის მთის ფერდობზე გრძელდება.",
      en: "The trail leaves the visitor centre towards Shromiskhevi. Hornbeam stands give way to mixed beech forest as the path follows the river and the slope of Ninigori mountain.",
    },
    story: {
      ka: "როჭოს ჩანჩქერის სიმაღლე დაახლოებით 6 მეტრია. სააგენტოს აღწერის მიხედვით, 9,5-კილომეტრიანი საფეხმავლო მარშრუტი 3–5 საათს მოითხოვს.",
      en: "Rocho Waterfall, also called Black Grouse Waterfall, is around six metres high. The agency lists a 9.5-kilometre walking route taking 3–5 hours.",
    },
    category: "nature",
    image: images.rocho,
    imageAlt: { ka: "როჭოს ჩანჩქერი კლდეებს შორის", en: "Rocho Waterfall flowing between rocks" },
    credit: "Paata Vardanashvili · CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Black_Grouse_Waterfall_1.jpg",
    distanceKm: 9.5,
    visitHours: 4,
    difficulty: "moderate",
    duration: { ka: "3–5 საათი", en: "3–5 hours" },
    location: { ka: "შრომისხევის ხეობა", en: "Shromiskhevi gorge" },
    season: { ka: "გაზაფხული • ზაფხული • შემოდგომა", en: "Spring • summer • autumn" },
    start: { ka: "ლაგოდეხის ვიზიტორთა ცენტრი", en: "Lagodekhi Visitor Centre" },
    highlights: [
      { ka: "ჯაგრცხილისა და წიფლის კორომები", en: "Hornbeam and beech stands" },
      { ka: "შრომისხევის გადაკვეთა", en: "A crossing of the Shromiskhevi river" },
      { ka: "9,5 კმ საფეხმავლო მარშრუტი", en: "A 9.5 km walking route" },
    ],
    tips: [
      {
        ka: "მდინარის გადაკვეთისას ფრთხილად დაადგით ნაბიჯი.",
        en: "Take extra care at the river crossing.",
      },
      {
        ka: "წყლის დონე და ბილიკი წინასწარ ვიზიტორთა ცენტრში შეამოწმეთ.",
        en: "Confirm water levels and access with the visitor centre first.",
      },
    ],
    mapUrl: "https://www.openstreetmap.org/search?query=Rocho%20Waterfall%20Lagodekhi",
    sourceUrl:
      "http://www.apa.gov.ge/en/eco-tourism/Trails/lagodexis-daculi-teritoriebis-turistuli-bilikebi/1-rochos-chanchqeri",
  },
  {
    slug: "machi-fortress",
    settlement: { ka: "მაწიმი", en: "Matsimi" },
    name: { ka: "მაჭის ციხე", en: "Machi Fortress" },
    eyebrow: { ka: "ფეოდალური ხანა • ბნელი ხეობა", en: "Medieval heritage • Bneli Kheoba" },
    summary: {
      ka: "შუა საუკუნეების ციხე მაწიმის მახლობლად. შემორჩენილია გალავანი, კარის ეკლესია და შენობების ნანგრევები.",
      en: "A medieval fortress near Matsimi. Its walls, court church and building ruins survive.",
    },
    description: {
      ka: "მარშრუტი სოფელ მაწიმის საინფორმაციო ცენტრიდან იწყება. ბილიკი ბნელ ხეობას კვეთს, წიფლნარს გაივლის და ციხის კედლებამდე ადის.",
      en: "The route starts at the Matsimi information centre, crosses Bneli Kheoba, passes beech forest and climbs the slope to the fortress walls.",
    },
    story: {
      ka: "მაჭი ფეოდალური ხანის კახეთის მნიშვნელოვან ციხე-სიმაგრედ ითვლება. შემორჩენილია გალავანი, კარის ეკლესია და შენობების ნანგრევები; ოფიციალური აღწერა მიწისქვეშა გასასვლელებსაც ახსენებს.",
      en: "Machi is described as a notable fortress of feudal Kakheti. Its walls, court church and building remains survive, while the official description also mentions underground passages.",
    },
    category: "history",
    image: images.machi,
    imageAlt: {
      ka: "მაჭის ციხის ქვის კედელი ტყეში",
      en: "The stone wall of Machi Fortress in the forest",
    },
    credit: "A. Muhranoff · CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Machi_fortress,_Kakheti,_Georgia_01.jpg",
    distanceKm: 10.5,
    visitHours: 3.5,
    difficulty: "moderate",
    duration: { ka: "3–4 საათი", en: "3–4 hours" },
    location: { ka: "სოფელი მაწიმის მახლობლად", en: "Near Matsimi village" },
    season: { ka: "გაზაფხული • ზაფხული • შემოდგომა", en: "Spring • summer • autumn" },
    start: { ka: "მაწიმის საინფორმაციო ცენტრი", en: "Matsimi Information Centre" },
    highlights: [
      { ka: "შუა საუკუნეების გალავანი და კარის ეკლესია", en: "Medieval walls and a court church" },
      { ka: "ბნელი ხეობის ტყის გავლა", en: "A walk through Bneli Kheoba forest" },
      { ka: "10,5 კმ საფეხმავლო მარშრუტი", en: "A 10.5 km hiking route" },
    ],
    tips: [
      {
        ka: "ამ მიმართულებით რეგისტრაციისთვის პირადობის დოკუმენტის ასლი წაიღეთ.",
        en: "Bring a copy of your ID for registration on this trail.",
      },
      {
        ka: "ლაგოდეხიდან მაწიმამდე 7 კმ სატრანსპორტო გზაა.",
        en: "Matsimi is a 7 km transfer from Lagodekhi.",
      },
    ],
    mapUrl: "https://www.openstreetmap.org/search?query=Machi%20Fortress%20Lagodekhi",
    sourceUrl:
      "https://apa.gov.ge/en/eco-tourism/Trails/lagodexis-daculi-teritoriebis-turistuli-bilikebi/3-machis-cixe",
  },
  {
    slug: "black-rock-lake",
    settlement: { ka: "ლაგოდეხი", en: "Lagodekhi" },
    name: { ka: "შავი კლდის ტბა", en: "Black Rock Lake" },
    eyebrow: { ka: "სამდღიანი მარშრუტი • ალპური ზონა", en: "Three-day route • alpine zone" },
    summary: {
      ka: "48-კილომეტრიანი, სამდღიანი მარშრუტი შავი კლდის ტბისკენ, ტყის, სუბალპური და ალპური ზონების გავლით.",
      en: "A 48-kilometre, three-day route to Black Rock Lake through forest, subalpine and alpine zones.",
    },
    description: {
      ka: "სამდღიანი მარშრუტი დაცული ტერიტორიების ადმინისტრაციიდან იწყება. ბილიკი მეტეოს თავშესაფარს გაივლის და სუბალპურ და ალპურ ზონებში გრძელდება.",
      en: "The route starts at the protected areas administration, passes the Meteo shelter and continues through subalpine and alpine zones.",
    },
    story: {
      ka: "მარშრუტი 400-დან 3 500 მეტრამდე სიმაღლის ცვლილებას მოიცავს. გზად შეგხვდებათ წიფლნარი, სუბალპური პარკული ტყე, მცირე ტბები და ჭაობები. საჭიროა წინასწარი რეგისტრაცია და პირადობის დოკუმენტის ასლი.",
      en: "The landscape rises from around 400 to 3,500 metres. Beech forest, subalpine parkland, small lakes and wetlands mark the way. Advance registration and a copy of your ID are required.",
    },
    category: "nature",
    image: images.blackRock,
    imageAlt: {
      ka: "შავი კლდის ტბა და ალპური მდელოები",
      en: "Black Rock Lake and the surrounding alpine slopes",
    },
    credit: "Giorgi Balakhadze · CC BY-SA 4.0",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Black_Cliffs%27_Lake,_Lagodekhi_Protected_Area,_Georgia_01.jpg",
    distanceKm: 48,
    visitHours: null,
    days: 3,
    difficulty: "moderate",
    duration: { ka: "3 დღე", en: "3 days" },
    location: { ka: "ლაგოდეხის დაცული ტერიტორიები", en: "Lagodekhi Protected Areas" },
    season: { ka: "ივნისი–ოქტომბერი", en: "June–October" },
    start: { ka: "დაცული ტერიტორიების ადმინისტრაცია", en: "Protected Areas Administration" },
    highlights: [
      { ka: "48 კმ სამდღიანი მარშრუტი", en: "A 48 km, three-day route" },
      { ka: "ტყიდან ალპურ მდელოებამდე გადასვლა", en: "A transition from forest to alpine meadow" },
      { ka: "მეტეოს ტურისტული თავშესაფარი", en: "The Meteo tourist shelter" },
    ],
    tips: [
      {
        ka: "წაიღეთ პირადობის დოკუმენტის ასლი და წინასწარ დაჯავშნეთ საჭირო სერვისები.",
        en: "Bring a copy of your ID and arrange required services in advance.",
      },
      {
        ka: "მარშრუტი ივნისიდან ოქტომბრამდეა ხელმისაწვდომი; ამინდი და აღჭურვილობა შეამოწმეთ.",
        en: "The route operates June–October; check weather and equipment carefully.",
      },
    ],
    mapUrl: "https://www.openstreetmap.org/search?query=Black%20Rock%20Lake%20Lagodekhi",
    sourceUrl:
      "https://apa.gov.ge/en/eco-tourism/Trails/lagodexis-daculi-teritoriebis-turistuli-bilikebi/4-shvi-kldeebis-tba",
  },
  {
    slug: "local-history-museum",
    settlement: { ka: "ლაგოდეხი", en: "Lagodekhi" },
    name: { ka: "ლაგოდეხის მხარეთმცოდნეობის მუზეუმი", en: "Lagodekhi Local History Museum" },
    eyebrow: { ka: "არქეოლოგია • ეთნოგრაფია", en: "Archaeology • ethnography" },
    summary: {
      ka: "ჰერეთის არქეოლოგიური აღმოჩენები, ნუმიზმატიკა, ეთნოგრაფიული და ფოტომასალა ქალაქის ცენტრში.",
      en: "Archaeological finds from Hereti alongside coins, ethnographic objects and photographs in central Lagodekhi.",
    },
    description: {
      ka: "მუზეუმი 1975 წელს დაარსდა. მის კოლექციებში ქვის, ბრინჯაოსა და თიხის ნივთები, სამკაულები, შრომის იარაღები და მონეტებია წარმოდგენილი.",
      en: "Founded in 1975, the museum presents stone, bronze and clay objects, necklaces, tools and numismatic material from Lagodekhi and its surroundings.",
    },
    story: {
      ka: "ექსპოზიცია რეგიონის მატერიალურ კულტურასთან ერთად ეთნოგრაფიულ და ფოტომასალასაც ინახავს. სტუმრობის წინ სამუშაო საათები და ბილეთების ფასი პირდაპირ მუზეუმში შეამოწმეთ.",
      en: "The exhibition also holds ethnographic and photographic material about the region. Confirm current opening hours and ticket prices directly with the museum before visiting.",
    },
    category: "culture",
    image: images.valley,
    imageAlt: {
      ka: "ხედი ლაგოდეხზე და ალაზნის ველზე — საილუსტრაციო ფოტო, მუზეუმის შენობას არ ასახავს",
      en: "View of Lagodekhi and the Alazani valley — representative photo, not the museum building",
    },
    imageIsRepresentative: true,
    credit: "G.N. · CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Lagodekhi_(G.N._2009).jpg",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: { ka: "დაუზუსტებელია", en: "Not confirmed" },
    location: { ka: "ვაშლოვანის ქუჩა 12, ლაგოდეხი", en: "12 Vashlovani Street, Lagodekhi" },
    season: { ka: "მთელი წელი", en: "All year" },
    start: { ka: "მუზეუმის მთავარი შესასვლელი", en: "Museum main entrance" },
    highlights: [
      { ka: "ჰერეთის არქეოლოგიური მასალა", en: "Archaeological material from Hereti" },
      { ka: "ნუმიზმატიკა და შრომის იარაღები", en: "Coins and historic tools" },
      { ka: "ეთნოგრაფიული და ფოტოკოლექციები", en: "Ethnographic and photographic collections" },
    ],
    tips: [
      {
        ka: "სტუმრობის წინ განახლებული სამუშაო საათები შეამოწმეთ.",
        en: "Confirm current opening hours before your visit.",
      },
      {
        ka: "მონახულების ხანგრძლივობა მუზეუმში დააზუსტეთ.",
        en: "Ask the museum about the time needed to visit the collections.",
      },
    ],
    mapUrl: "https://www.openstreetmap.org/search?query=Vashlovani%2012%20Lagodekhi",
    sourceUrl: "https://madloba.info/en/blog/museums-of-georgia/krayevedcheskiy-muzey-lagodekhi/",
  },
  {
    slug: "nature-interpretation-path",
    settlement: { ka: "ლაგოდეხი", en: "Lagodekhi" },
    name: { ka: "ბუნების საგანმანათლებლო ბილიკი", en: "Nature Interpretation Path" },
    eyebrow: { ka: "ოჯახური • 600 მ", en: "Family-friendly • 600 m" },
    summary: {
      ka: "600-მეტრიანი საგანმანათლებლო ბილიკი ვიზიტორთა ცენტრის ეზოში.",
      en: "A 600-metre educational trail in the visitor centre grounds, with interactive stations designed especially for children.",
    },
    description: {
      ka: "600-მეტრიანი ბილიკი ლაგოდეხის დაცული ტერიტორიების ადმინისტრაციის ეზოშია განთავსებული. ბილიკზე ბუნების გასაცნობად 12 ინტერაქტიული სადგურია მოწყობილი.",
      en: "This 600-metre path sits in the protected areas administration grounds. It has 12 interactive stations introducing nature conservation and the local ecosystem.",
    },
    story: {
      ka: "ბილიკი განსაკუთრებით ბავშვებზეა გათვლილი. სტუმრობასთან ერთად ვიზიტორთა ცენტრში მიიღებთ ინფორმაციას ხუთი მონიშნული მარშრუტის, უსაფრთხოების წესებისა და შესაძლო სერვისების შესახებ.",
      en: "The path is designed especially for children. At the visitor centre you can also learn about the five marked trails, safety rules and available services.",
    },
    category: "nature",
    image: images.forest,
    imageAlt: {
      ka: "მზის სხივები ლაგოდეხის ტყის ბილიკზე",
      en: "Sunlight on a forest path in Lagodekhi",
    },
    credit: "Aleksey Muhranoff · CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Lagodekhi_National_Park._Forest.jpg",
    distanceKm: 0.6,
    visitHours: null,
    difficulty: null,
    duration: { ka: "დაუზუსტებელია", en: "Not confirmed" },
    location: { ka: "ვაშლოვანის ქუჩა 197, ლაგოდეხი", en: "197 Vashlovani Street, Lagodekhi" },
    season: { ka: "მთელი წელი", en: "All year" },
    start: { ka: "დაცული ტერიტორიების ვიზიტორთა ცენტრი", en: "Protected Areas Visitor Centre" },
    highlights: [
      { ka: "600 მეტრი მსუბუქი სიარული", en: "An easy 600-metre walk" },
      { ka: "ბავშვებზე მორგებული გამოცდილება", en: "An experience designed for children" },
      { ka: "ვიზიტორთა ცენტრის ინფორმაცია", en: "Guidance from the visitor centre" },
    ],
    tips: [
      {
        ka: "ბილიკების დაგეგმვამდე ეწვიეთ ვიზიტორთა ცენტრს.",
        en: "A useful first stop before choosing a longer trail.",
      },
      {
        ka: "ვიზიტორთა ცენტრში ამინდი და რეგისტრაციის წესები გაარკვიეთ.",
        en: "Ask the visitor centre about weather and registration.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/search?query=Lagodekhi%20Protected%20Areas%20Administration",
    sourceUrl:
      "https://www.apa.gov.ge/en/eco-tourism/servisebi-da-tarifebi/LagodekhiProtectedAreas",
  },
  {
    slug: "ganjala-church",
    name: {
      ka: "განჯალის საყდარი",
      en: "Ganjala Church",
    },
    eyebrow: {
      ka: "განჯალა",
      en: "Ganjala",
    },
    summary: {
      ka: "დარბაზული ეკლესია სოფლის ჩრდილოეთ ნაწილში.",
      en: "A hall church in the northern part of the village.",
    },
    description: {
      ka: "გამოცემის მიხედვით, ეკლესია განვითარებულ შუა საუკუნეებში უნდა იყოს აგებული და გვიან შუა საუკუნეებში გადაკეთებული. 2021 წლის აღწერაში დაზიანებული და მცენარეებით დაფარულია.",
      en: "The publication suggests medieval construction and later medieval alterations. Its 2021 description records damage and vegetation.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 24.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 24.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი განჯალა",
      en: "Ganjala village",
    },
    settlement: {
      ka: "განჯალა",
      en: "Ganjala",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "განჯალა",
      en: "Ganjala",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.862212&mlon=46.145287#map=16/41.862212/46.145287",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "გამოცემის მიხედვით, ეკლესია განვითარებულ შუა საუკუნეებში უნდა იყოს აგებული და გვიან შუა საუკუნეებში გადაკეთებული. 2021 წლის აღწერაში დაზიანებული და მცენარეებით დაფარულია.",
          en: "The publication suggests medieval construction and later medieval alterations. Its 2021 description records damage and vegetation.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 24). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 24). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "gurgeniani-castle-house",
    name: {
      ka: "გურგენიანის ციხე-სახლი",
      en: "Gurgeniani Castle House",
    },
    eyebrow: {
      ka: "გურგენიანი",
      en: "Gurgeniani",
    },
    summary: {
      ka: "ციხე-სახლი სოფლის ჩრდილო-დასავლეთ კიდეში.",
      en: "A castle-house on the northwestern edge of the village.",
    },
    description: {
      ka: "გვიანი შუა საუკუნეების მართკუთხა ნაგებობა ორი არათანაბარი ნაწილისგან შედგებოდა. 2021 წლის აღწერაში ნანგრევების სახითაა შემორჩენილი.",
      en: "The late medieval rectangular building consisted of two unequal sections. The 2021 publication records surviving ruins.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 24.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 24.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი გურგენიანი",
      en: "Gurgeniani village",
    },
    settlement: {
      ka: "გურგენიანი",
      en: "Gurgeniani",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "გურგენიანი",
      en: "Gurgeniani",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.852439&mlon=46.204171#map=16/41.852439/46.204171",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "გვიანი შუა საუკუნეების მართკუთხა ნაგებობა ორი არათანაბარი ნაწილისგან შედგებოდა. 2021 წლის აღწერაში ნანგრევების სახითაა შემორჩენილი.",
          en: "The late medieval rectangular building consisted of two unequal sections. The 2021 publication records surviving ruins.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 24). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 24). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "gurgeniani-st-george",
    name: {
      ka: "გურგენიანის წმინდა გიორგის ეკლესია",
      en: "Gurgeniani St George Church",
    },
    eyebrow: {
      ka: "გურგენიანი",
      en: "Gurgeniani",
    },
    summary: {
      ka: "შუა საუკუნეების ეკლესია ციხე-სახლთან ახლოს.",
      en: "A medieval church near the castle-house.",
    },
    description: {
      ka: "მკვლევრები ეკლესიას არქიტექტურული ნიშნებით განვითარებულ შუა საუკუნეებს მიაკუთვნებენ. XVI საუკუნეში იგი განუახლებიათ და სამრეკლო დაუმატებიათ.",
      en: "Researchers date the church to the medieval period by its architecture. It was renovated and given a bell tower in the 16th century.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 25.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 25.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი გურგენიანი",
      en: "Gurgeniani village",
    },
    settlement: {
      ka: "გურგენიანი",
      en: "Gurgeniani",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "გურგენიანი",
      en: "Gurgeniani",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.852550&mlon=46.203820#map=16/41.852550/46.203820",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "მკვლევრები ეკლესიას არქიტექტურული ნიშნებით განვითარებულ შუა საუკუნეებს მიაკუთვნებენ. XVI საუკუნეში იგი განუახლებიათ და სამრეკლო დაუმატებიათ.",
          en: "Researchers date the church to the medieval period by its architecture. It was renovated and given a bell tower in the 16th century.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 25). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 25). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "vardisubani-old-church",
    name: {
      ka: "ვარდისუბნის ძველი ეკლესია",
      en: "Vardisubani Old Church",
    },
    eyebrow: {
      ka: "ვარდისუბანი",
      en: "Vardisubani",
    },
    summary: {
      ka: "გვიანი შუა საუკუნეების დარბაზული ეკლესია.",
      en: "A late medieval hall church.",
    },
    description: {
      ka: "ეკლესია ნატეხი და რიყის ქვითა და აგურითაა ნაგები. კვლევა მას გვიან შუა საუკუნეებს მიაკუთვნებს, დასავლეთის მინაშენს კი სავარაუდოდ XVI–XVII საუკუნეებით ათარიღებს. 2021 წლის აღწერაში ეკლესია ძლიერ დაზიანებულია.",
      en: "The church is built of rubble stone, river stone and brick. The study dates it to the late Middle Ages and tentatively dates its western annex to the 16th–17th centuries. The 2021 description records severe damage.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 26.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 26.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი ვარდისუბანი",
      en: "Vardisubani village",
    },
    settlement: {
      ka: "ვარდისუბანი",
      en: "Vardisubani",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "ვარდისუბანი",
      en: "Vardisubani",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.765912&mlon=46.149052#map=16/41.765912/46.149052",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "ეკლესია ნატეხი და რიყის ქვითა და აგურითაა ნაგები. კვლევა მას გვიან შუა საუკუნეებს მიაკუთვნებს, დასავლეთის მინაშენს კი სავარაუდოდ XVI–XVII საუკუნეებით ათარიღებს. 2021 წლის აღწერაში ეკლესია ძლიერ დაზიანებულია.",
          en: "The church is built of rubble stone, river stone and brick. The study dates it to the late Middle Ages and tentatively dates its western annex to the 16th–17th centuries. The 2021 description records severe damage.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 26). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 26). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "vardisubani-virgin-mary",
    name: {
      ka: "ვარდისუბნის ღვთისმშობლის ეკლესია",
      en: "Vardisubani Church of the Virgin Mary",
    },
    eyebrow: {
      ka: "ვარდისუბანი",
      en: "Vardisubani",
    },
    summary: {
      ka: "XX საუკუნის დასაწყისის გუმბათოვანი ეკლესია.",
      en: "A domed church built in the early 20th century.",
    },
    description: {
      ka: "ეკლესიის სამხრეთით სამსართულიანი სამრეკლოა. აღწერა ეფუძნება 2021 წლის სამეცნიერო გამოცემას.",
      en: "A three-storey bell tower stands south of the church. The description follows the 2021 scholarly publication.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 26.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 26.",
    },
    category: "history",
    image: "/vardisubani-virgin-mary.jpg",
    imageAlt: {
      ka: "გერმანული ეკლესია ვარდისუბანში — საილუსტრაციო ფოტო, ღვთისმშობლის ეკლესიას არ ასახავს",
      en: "German church in Vardisubani — representative photo, not the Church of the Virgin Mary",
    },
    imageIsRepresentative: true,
    credit: "Kakhi Kuloshvili · CC BY-SA 4.0",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Church_of_the_Assumption_of_the_Virgin_(1).jpg",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი ვარდისუბანი",
      en: "Vardisubani village",
    },
    settlement: {
      ka: "ვარდისუბანი",
      en: "Vardisubani",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "ვარდისუბანი",
      en: "Vardisubani",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.77124986&mlon=46.1467582#map=16/41.77124986/46.1467582",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "ეკლესიის სამხრეთით სამსართულიანი სამრეკლოა. აღწერა ეფუძნება 2021 წლის სამეცნიერო გამოცემას.",
          en: "A three-storey bell tower stands south of the church. The description follows the 2021 scholarly publication.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 26). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 26). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "tela-archangels",
    name: {
      ka: "თელას მთავარანგელოზთა მონასტერი",
      en: "Tela Archangels Monastery",
    },
    eyebrow: {
      ka: "თელა",
      en: "Tela",
    },
    summary: {
      ka: "სამონასტრო კომპლექსი თელას ქედზე.",
      en: "A monastic complex on the Tela ridge.",
    },
    description: {
      ka: "კომპლექსში ადრეული შუა საუკუნეების ბაზილიკა და მცირე ეკლესია შედიოდა. ბაზილიკა ალექსანდრე II-მ და დედოფალმა თინათინმა 1574–1594 წლებში აღადგინეს. 2021 წლის აღწერაში კომპლექსი ნანგრევებადაა შემორჩენილი.",
      en: "The complex included an early medieval basilica and a small church. Alexander II and Queen Tinatin restored the basilica in 1574–1594. The 2021 publication records ruins.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 28.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 28.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი თელა",
      en: "Tela village",
    },
    settlement: {
      ka: "თელა",
      en: "Tela",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "თელა",
      en: "Tela",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.814522&mlon=46.156185#map=16/41.814522/46.156185",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "კომპლექსში ადრეული შუა საუკუნეების ბაზილიკა და მცირე ეკლესია შედიოდა. ბაზილიკა ალექსანდრე II-მ და დედოფალმა თინათინმა 1574–1594 წლებში აღადგინეს. 2021 წლის აღწერაში კომპლექსი ნანგრევებადაა შემორჩენილი.",
          en: "The complex included an early medieval basilica and a small church. Alexander II and Queen Tinatin restored the basilica in 1574–1594. The 2021 publication records ruins.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 28). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 28). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "tela-fortress",
    name: {
      ka: "თელას ციხე",
      en: "Tela Fortress",
    },
    eyebrow: {
      ka: "თელა",
      en: "Tela",
    },
    summary: {
      ka: "ციხის ნანგრევები თელას ქედზე.",
      en: "Fortress ruins on the Tela ridge.",
    },
    description: {
      ka: "მკვლევრები ციხეს ადრეულ შუა საუკუნეებს მიაკუთვნებენ. შემორჩენილია კარიბჭის მონაკვეთი და მართკუთხა კოშკების ნაწილები; სრული გეგმის აღდგენა დაზიანების გამო ვერ ხერხდება.",
      en: "Researchers attribute the fortress to the early medieval period. Parts of the gate and rectangular towers survive; damage prevents reconstruction of the full plan.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 30.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 30.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი თელა",
      en: "Tela village",
    },
    settlement: {
      ka: "თელა",
      en: "Tela",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "თელა",
      en: "Tela",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.817140&mlon=46.148240#map=16/41.817140/46.148240",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "მკვლევრები ციხეს ადრეულ შუა საუკუნეებს მიაკუთვნებენ. შემორჩენილია კარიბჭის მონაკვეთი და მართკუთხა კოშკების ნაწილები; სრული გეგმის აღდგენა დაზიანების გამო ვერ ხერხდება.",
          en: "Researchers attribute the fortress to the early medieval period. Parts of the gate and rectangular towers survive; damage prevents reconstruction of the full plan.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 30). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 30). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "kabali-caravanserai",
    name: {
      ka: "კაბალის ქარვასლა-ფუნდუკი",
      en: "Kabali Caravanserai",
    },
    eyebrow: {
      ka: "კაბალი",
      en: "Kabali",
    },
    summary: {
      ka: "ქარვასლა გრემი–შემახის ისტორიულ გზაზე.",
      en: "A caravanserai on the historic Gremi–Shamakhi road.",
    },
    description: {
      ka: "XVI–XVII საუკუნეების ნაგებობა სავაჭრო გზას ემსახურებოდა. მოგვიანებით თავდაცვითი დანიშნულება შეიძინა. ვახუშტი ბაგრატიონი მას კართუბნის ციხედ მოიხსენიებს.",
      en: "The 16th–17th-century building served the trade road and later acquired a defensive role. Vakhushti Bagrationi refers to it as Kartubani Fortress.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 31.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 31.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი კაბალი",
      en: "Kabali village",
    },
    settlement: {
      ka: "კაბალი",
      en: "Kabali",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "კაბალი",
      en: "Kabali",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.845161&mlon=46.127123#map=16/41.845161/46.127123",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "XVI–XVII საუკუნეების ნაგებობა სავაჭრო გზას ემსახურებოდა. მოგვიანებით თავდაცვითი დანიშნულება შეიძინა. ვახუშტი ბაგრატიონი მას კართუბნის ციხედ მოიხსენიებს.",
          en: "The 16th–17th-century building served the trade road and later acquired a defensive role. Vakhushti Bagrationi refers to it as Kartubani Fortress.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 31). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 31). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "kochalo-basilica",
    name: {
      ka: "ქოჩალოს ბაზილიკა — ლაგოდეხის მონასტერი",
      en: "Kochalo Basilica — Lagodekhi Monastery",
    },
    eyebrow: {
      ka: "ლაგოდეხი",
      en: "Lagodekhi",
    },
    summary: {
      ka: "ორნავიანი ბაზილიკა ქოჩალოს ქედზე.",
      en: "A two-nave basilica on the Kochalo ridge.",
    },
    description: {
      ka: "2021 წლის კვლევა ბაზილიკას VI–VII საუკუნეებით ათარიღებს. 2019 წელს სამხრეთის შესასვლელთან XI საუკუნის დასაწყისის ასომთავრული წარწერა აღმოაჩინეს.",
      en: "The 2021 study dates the basilica to the 6th–7th centuries. An early 11th-century Asomtavruli inscription was discovered at its southern entrance in 2019.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 35.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 35.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "ქალაქი ლაგოდეხი",
      en: "Lagodekhi town",
    },
    settlement: {
      ka: "ლაგოდეხი",
      en: "Lagodekhi",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "ლაგოდეხი",
      en: "Lagodekhi",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.836200&mlon=46.286091#map=16/41.836200/46.286091",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "2021 წლის კვლევა ბაზილიკას VI–VII საუკუნეებით ათარიღებს. 2019 წელს სამხრეთის შესასვლელთან XI საუკუნის დასაწყისის ასომთავრული წარწერა აღმოაჩინეს.",
          en: "The 2021 study dates the basilica to the 6th–7th centuries. An early 11th-century Asomtavruli inscription was discovered at its southern entrance in 2019.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 35). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 35). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "kazan-church",
    name: {
      ka: "ყაზანის ღვთისმშობლის ხატის ეკლესია",
      en: "Church of the Kazan Icon of the Virgin Mary",
    },
    eyebrow: {
      ka: "ლაგოდეხი",
      en: "Lagodekhi",
    },
    summary: {
      ka: "XIX საუკუნის ბოლოს აგებული ეკლესია ქალაქში.",
      en: "A church built in the town in the late 19th century.",
    },
    description: {
      ka: "XIX საუკუნის ბოლოს რომანულ სტილში აგებულ სამნავიან ეკლესიას დასავლეთით სამრეკლო აქვს. გასაბჭოების შემდეგ დეკორატიული გუმბათები მოანგრიეს; შენობას კლუბად და საწყობად იყენებდნენ.",
      en: "The late 19th-century Romanesque church has three naves and a western bell tower. After Soviet rule was established, its decorative domes were removed and the building was used as a club and warehouse.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 37.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 37.",
    },
    category: "history",
    image: "/kazan-church.jpg",
    imageAlt: {
      ka: "ყაზანის ღვთისმშობლის ხატის ეკლესია ლაგოდეხში",
      en: "Church of the Kazan Icon of the Virgin Mary in Lagodekhi",
    },
    credit: "Yasuhiro Kojima · CC BY-SA 4.0",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Kazan_Mother_of_God_Church_in_Lagodekhi_1.jpg",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "ქალაქი ლაგოდეხი",
      en: "Lagodekhi town",
    },
    settlement: {
      ka: "ლაგოდეხი",
      en: "Lagodekhi",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "ლაგოდეხი",
      en: "Lagodekhi",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl: "https://www.openstreetmap.org/?mlat=41.82360&mlon=46.27535#map=16/41.82360/46.27535",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "XIX საუკუნის ბოლოს რომანულ სტილში აგებულ სამნავიან ეკლესიას დასავლეთით სამრეკლო აქვს. გასაბჭოების შემდეგ დეკორატიული გუმბათები მოანგრიეს; შენობას კლუბად და საწყობად იყენებდნენ.",
          en: "The late 19th-century Romanesque church has three naves and a western bell tower. After Soviet rule was established, its decorative domes were removed and the building was used as a club and warehouse.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 37). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 37). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "leliani-st-theodore",
    name: {
      ka: "ლელიანის წმინდა თევდორეს ეკლესია",
      en: "Leliani St Theodore Church",
    },
    eyebrow: {
      ka: "ლელიანი",
      en: "Leliani",
    },
    summary: {
      ka: "ისტორიული ეკლესია სოფლის სასაფლაოზე.",
      en: "A historic church in the village cemetery.",
    },
    description: {
      ka: "2021 წლის კვლევა ეკლესიას X–XI საუკუნეებით ათარიღებს; დაცული ტერიტორიების სააგენტო XI–XII საუკუნეებს უთითებს. XVI საუკუნის მეორე ნახევარში ეკლესია განაახლეს და სამხრეთის მინაშენზე სამრეკლო ააგეს.",
      en: "The 2021 study dates the church to the 10th–11th centuries; the Agency of Protected Areas gives the 11th–12th centuries. In the later 16th century it was renovated and a bell tower added over the southern annex.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 39.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 39.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი ლელიანი",
      en: "Leliani village",
    },
    settlement: {
      ka: "ლელიანი",
      en: "Leliani",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "ლელიანი",
      en: "Leliani",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.819299&mlon=45.953632#map=16/41.819299/45.953632",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "2021 წლის კვლევა ეკლესიას X–XI საუკუნეებით ათარიღებს; დაცული ტერიტორიების სააგენტო XI–XII საუკუნეებს უთითებს. XVI საუკუნის მეორე ნახევარში ეკლესია განაახლეს და სამხრეთის მინაშენზე სამრეკლო ააგეს.",
          en: "The 2021 study dates the church to the 10th–11th centuries; the Agency of Protected Areas gives the 11th–12th centuries. In the later 16th century it was renovated and a bell tower added over the southern annex.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 39). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 39). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "leliani-chreli-sakdari",
    name: {
      ka: "ლელიანის ჭრელი საყდარი",
      en: "Leliani Chreli Sakdari",
    },
    eyebrow: {
      ka: "ლელიანი",
      en: "Leliani",
    },
    summary: {
      ka: "XVI–XVII საუკუნეების ეკლესია სოფლის სამხრეთ-აღმოსავლეთით.",
      en: "A 16th–17th-century church southeast of the village.",
    },
    description: {
      ka: "დარბაზული ეკლესია ვენახებში დგას. 2021 წლის აღწერის მიხედვით, დასავლეთის მინაშენი დანგრეულია.",
      en: "The hall church stands among vineyards. The 2021 description records a ruined western annex.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 42.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 42.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი ლელიანი",
      en: "Leliani village",
    },
    settlement: {
      ka: "ლელიანი",
      en: "Leliani",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "ლელიანი",
      en: "Leliani",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.796768&mlon=45.967140#map=16/41.796768/45.967140",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "დარბაზული ეკლესია ვენახებში დგას. 2021 წლის აღწერის მიხედვით, დასავლეთის მინაშენი დანგრეულია.",
          en: "The hall church stands among vineyards. The 2021 description records a ruined western annex.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 42). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 42). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "matsimi-caravanserai",
    name: {
      ka: "მაწიმის ქარვასლა-ფუნდუკი",
      en: "Matsimi Caravanserai",
    },
    eyebrow: {
      ka: "მაწიმი",
      en: "Matsimi",
    },
    summary: {
      ka: "ისტორიული ქარვასლა სასაზღვრო ზონაში.",
      en: "A historic caravanserai in the border zone.",
    },
    description: {
      ka: "ნაგებობა გრემი–შემახის საქარავნო გზას ემსახურებოდა. მისი ნაწილი აზერბაიჯანის ტერიტორიაზეა. სტუმრობა წინასწარ უნდა შეთანხმდეს შესაბამის უწყებასთან.",
      en: "The building served the Gremi–Shamakhi caravan road. Part lies in Azerbaijan. Access must be arranged with the relevant authority in advance.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 46.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 46.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი მაწიმი",
      en: "Matsimi village",
    },
    settlement: {
      ka: "მაწიმი",
      en: "Matsimi",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "მაწიმი",
      en: "Matsimi",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.775830&mlon=46.303210#map=16/41.775830/46.303210",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "ნაგებობა გრემი–შემახის საქარავნო გზას ემსახურებოდა. მისი ნაწილი აზერბაიჯანის ტერიტორიაზეა. სტუმრობა წინასწარ უნდა შეთანხმდეს შესაბამის უწყებასთან.",
          en: "The building served the Gremi–Shamakhi caravan road. Part lies in Azerbaijan. Access must be arranged with the relevant authority in advance.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 46). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 46). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "mskhalgori-monastery",
    name: {
      ka: "მსხალგორის სამონასტრო კომპლექსი",
      en: "Mskhalgori Monastic Complex",
    },
    eyebrow: {
      ka: "მსხალგორი",
      en: "Mskhalgori",
    },
    summary: {
      ka: "სამონასტრო ნანგრევები მსხალგორის ქედზე.",
      en: "Monastic ruins on the Mskhalgori ridge.",
    },
    description: {
      ka: "კომპლექსში ორნავიანი ბაზილიკა, წმინდა გიორგის ეკლესია, საწნახელი და სამეურნეო ნაგებობები შედიოდა. კვლევა მშენებლობის ეტაპებს VII–XIV საუკუნეებს უკავშირებს. არქეოლოგიური სამუშაოები 2015–2018 წლებში ჩატარდა.",
      en: "The complex included a two-nave basilica, St George Church, a wine press and domestic buildings. The study places its phases in the 7th–14th centuries. Excavations took place in 2015–2018.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 48.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 48.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი მსხალგორი",
      en: "Mskhalgori village",
    },
    settlement: {
      ka: "მსხალგორი",
      en: "Mskhalgori",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "მსხალგორი",
      en: "Mskhalgori",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.882396&mlon=46.192972#map=16/41.882396/46.192972",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "კომპლექსში ორნავიანი ბაზილიკა, წმინდა გიორგის ეკლესია, საწნახელი და სამეურნეო ნაგებობები შედიოდა. კვლევა მშენებლობის ეტაპებს VII–XIV საუკუნეებს უკავშირებს. არქეოლოგიური სამუშაოები 2015–2018 წლებში ჩატარდა.",
          en: "The complex included a two-nave basilica, St George Church, a wine press and domestic buildings. The study places its phases in the 7th–14th centuries. Excavations took place in 2015–2018.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 48). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 48). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "lako-st-nino",
    name: {
      ka: "ლაკოს წმინდა ნინოს ეკლესია",
      en: "Lako St Nino Church",
    },
    eyebrow: {
      ka: "მსხალგორი",
      en: "Mskhalgori",
    },
    summary: {
      ka: "დარბაზული ეკლესია კაბალის ხეობაში.",
      en: "A hall church in the Kabali valley.",
    },
    description: {
      ka: "ეკლესია მსხალგორის ჩრდილო-დასავლეთით, მდინარე კაბალის მარცხენა მხარეს მდებარეობს. მკვლევრები მას განვითარებულ შუა საუკუნეებს მიაკუთვნებენ.",
      en: "The church lies northwest of Mskhalgori, on the left bank of the Kabali River. Researchers attribute it to the medieval period.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 52.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 52.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი მსხალგორი",
      en: "Mskhalgori village",
    },
    settlement: {
      ka: "მსხალგორი",
      en: "Mskhalgori",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "მსხალგორი",
      en: "Mskhalgori",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.900140&mlon=46.167140#map=16/41.900140/46.167140",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "ეკლესია მსხალგორის ჩრდილო-დასავლეთით, მდინარე კაბალის მარცხენა მხარეს მდებარეობს. მკვლევრები მას განვითარებულ შუა საუკუნეებს მიაკუთვნებენ.",
          en: "The church lies northwest of Mskhalgori, on the left bank of the Kabali River. Researchers attribute it to the medieval period.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 52). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 52). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "natsiskvilari-st-theodore",
    name: {
      ka: "ნაწისქვილარის წმინდა თევდორეს ეკლესია",
      en: "Natsiskvilari St Theodore Church",
    },
    eyebrow: {
      ka: "ნაწისქვილარი",
      en: "Natsiskvilari",
    },
    summary: {
      ka: "გვიანი შუა საუკუნეების ეკლესია სოფლის დასავლეთით.",
      en: "A late medieval church west of the village.",
    },
    description: {
      ka: "დარბაზული ეკლესია ვენახებში, გზის პირას დგას. ნაგებია ნატეხი და რიყის ქვით. 2021 წლის გამოცემაში აღდგენილადაა აღწერილი.",
      en: "The hall church stands beside a road among vineyards and is built of rubble and river stone. The 2021 publication describes it as restored.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 53.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 53.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი ნაწისქვილარი",
      en: "Natsiskvilari village",
    },
    settlement: {
      ka: "ნაწისქვილარი",
      en: "Natsiskvilari",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "ნაწისქვილარი",
      en: "Natsiskvilari",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.805716&mlon=46.109014#map=16/41.805716/46.109014",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "დარბაზული ეკლესია ვენახებში, გზის პირას დგას. ნაგებია ნატეხი და რიყის ქვით. 2021 წლის გამოცემაში აღდგენილადაა აღწერილი.",
          en: "The hall church stands beside a road among vineyards and is built of rubble and river stone. The 2021 publication describes it as restored.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 53). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 53). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "onanauri-virgin-mary",
    name: {
      ka: "ონანაურის ღვთისმშობლის ეკლესია",
      en: "Onanauri Church of the Virgin Mary",
    },
    eyebrow: {
      ka: "ონანაური",
      en: "Onanauri",
    },
    summary: {
      ka: "ეკლესია შიდა და გარე კედლის მხატვრობით.",
      en: "A church with interior and exterior wall paintings.",
    },
    description: {
      ka: "ეკლესია სოფლის სასაფლაოზე დგას. განვითარებულ შუა საუკუნეებშია აგებული და XVI–XVII საუკუნეებში აღდგენილი და მოხატული. მხატვრობა დასავლეთის ფასადზეცაა შემორჩენილი.",
      en: "The church stands in the village cemetery. It was built in the medieval period and restored and painted in the 16th–17th centuries. Paintings also survive on the western facade.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 54.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 54.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი ონანაური",
      en: "Onanauri village",
    },
    settlement: {
      ka: "ონანაური",
      en: "Onanauri",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "ონანაური",
      en: "Onanauri",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.812604&mlon=45.998499#map=16/41.812604/45.998499",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "ეკლესია სოფლის სასაფლაოზე დგას. განვითარებულ შუა საუკუნეებშია აგებული და XVI–XVII საუკუნეებში აღდგენილი და მოხატული. მხატვრობა დასავლეთის ფასადზეცაა შემორჩენილი.",
          en: "The church stands in the village cemetery. It was built in the medieval period and restored and painted in the 16th–17th centuries. Paintings also survive on the western facade.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 54). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 54). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "salesavi-church",
    name: {
      ka: "სალესავის ხევის ეკლესია",
      en: "Salesavi Gorge Church",
    },
    eyebrow: {
      ka: "რაჭისუბანი",
      en: "Rachisubani",
    },
    summary: {
      ka: "შუა საუკუნეების ეკლესია რაჭისუბნის ჩრდილო-აღმოსავლეთით.",
      en: "A medieval church northeast of Rachisubani.",
    },
    description: {
      ka: "დარბაზული ეკლესია სალესავის ხევში მდებარეობს. მკვლევრები მას განვითარებულ შუა საუკუნეებს მიაკუთვნებენ. მისასვლელი გზა წინასწარ უნდა დაზუსტდეს.",
      en: "The hall church is in the Salesavi gorge. Researchers attribute it to the medieval period. Confirm the access route before visiting.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 55.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 55.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი რაჭისუბანი",
      en: "Rachisubani village",
    },
    settlement: {
      ka: "რაჭისუბანი",
      en: "Rachisubani",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "რაჭისუბანი",
      en: "Rachisubani",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.833894&mlon=46.320708#map=16/41.833894/46.320708",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "დარბაზული ეკლესია სალესავის ხევში მდებარეობს. მკვლევრები მას განვითარებულ შუა საუკუნეებს მიაკუთვნებენ. მისასვლელი გზა წინასწარ უნდა დაზუსტდეს.",
          en: "The hall church is in the Salesavi gorge. Researchers attribute it to the medieval period. Confirm the access route before visiting.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 55). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 55). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "sakobo-st-george",
    name: {
      ka: "საქობოს წმინდა გიორგის ეკლესია",
      en: "Sakobo St George Church",
    },
    eyebrow: {
      ka: "საქობო",
      en: "Sakobo",
    },
    summary: {
      ka: "ეკლესია სოფლის ჩრდილო-დასავლეთით.",
      en: "A church northwest of the village.",
    },
    description: {
      ka: "გამოცემის მიხედვით, ეკლესია XV–XVI საუკუნეებით თარიღდება. მოგვიანებით განახლებამ მისი თავდაპირველი სახე მნიშვნელოვნად შეცვალა.",
      en: "The publication dates the church to the 15th–16th centuries. Later restoration substantially changed its original appearance.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 57.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 57.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი საქობო",
      en: "Sakobo village",
    },
    settlement: {
      ka: "საქობო",
      en: "Sakobo",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "საქობო",
      en: "Sakobo",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.753632&mlon=46.117719#map=16/41.753632/46.117719",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "გამოცემის მიხედვით, ეკლესია XV–XVI საუკუნეებით თარიღდება. მოგვიანებით განახლებამ მისი თავდაპირველი სახე მნიშვნელოვნად შეცვალა.",
          en: "The publication dates the church to the 15th–16th centuries. Later restoration substantially changed its original appearance.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 57). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 57). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "fodaani-st-george",
    name: {
      ka: "ფოდაანის წმინდა გიორგის ეკლესია",
      en: "Fodaani St George Church",
    },
    eyebrow: {
      ka: "ფოდაანი",
      en: "Fodaani",
    },
    summary: {
      ka: "ისტორიული ეკლესია სოფლის სასაფლაოზე.",
      en: "A historic church in the village cemetery.",
    },
    description: {
      ka: "საარქივო აღწერები თავდაპირველ ეკლესიას IX–X საუკუნეებით ათარიღებს. XVI–XVII საუკუნეებში იგი აგურით განუახლებიათ. XXI საუკუნის დასაწყისის აღდგენამ ძველი არქიტექტურული სახე შეცვალა.",
      en: "Archival descriptions date the original church to the 9th–10th centuries. It was renovated with brick in the 16th–17th centuries. Early 21st-century restoration changed its historic appearance.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 57.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 57.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი ფოდაანი",
      en: "Fodaani village",
    },
    settlement: {
      ka: "ფოდაანი",
      en: "Fodaani",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "ფოდაანი",
      en: "Fodaani",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.799054&mlon=46.028135#map=16/41.799054/46.028135",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "საარქივო აღწერები თავდაპირველ ეკლესიას IX–X საუკუნეებით ათარიღებს. XVI–XVII საუკუნეებში იგი აგურით განუახლებიათ. XXI საუკუნის დასაწყისის აღდგენამ ძველი არქიტექტურული სახე შეცვალა.",
          en: "Archival descriptions date the original church to the 9th–10th centuries. It was renovated with brick in the 16th–17th centuries. Early 21st-century restoration changed its historic appearance.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 57). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 57). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "pona-trinity",
    name: {
      ka: "ფონას წმინდა სამების კომპლექსი",
      en: "Pona Holy Trinity Complex",
    },
    eyebrow: {
      ka: "ფონა",
      en: "Pona",
    },
    summary: {
      ka: "ეკლესია, ეკვდერი და სამრეკლო სოფლის ჩრდილო-დასავლეთით.",
      en: "A church, chapel and bell tower northwest of the village.",
    },
    description: {
      ka: "კომპლექსი XVI საუკუნის მეორე ნახევრით თარიღდება. ეკლესია დარბაზულია, დასავლეთით ორსართულიანი სამრეკლო აქვს. ტაძარი და ეკვდერი 2010 წელს აღადგინეს.",
      en: "The complex dates to the second half of the 16th century. The hall church has a two-storey western bell tower. The church and chapel were restored in 2010.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 59.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 59.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი ფონა",
      en: "Pona village",
    },
    settlement: {
      ka: "ფონა",
      en: "Pona",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "ფონა",
      en: "Pona",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.868071&mlon=46.111523#map=16/41.868071/46.111523",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "კომპლექსი XVI საუკუნის მეორე ნახევრით თარიღდება. ეკლესია დარბაზულია, დასავლეთით ორსართულიანი სამრეკლო აქვს. ტაძარი და ეკვდერი 2010 წელს აღადგინეს.",
          en: "The complex dates to the second half of the 16th century. The hall church has a two-storey western bell tower. The church and chapel were restored in 2010.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 59). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 59). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "shroma-north-church",
    name: {
      ka: "შრომის ჩრდილოეთის ეკლესია",
      en: "Shroma Northern Church",
    },
    eyebrow: {
      ka: "შრომა",
      en: "Shroma",
    },
    summary: {
      ka: "დარბაზული ეკლესიის ნანგრევები სოფლის ჩრდილოეთით.",
      en: "Ruins of a hall church north of the village.",
    },
    description: {
      ka: "ეკლესია შრომისხევის მარჯვენა მხარეს, ქედზე მდებარეობს. კვლევის მიხედვით, განვითარებულ შუა საუკუნეებში უნდა იყოს აგებული. 2021 წლის აღწერა ჩამონგრეულ კამარასა და დაზიანებულ კედლებს აღნიშნავს.",
      en: "The church is on a ridge on the right bank of Shromiskhevi. The study suggests medieval construction. Its 2021 description records a collapsed vault and damaged walls.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 60.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 60.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი შრომა",
      en: "Shroma village",
    },
    settlement: {
      ka: "შრომა",
      en: "Shroma",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "შრომა",
      en: "Shroma",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.844971&mlon=46.256615#map=16/41.844971/46.256615",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "ეკლესია შრომისხევის მარჯვენა მხარეს, ქედზე მდებარეობს. კვლევის მიხედვით, განვითარებულ შუა საუკუნეებში უნდა იყოს აგებული. 2021 წლის აღწერა ჩამონგრეულ კამარასა და დაზიანებულ კედლებს აღნიშნავს.",
          en: "The church is on a ridge on the right bank of Shromiskhevi. The study suggests medieval construction. Its 2021 description records a collapsed vault and damaged walls.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 60). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 60). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "shroma-south-church",
    name: {
      ka: "შრომის სამხრეთის ეკლესია",
      en: "Shroma Southern Church",
    },
    eyebrow: {
      ka: "შრომა",
      en: "Shroma",
    },
    summary: {
      ka: "ადრეული შუა საუკუნეების ეკლესიის ნანგრევები.",
      en: "Ruins of an early medieval church.",
    },
    description: {
      ka: "ეკლესია სოფლის სამხრეთით, შრომისხევის მარცხენა მხარეს მდებარეობს. ჩრდილოეთისა და სამხრეთის გალერეები ჰქონდა. 2021 წლის აღწერის მიხედვით, შემორჩენილია ჩრდილოეთის გალერეა და სხვა ნაწილების კონტურები.",
      en: "The church lies south of the village on the left bank of Shromiskhevi. It had northern and southern galleries. The 2021 publication records the northern gallery and outlines of other sections.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 61.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 61.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი შრომა",
      en: "Shroma village",
    },
    settlement: {
      ka: "შრომა",
      en: "Shroma",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "შრომა",
      en: "Shroma",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.775733&mlon=46.228000#map=16/41.775733/46.228000",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "ეკლესია სოფლის სამხრეთით, შრომისხევის მარცხენა მხარეს მდებარეობს. ჩრდილოეთისა და სამხრეთის გალერეები ჰქონდა. 2021 წლის აღწერის მიხედვით, შემორჩენილია ჩრდილოეთის გალერეა და სხვა ნაწილების კონტურები.",
          en: "The church lies south of the village on the left bank of Shromiskhevi. It had northern and southern galleries. The 2021 publication records the northern gallery and outlines of other sections.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 61). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 61). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "khoshatiani-virgin-mary",
    name: {
      ka: "ხოშატიანის ღვთისმშობლის ეკლესია",
      en: "Khoshatiani Church of the Virgin Mary",
    },
    eyebrow: {
      ka: "ხოშატიანი",
      en: "Khoshatiani",
    },
    summary: {
      ka: "ეკლესია XVI–XVII საუკუნეების მხატვრობით.",
      en: "A church with 16th–17th-century wall paintings.",
    },
    description: {
      ka: "დარბაზული ეკლესია სასაფლაოზე დგას. გამოცემა ტაძარსა და სამრეკლოს სავარაუდოდ XVI საუკუნით ათარიღებს. დასავლეთით ორსართულიანი სამრეკლოა; შიგნით მხატვრობის ფრაგმენტებია აღწერილი.",
      en: "The hall church stands in a cemetery. The publication tentatively dates the church and bell tower to the 16th century. A two-storey tower stands west; fragments of interior paintings are documented.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 62.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 62.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "სოფელი ხოშატიანი",
      en: "Khoshatiani village",
    },
    settlement: {
      ka: "ხოშატიანი",
      en: "Khoshatiani",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "ხოშატიანი",
      en: "Khoshatiani",
    },
    highlights: [],
    tips: [
      {
        ka: "მონახულებამდე გადაამოწმეთ მისასვლელი გზა და წვდომის პირობები. ნანგრევების კედლებზე ნუ ახვალთ.",
        en: "Confirm the access route and visiting conditions. Do not climb ruined walls.",
      },
    ],
    mapUrl:
      "https://www.openstreetmap.org/?mlat=41.843494&mlon=46.030803#map=16/41.843494/46.030803",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "დარბაზული ეკლესია სასაფლაოზე დგას. გამოცემა ტაძარსა და სამრეკლოს სავარაუდოდ XVI საუკუნით ათარიღებს. დასავლეთით ორსართულიანი სამრეკლოა; შიგნით მხატვრობის ფრაგმენტებია აღწერილი.",
          en: "The hall church stands in a cemetery. The publication tentatively dates the church and bell tower to the 16th century. A two-storey tower stands west; fragments of interior paintings are documented.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "მონაცემები აღებულია 2021 წლის გამოცემიდან (გვ. 62). ძეგლის დღევანდელი მდგომარეობა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on the 2021 publication (p. 62). The present condition must be checked locally.",
        },
      },
    ],
  },
  {
    slug: "lagodekhi-fortress",
    name: {
      ka: "ლაგოდეხის ციხის ნაშთები",
      en: "Lagodekhi Fortress Remains",
    },
    eyebrow: {
      ka: "ლაგოდეხი",
      en: "Lagodekhi",
    },
    summary: {
      ka: "გვიანი შუა საუკუნეების ციხის ნაშთები ქალაქის ცენტრში.",
      en: "Late medieval fortress remains in the town centre.",
    },
    description: {
      ka: "2021 წლის გამოცემა ქალაქის ცენტრში, კერძო საკარმიდამო ნაკვეთებში შემორჩენილ ციხის ნაშთებს აღწერს. XVII–XVIII საუკუნეებისთვის დამახასიათებელი გალავანი მართკუთხა იყო და კუთხეებში ოთხი კოშკი ჰქონდა. ადრეული ლაკუასტის ციხესთან მისი გაიგივება დაუდასტურებელია.",
      en: "The 2021 publication describes fortress remains within private household plots in central Lagodekhi. The rectangular enclosure had four corner towers, a layout characteristic of the 17th–18th centuries. Its identification with the earlier Lakuasti fortress is unconfirmed.",
    },
    story: {
      ka: "წყარო: ქეთევან დიღმელაშვილი და დავით ყვავაძე, „ლაგოდეხის მუნიციპალიტეტის ისტორიული ძეგლები“, 2021, გვ. 33.",
      en: "Source: Ketevan Digmelashvili and David Kvavadze, Historical Heritage of Lagodekhi Municipality, 2021, p. 33.",
    },
    category: "history",
    image: "",
    imageAlt: {
      ka: "",
      en: "",
    },
    credit: "",
    creditUrl: "",
    distanceKm: null,
    visitHours: null,
    difficulty: null,
    duration: {
      ka: "დაუზუსტებელია",
      en: "Not confirmed",
    },
    location: {
      ka: "ლაგოდეხი",
      en: "Lagodekhi",
    },
    season: {
      ka: "წვდომა წინასწარ დააზუსტეთ",
      en: "Confirm access in advance",
    },
    start: {
      ka: "ლაგოდეხი",
      en: "Lagodekhi",
    },
    settlement: {
      ka: "ლაგოდეხი",
      en: "Lagodekhi",
    },
    highlights: [],
    tips: [
      {
        ka: "ნაშთები კერძო ნაკვეთებშია. შესვლამდე მიიღეთ მესაკუთრის თანხმობა; ზუსტი მდებარეობა და წვდომა წინასწარ დააზუსტეთ.",
        en: "The remains are on private plots. Obtain the owner’s permission before entering and confirm the exact location and access in advance.",
      },
    ],
    mapUrl: "https://www.openstreetmap.org/search?query=Lagodekhi%20Georgia",
    sourceUrl: "https://dspace.nplg.gov.ge/handle/1234/361856",
    historyStages: [
      {
        period: {
          ka: "ისტორიული აღწერა",
          en: "Historical record",
        },
        text: {
          ka: "2021 წლის გამოცემა ქალაქის ცენტრში, კერძო საკარმიდამო ნაკვეთებში შემორჩენილ ციხის ნაშთებს აღწერს. XVII–XVIII საუკუნეებისთვის დამახასიათებელი გალავანი მართკუთხა იყო და კუთხეებში ოთხი კოშკი ჰქონდა. ადრეული ლაკუასტის ციხესთან მისი გაიგივება დაუდასტურებელია.",
          en: "The 2021 publication describes fortress remains within private household plots in central Lagodekhi. The rectangular enclosure had four corner towers, a layout characteristic of the 17th–18th centuries. Its identification with the earlier Lakuasti fortress is unconfirmed.",
        },
      },
      {
        period: {
          ka: "წყარო · 2021",
          en: "Source · 2021",
        },
        text: {
          ka: "ცნობა ეფუძნება გამოცემის 33-ე გვერდს. დღევანდელი მდგომარეობა და წვდომა ადგილზე უნდა გადამოწმდეს.",
          en: "Based on page 33 of the publication. Present condition and access require local confirmation.",
        },
      },
    ],
  },
];

for (const place of places) {
  const representativeKey = representativeImagesByPlace[place.slug];
  if (!representativeKey) continue;

  const photo = representativeImageDetails[representativeKey];
  place.image = photo.image;
  place.imageAlt = {
    ka: `${photo.scene.ka} — საილუსტრაციო ფოტო; ამ ძეგლს არ ასახავს`,
    en: `${photo.scene.en} — representative photo, not of this site`,
  };
  place.imageIsRepresentative = true;
  place.credit = photo.credit;
  place.creditUrl = photo.creditUrl;
}

export const heritageSource = "https://dspace.nplg.gov.ge/handle/1234/361856";

export const homeImages = images;

export function getPlace(slug: string) {
  return places.find((place) => place.slug === slug);
}

export const timeline = [
  {
    year: { ka: "უძველესი დრო", en: "Ancient times" },
    title: { ka: "ალაზნის ველის ადრეული კვალი", en: "Early traces in the Alazani valley" },
    text: {
      ka: "ლაგოდეხის მუნიციპალიტეტში აღმოჩენილია პრეისტორიული ნამოსახლარები და სამარხები. არქეოლოგიური მასალა ადგილობრივ მუზეუმშიცაა წარმოდგენილი.",
      en: "Prehistoric settlements and burials have been excavated in Lagodekhi municipality. Archaeological material is also displayed in the local museum.",
    },
  },
  {
    year: { ka: "1010–1014 წლები", en: "1010–1014" },
    title: { ka: "პირველი წერილობითი ხსენება", en: "First written mention" },
    text: {
      ka: "2021 წლის კვლევის მიხედვით, ლაგოდეხი მელქისედეკ I-ის 1010–1014 წლების საბუთში იხსენიება. ტერიტორია ისტორიული ჰერეთის ნაწილია.",
      en: "The 2021 study identifies a mention of Lagodekhi in a document of Catholicos Melkisedek I from 1010–1014. The area is part of historic Hereti.",
    },
  },
  {
    year: "1912",
    title: { ka: "ლაგოდეხის ნაკრძალის დაარსება", en: "Lagodekhi Reserve established" },
    text: {
      ka: "1912 წელს შეიქმნა ლაგოდეხის ნაკრძალი — დღევანდელი საქართველოს ტერიტორიაზე პირველი სახელმწიფო ნაკრძალი. დღეს დაცული ტერიტორიები მკაცრ ნაკრძალსა და აღკვეთილს მოიცავს.",
      en: "Lagodekhi Reserve was created in 1912, the first state reserve on the territory of present-day Georgia. Today the protected areas include a strict reserve and a managed reserve.",
    },
  },
  {
    year: "1975",
    title: { ka: "ქალაქის მუზეუმის გახსნა", en: "The town museum opens" },
    text: {
      ka: "მხარეთმცოდნეობის მუზეუმმა არქეოლოგიური, ეთნოგრაფიული, ნუმიზმატიკური და ფოტომასალის შეგროვება და წარმოჩენა დაიწყო.",
      en: "The local history museum began collecting and presenting archaeological, ethnographic, numismatic and photographic material.",
    },
  },
  {
    year: { ka: "დღეს", en: "Today" },
    title: { ka: "ხუთი მონიშნული ბილიკი", en: "Five marked trails" },
    text: {
      ka: "დაცული ტერიტორიების ადმინისტრაცია ხუთ მონიშნულ ტურისტულ ბილიკს აღწერს. ვიზიტორთა ცენტრში შესაძლებელია მარშრუტებისა და უსაფრთხოების წესების გაცნობა.",
      en: "The protected areas administration lists five marked tourist trails. The visitor centre provides information about routes and safety rules.",
    },
  },
] satisfies { year: string | Localized; title: Localized; text: Localized }[];

export const traditions = [
  {
    name: { ka: "ჰერეთობა", en: "Heretoba" },
    timing: { ka: "შემოდგომაზე", en: "In autumn" },
    description: {
      ka: "სახალხო დღესასწაული კულტურული ღონისძიებებით, სპორტული შეჯიბრებებითა და ხალხური რეწვის ნიმუშების გამოფენა-გაყიდვით.",
      en: "A public celebration with cultural events, sports competitions and folk-craft exhibitions and sales.",
    },
  },
  {
    name: { ka: "კოსტაობა", en: "Kostaoba" },
    timing: { ka: "21 სექტემბერი • არეშფერანი", en: "21 September • Areshperani" },
    description: {
      ka: "ოსი მწერლისა და საზოგადო მოღვაწის, კოსტა ხეთაგუროვისადმი მიძღვნილი დღე კულტურული და სპორტული ღონისძიებებით.",
      en: "A day honouring Ossetian writer and public figure Kosta Khetagurov, with cultural and sporting events.",
    },
  },
  {
    name: { ka: "თევდორობა", en: "Tevdoroba" },
    timing: { ka: "ლელიანი • აღდგომამდე 7 კვირა", en: "Leliani • seven weeks before Easter" },
    description: {
      ka: "წმინდა თევდორეს ხსენების დღე. სადღესასწაულო წირვის შემდეგ იმართება სპორტული და კულტურული ღონისძიებები.",
      en: "Saint Theodore’s remembrance day, marked by a festive service alongside cultural and sporting events.",
    },
  },
  {
    name: { ka: "ნოვრუზ-ბაირამობა", en: "Nowruz-Bairamoba" },
    timing: { ka: "გაზაფხულის ბუნიობა", en: "Spring equinox" },
    description: {
      ka: "გაზაფხულისა და ახალი წლის დღესასწაული, რომელსაც მუნიციპალიტეტის აზერბაიჯანული თემი აღნიშნავს.",
      en: "A spring and New Year celebration observed by the municipality’s Azerbaijani community.",
    },
  },
] satisfies { name: Localized; timing: Localized; description: Localized }[];

export function filterPlaces(search: {
  q?: string | undefined;
  category?: string | undefined;
  duration?: string | undefined;
  village?: string | undefined;
}) {
  const q = (search.q ?? "").trim().toLocaleLowerCase();
  return places.filter((place) => {
    const text = [place.name, place.summary, place.location, place.settlement]
      .map((value) => (value ? `${value.ka} ${value.en}` : ""))
      .join(" ")
      .toLocaleLowerCase();
    const category =
      !search.category || search.category === "all" || place.category === search.category;
    const village = !search.village || place.settlement?.ka === search.village;
    const duration =
      !search.duration ||
      search.duration === "all" ||
      (search.duration === "multi"
        ? Boolean(place.days)
        : place.visitHours !== null &&
          ((search.duration === "short" && !place.days && place.visitHours <= 2) ||
            (search.duration === "day" && !place.days && place.visitHours > 2)));
    return (!q || text.includes(q)) && category && village && duration;
  });
}
