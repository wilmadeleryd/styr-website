// Innehåll för startsidan. Samma data används för det som syns på sidan och för den
// strukturerade datan (schema.org) i src/components/HomeStructuredData.jsx, så att
// Google och AI-sök läser exakt samma text som besökaren.

export const SITE_URL = 'https://www.styrmedia.se'

export const homeMeta = {
  title: 'STYR | Marknadsföring, AI-synlighet och automation i Göteborg',
  description:
    'STYR hjälper små och medelstora företag i Göteborg att synas på Google och i AI-sök, få fler förfrågningar och följa upp varje lead och kund automatiskt med CRM och smarta flöden.',
  image: `${SITE_URL}/styr-og-image.jpg?v=2`,
}

export const heroLabel = 'SYNAS · KONVERTERA · AUTOMATISERA'

export const results = [
  {
    title: 'Fler kunder',
    body: 'Ni syns där kunderna letar, på Google och i AI-sök som ChatGPT.',
  },
  {
    title: 'Fler som stannar',
    body: 'Automatiska välkomst-, påminnelse- och återaktiveringsflöden håller kunderna kvar.',
  },
  {
    title: 'Mindre manuellt jobb',
    body: 'CRM, rapporter och uppföljning som sköter sig själva.',
  },
]

export const services = [
  {
    num: '01',
    title: 'Synas',
    schemaName: 'SEO och synlighet i AI-sök',
    summary: 'Hittas på Google och rekommenderas i ChatGPT.',
    body: 'Allt fler kunder frågar ChatGPT, Perplexity och Googles AI-svar i stället för att klicka runt. Vi ser till att ni syns och rekommenderas där, och på Google, med teknisk SEO, lokal synlighet och innehåll som AI-motorerna förstår. Vi börjar med en analys av hur synliga ni är i dag.',
    tags: ['SEO', 'GEO / AI-sök', 'Lokal synlighet', 'Teknisk SEO', 'Innehåll', 'Annonsering via partner'],
  },
  {
    num: '02',
    title: 'Konvertera',
    schemaName: 'Hemsidor och bokningsflöden som konverterar',
    summary: 'Fler besökare som bokar, köper eller hör av sig.',
    body: 'En hemsida som ser bra ut räcker inte, den ska få besökare att boka, köpa eller höra av sig. Vi bygger och förbättrar hemsidor, landningssidor och bokningsflöden som är byggda för att omvandla besökare till kunder.',
    tags: ['Hemsidor', 'Landningssidor', 'Bokningsflöden', 'Formulär', 'Mätning & analys'],
    to: '/hemsidor',
    linkLabel: 'Läs mer om hemsidor',
  },
  {
    num: '03',
    title: 'Automatisera',
    schemaName: 'Automation, CRM och leadhantering',
    summary: 'Varje lead och kund följs upp, automatiskt.',
    body: 'Det mesta av tillväxten sitter i det som händer efter klicket. Vi samlar alla förfrågningar från annonser, hemsida och bokning på ett ställe, svarar direkt, följer upp tills det blir affär och ser till att kunderna kommer tillbaka. Vi bygger egna integrationer och AI-agenter när färdiga verktyg inte räcker, så ni behöver inte byta system. Varje månad får ni en rapport i kronor: nya kunder, behållna kunder och vad som gav dem.',
    tags: ['CRM', 'Leadhantering', 'Uppföljning', 'Onboarding', 'Win-back', 'Medlemskommunikation', 'Integrationer & API', 'AI-agenter', 'Rapportering'],
    tools: ['HubSpot', 'n8n', 'Supabase', 'Claude', 'Google Analytics'],
    to: '/digitala-verktyg',
    linkLabel: 'Läs mer om automation och CRM',
  },
]

export const steps = [
  {
    title: 'Genomlysning',
    body: 'Vi går igenom hur ni får och behåller kunder i dag och hittar var det läcker.',
  },
  {
    title: 'Uppstart',
    body: 'Vi bygger grunden: hemsida, mätning, CRM och de första automatiska flödena.',
  },
  {
    title: 'Löpande drift och tillväxt',
    body: 'Varje månad följer vi upp siffrorna, förbättrar och bygger vidare. Ni får en rapport som visar vad som hänt.',
  },
]

export const plans = [
  {
    title: 'Uppstart',
    kind: 'Engångsprojekt',
    body: 'Vi bygger grunden: hemsida, mätning, CRM och de första flödena.',
  },
  {
    title: 'Drift',
    kind: 'Löpande',
    body: 'Vi sköter och underhåller det som är byggt. Ni får en rapport varje månad.',
  },
  {
    title: 'Tillväxt',
    kind: 'Löpande',
    body: 'Drift plus löpande förbättringar, nya flöden och kampanjer.',
  },
]

// Korta, raka svar. Skrivna för att kunna citeras ordagrant av Google och AI-assistenter.
export const faqs = [
  {
    q: 'Vad gör STYR?',
    a: 'STYR hjälper små och medelstora företag att få fler kunder och behålla dem längre. Vi kombinerar marknadsföring och automation: vi ser till att ni syns på Google och i AI-sök, att hemsidan får fler att höra av sig, och att varje lead och kund följs upp automatiskt.',
  },
  {
    q: 'Vad är skillnaden mellan en annonsbyrå och STYR?',
    a: 'En annonsbyrå skickar trafik till er. STYR tar hand om hela vägen från klick till lojal kund: synlighet, hemsida, uppföljning av förfrågningar och flöden som får kunder att komma tillbaka. Annonsering sköter vi tillsammans med partner när det behövs.',
  },
  {
    q: 'Hur syns man i ChatGPT och andra AI-sök?',
    a: 'AI-assistenter som ChatGPT, Perplexity och Googles AI-svar rekommenderar företag de kan läsa och lita på. Det kräver en sajt som går att läsa utan JavaScript, strukturerad data, tydliga svar på kundernas frågor och samma uppgifter om företaget överallt på nätet. Vi börjar med en analys av hur synliga ni är i dag.',
  },
  {
    q: 'Vad kostar ett CRM för ett litet företag?',
    a: 'Själva verktyget kan ofta börja gratis eller för en låg månadskostnad. Det som avgör värdet är att det sätts upp rätt och faktiskt används: att förfrågningar hamnar där automatiskt och följs upp. Vi föreslår en lösning efter er storlek och bygger gärna vidare på verktyg ni redan har.',
  },
  {
    q: 'Måste vi byta system för att automatisera?',
    a: 'Nej. Vi kopplar ihop de system ni redan använder, till exempel bokningssystem, e-post och hemsida. När färdiga verktyg inte räcker bygger vi egna integrationer och AI-agenter.',
  },
  {
    q: 'Vilka företag jobbar STYR med?',
    a: 'Små och medelstora företag, både B2B och B2C, gärna med återkommande kunder eller medlemmar. STYR finns i Göteborg.',
  },
  {
    q: 'Hur kommer vi igång?',
    a: 'Det första steget är en kostnadsfri genomlysning. Vi går igenom hur ni får och behåller kunder i dag och var det läcker, och föreslår vad som skulle göra störst skillnad.',
  },
]

