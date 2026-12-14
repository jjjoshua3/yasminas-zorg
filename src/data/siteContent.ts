/**
 * Alle teksten van Yasmina's Zorg.
 * Vervang de bio, het citaat en de keurmerken door Yasmina's eigen woorden.
 * Zet `visible` op true zodra een gegeven echt klopt — verzin niets.
 */

export type Audience = "client" | "org";

export type Credential = {
  id: string;
  label: string;
  detail: string;
  visible: boolean;
};

export type NavItem = {
  id: string;
  label: string;
  audience?: Audience;
  contact?: Audience;
};

export const site = {
  name: "Yasmina's Zorg",
  owner: "Yasmina El Ouadafi",
  legalForm: "Eenmanszaak",
  kvk: "42238881",
  sbi: "88103",
  activity: "Ondersteuning en begeleiding van mensen met een beperking",
  city: "Roosendaal",
  region: "West-Brabant",
  regionLong: "Roosendaal en omgeving, West-Brabant",
  places: [
    "Roosendaal",
    "Wouw",
    "Bergen op Zoom",
    "Halderberge",
    "Rucphen",
    "Etten-Leur",
    "Breda",
  ],
  domain: "yasminaszorg.nl",
  alternateDomain: "yasminas-zorg.nl",
  url: "https://yasminaszorg.nl",
  email: "info@yasminaszorg.nl",
  /**
   * Internationaal nummer, bijvoorbeeld "+31612345678".
   * Leeg laten tot het echte nummer bekend is. Er verschijnt dan geen belknop.
   */
  phone: "",
  /** Volledige WhatsApp-link, bijvoorbeeld "https://wa.me/31612345678". Leeg = verborgen. */
  whatsapp: "",
  responseTime: "Binnen één werkdag",
  subtitle: "Begeleiding in Roosendaal en omstreken",
  pageTitle: "Yasmina's Zorg | Zorg die aanschuift aan uw keukentafel",
  pageDescription:
    "Yasmina El Ouadafi begeleidt mensen met een beperking thuis, in Roosendaal en West-Brabant. Een vast gezicht voor cliënten, familie en zorginstellingen.",
} as const;

export const nav: NavItem[] = [
  { id: "zorgaanbod", label: "Wat ik doe" },
  { id: "werkwijze", label: "Hoe het loopt" },
  { id: "over", label: "Over Yasmina" },
  { id: "instellingen", label: "Voor instellingen", audience: "org" },
  { id: "vragen", label: "Vragen" },
];

export const hero = {
  eyebrow: "Roosendaal en West-Brabant",
  title: "Zorg die aanschuift aan uw keukentafel.",
  intro:
    "Begeleiding voor mensen met een beperking. Thuis, in de gewone week, of als extra gezicht in een zorgteam.",
  primary: "Vrijblijvend kennismaken",
  secondary: "Ik werk ook voor instellingen",
  aside:
    "Eén op één, vanuit Roosendaal. Vergoeding kan via een PGB, de Wmo of de Wlz. Zorginstellingen kunnen me als zelfstandige inzetten.",
};

export const story = {
  lead: "Soms is de dag te groot voor één persoon.",
  paragraphs: [
    "De post stapelt zich op. Iemand ziet al weken op tegen de huisarts. En degene die het altijd oplost, vaak een moeder of een partner, heeft zelf geen middag meer over.",
    "Dan schuif ik aan. Ik ben Yasmina El Ouadafi, en ik begeleid mensen met een beperking in hun eigen huis en in hun eigen week. We beginnen waar het die dag vastloopt. Geen dik dossier op tafel, wel de dingen die nú moeten gebeuren.",
    "U houdt zelf de touwtjes. Ik neem de tijd, ik kom terug, en u hoeft uw verhaal niet elke keer opnieuw te doen.",
  ],
};

