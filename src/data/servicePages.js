import {
  Inbox, MousePointerClick, PenTool, Repeat, Search, Send, Sparkles, Workflow,
} from 'lucide-react'

// Innehåll för tjänstesidorna. Varje sida renderas av src/components/ServicePage.jsx.
// /annonsering har en egen landningssida: src/pages/AnnonseringLanding.jsx.
// `tjanst` måste matcha ett av valen i TJANSTER i src/components/ContactForm.jsx (annars blir inget val förvalt).

const omWilma =
  'Bakom STYR står Wilma Deleryd, med bakgrund från Handelshögskolan i Göteborg och erfarenhet av att arbeta med tillväxtbolag och entreprenörer.'

export const servicePages = {
  hemsidor: {
    path: '/hemsidor',
    tjanst: 'Hemsida',
    meta: {
      title: 'Hemsidor med SEO- och AI-optimering | STYR',
      description:
        'Mobilanpassade hemsidor som syns på Google och i AI-sök som ChatGPT, Claude och Gemini. Byggda för att ge fler förfrågningar.',
    },
    label: 'HEMSIDOR · SEO · AI-OPTIMERING',
    heading: 'Hemsidor som syns och som får kunder att höra av sig.',
    intro:
      'Vi bygger mobilanpassade hemsidor och landningssidor som ser bra ut och driver affärer. Varje sajt är SEO-optimerad för Google och AI-optimerad så att ni hittas även när kunder söker via ChatGPT, Claude, Gemini och Perplexity.',
    cta: 'Boka ett gratis möte',
    ctaNote: 'Kostnadsfritt och utan förpliktelser.',
    includesHeading: 'Det här hjälper vi er med.',
    includes: [
      {
        icon: PenTool,
        title: 'Design och struktur',
        body: 'En sajt som speglar ert varumärke och gör det enkelt för besökare att förstå vad ni gör och ta nästa steg.',
      },
      {
        icon: Search,
        title: 'SEO-optimering',
        body: 'Teknisk SEO, snabba laddtider och innehåll som är strukturerat så att Google förstår vad ni erbjuder och för vem.',
      },
      {
        icon: Sparkles,
        title: 'AI-optimering',
        body: 'Innehåll och strukturerad data som gör det lätt för AI-assistenter att hitta, förstå och rekommendera er.',
      },
      {
        icon: MousePointerClick,
        title: 'Formulär och flöden',
        body: 'Kontaktformulär, bokningsflöden och e-handel som fungerar, så att besök blir förfrågningar.',
      },
    ],
    stepsHeading: 'Så kommer vi igång.',
    steps: [
      { title: 'Samtal', body: 'Vi pratar om ert företag, era kunder och vad sajten ska åstadkomma.' },
      { title: 'Förslag och design', body: 'Ni får ett upplägg för struktur, innehåll och design att ta ställning till.' },
      { title: 'Bygge och lansering', body: 'Vi bygger, testar och lanserar sajten och ser till att den är redo att synas.' },
    ],
    whyHeading: 'En sajt byggd för att växa med er.',
    why: [
      omWilma,
      'Eftersom vi även arbetar med synlighet och automation bygger vi sajter som är redo att ta emot trafik, mäta resultat och byggas vidare på.',
    ],
    showCase: false,
    formHeading: 'Boka ett gratis intromöte.',
    formIntro: 'Ett kostnadsfritt möte på 30 minuter där vi går igenom er hemsida och vad den behöver för att ge fler förfrågningar. Ingen förberedelse krävs från er sida.',
  },

  digitalaVerktyg: {
    path: '/digitala-verktyg',
    tjanst: 'Automation och CRM',
    meta: {
      title: 'Automation, CRM och leadhantering i Göteborg | STYR',
      description:
        'Samla alla förfrågningar på ett ställe och följ upp varje lead och kund automatiskt. CRM, integrationer och AI-agenter för små och medelstora företag.',
    },
    label: 'CRM · UPPFÖLJNING · INTEGRATIONER',
    heading: 'Varje lead och kund följs\u00a0upp. Automatiskt.',
    intro:
      'Det mesta av tillväxten sitter i det som händer efter klicket. Vi samlar era förfrågningar på ett ställe, svarar direkt, följer upp tills det blir affär och ser till att kunderna kommer tillbaka.',
    cta: 'Boka ett gratis möte',
    ctaNote: 'Kostnadsfritt och utan förpliktelser.',
    includesHeading: 'Det här tar vi hand om.',
    includes: [
      {
        icon: Inbox,
        title: 'CRM och leadhantering',
        body: 'Förfrågningar från annonser, hemsida och bokning hamnar på samma ställe, så att ni ser vem som hört av sig och vad som är nästa steg.',
      },
      {
        icon: Send,
        title: 'Automatisk uppföljning',
        body: 'Den som hör av sig får svar direkt. Offerter och förfrågningar följs upp utan att någon behöver komma ihåg det.',
      },
      {
        icon: Repeat,
        title: 'Kunder som kommer tillbaka',
        body: 'Flöden som välkomnar nya kunder och medlemmar, påminner i rätt tid och når dem som är på väg att sluta.',
      },
      {
        icon: Workflow,
        title: 'Integrationer och AI-agenter',
        body: 'Vi kopplar ihop systemen ni redan har. När färdiga verktyg inte räcker bygger vi egna integrationer, kundportaler och interna verktyg.',
      },
    ],
    stepsHeading: 'Så jobbar vi.',
    steps: [
      { title: 'Genomlysning', body: 'Vi går igenom vad som händer med en förfrågan i dag, från första kontakt till återkommande kund, och hittar var det läcker.' },
      { title: 'Uppstart', body: 'Vi sätter upp CRM, mätning och de första automatiska flödena, kopplat till de system ni redan använder.' },
      { title: 'Drift och tillväxt', body: 'Vi sköter det som är byggt, förbättrar flödena och bygger vidare på det som ger resultat.' },
    ],
    whyHeading: 'Ni ser vad det ger, i\u00a0kronor.',
    why: [
      'Varje månad får ni en rapport som visar nya kunder, behållna kunder och vad som gav dem. Då vet ni vad som är värt att göra mer av.',
      omWilma,
    ],
    showCase: false,
    formHeading: 'Boka ett gratis intromöte.',
    formIntro: 'Ett kostnadsfritt möte på 30 minuter där vi går igenom hur ni följer upp leads och kunder i dag och vad som går att automatisera först. Ingen förberedelse krävs från er sida.',
  },
}
