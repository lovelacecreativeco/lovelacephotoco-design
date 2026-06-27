/* Lovelace Photo Co. — About. Dark hero split (portrait + story), values grid, press. */
const A = window.LovelacePhotoCoDesign_8aad7d;

function AboutScreen({ onNav }) {
  const D = window.LPC_DATA;
  const values = [
    ['Honest over posed', 'I will never make you say "cheese." The best frames happen between the moments you plan.'],
    ['Everyone, always', 'LGBTQ+ owned and affirming. Every couple, every love, photographed with the same care.'],
    ['Film soul, digital craft', 'Warm, grainy, cinematic — the feel of film with the reliability of a modern workflow.'],
    ['You own your memories', 'Full print rights, always. Your photos are yours to keep, print, and share forever.'],
  ];
  const press = ['Green Wedding Shoes', 'Junebug Weddings', 'The Knot', 'Over The Moon'];
  return (
    <div>
      {/* HERO SPLIT */}
      <section style={{ background: 'var(--shade-900)', display: 'grid', gridTemplateColumns: '52% 48%' }}>
        <div style={{ padding: '80px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <A.Eyebrow rule color="var(--secondary-medium)">The photographer</A.Eyebrow>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px,4.5vw,58px)', fontWeight: 400, lineHeight: 0.95, color: 'var(--base)', margin: '20px 0 0' }}>
            HI, I'M BRIAN
          </h1>
          <p style={{ fontFamily: 'var(--font-secondary)', fontSize: '30px', color: 'var(--secondary-medium)', margin: '10px 0 0' }}>nice to meet you</p>
          <p style={{ fontFamily: 'var(--font-primary)', fontSize: '14px', fontWeight: 300, lineHeight: 1.8, color: 'rgba(250,247,242,0.7)', margin: '22px 0 0', maxWidth: '420px' }}>
            I've been photographing weddings across Southern California for nine years. I came up shooting film, and I never lost the habit of waiting for the real moment instead of staging a fake one.
          </p>
          <p style={{ fontFamily: 'var(--font-primary)', fontSize: '14px', fontWeight: 300, lineHeight: 1.8, color: 'rgba(250,247,242,0.7)', margin: '14px 0 0', maxWidth: '420px' }}>
            My job is to be invisible enough that you forget I'm there — then hand you back the day exactly as it felt.
          </p>
          <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
            <A.Button variant="primary" onClick={() => onNav('contact')}>Work with me</A.Button>
            <A.Button variant="ghost" onClick={() => onNav('services')} style={{ color: 'var(--base)', borderColor: 'var(--secondary-medium)' }}>See pricing</A.Button>
          </div>
        </div>
        <div style={{ minHeight: '520px', background: `url(${D.img('1500648767791-00dcc994a43e', 900)}) center/cover no-repeat` }} />
      </section>

      {/* VALUES */}
      <section style={{ background: 'var(--base)', padding: '80px 40px' }}>
        <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
          <A.SectionHeader eyebrow="What I believe" title="How I show up for your day" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '40px' }}>
            {values.map(([t, b]) => (
              <div key={t} style={{ background: 'var(--accent)', borderRadius: 'var(--radius-m)', padding: '28px 26px', borderLeft: '3px solid var(--action)' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 400, color: 'var(--shade-900)', margin: 0 }}>{t}</h3>
                <p style={{ fontFamily: 'var(--font-primary)', fontSize: '13px', fontWeight: 300, lineHeight: 1.7, color: 'var(--shade-800)', margin: '10px 0 0' }}>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRESS */}
      <section style={{ background: 'var(--accent)', padding: '56px 40px' }}>
        <div style={{ maxWidth: '1040px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-primary)', fontSize: '9px', fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--secondary)', margin: '0 0 22px' }}>As featured in</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '40px' }}>
            {press.map((p) => (
              <span key={p} style={{ fontFamily: 'var(--font-display)', fontSize: '22px', color: 'var(--shade-700)' }}>{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section style={{ background: 'var(--shade-900)', padding: '88px 40px' }}>
        <A.Quote author="Maya & Theo" meta="Malibu · 2025">
          We forgot he was even there, and then the gallery showed us a whole day we'd half-missed living it.
        </A.Quote>
      </section>
    </div>
  );
}
window.AboutScreen = AboutScreen;
