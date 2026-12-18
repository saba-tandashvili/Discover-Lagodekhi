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
  credit: string;
  creditUrl: string;
  distanceKm: number;
  visitHours: number;
  days?: number;
  difficulty: Difficulty;
  duration: Localized;
  location: Localized;
  season: Localized;
  start: Localized;
  highlights: Localized[];
  tips: Localized[];
  mapUrl: string;
  sourceUrl: string;
}

const images = {
  ninoskhevi: "/__l5e/assets-v1/3056a4d6-451b-4f2f-8fc3-c8e277fb4377/ninoskhevi-waterfall.webp",
  rocho: "/__l5e/assets-v1/4560644f-2f37-4292-b8a8-57777ecbde2b/rocho-waterfall.webp",
  machi: "/__l5e/assets-v1/a8bd7de9-3957-4f8f-accf-941c2ebbf9df/machi-fortress.webp",
  blackRock: "/__l5e/assets-v1/c177f9f3-193a-4bba-84f1-b88d56483ace/black-rock-lake.webp",
  valley: "/__l5e/assets-v1/8d4711a5-8397-4b33-9aed-da9122456d68/lagodekhi-valley.webp",
  forest: "/__l5e/assets-v1/0c739611-1070-4d02-b424-a8f03abf2073/lagodekhi-forest.webp",
  protected: "/__l5e/assets-v1/62b13a2d-d46d-41ee-a040-27a12025ce33/protected-forest.webp",
} as const;

export const archiveImage =
  "/__l5e/assets-v1/19d03ff9-0796-46c7-8aec-a5f6d5aa050b/lagodekhi-archive-1934.webp";

