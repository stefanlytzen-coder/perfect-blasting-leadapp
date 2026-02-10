export interface FormField {
  name: string;
  label: string;
  type: "chips" | "select" | "text" | "textarea" | "number" | "phone" | "email" | "checkbox";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  helperText?: string;
}

export interface FormSchema {
  step1: FormField[];
  step2: FormField[];
  step3: FormField[];
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  teaser: string;
  teaserBullets: [string, string, string];
  panelIntro: string;
  panelBullets: [string, string, string];
  panelProcess: [string, string];
  trustLine: string;
  seoTitle: string;
  seoDescription: string;
  popular?: boolean;
  formSchema: FormSchema;
}

// Shared step 2 and step 3 for all services
const sharedStep2: FormField[] = [
  {
    name: "lokation",
    label: "Postnr/by",
    type: "text",
    required: true,
    placeholder: "F.eks. 6870 Ølgod",
  },
  {
    name: "timing",
    label: "Hvornår skal arbejdet udføres?",
    type: "select",
    required: true,
    options: ["Snarest muligt", "1–2 uger", "Fleksibel"],
  },
  {
    name: "note",
    label: "Evt. bemærkninger",
    type: "textarea",
    required: false,
    placeholder: "Beskriv evt. særlige forhold...",
  },
];

const sharedStep3: FormField[] = [
  {
    name: "name",
    label: "Navn",
    type: "text",
    required: true,
    placeholder: "Dit fulde navn",
  },
  {
    name: "phone",
    label: "Telefon",
    type: "phone",
    required: true,
    placeholder: "12 34 56 78",
  },
  {
    name: "email",
    label: "Email (valgfrit)",
    type: "email",
    required: false,
    placeholder: "din@email.dk",
  },
  {
    name: "consent",
    label: "Jeg accepterer, at Perfect Blasting må kontakte mig vedr. min forespørgsel.",
    type: "checkbox",
    required: true,
  },
];