export const services = {
  eyebrow: "Wat ik doe",
  title: "Waar ik voor langskom",
  lede: "Elke hulpvraag ziet er anders uit. Dit zijn de dagen waarop mensen me meestal bellen.",
  items: [
    {
      number: "01",
      title: "Thuis, in de gewone week",
      text: "De ochtend heeft soms een zetje nodig. We maken de dag overzichtelijk: post, afspraken, boodschappen, wat er in huis moet gebeuren. U houdt de regie. Ik loop mee tot het weer loopt.",
    },
    {
      number: "02",
      title: "Begeleiding bij een beperking",
      text: "Een beperking is bij iedereen anders. Lichamelijk, verstandelijk, of allebei tegelijk. Ik kijk naar wat wél gaat, en ik dring niet door op plekken waar het schuurt.",
    },
    {
      number: "03",
      title: "Lucht voor wie zelf zorgt",
      text: "Wie zorgt, heeft zelf ook een adempauze nodig. Ik neem een stuk van de dag over, zodat een ouder, partner of kind even weg kan zonder een knoop in de maag.",
    },
    {
      number: "04",
      title: "Een extra gezicht voor een team",
      text: "Zorginstellingen in Roosendaal, Bergen op Zoom, Etten-Leur en Breda kunnen me inhuren. Op een woonlocatie, bij dagbesteding, of ambulant. Kort, of langer als het klikt.",
    },
  ],
};

export const about = {
  eyebrow: "Over mij",
  name: "Yasmina El Ouadafi",
  role: "Begeleider, vanuit Roosendaal",
  paragraphs: [
    "Ik begeleid mensen met een beperking in hun eigen omgeving. Niet vanuit een kantoor ver weg, maar vanuit Roosendaal, in huizen en wijken die ik ken.",
    "Wat ik doe, lijkt soms klein. Samen de post doornemen. Op tijd de deur uit. Een mantelzorger een middag de stad in sturen. Het gaat me om wat iemand zelf nog wil kunnen, niet om een plan dat ergens anders is bedacht.",
    "Yasmina's Zorg is mijn eenmanszaak. U spreekt dus geen loket. U spreekt mij, en de volgende keer weer.",
  ],
  quote: "Ik pas me aan het leven dat er al is. Niet andersom.",
  close:
    "U blijft de baas over uw eigen dag. Afspraken zijn afspraken. En het tempo is van u, niet van mij.",
};

export const approach = {
  eyebrow: "Hoe het loopt",
  title: "Eerst praten, dan pas plannen",
  lede: "Een kennismaking is een gesprek, geen intakeformulier. U mag iemand meenemen.",
  clientTab: "Voor cliënten en familie",
  orgTab: "Voor zorginstellingen",
  steps: [
    {
      n: "1",
      title: "We leren elkaar kennen",
      text: "We bellen, of ik kom bij u thuis. U vertelt wat er speelt, zo lang of zo kort als u wilt. Er zit nergens een handtekening aan vast.",
    },
    {
      n: "2",
      title: "We spreken af wat nodig is",
      text: "Samen zetten we op papier hoe vaak ik kom, wat u zelf blijft doen, en waarbij een familielid of een team meedenkt.",
    },
    {
      n: "3",
      title: "Ik kom terug",
      text: "U krijgt geen wisselend gezicht. Na een paar weken kijken we of het nog klopt, en we schuiven bij als de week anders loopt dan gedacht.",
    },
  ],
  funding: {
    title: "Wie betaalt de begeleiding",
    text: "Dat hangt van uw situatie af. In het gesprek kijk ik met u mee welke route past. Over een toekenning beslis ik niet. Dat doet de gemeente of het zorgkantoor.",
    routes: [
      {
        title: "PGB vanuit de Wmo of de Wlz",
        text: "De meeste mensen betalen individuele begeleiding vanuit een persoonsgebonden budget.",
      },
      {
        title: "Zelf",
        text: "U kunt de begeleiding ook particulier betalen, zonder instantie ertussen.",
      },
      {
        title: "Via een zorgaanbieder",
        text: "Soms huurt een organisatie me in. Dan maak ik de afspraken met hen, en werk ik bij u of op de locatie.",
      },
    ],
  },
  org: {
    intro:
      "Heeft uw team een gat in het rooster, of zoekt u iemand die een bewoner echt leert kennen? Ik spring bij als zelfstandige. Ik stem af met de mensen die er al werken, en ik kom opdagen als het is afgesproken.",
    regionLabel: "Waar",
    region:
      "West-Brabant, met Roosendaal als basis. Ook Bergen op Zoom, Etten-Leur en Breda.",
    servicesLabel: "Waarvoor",
    services: [
      "Ambulante begeleiding",
      "Woonlocaties en woongroepen",
      "Dagbesteding",
      "Korte klussen en langere opdrachten",
    ],
    cta: "Vraag of ik beschikbaar ben",
    note: "U hoort meestal binnen één werkdag van me.",
  },
};

