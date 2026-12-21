import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import profilbild from '../assets/wilma-deleryd-portratt.jpg'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { ServicesAccordion } from '../components/ServicesAccordion'
import HomeStructuredData from '../components/HomeStructuredData'
import { SITE_URL, homeMeta, heroLabel, results, steps, plans, faqs } from '../data/home'

// Mila Workspace-caset ligger i utkast tills det finns fler case (se briefen). Sätt till true för att visa det igen.
const SHOW_CASE = false

export default function Home() {
  const heroRef = useRef(null)
  const omRef = useScrollAnimation()
  const servicesTitleRef = useScrollAnimation()
  const caseRef = useScrollAnimation()
  const resultsRef = useScrollAnimation()
  const stepsRef = useScrollAnimation()
  const plansRef = useScrollAnimation()
  const faqRef = useScrollAnimation()
  const ctaRef = useScrollAnimation()

  useEffect(() => {
    const hero = heroRef.current
    let rafId
    const handleScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const scrollY = window.scrollY
        const vh = window.innerHeight
        const progress = Math.min(scrollY / (vh * 0.8), 1)
        hero.style.setProperty('--scroll-progress', progress)
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <style>{`
        .hero-scroll {
          transform-origin: top center;
          transform: scale(calc(1 - var(--scroll-progress, 0) * 0.15));
          border-radius: calc(var(--scroll-progress, 0) * 24px);
          will-change: transform;
        }

        .underline-link {
          position: relative;
          display: inline-block;
          text-decoration: none;
          cursor: pointer;
        }

        .underline-link::after {
          content: '';
          position: absolute;
          bottom: -3px;
          left: 0;
          right: 0;
          height: 1px;
          background: currentColor;
          opacity: 0.55;
          clip-path: inset(0 0% 0 0);
          transition: clip-path 250ms ease;
        }

        .underline-link:hover::after {
          clip-path: inset(0 0% 0 100%);
        }

        .hero-cta {
          transition: opacity 0.15s ease;
        }

        .hero-cta:hover {
          opacity: 0.85;
        }

        @media (max-width: 768px) {
          /* Disable scroll-shrink animation on mobile — full-screen static hero */
          .hero-outer {
            height: 100dvh !important;
          }

          .hero-sticky {
            position: relative !important;
            height: 100dvh !important;
          }

          .hero-wrapper {
            width: 100% !important;
            height: 100dvh !important;
          }

          .hero-scroll {
            transform: none !important;
            border-radius: 0 !important;
          }

          .hero-content {
            bottom: auto !important;
            top: 50% !important;
            transform: translateY(-45%) !important;
            left: 6% !important;
            right: 6% !important;
          }

          .tjanster-heading {
            font-size: clamp(2.5rem, 13vw, 5rem) !important;
            margin-bottom: 32px !important;
          }

          .om-section {
            grid-template-columns: 1fr !important;
            padding-top: 56px !important;
            padding-bottom: 56px !important;
          }

          .om-text-col {
            padding-right: 0 !important;
            order: 1;
          }

          .om-image-col {
            order: 2;
            padding: 32px 0 0 0 !important;
            justify-content: flex-start !important;
          }

          .om-image-col img {
            max-width: 100% !important;
            width: 100% !important;
            height: auto !important;
            aspect-ratio: auto !important;
            object-fit: contain !important;
            border-radius: 12px !important;
          }

          .om-heading {
            font-size: clamp(3.5rem, 20vw, 120px) !important;
            margin-bottom: 32px !important;
          }

          .case-section {
            padding: 72px 6% !important;
          }

          .case-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }

          .case-image-col {
            order: 1;
          }

          .case-text-col {
            order: 2;
          }

          .tjanster-section {
            padding-top: 56px !important;
            padding-bottom: 56px !important;
          }
        }
      `}</style>
      <Helmet>
        <link rel="preload" as="image" href="/hero-bg.webp" fetchPriority="high" />
        <title>{homeMeta.title}</title>
        <meta name="description" content={homeMeta.description} />
        <link rel="canonical" href={`${SITE_URL}/`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={homeMeta.title} />
        <meta property="og:description" content={homeMeta.description} />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta property="og:image" content={homeMeta.image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={homeMeta.title} />
        <meta name="twitter:description" content={homeMeta.description} />
        <meta name="twitter:image" content={homeMeta.image} />
      </Helmet>
      <HomeStructuredData />

      {/* Scroll driver: 200vh = 100vh hero + 100vh sticky window (80vh shrink + 20vh hold at min scale before Om enters) */}
      <div className="hero-outer" style={{ height: '200vh', position: 'relative' }}>
        <div className="hero-sticky" style={{ position: 'sticky', top: 0, height: '100vh', zIndex: 10 }}>

          {/* hero-wrapper: cream bg shows around the scaled hero card */}
          <div
            className="hero-wrapper"
            style={{
              background: '#f5f0e8',
              width: '100vw',
              height: '100vh',
            }}
          >
          {/* hero-image: background image, margin/radius/opacity animate via CSS custom property */}
          <div
            ref={heroRef}
            className="hero-scroll"
            style={{
              position: 'relative',
              height: '100%',
              backgroundImage: 'url(/hero-bg.webp)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              overflow: 'hidden',
            }}
          >
            {/* Overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.1) 100%)',
              }}
            />

            {/* hero-content: absolutely positioned inside the image */}
            <div
              className="hero-content"
              style={{
                position: 'absolute',
                bottom: '8%',
                left: '8%',
                right: '8%',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
              }}
            >
              <p
                className="label mb-6 hero-animate hero-d0"
                style={{ color: 'rgba(255,255,255,0.75)' }}
              >
                {heroLabel}
              </p>
              <h1
                className="font-heading font-medium leading-tight mb-4 hero-animate hero-d1"
                style={{
                  fontSize: 'clamp(2rem, 3vw, 2.5rem)',
                  color: 'white',
                  margin: '0 0 16px 0',
                }}
              >
                Din digitala partner
              </h1>
              <img
                src="/logo-2-trimmed.png"
                alt="STYR."
                className="hero-animate hero-d2"
                style={{
                  width: '62vw',
                  maxWidth: '900px',
                  height: 'auto',
                  display: 'block',
                  marginBottom: '32px',
                }}
              />
              <Link
                to="/kontakt"
                className="font-body hero-animate hero-d3 hero-cta"
                style={{
                  display: 'inline-block',
                  background: '#f5f0e8',
                  color: '#004444',
                  padding: '16px 36px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                Hör av er →
              </Link>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Content below hero */}
      <div className="relative" style={{ zIndex: 1, background: '#f5f0e8' }}>

        {/* Om-sektion */}
        <section
          id="om"
          ref={omRef}
          className="om-section"
          style={{
            background: '#f5f0e8',
            display: 'grid',
            gridTemplateColumns: '50% 50%',
            alignItems: 'stretch',
            paddingLeft: '8%',
            paddingRight: '8%',
            paddingTop: '80px',
            paddingBottom: '80px',
          }}
        >
          {/* Vänster textkolumn */}
          <div
            className="om-text-col"
            style={{
              paddingRight: '6%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <h2
              className="font-heading animate-heading om-heading"
              style={{
                fontSize: '120px',
                fontWeight: 600,
                color: '#004444',
                lineHeight: 1,
                margin: '0 0 64px 0',
              }}
            >
              om.
            </h2>
            <div
              className="font-body animate-fade"
              style={{
                fontSize: '18px',
                color: '#111111',
                lineHeight: 1.7,
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                transitionDelay: '0.15s',
              }}
            >
              <p style={{ margin: 0 }}>
                STYR hjälper små och medelstora företag att växa med marknadsföring och automation. Vi ser till att rätt kunder hittar er, att fler av dem hör av sig, och att uppföljningen sköts automatiskt så att de stannar kvar längre.
              </p>
              <p style={{ margin: 0 }}>
                Jag heter Wilma Deleryd och driver STYR i Göteborg. Jag har bakgrund från Handelshögskolan i Göteborg och erfarenhet av att arbeta med tillväxtbolag och entreprenörer.
              </p>
            </div>
            <Link
              to="/kontakt"
              className="font-body animate-fade underline-link"
              style={{
                color: '#004444',
                fontSize: '1rem',
                marginTop: '40px',
                alignSelf: 'flex-start',
                transitionDelay: '0.3s',
              }}
            >
              Kontakt →
            </Link>
          </div>

          {/* Höger kolumn – profilbild med padding och rundade hörn */}
          <div className="animate-scale om-image-col" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 48px 48px 24px' }}>
            <img
              src={profilbild}
              alt="Wilma Deleryd, grundare av STYR"
              loading="lazy"
              style={{
                width: '100%',
                maxWidth: '420px',
                height: 'auto',
                aspectRatio: '3/4',
                objectFit: 'cover',
                objectPosition: 'center 15%',
                display: 'block',
                borderRadius: '20px',
              }}
            />
          </div>
        </section>

        {/* Resultat-rad */}
        <section aria-label="Det ni får" ref={resultsRef} style={{ padding: '0 8% 96px' }}>
          <div className="results-grid">
            {results.map((r, i) => (
              <div key={r.title} className="result-item animate-stagger" style={{ '--stagger-index': i }}>
                <h3 className="font-heading" style={{ fontSize: 'clamp(1.75rem, 2.1vw, 2.25rem)', fontWeight: 600, color: '#004444', margin: '0 0 12px', lineHeight: 1.15 }}>
                  {r.title}
                </h3>
                <p className="font-body" style={{ margin: 0, fontSize: '16px', lineHeight: 1.65, color: '#555555', maxWidth: '32ch' }}>
                  {r.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Cream block for the remaining sections */}
        <div style={{ background: '#f5f0e8' }}>

        {/* Teal block: accordion + löpande + signatur */}
        <section id="tjanster" className="tjanster-section" style={{ background: '#004444', paddingLeft: '8%', paddingRight: '8%', paddingTop: '80px', paddingBottom: '80px' }}>
          <h2
            ref={servicesTitleRef}
            className="font-heading animate-heading tjanster-heading"
            style={{
              fontSize: '120px',
              fontWeight: 600,
              color: '#ffffff',
              lineHeight: 1,
              margin: '0 0 64px 0',
            }}
          >
            Tjänster.
          </h2>
          <p className="font-body services-intro" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '18px', lineHeight: 1.7, maxWidth: '640px' }}>
            Tre delar som hänger ihop: ni hittas, fler hör av sig, och varje lead och kund följs upp automatiskt. Vi äger flödet från klick till lojal kund och mäter hela vägen.
          </p>

          {/* Accordion */}
          <ServicesAccordion />

        </section>

        {/* Case preview (utkast, se SHOW_CASE) */}
        {SHOW_CASE && (
        <section ref={caseRef} className="case-section" style={{ padding: '120px 8%' }}>
          <p className="label mb-10 animate">SENASTE PROJEKTET</p>
          <div className="case-grid" style={{ display: 'grid', gridTemplateColumns: '55fr 45fr', gap: '64px', alignItems: 'center' }}>
            <div
              className="animate-scale case-image-col"
              style={{
                width: '100%',
                aspectRatio: '4/3',
                borderRadius: '8px',
                overflow: 'hidden',
                boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
                transitionDelay: '0.1s',
              }}
            >
              <img
                src="/mila-case.png"
                alt="Mila Workspace – community-plattform"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '0% 8%', display: 'block' }}
              />
            </div>
            <div className="animate case-text-col" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', transitionDelay: '0.2s' }}>
              <h2 className="font-heading font-semibold text-brand-text leading-tight" style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', marginBottom: '20px' }}>
                Mila Workspace
              </h2>
              <p className="text-brand-muted leading-relaxed font-body">
                Ett coworking-space i Göteborg behövde en hel community-plattform för sina medlemmar – med inloggning, bokningar, nyhetsbrev och app-känsla på mobilen. På några veckor.
              </p>
              <Link
                to="/case/mila"
                className="font-body"
                style={{
                  marginTop: '24px',
                  color: '#006666',
                  fontSize: '1rem',
                  textDecoration: 'none',
                  borderBottom: '1px solid #006666',
                  paddingBottom: '2px',
                  display: 'inline-block',
                  alignSelf: 'flex-start',
                  transition: 'opacity 0.15s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.65'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                Se caset →
              </Link>
            </div>
          </div>
        </section>
        )}

        {/* Så jobbar vi */}
        <section id="sa-jobbar-vi" ref={stepsRef} className="home-section" aria-labelledby="sa-jobbar-vi-rubrik">
          <p className="label animate" style={{ marginBottom: '24px' }}>SÅ JOBBAR VI</p>
          <h2 id="sa-jobbar-vi-rubrik" className="section-heading animate-heading">Från genomlysning till tillväxt.</h2>
          <ol className="steps-grid" style={{ listStyle: 'none', padding: 0 }}>
            {steps.map((step, i) => (
              <li key={step.title} className="animate-stagger" style={{ '--stagger-index': i }}>
                <span className="step-num" aria-hidden="true">{i + 1}</span>
                <h3 className="font-heading" style={{ fontSize: '1.6rem', fontWeight: 600, color: '#111111', margin: '0 0 12px' }}>
                  {step.title}
                </h3>
                <p className="font-body" style={{ margin: 0, fontSize: '17px', lineHeight: 1.7, color: '#555555' }}>
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Samarbetsformer */}
        <section id="samarbete" ref={plansRef} className="home-section" style={{ background: '#f0f7f7' }} aria-labelledby="samarbete-rubrik">
          <p className="label animate" style={{ marginBottom: '24px' }}>SAMARBETSFORMER</p>
          <h2 id="samarbete-rubrik" className="section-heading animate-heading">Börja med grunden. Väx därifrån.</h2>
          <p className="font-body animate-fade" style={{ fontSize: '18px', lineHeight: 1.7, color: '#555555', maxWidth: '560px', margin: 0 }}>
            Vi börjar med en uppstart och fortsätter löpande när grunden är på plats. Upplägget anpassas efter var ni står.
          </p>
          <div className="plans-grid">
            {plans.map((plan, i) => (
              <div key={plan.title} className={`plan-card animate-stagger${i === 2 ? ' featured' : ''}`} style={{ '--stagger-index': i }}>
                <span className="label" style={{ color: i === 2 ? 'rgba(153,210,210,0.9)' : '#006666' }}>{plan.kind}</span>
                <h3 className="font-heading" style={{ fontSize: '2rem', fontWeight: 600, margin: 0, color: i === 2 ? '#ffffff' : '#004444' }}>
                  {plan.title}
                </h3>
                <p className="font-body" style={{ margin: 0, fontSize: '16px', lineHeight: 1.65, color: i === 2 ? 'rgba(255,255,255,0.8)' : '#555555' }}>
                  {plan.body}
                </p>
              </div>
            ))}
          </div>
          <div className="animate-fade" style={{ marginTop: '48px' }}>
            <Link to="/kontakt" className="cta-button dark">Be om en kostnadsfri genomlysning →</Link>
          </div>
        </section>

        {/* FAQ */}
        <section id="fragor" ref={faqRef} className="home-section faq-grid" aria-labelledby="fragor-rubrik">
          <div>
            <p className="label animate" style={{ marginBottom: '24px' }}>VANLIGA FRÅGOR</p>
            <h2 id="fragor-rubrik" className="section-heading animate-heading">Bra att veta.</h2>
          </div>
          <div className="faq-list animate-fade">
            {faqs.map(({ q, a }) => (
              <details key={q} className="faq-item">
                <summary><h3 style={{ margin: 0, font: 'inherit', color: 'inherit' }}>{q}</h3></summary>
                <p className="font-body">{a}</p>
              </details>
            ))}
          </div>
        </section>
        </div>{/* end white block */}

        {/* Kontakt-CTA */}
        <section id="kontakt" ref={ctaRef} className="home-section" style={{ background: '#006666', color: '#ffffff' }} aria-labelledby="kontakt-rubrik">
          <h2
            id="kontakt-rubrik"
            className="font-heading animate-heading"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', fontWeight: 600, lineHeight: 1.05, margin: '0 0 28px', maxWidth: '16ch', color: '#ffffff' }}
          >
            Vill ni ha fler kunder som stannar längre?
          </h2>
          <p className="font-body animate-fade" style={{ fontSize: '18px', lineHeight: 1.7, color: 'rgba(255,255,255,0.85)', maxWidth: '560px', margin: '0 0 40px' }}>
            Berätta kort var ni står i dag. Sedan ses vi i 30 minuter och går igenom vad som skulle göra störst skillnad. Det är kostnadsfritt.
          </p>
          <div className="animate-fade" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '32px' }}>
            <Link to="/kontakt" className="cta-button">Boka genomlysning →</Link>
            <a href="mailto:wilma@styrmedia.se" className="font-body underline-link" style={{ color: '#ffffff', fontSize: '1rem' }}>
              eller mejla wilma@styrmedia.se
            </a>
          </div>
        </section>
      </div>
    </>
  )
}
