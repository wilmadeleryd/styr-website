import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'
import { servicePages } from './data/servicePages'

// Alla sidor som förrenderas. Nya sidor i App.jsx måste läggas till här, annars ger de 404.
export const routes = [
  '/',
  '/kontakt',
  '/tack',
  '/annonsering',
  '/case/mila',
  ...Object.values(servicePages).map(page => page.path),
]

export function render(url) {
  return renderToString(
    <StrictMode>
      <HelmetProvider>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  )
}