export const services: Service[] = [
  {
    id: "sandblaesning",
    slug: "sandblaesning",
    title: "Sandblæsning",
    subtitle: "Tør eller våd metode",
    teaser: "Fjern rust, maling og belægninger — klar til ny finish.",
    teaserBullets: [
      "Fjerner rust og gammel maling",
      "Tør eller våd metode",
      "Klar til videre behandling",
    ],
    panelIntro:
      "Vi sandblæser alt fra trailere og maskindele til facader og betonoverflader. Metoden vælges efter emnet — tør sandblæsning til robust rensning, våd metode ved støvfølsomme omgivelser.",
    panelBullets: [
      "Renser helt ned til bunden — rust, maling og belægninger fjernes effektivt",
      "Du får anbefaling om tør eller våd metode ud fra dit emne",
      "Efterbehandling (lakering, imprægnering) kan tilbydes samme sted",
    ],
    panelProcess: [
      "1. Beskriv emnet, så vi kan vurdere den rigtige metode",
      "2. Vi vender tilbage med pris og næste skridt",
    ],
    trustLine: "Svar indenfor 24 timer — uforpligtende og gratis",
    seoTitle: "Sandblæsning i Vestjylland — tør og våd metode",
    seoDescription:
      "Professionel sandblæsning af metal, træ og beton. Få et uforpligtende tilbud på 2 minutter.",
    popular: true,
    formSchema: {
      step1: [
        {
          name: "materiale",
          label: "Hvilket materiale skal behandles?",
          type: "chips",
          required: true,
          options: ["Metal", "Træ", "Beton", "Andet"],
        },
        {
          name: "fjernes",
          label: "Hvad skal fjernes?",
          type: "chips",
          required: true,
          options: ["Maling", "Rust", "Bundmaling", "Andet"],
        },
        {
          name: "omfang",
          label: "Omfang af opgaven",
          type: "select",
          required: true,
          options: ["Lille (under 5 m²)", "Medium (5–20 m²)", "Stor (over 20 m²)"],
        },
      ],
      step2: sharedStep2,
      step3: sharedStep3,
    },
  },
  {
    id: "hojtryksvask",
    slug: "hojtryksvask",
    title: "Højtryksvask",
    subtitle: "Fliser, facade og tag",
    teaser: "Højtryksrens af fliser, facade og tag — synligt renere.",
    teaserBullets: [
      "Synligt resultat med det samme",
      "Tryk tilpasset underlaget",
      "Fast pris ud fra m²",
    ],
    panelIntro:
      "Fliser, facader og tage samler med tiden skidt, alger og belægninger. Vi renser med professionelt udstyr og tilpasser trykket, så overfladen bliver ren uden at tage skade.",
    panelBullets: [
      "Rensning uden at beskadige fuge eller overflade",
      "Fast pris pr. m² — ingen overraskelser bagefter",
      "Kombiner med imprægnering, så resultatet holder længere",
    ],
    panelProcess: [
      "1. Fortæl os hvilken overflade og ca. areal",
      "2. Vi sender et klart tilbud samme dag eller næste hverdag",
    ],
    trustLine: "Hurtig tilbagemelding — typisk samme dag",
    seoTitle: "Højtryksrens af fliser, facade og tag",
    seoDescription:
      "Professionel højtryksvask med tilpasset tryk. Fast pris pr. kvadratmeter. Uforpligtende tilbud.",
    popular: true,
    formSchema: {
      step1: [
        {
          name: "overflade",
          label: "Hvilken overflade skal vaskes?",
          type: "chips",
          required: true,
          options: ["Fliser", "Tag", "Facade", "Træ", "Andet"],
        },
        {
          name: "areal_m2",
          label: "Ca. areal i m²",
          type: "number",
          required: true,
          placeholder: "F.eks. 50",
        },
      ],
      step2: sharedStep2,
      step3: sharedStep3,
    },
  },
  {
    id: "lakering",
    slug: "lakering",
    title: "Lakering",
    subtitle: "Finish der holder",
    teaser: "Holdbar lakering med flot finish — tilpasset dit emne.",
    teaserBullets: [
      "Ensartet og holdbar overflade",
      "Vælg selv farve og glans",
      "Beskytter mod rust og slid",
    ],
    panelIntro:
      "En god lakering kræver ordentligt forarbejde og den rigtige maling. Vi rådgiver om farve, glans og type — og sørger for en finish, der holder i brug og vejr.",
    panelBullets: [
      "Forarbejde inkluderet — afsyring eller sandblæsning efter behov",
      "Industriel kvalitet til trailere, maskiner og stålkonstruktioner",
      "Du vælger selv farve (RAL) og glansgrad",
    ],
    panelProcess: [
      "1. Beskriv dit emne og evt. ønsker til farve",
      "2. Vi ringer dig op med pris og tidspunkt",
    ],
    trustLine: "Rådgivning inkluderet — ring eller skriv",
    seoTitle: "Lakering af metal og stål — Ølgod",
    seoDescription:
      "Professionel lakering med forarbejde inkluderet. Vælg farve og glans. Kontakt os for et uforpligtende tilbud.",
    popular: false,
    formSchema: {
      step1: [
        {
          name: "emne",
          label: "Hvad skal lakeres?",
          type: "text",
          required: true,
          placeholder: "F.eks. trailer, maskine, gelænder...",
        },
        {
          name: "farve",
          label: "Ønsket farve (valgfrit)",
          type: "text",
          required: false,
          placeholder: "F.eks. sort, RAL 9005...",
        },
      ],
      step2: sharedStep2,
      step3: sharedStep3,
    },
  },
  {
    id: "impraegnering",
    slug: "impraegnering",
    title: "Imprægnering",
    subtitle: "Mindre vedligehold",
    teaser: "Beskyt fliser og facade mod fugt og snavs — hold det pænt længere.",
    teaserBullets: [
      "Afviser vand og snavs",
      "Forlænger rensens effekt",
      "Ideel efter højtryksrens",
    ],
    panelIntro:
      "Imprægnering skaber en usynlig beskyttelse, der gør det sværere for vand, alger og snavs at trænge ind. Overfladen holder sig pænere og er nemmere at rengøre næste gang.",
    panelBullets: [
      "Virker på fliser, beton, murværk og tegl",
      "Kan påføres lige efter rensning — kombiner og spar tid",
      "Effekten varer typisk 5–8 år afhængig af overflade",
    ],
    panelProcess: [
      "1. Angiv overfladetype og ca. areal",
      "2. Du får pris og anbefaling i løbet af en hverdag",
    ],
    trustLine: "Tilbud uden forpligtelse — vi ringer kun hvis du vil",
    seoTitle: "Imprægnering af fliser, facade og beton",
    seoDescription:
      "Beskyt dine overflader mod fugt og tilsmudsning. Holder i flere år. Få tilbud i dag.",
    popular: false,
    formSchema: {
      step1: [
        {
          name: "overflade",
          label: "Hvilken overflade skal imprægneres?",
          type: "chips",
          required: true,
          options: ["Fliser", "Tag", "Facade", "Træ"],
        },
        {
          name: "areal_m2",
          label: "Ca. areal i m²",
          type: "number",
          required: true,
          placeholder: "F.eks. 50",
        },
      ],
      step2: sharedStep2,
      step3: sharedStep3,
    },
  },
  {
    id: "algebehandling",
    slug: "algebehandling",
    title: "Algebehandling",
    subtitle: "Forebyg genvækst",
    teaser: "Stop alger på tag, fliser og facade — og hold det pænt længere.",
    teaserBullets: [
      "Fjerner alger og mos",
      "Bremser genvækst markant",
      "Kan kombineres med rens",
    ],
    panelIntro:
      "Alger og mos breder sig hurtigt, særligt på skyggesider og fugtige overflader. Vi behandler med professionelle midler, der både fjerner eksisterende vækst og reducerer gendannelse.",
    panelBullets: [
      "Virker på tage, facader, fliser og træværk",
      "Miljøvenlige produkter, der ikke skader beplantning",
      "Kan kombineres med højtryksrens for bedste resultat",
    ],
    panelProcess: [
      "1. Beskriv område og omfang",
      "2. Vi kontakter dig med pris og tidspunkt",
    ],
    trustLine: "Professionelle produkter — miljøvenlig behandling",
    seoTitle: "Algebehandling og fjernelse af mos",
    seoDescription:
      "Effektiv behandling af alger og mos på tag, facade og fliser. Forebygger genvækst. Få et tilbud.",
    popular: false,
    formSchema: {
      step1: [
        {
          name: "overflade",
          label: "Hvilken overflade skal behandles?",
          type: "chips",
          required: true,
          options: ["Tag", "Facade", "Fliser"],
        },
        {
          name: "areal_m2",
          label: "Ca. areal i m²",
          type: "number",
          required: true,
          placeholder: "F.eks. 100",
        },
      ],
      step2: sharedStep2,
      step3: sharedStep3,
    },
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

// Business info for JSON-LD
export const businessInfo = {
  name: "Perfect Blasting ApS",
  telephone: "+4542411179",
  email: "pb@perfect-blasting.dk",
  address: {
    streetAddress: "Solvænget 112",
    postalCode: "6870",
    addressLocality: "Ølgod",
    addressCountry: "DK",
  },
  url: "https://perfect-blasting.dk",
  areaServed: "Danmark",
};