export const business = {
  title: "Kwaliteit & zakelijke gegevens",
  rows: [
    { label: "Onderneming", value: `${site.name} (${site.legalForm.toLowerCase()})` },
    { label: "Eigenaar", value: site.owner },
    { label: "KvK", value: site.kvk },
    { label: "Vestigingsplaats", value: site.city },
    { label: "Activiteit", value: `${site.activity} (SBI ${site.sbi})` },
  ],
  principle:
    "Ik werk transparant en volgens de geldende regels voor zorg en ondersteuning.",
  credentials: [
    {
      id: "vog",
      label: "Verklaring Omtrent het Gedrag (VOG)",
      detail: "",
      visible: false,
    },
    {
      id: "wtza",
      label: "Wtza-melding",
      detail: "",
      visible: false,
    },
    {
      id: "klachten",
      label: "Klachtenregeling",
      detail: "",
      visible: false,
    },
    {
      id: "verzekering",
      label: "Beroepsaansprakelijkheidsverzekering",
      detail: "",
      visible: false,
    },
  ] satisfies Credential[],
};

export const faq = {
  eyebrow: "Nog even praktisch",
  title: "Vragen die ik vaak hoor",
  items: [
    {
      q: "In welke regio werkt u?",
      a: "Ik rijd vanuit Roosendaal. Wouw, Bergen op Zoom, Halderberge, Rucphen, Etten-Leur en Breda horen daarbij. Woont u net buiten dat gebied, stuur dan toch een bericht. Soms past het wel.",
    },
    {
      q: "Hoe gaat een eerste kennismaking?",
      a: "We bellen, of ik kom bij u thuis. U vertelt wat er speelt. Daarna beslist u zelf of u verder wilt. Er wordt niets in rekening gebracht voor dat gesprek.",
    },
    {
      q: "Kan dit vanuit een PGB worden betaald?",
      a: "Vaak wel. Individuele begeleiding wordt regelmatig betaald uit een persoonsgebonden budget, vanuit de Wmo of de Wlz. Het kan ook particulier, of via een zorgaanbieder die mij inhuurt. De gemeente of het zorgkantoor beslist over een toekenning. Dat kan ik niet toezeggen.",
    },
    {
      q: "Kunnen zorginstellingen u inhuren?",
      a: "Ja. Woonlocaties, dagbesteding en bemiddelaars kunnen me als zelfstandige inzetten, voor een korte klus of een langere periode in West-Brabant. Mijn KvK-nummer is 42238881.",
    },
    {
      q: "Wat doet u met mijn gegevens?",
      a: "Ik vraag alleen wat ik nodig heb om u te antwoorden en de begeleiding voor te bereiden. Deze site plaatst geen cookies en volgt u niet. Ik gebruik uw bericht niet voor reclame en ik verkoop niets. Wilt u iets laten verwijderen, mail dan naar info@yasminaszorg.nl. De uitgebreide uitleg staat in de privacyverklaring.",
    },
  ],
};

export const contact = {
  eyebrow: "Contact",
  title: "Zullen we kennismaken?",
  lede: "Schrijf in een paar zinnen wat er speelt. Voor uzelf, voor iemand thuis, of voor een team. Ik antwoord meestal binnen één werkdag.",
  areaLabel: "Werkgebied",
  area: "Roosendaal & West-Brabant",
  emailLabel: "E-mail",
  responseLabel: "Reactietijd",
  call: "Bellen",
  whatsapp: "WhatsApp",
  formTitle: "Stuur een bericht",
  clientTab: "Kennismaking / zorgvraag",
  clientTabShort: "Kennismaking",
  orgTab: "Aanvraag zorginstelling / ZZP-inzet",
  orgTabShort: "Zorginstelling",
  consent:
    "Ik vind het goed dat Yasmina's Zorg deze gegevens gebruikt om contact met mij op te nemen.",
  privacyHint: "Uw gegevens gebruik ik alleen om te reageren op uw vraag.",
  privacyLink: "Lees de privacyverklaring",
  submitClient: "Verstuur mijn vraag",
  submitOrg: "Verstuur de aanvraag",
  sending: "Bezig met versturen…",
  successTitle: "Dank u wel",
  successText:
    "Uw bericht is verstuurd. U hoort meestal binnen één werkdag van Yasmina.",
  again: "Nog een bericht sturen",
  fail: "Het versturen lukte niet. Mail uw bericht gerust direct.",
  fields: {
    naam: "Naam",
    voorWie: "Voor wie is de vraag?",
    woonplaats: "Woonplaats",
    voorkeur: "Hoe mag ik contact opnemen?",
    telefoon: "Telefoon",
    email: "E-mail",
    bericht: "Korte omschrijving",
    organisatie: "Naam organisatie",
    contactpersoon: "Contactpersoon",
    locatie: "Locatie of regio",
    periode: "Gewenste periode of doelgroep",
  },
  voorWie: [
    { value: "mezelf", label: "Voor mezelf" },
    { value: "familielid", label: "Voor een familielid" },
    { value: "client", label: "Voor een cliënt" },
  ],
  voorkeur: [
    { value: "telefoon", label: "Telefoon" },
    { value: "email", label: "E-mail" },
  ],
  placeholders: {
    bericht: "Bijvoorbeeld: hulp bij de dagstructuur, twee ochtenden per week.",
    periode: "Bijvoorbeeld: april tot juni, woongroep volwassenen.",
    orgBericht: "Waar kan ik bij helpen, en wanneer heeft u iemand nodig?",
  },
};