export const places: Place[] = [
  {
    slug: "ninoskhevi-waterfall",
    name: { ka: "ნინოსხევის ჩანჩქერი", en: "Ninoskhevi Waterfall" },
    eyebrow: { ka: "დიდი ჩანჩქერი • 40 მ", en: "The Great Waterfall • 40 m" },
    summary: {
      ka: "ვიწრო ბილიკი მდინარის ხმას, გრანიტის ბლოკებსა და რელიქტურ მცენარეებს შორის 40-მეტრიან ჩანჩქერამდე მიგიყვანს.",
      en: "A narrow riverside path leads past giant stones and relict plants to a striking 40-metre waterfall.",
    },
    description: {
      ka: "ნინოსხევის ბილიკი გურგენიანის საინფორმაციო ცენტრიდან იწყება და მდინარე ნინოსხევის ხეობას მიჰყვება. გზად შეგხვდებათ პატარა ჩანჩქერები, ტყის გრიალის მოსმენა და ცივი ჰაერი — დასტური, რომ მიზანი უკვე ახლოსაა.",
      en: "The Ninoskhevi trail begins at the Gurgeniani Information Centre and follows the river gorge. Small cascades, forest sounds and cool air accompany you towards the Great Waterfall.",
    },
    story: {
      ka: "ხეობა რელიქტური ფლორით გამოირჩევა. ოფიციალური ბილიკის აღწერა ლაგოდეხის გვირილას, ლაგოდეხის თოვის ბაღახენასა და სხვა იშვიათ მცენარეებს ახსენებს. ჩანჩქერის სიმაღლე დაახლოებით 40 მეტრია.",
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
        ka: "აიღეთ საწონარი, სასმელი წყალი და არასლისლი ფეხსაცმელი.",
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
    name: { ka: "როჭოს ჩანჩქერი", en: "Rocho Waterfall" },
    eyebrow: { ka: "შრომისხევის ხეობა • 6 მ", en: "Shromiskhevi gorge • 6 m" },
    summary: {
      ka: "შრომის ხეობის ტყიანი ბილიკი მდინარის ჯვარედინს, მხატვრულ კლდეებსა და მცირე, მაგრამ ძლიერ ჩანჩქერს აერთიანებს.",
      en: "A forest walk through the Shroma valley combines a river crossing, mossy rocks and a compact, powerful cascade.",
    },
    description: {
      ka: "ბილიკი ვიზიტორთა ცენტრიდან შრომისხევის მიმართულებით გადის. ჯაგრცხილის კორომი თანდათან წიფლის შერეულ ტყეში გადადის, გზა კი მდინარესა და ნინიგორის მთის ფერდობს შორის ეშვება.",
      en: "The trail leaves the visitor centre towards Shromiskhevi. Hornbeam stands give way to mixed beech forest as the path follows the river and the slope of Ninigori mountain.",
    },
    story: {
      ka: "როჭოს ჩანჩქერი, რომელსაც შავი ზვიგენის ჩანჩქერიც უწოდებენ, დაახლოებით 6 მეტრის სიმაღლისაა. მისი მიმართულებით საფეხმავლო და საცხენოსნო ტურებიც იმართება.",
      en: "Rocho Waterfall, also called Black Grouse Waterfall, is around six metres high. Both hiking and horse-riding tours are offered in this direction.",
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
      { ka: "საფეხმავლო და საცხენოსნო არჩევანი", en: "Hiking and horse-riding options" },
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
    name: { ka: "მაჭის ციხე", en: "Machi Fortress" },
    eyebrow: { ka: "ფეოდალური ხანა • ბნელი ხეობა", en: "Medieval heritage • Bneli Kheoba" },
    summary: {
      ka: "ბნელი ხეობის ტყიდან ამავალი ბილიკი შუასაუკუნეების გალავანს, კარის ეკლესიასა და ნაგებობათა ნანგრევებზე მიგიყვანთ.",
      en: "Climb from the forests of Bneli Kheoba to medieval walls, a gate church and the remains of a fortified settlement.",
    },
    description: {
      ka: "მარშრუტი სოფელ მაწიმის საინფორმაციო ცენტრიდან იწყება. ბილიკი ბნელ ხეობას კვეთს, წიფლნარს გადის და მთის კალთაზე ადის, სადაც ციხე-სიმაგრის კედლები იშლება.",
      en: "The route starts at the Matsimi information centre, crosses Bneli Kheoba, passes beech forest and climbs the slope to the fortress walls.",
    },
    story: {
      ka: "მაჭი ფეოდალური ხანის კახეთის მნიშვნელოვან ციხე-სიმაგრედ ითვლება. შემორჩენილია გალავანი, კარის ეკლესია და შენობების ნანგრევები; ოფიციალური აღწერა მიწისქვეშა გასასვლელებსაც ახსენებს.",
      en: "Machi is described as a notable fortress of feudal Kakheti. Its walls, gate church and building remains survive, while the official description also mentions underground passages.",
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
      { ka: "შუასაუკუნეების გალავანი და კარის ეკლესია", en: "Medieval walls and a gate church" },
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
    name: { ka: "შავი კლდის ტბა", en: "Black Rock Lake" },
    eyebrow: { ka: "სამდღიანი მარშრუტი • ალპური ზონა", en: "Three-day route • alpine zone" },
    summary: {
      ka: "ტყიდან სუბალპურ და ალპურ მდელოებამდე ამავალი სამდღიანი მარშრუტი კავკასიონის ხედებითა და მყინვარული ტბით.",
      en: "A three-day journey from forest to subalpine and alpine meadows, ending at a glacial lake beneath the Caucasus ridge.",
    },
    description: {
      ka: "ეს არის ლაგოდეხის ყველაზე მასშტაბური ტურისტული გამოცდილება. გზა დაცული ტერიტორიების ადმინისტრაციიდან იწყება, მეტეოს თავშესაფარს გადის და მეორე დღეს ალპურ სამყაროში ადის.",
      en: "This is Lagodekhi’s most expansive trekking experience. The route begins at the protected areas administration, passes the Meteo shelter and enters the alpine zone on day two.",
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
    visitHours: 24,
    days: 3,
    difficulty: "challenging",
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
    name: { ka: "ლაგოდეხის საკრაევდმცოდნეო მუზეუმი", en: "Lagodekhi Local History Museum" },
    eyebrow: { ka: "არქეოლოგია • ეთნოგრაფია", en: "Archaeology • ethnography" },
    summary: {
      ka: "ჰერეთის არქეოლოგიური აღმოჩენები, ნუმიზმატიკა, ეთნოგრაფიული და ფოტომასალა ქალაქის ცენტრში.",
      en: "Archaeological finds from Hereti alongside coins, ethnographic objects and photographs in central Lagodekhi.",
    },
    description: {
      ka: "მუზეუმი 1975 წელს დაარსდა. მის კოლექციებში ქანდაკი, ბრინჯაოსა და თიხის ნაწარმი, ყელსახვევები, შრომის იარაღები და ნუმიზმატიკური მასალაა წარმოდგენილი.",
      en: "Founded in 1975, the museum presents stone, bronze and clay objects, necklaces, tools and numismatic material from Lagodekhi and its surroundings.",
    },
    story: {
      ka: "ექსპოზიცია რეგიონის მატერიალურ კულტურასთან ერთად ეთნოგრაფიულ და ფოტომასალასაც ინახავს. სტუმრობის წინ სამუშაო საათები და ბილეთების ფასი პირდაპირ მუზეუმში შეამოწმეთ.",
      en: "The exhibition also holds ethnographic and photographic material about the region. Confirm current opening hours and ticket prices directly with the museum before visiting.",
    },
    category: "culture",
    image: images.valley,
    imageAlt: {
      ka: "ლაგოდეხი და ალაზნის ველი კავკასიონის ფონზე",
      en: "Lagodekhi and the Alazani valley below the Caucasus",
    },
    credit: "G.N. · CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Lagodekhi_(G.N._2009).jpg",
    distanceKm: 0,
    visitHours: 1.5,
    difficulty: "easy",
    duration: { ka: "1–1,5 საათი", en: "1–1.5 hours" },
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
        ka: "დაგეგმეთ მშვიდი 1–1,5 საათი კოლექციების სანახავად.",
        en: "Allow a relaxed 1–1.5 hours for the collections.",
      },
    ],
    mapUrl: "https://www.openstreetmap.org/search?query=Vashlovani%2012%20Lagodekhi",
    sourceUrl: "https://madloba.info/en/blog/museums-of-georgia/krayevedcheskiy-muzey-lagodekhi/",
  },
  {
    slug: "nature-interpretation-path",
    name: { ka: "ბუნების საგანმანათლებლო ბილიკი", en: "Nature Interpretation Path" },
    eyebrow: { ka: "ოჯახური • 600 მ", en: "Family-friendly • 600 m" },
    summary: {
      ka: "მოკლე საგანმანათლებლო სიარული ვიზიტორთა ცენტრის ეზოში — პატარა მკვლევარებისთვის და ნაკრძალთან პირველი შეხვედრისთვის.",
      en: "A short educational walk in the visitor centre grounds, designed for young explorers and a first encounter with the reserve.",
    },
    description: {
      ka: "600-მეტრიანი ბილიკი ლაგოდეხის დაცული ტერიტორიების ადმინისტრაციის ეზოშია განთავსებული. ის მცირე დროში აძლევს ბუნების დაცვისა და ადგილობრივი ეკოსისტემის გაცნობის საშუალებას.",
      en: "This 600-metre path sits in the protected areas administration grounds. It offers a compact introduction to nature conservation and the local ecosystem.",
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
    visitHours: 1,
    difficulty: "easy",
    duration: { ka: "დაახლოებით 1 საათი", en: "Around 1 hour" },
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
        ka: "შესანიშნავი პირველი გაჩერებაა ბილიკების დაგეგმვამდე.",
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
];

export const homeImages = images;

export function getPlace(slug: string) {
  return places.find((place) => place.slug === slug);
}

export const timeline = [
  {
    year: { ka: "უძველესი დრო", en: "Ancient times" },
    title: { ka: "ალაზნის ველის ადრეული კვალი", en: "Early traces in the Alazani valley" },
    text: {
      ka: "რეგიონის მუზეუმის არქეოლოგიური კოლექციები ადგილობრივი ცხოვრების მრავალფენიან ისტორიაზე მეტყველებს. Georgia Travel-ის მიმოხილვა ადამიანის აქაურობას ათასწლეულებით თარიღდება.",
      en: "Archaeological collections in the local museum reveal layers of life in the region. Georgia Travel describes human presence here as dating back thousands of years.",
    },
  },
  {
    year: { ka: "VIII საუკუნე", en: "8th century" },
    title: { ka: "პირველი წერილობითი ხსენება", en: "First written mention" },
    text: {
      ka: "ისტორიულ წყაროებში სახელწოდებები Lagoeti, Lakuati და Lakuasti გვხვდება. შემდგომ ეპოქებში ტერიტორია ჰერეთთან და კახეთის სამეფოსთან არის დაკავშირებული.",
      en: "Historical sources use the names Lagoeti, Lakuati and Lakuasti. Later periods connect the territory with Hereti and the Kingdom of Kakheti.",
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
      ka: "საკრაევდმცოდნეო მუზეუმმა არქეოლოგიური, ეთნოგრაფიული, ნუმიზმატიკური და ფოტომასალის შეგროვება და წარმოჩენა დაიწყო.",
      en: "The local history museum began collecting and presenting archaeological, ethnographic, numismatic and photographic material.",
    },
  },
  {
    year: { ka: "დღეს", en: "Today" },
    title: { ka: "ხუთი მონიშნული ბილიკი", en: "Five marked trails" },
    text: {
      ka: "ვიზიტორთა ცენტრი, მონიშნული მარშრუტები და საგანმანათლებლო სივრცეები ბუნების დაცვას ტურისტულ გამოცდილებასთან აკავშირებს.",
      en: "A visitor centre, marked routes and educational spaces connect conservation with the visitor experience.",
    },
  },
] satisfies { year: string | Localized; title: Localized; text: Localized }[];

export const traditions = [
  {
    name: { ka: "ჰერეთობა", en: "Heretoba" },
    timing: { ka: "შემოდგომაზე", en: "In autumn" },
    description: {
      ka: "სახალხო დღესასწაული ადგილობრივ ანსამბლებს, სპორტულ შეჯიბრებებს, ხალხური რეწვის გამოფენა-გაყიდვასა და მუნიციპალიტეტის მიღწევებს აერთიანებს.",
      en: "A public celebration bringing together local ensembles, sports, folk-craft exhibitions and the municipality’s achievements.",
    },
  },
  {
    name: { ka: "კოსტაობა", en: "Kostaoba" },
    timing: { ka: "21 სექტემბერი • არეშფერანი", en: "21 September • Areshperani" },
    description: {
      ka: "კოსტა ხეთაგუროვის ხსოვნისადმი მიძღვნილი დღე კულტურული და სპორტული ღონისძიებებით, ტრადიციული კერძებითა და ქართული სუფრის ადათ-წესებით.",
      en: "A day honouring Kosta Khetagurovi with cultural and sporting events, traditional dishes and the customs of the Georgian supra.",
    },
  },
  {
    name: { ka: "თევდორობა", en: "Tevdoroba" },
    timing: { ka: "ლელიანი • აღდგომამდე 7 კვირა", en: "Leliani • seven weeks before Easter" },
    description: {
      ka: "წმინდა თევდორეს ხსენების დღე სადღესასწაულო წირვის, სპორტული და კულტურული ღონისძიებების გაერთიანებით.",
      en: "Saint Theodore’s remembrance day, marked by a festive service alongside cultural and sporting events.",
    },
  },
  {
    name: { ka: "ნოვრუზ-ბაირამობა", en: "Nowruz-Bairamoba" },
    timing: { ka: "გაზაფხულის გათანასწორება", en: "Spring equinox" },
    description: {
      ka: "დღესასწაული ბუნების გამოცოცხლებასა და ახალი სეზონის დაწყებას უკავშირდება — მუნიციპალიტეტის მრავალფეროვანი კულტურული ტრადიციის ნაწილი.",
      en: "A celebration of nature’s renewal and the new season, part of the municipality’s diverse cultural traditions.",
    },
  },
] satisfies { name: Localized; timing: Localized; description: Localized }[];
