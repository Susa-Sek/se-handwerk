import { useEffect, useState, type CSSProperties } from 'react';

// Wer über die alte Domain sehandwerk.de kommt, landet per vercel.json-Redirect
// mit ?von=se hier. Nur diese Besucher sehen einmal pro Sitzung den Hinweis.
const PARAM = 'von';
const SESSION_KEY = 'tusa-umbenennung-gesehen';

export default function RenameHint() {
  const [sichtbar, setSichtbar] = useState(false);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get(PARAM) !== 'se') return;
    url.searchParams.delete(PARAM);
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
    if (sessionStorage.getItem(SESSION_KEY) === '1') return;
    sessionStorage.setItem(SESSION_KEY, '1');
    setSichtbar(true);
  }, []);

  if (!sichtbar) return null;

  return (
    <div role="status" style={leiste}>
      <span>
        <strong style={{ color: '#C99A45', fontWeight: 600 }}>SE Handwerk heißt jetzt Tusa Bau.</strong>{' '}
        Gleiches Team, gleiche Nummer.
      </span>
      <button type="button" onClick={() => setSichtbar(false)} aria-label="Hinweis schließen" style={knopf}>
        ×
      </button>
    </div>
  );
}

const leiste: CSSProperties = {
  position: 'fixed',
  top: 66,
  left: 0,
  right: 0,
  zIndex: 99,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 14,
  padding: '9px 48px 9px 20px',
  background: '#152938',
  color: '#F5F2EC',
  borderBottom: '1px solid rgba(201,154,69,0.35)',
  fontFamily: "'IBM Plex Sans',sans-serif",
  fontSize: 14,
  lineHeight: 1.4,
  textAlign: 'center',
};

const knopf: CSSProperties = {
  position: 'absolute',
  right: 10,
  top: '50%',
  transform: 'translateY(-50%)',
  width: 32,
  height: 32,
  border: 0,
  background: 'transparent',
  color: 'rgba(245,242,236,0.7)',
  fontSize: 22,
  lineHeight: 1,
  cursor: 'pointer',
};
