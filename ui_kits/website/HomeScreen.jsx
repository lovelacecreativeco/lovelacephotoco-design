/* Lovelace Photo Co. — Home. Dark hero split with auto-cycling gallery,
   "captured honestly" seam, stat bar, staggered work grid, process, testimonial, CTA. */
const H = window.LovelacePhotoCoDesign_8aad7d;

function HeroGallery() {
  const D = window.LPC_DATA;
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % D.gallery.length), 3200);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ position: 'relative', height: '100%', minHeight: '520px', overflow: 'hidden' }}>
      {D.gallery.map((id, n) => (
        <div key={id} style={{
          position: 'absolute', inset: 0,
          background: `url(${D.img(id, 1000)}) center/cover no-repeat`,
          opacity: n === i ? 1 : 0, transition: 'opacity 1.1s ease',
        }} />
      ))}
      <div style={{ position: 'absolute', left: 22, bottom: 22, display: 'flex', gap: '7px' }}>
        {D.gallery.map((_, n) => (
          <button key={n} onClick={() => setI(n)} style={{
            width: n === i ? '22px' : '7px', height: '7px', borderRadius: '4px', border: 'none', cursor: 'pointer',
            background: n === i ? 'var(--base)' : 'rgba(250,247,242,0.5)', transition: 'var(--transition)',
          }} />
        ))}
      </div>
    </div>
  );
}