export const footer = {
  summary:
    "Zorg die aanschuift aan de keukentafel. Begeleiding voor mensen met een beperking, in Roosendaal en West-Brabant.",
  navTitle: "Navigatie",
  businessTitle: "Zakelijke gegevens",
  privacyTitle: "Privacy & toegankelijkheid",
  privacyCta: "Privacyverklaring",
  noCookies: "Deze site gebruikt geen cookies en geen volgscripts.",
  textSize: "Tekstgrootte kunt u bovenaan de pagina groter zetten.",
  credit: "Ontworpen door:",
  creditName: "jjjjoshua3",
  creditUrl: "https://jjjjoshua3.nl",
};

export const privacy = {
  title: "Privacyverklaring",
  intro: "Hier staat wat ik met uw gegevens doe.",
  sections: [
    {
      title: "Wie is verantwoordelijk?",
      text: `${site.owner} is verantwoordelijk voor ${site.name}, een eenmanszaak in ${site.city} (KvK ${site.kvk}). Vragen over privacy kunt u sturen naar ${site.email}.`,
    },
    {
      title: "Welke gegevens?",
      text: "Als u het formulier invult, ontvang ik wat u zelf invult: uw naam, contactgegevens, woonplaats of organisatie, en uw bericht. Belt of mailt u zelf, dan bewaar ik alleen wat nodig is om u te antwoorden.",
    },
    {
      title: "Waarom?",
      text: "Ik gebruik deze gegevens alleen om contact met u op te nemen over een kennismaking, een zorgvraag of een opdracht. Niet voor nieuwsbrieven of reclame.",
    },
    {
      title: "Hoe lang?",
      text: "Ik bewaar een bericht zo lang als nodig is om uw vraag af te handelen. Daarna verwijder ik het, tenzij ik het wettelijk langer moet bewaren.",
    },
    {
      title: "Delen met anderen?",
      text: "Ik verkoop uw gegevens niet. Ik geef ze niet door aan anderen, behalve als de wet dat vraagt. Het formulier op deze site wordt — zodra de site bij Netlify staat — verwerkt door Netlify, alleen om het bericht bij mij te bezorgen.",
    },
    {
      title: "Cookies",
      text: "Deze website plaatst geen cookies en laadt geen volgscripts. Uw tekstgrootte-voorkeur blijft alleen in uw eigen browser staan, op dit apparaat.",
    },
    {
      title: "Uw rechten",
      text: `U kunt vragen om inzage, verbetering of verwijdering van uw gegevens. Stuur daarvoor een e-mail naar ${site.email}. U kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens.`,
    },
  ],
};

export function phoneHref(phone: string) {
  const compact = phone.replace(/\s/g, "");
  return compact ? `tel:${compact}` : "";
}

export function whatsappHref(phone: string, explicit: string) {
  if (explicit) return explicit;
  const digits = phone.replace(/[^\d]/g, "");
  return digits ? `https://wa.me/${digits}` : "";
}

export function buildJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "MedicalBusiness"],
    name: site.name,
    description: site.pageDescription,
    url: site.url,
    email: site.email,
    image: `${site.url}${mediaLogoPath()}`,
    founder: { "@type": "Person", name: site.owner },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: "Noord-Brabant",
      addressCountry: "NL",
    },
    areaServed: site.places.map((name) => ({
      "@type": "City",
      name,
    })),
    identifier: {
      "@type": "PropertyValue",
      name: "KvK",
      value: site.kvk,
    },
    knowsAbout: services.items.map((item) => item.title),
  };

  if (site.phone) data.telephone = site.phone;
  return data;
}

function mediaLogoPath() {
  return "/media/hero.jpg";
}
