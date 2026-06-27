/* Lovelace Photo Co. — Services / Investment. Transparent pricing, 3 packages,
   add-ons, FAQ. "Select package" deep-links to contact with the package pre-chosen. */
const S = window.LovelacePhotoCoDesign_8aad7d;

function ServicesScreen({ onNav }) {
  const D = window.LPC_DATA;
  const addons = [
    ['Second shooter', '+$650'],
    ['Engagement session', '+$500'],
    ['Rehearsal dinner', '+$900'],
    ['Heirloom album', '+$750'],
    ['Drone coverage', '+$400'],
    ['Same-day teaser reel', '+$600'],
  ];
  const faqs = [
    ['How far in advance should we book?', 'Most couples book 9–14 months out. Peak dates (Sept–Oct) go first.'],
    ['Do you travel?', 'Always. LA is home base; travel beyond 60 miles is quoted flat, never marked up.'],
    ['When do we get our photos?', 'A sneak peek in 48 hours, the full hand-edited gallery within 4 weeks.'],
    ['What\u2019s your style?', 'Candid and cinematic. I direct lightly, then step back and let the day happen.'],
  ];
  return (
    <div>
      {/* HEADER */}
      <section style={{ background: 'var(--shade-900)', padding: '72px 40px 64px', textAlign: 'center' }}>
        <S.SectionHeader align="center" onDark eyebrow="Investment" title="No mystery, no games" script="just honest numbers" />
        <p style={{ fontFamily: 'var(--font-primary)', fontSize: '14px', fontWeight: 300, lineHeight: 1.75, color: 'rgba(250,247,242,0.65)', maxWidth: '460px', margin: '20px auto 0' }}>
          Every package includes the full hand-edited gallery, print rights, and an online home for your photos forever.
        </p>
      </section>

      {/* PRICING */}
      <section style={{ background: 'var(--base)', padding: '72px 40px' }}>
        <div style={{ maxWidth: '1040px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', alignItems: 'start' }}>
          {D.packages.map((p) => (
            <S.PricingCard key={p.value} name={p.name} price={p.price} cadence={p.cadence} blurb={p.blurb}
              features={p.features} featured={p.featured}
              ctaLabel="Select this package →" onSelect={() => onNav('contact', p.value)} />
          ))}
        </div>
      </section>

      {/* ADD-ONS */}
      <section style={{ background: 'var(--accent)', padding: '72px 40px' }}>
        <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
          <S.SectionHeader eyebrow="Make it yours" title="Add-ons" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginTop: '34px' }}>
            {addons.map(([name, price]) => (
              <div key={name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--base)', border: '0.5px solid var(--secondary-light)', borderRadius: 'var(--radius-s)', padding: '16px 18px' }}>
                <span style={{ fontFamily: 'var(--font-primary)', fontSize: '13px', color: 'var(--shade-800)' }}>{name}</span>
                <span style={{ fontFamily: 'var(--font-primary)', fontSize: '13px', fontWeight: 600, color: 'var(--action)' }}>{price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: 'var(--base)', padding: '72px 40px' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <S.SectionHeader eyebrow="Good to know" title="Questions, answered" />
          <div style={{ marginTop: '34px' }}>
            {faqs.map(([q, a], i) => (
              <div key={i} style={{ padding: '22px 0', borderBottom: '0.5px solid var(--accent)' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 400, color: 'var(--shade-900)', margin: 0 }}>{q}</h3>
                <p style={{ fontFamily: 'var(--font-primary)', fontSize: '14px', fontWeight: 300, lineHeight: 1.7, color: 'var(--shade-800)', margin: '8px 0 0', maxWidth: '560px' }}>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--action)', padding: '72px 40px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,4vw,46px)', fontWeight: 400, color: 'var(--base)', margin: 0 }}>Found your package?</h2>
        <p style={{ fontFamily: 'var(--font-secondary)', fontSize: '26px', color: 'rgba(250,247,242,0.85)', margin: '6px 0 22px' }}>let's check your date</p>
        <S.Button variant="inverse" onClick={() => onNav('contact')}>Start your inquiry →</S.Button>
      </section>
    </div>
  );
}
window.ServicesScreen = ServicesScreen;
