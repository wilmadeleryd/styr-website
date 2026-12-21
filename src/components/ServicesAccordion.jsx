import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { services } from '../data/home'

const tagStyle = {
  fontFamily: 'Inter, sans-serif',
  fontSize: '11px',
  fontWeight: 400,
  letterSpacing: '0.06em',
  color: 'rgba(153,210,210,0.85)',
  border: '1px solid rgba(153,210,210,0.35)',
  borderRadius: '4px',
  padding: '4px 10px',
  background: 'transparent',
}

export function ServicesAccordion() {
  const [openIndex, setOpenIndex] = useState(null)
  const accordionRef = useScrollAnimation()

  return (
    <div ref={accordionRef}>
      {services.map(({ num, title, summary, to, linkLabel, body, tags, tools }, index) => {
        const open = openIndex === index
        const panelId = `tjanst-${num}-panel`
        const buttonId = `tjanst-${num}-knapp`
        return (
          <div
            key={num}
            className="animate-stagger service-row"
            style={{
              '--stagger-index': index,
              borderTop: '1px solid rgba(255,255,255,0.2)',
              borderBottom: index === services.length - 1 ? '1px solid rgba(255,255,255,0.2)' : 'none',
            }}
          >
            <h3 style={{ margin: 0 }}>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="service-toggle"
              >
                <span className="service-num">{num}</span>
                <span className="service-title-wrap">
                  <span className="font-heading service-title">{title}</span>
                  <span className="font-body service-summary">{summary}</span>
                </span>
                <span className={`accordion-icon${open ? ' open' : ''}`} aria-hidden="true">+</span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`accordion-content${open ? ' open' : ''}`}
            >
              <div className="accordion-content-inner">
                <p
                  className="font-body"
                  style={{
                    fontSize: '17px',
                    color: 'rgba(255,255,255,0.85)',
                    lineHeight: 1.7,
                    maxWidth: '700px',
                    paddingLeft: '64px',
                    margin: 0,
                  }}
                >
                  {body}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', paddingLeft: '64px', marginTop: '40px' }}>
                  {tags.map(tag => <span key={tag} style={tagStyle}>{tag}</span>)}
                </div>
                {tools && (
                  <div style={{ paddingLeft: '64px', marginTop: '20px' }}>
                    <p className="font-body" style={{ margin: 0, fontSize: '13px', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.02em' }}>
                      Vi jobbar bland annat i {tools.slice(0, -1).join(', ')} och {tools[tools.length - 1]}.
                    </p>
                  </div>
                )}
                {to && (
                  <div style={{ paddingLeft: '64px', marginTop: '32px' }}>
                    <Link
                      to={to}
                      className="font-body service-link"
                      tabIndex={open ? 0 : -1}
                    >
                      {`${linkLabel}\u00a0→`}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