function HomeScreen({ onNav }) {
  const D = window.LPC_DATA;
  return (
    <div>
      {/* HERO */}
      <section style={{ background: 'var(--shade-900)', display: 'grid', gridTemplateColumns: '38% 62%' }}>
        <div style={{ padding: '72px 48px 88px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <H.Eyebrow rule color="var(--secondary-medium)">Los Angeles wedding photography</H.Eyebrow>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px,5vw,64px)', fontWeight: 400, lineHeight: 0.93, color: 'var(--base)', margin: '20px 0 0' }}>
            YOUR DAY<br/>
            <span style={{ WebkitTextStroke: '1.5px var(--action)', color: 'transparent' }}>DESERVES</span><br/>
            HONESTY
          </h1>
          <p style={{ fontFamily: 'var(--font-secondary)', fontSize: '30px', color: 'var(--secondary-medium)', margin: '14px 0 0' }}>not a shot list</p>
          <p style={{ fontFamily: 'var(--font-primary)', fontSize: '14px', fontWeight: 300, lineHeight: 1.75, color: 'rgba(250,247,242,0.65)', margin: '22px 0 0', maxWidth: '360px' }}>
            I'm Brian. I shoot the laugh before the kiss and the tears no one planned — the real, unrepeatable in-between of your day.
          </p>
          <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
            <H.Button variant="primary" onClick={() => onNav('contact')}>Book a date</H.Button>
            <H.Button variant="ghost" onClick={() => onNav('home')} style={{ color: 'var(--base)', borderColor: 'var(--secondary-medium)' }}>View portfolio</H.Button>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '26px' }}>
            <H.Tag variant="gold">Booking 2026</H.Tag>
            <H.Tag variant="dark">LGBTQ+ owned</H.Tag>
          </div>
        </div>
        <HeroGallery />
      </section>

      {/* SEAM: captured honestly + stats */}
      <section style={{ background: 'var(--accent)', position: 'relative', padding: '0 40px 48px' }}>
        <p style={{ fontFamily: 'var(--font-secondary)', fontSize: 'clamp(34px,5vw,52px)', color: 'var(--shade-900)', margin: 0, transform: 'translateY(-26px)', textAlign: 'center' }}>
          captured honestly
        </p>
        <div style={{ maxWidth: '1000px', margin: '0 auto', transform: 'translateY(-8px)' }}>
          <H.StatBar stats={D.stats} />
        </div>
      </section>

      {/* WORK GRID */}
      <section style={{ background: 'var(--base)', padding: '80px 40px' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
          <H.SectionHeader eyebrow="Recent work" title="Weddings, captured honestly" script="every frame, a real moment" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px', marginTop: '40px', alignItems: 'start' }}>
            {D.work.map((w) => (
              <div key={w.couple} style={{ marginTop: w.featured ? 0 : (w.h % 2 ? '28px' : '0') }}>
                <H.WorkCard image={D.img(w.id, 700)} couple={w.couple} location={w.location} date={w.date} featured={w.featured} height={w.h} />
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '44px' }}>
            <H.Button variant="outline" onClick={() => onNav('home')}>See the full portfolio →</H.Button>
          </div>
        </div>
      </section>

      {/* INSTAX — instant photos, drag to scroll. Overlaps the seam above. */}
      <section style={{ background: 'var(--shade-900)', position: 'relative', marginTop: '-44px', zIndex: 2, paddingBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', padding: '54px 10vw 0', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-primary)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--secondary-medium)' }}>Shot on instant film</span>
          <span style={{ fontFamily: 'var(--font-secondary)', fontSize: 'clamp(28px,3.5vw,40px)', color: 'var(--base)', lineHeight: 1 }}>moments, instantly</span>
        </div>
        {H.InstaxStrip && <H.InstaxStrip photos={D.instax.map((p) => ({ image: D.img(p.id, 420), caption: p.caption }))} onDark />}
        <p style={{ fontFamily: 'var(--font-primary)', fontSize: '11px', fontWeight: 300, color: 'rgba(250,247,242,0.5)', textAlign: 'center', margin: 0, paddingBottom: '8px' }}>drag the stack →</p>
      </section>

      {/* PROCESS */}
      <section style={{ background: 'var(--accent)', padding: '80px 40px', position: 'relative', overflow: 'hidden' }}>
        <span style={{ position: 'absolute', right: '-20px', top: '20px', fontFamily: 'var(--font-display)', fontSize: '150px', color: 'rgba(122,94,42,0.08)', lineHeight: 1, pointerEvents: 'none' }}>HOW IT WORKS</span>
        <div style={{ maxWidth: '1120px', margin: '0 auto', position: 'relative' }}>
          <H.SectionHeader eyebrow="How it works" title="It starts with a conversation" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginTop: '40px' }}>
            {D.process.map((p) => (
              <H.DarkCard key={p.step} step={p.step} title={p.title} body={p.body} />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section style={{ background: 'var(--shade-900)', padding: '96px 40px', position: 'relative' }}>
        {/* floating instant photo, bleeds up over the seam above */}
        <figure style={{ position: 'absolute', right: '8vw', top: '-54px', transform: 'rotate(4deg)', background: 'var(--base)', padding: '10px 10px 0', boxShadow: '0 14px 32px rgba(0,0,0,0.35)', margin: 0, zIndex: 3, display: 'none' }} className="float-instax">
          <div style={{ width: '128px', height: '128px', background: `url(${D.img('1511285560929-80b456fea0bc', 320)}) center/cover no-repeat` }} />
          <figcaption style={{ fontFamily: 'var(--font-secondary)', fontSize: '18px', color: 'var(--shade-800)', textAlign: 'center', padding: '8px 4px 12px' }}>their words</figcaption>
        </figure>
        <style>{`@media (min-width: 880px){ .float-instax{ display:block !important; } }`}</style>
        <H.Quote author="Jordan & Sam" meta="Ojai · 2025">
          Brian felt like a friend with a camera. Every photo is a memory we forgot we made.
        </H.Quote>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--action)', padding: '80px 40px', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--font-primary)', fontSize: '9px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(250,247,242,0.8)', margin: 0 }}>Only a few 2026 dates left</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(34px,4.5vw,52px)', fontWeight: 400, lineHeight: 0.95, color: 'var(--base)', margin: '14px 0 0' }}>Let's tell your story</h2>
        <p style={{ fontFamily: 'var(--font-secondary)', fontSize: '28px', color: 'rgba(250,247,242,0.85)', margin: '6px 0 24px' }}>honestly, beautifully</p>
        <H.Button variant="inverse" onClick={() => onNav('contact')}>Send an inquiry →</H.Button>
      </section>
    </div>
  );
}
window.HomeScreen = HomeScreen;
