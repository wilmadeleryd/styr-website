import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Sidan finns inte | STYR</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <section className="home-section" style={{ background: '#f5f0e8', minHeight: '80vh', paddingTop: '180px' }}>
        <h1 className="section-heading">Sidan finns inte.</h1>
        <p className="font-body" style={{ fontSize: '18px', lineHeight: 1.7, color: '#555555', margin: '0 0 40px' }}>
          Länken kan vara gammal. Gå till startsidan eller hör av er, så hjälper vi er rätt.
        </p>
        <Link to="/" className="cta-button dark">Till startsidan →</Link>
      </section>
    </>
  )
}
