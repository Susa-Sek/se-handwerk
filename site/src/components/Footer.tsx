import { Link } from 'react-router-dom';
import { useSectionLink } from '../hooks/useSectionLink';
import { leistungen } from '../content';
import { reopenConsent } from '../lib/consent';
import { trackEvent } from '../lib/analytics';

const mono = "'IBM Plex Mono',monospace";

const colLabel: React.CSSProperties = {
  fontFamily: mono,
  fontSize: 10.5,
  color: 'rgba(245,242,236,0.4)',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  marginBottom: 2,
};
const colLink: React.CSSProperties = { fontFamily: mono, fontSize: 12.5 };

export default function Footer() {
  const onSection = useSectionLink();

  return (
    <footer style={{ background: '#0D0E10', color: '#F5F2EC', padding: '56px 0 40px' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 40px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 32,
            paddingBottom: 36,
            borderBottom: '1px solid rgba(245,242,236,0.1)',
          }}
        >
          <div>
            <picture>
              <source srcSet="/images/tusabau-logo-white.webp" type="image/webp" />
              <img
                src="/images/tusabau-logo-white.png"
                alt=""
                aria-hidden="true"
                width={480}
                height={120}
                style={{ height: 34, width: 'auto', display: 'block', marginBottom: 16 }}
              />
            </picture>
            <p style={{ fontFamily: mono, fontSize: 12, color: 'rgba(245,242,236,0.45)', lineHeight: 1.9 }}>
              Tusa Bau
              <br />
              Raum Heilbronn und Umgebung
            </p>
          </div>
          <div style={{ display: 'flex', gap: 56, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={colLabel}>Leistungen</span>
              {leistungen.map((l) => (
                <Link key={l.slug} to={`/leistungen/${l.slug}`} className="footer-link" style={colLink}>
                  {l.title}
                </Link>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={colLabel}>Seite</span>
              <a href="/#leistungen" onClick={onSection('#leistungen')} className="footer-link" style={colLink}>
                Leistungen
              </a>
              <a href="/#ablauf" onClick={onSection('#ablauf')} className="footer-link" style={colLink}>
                Ablauf
              </a>
              <Link to="/blog" className="footer-link" style={colLink}>
                Ratgeber
              </Link>
              <Link to="/wissen" className="footer-link" style={colLink}>
                Wissen
              </Link>
              <Link to="/ueber-uns" className="footer-link" style={colLink}>
                Über uns
              </Link>
              <Link to="/kontakt" className="footer-link" style={colLink}>
                Kontakt
              </Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={colLabel}>Rechtliches</span>
              <Link to="/impressum" className="footer-link" style={colLink}>
                Impressum
              </Link>
              <Link to="/datenschutz" className="footer-link" style={colLink}>
                Datenschutz
              </Link>
              <button
                type="button"
                onClick={reopenConsent}
                className="footer-link"
                style={{
                  ...colLink,
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  font: 'inherit',
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                Cookie-Einstellungen
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={colLabel}>Regional</span>
              <a
                href="https://www.hwk-heilbronn.de/"
                target="_blank"
                rel="noopener"
                className="footer-link"
                style={colLink}
              >
                Handwerkskammer Heilbronn-Franken
              </a>
              <a
                href="https://share.google/xLpYn2YDSn6kpWKDj"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('review_click', { platform: 'google' })}
                className="footer-link"
                style={colLink}
              >
                Auf Google bewerten
              </a>
            </div>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            paddingTop: 24,
            fontFamily: mono,
            fontSize: 11,
            color: 'rgba(245,242,236,0.4)',
            letterSpacing: '0.04em',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <span>© 2026 TUSA BAU — SANIERUNG AUS EINER HAND</span>
          <span>RAUM HEILBRONN</span>
        </div>
      </div>
    </footer>
  );
}
