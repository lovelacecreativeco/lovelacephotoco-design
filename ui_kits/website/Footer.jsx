/* Lovelace Photo Co. — footer. Espresso, cursive logo, muted links, gold accents. */
function Footer({ onNav }) {
  const cols = [
    { head: 'Explore', links: ['Portfolio', 'Services', 'Venues', 'Journal'] },
    { head: 'Studio', links: ['About Brian', 'Reviews', 'FAQ', 'Contact'] },
  ];
  return (
    <footer style={{ background: 'var(--shade-900)', padding: '64px 40px 36px' }}>
      <div style={{ maxWidth: '1120px', margin: '0 auto', display: 'flex', gap: '48px', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ maxWidth: '300px' }}>
          <img src="../../assets/lovelace-logo-cream.svg" alt="Lovelace Photo Co." style={{ height: '40px', marginBottom: '18px' }} />
          <p style={{ fontFamily: 'var(--font-primary)', fontSize: '12px', fontWeight: 300, lineHeight: 1.7, color: 'rgba(250,247,242,0.55)', margin: 0 }}>
            Cinematic, candid, honest wedding photography. Los Angeles & wherever you say "I do."
          </p>
          <p style={{ fontFamily: 'var(--font-secondary)', fontSize: '26px', color: 'var(--secondary-medium)', margin: '16px 0 0' }}>
            captured honestly
          </p>
        </div>
        <div style={{ display: 'flex', gap: '56px', flexWrap: 'wrap' }}>
          {cols.map((c) => (
            <div key={c.head}>
              <div style={{ fontFamily: 'var(--font-primary)', fontSize: '9px', fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--secondary-medium)', marginBottom: '14px' }}>{c.head}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {c.links.map((l) => (
                  <button key={l} onClick={() => onNav && onNav('home')} style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', cursor: 'pointer', fontFamily: 'var(--font-primary)', fontSize: '12px', fontWeight: 300, color: 'rgba(250,247,242,0.72)' }}>{l}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: '1120px', margin: '40px auto 0', paddingTop: '20px', borderTop: '0.5px solid rgba(122,94,42,0.25)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <span style={{ fontFamily: 'var(--font-primary)', fontSize: '10px', color: 'rgba(250,247,242,0.4)' }}>© 2026 Lovelace Photo Co. · LGBTQ+ owned & affirming</span>
        <span style={{ fontFamily: 'var(--font-primary)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(250,247,242,0.4)' }}>Instagram · Pinterest</span>
      </div>
    </footer>
  );
}
window.Footer = Footer;
