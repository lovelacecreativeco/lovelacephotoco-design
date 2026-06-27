/* Lovelace Photo Co. — Contact. Left: availability + info. Right: inquiry form
   with package radios pre-selected from the Services deep-link. */
const C = window.LovelacePhotoCoDesign_8aad7d;

function ContactScreen({ preselect }) {
  const D = window.LPC_DATA;
  const [pkg, setPkg] = React.useState(preselect || 'full-day');
  const [sent, setSent] = React.useState(false);
  React.useEffect(() => { if (preselect) setPkg(preselect); }, [preselect]);

  const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  const status = { Apr: 'open', May: 'open', Jun: 'few', Jul: 'open', Aug: 'few', Sep: 'booked', Oct: 'booked', Nov: 'open' };
  const dot = { open: 'var(--secondary)', few: 'var(--action)', booked: 'var(--shade-400)' };
  const label = { open: 'Open', few: '1–2 left', booked: 'Booked' };

  return (
    <div style={{ background: 'var(--base)' }}>
      <section style={{ background: 'var(--shade-900)', padding: '64px 40px 56px', textAlign: 'center' }}>
        <C.SectionHeader align="center" onDark eyebrow="Say hello" title="Let's check your date" script="I'd love to hear your story" />
      </section>

      <section style={{ padding: '64px 40px 80px' }}>
        <div style={{ maxWidth: '1040px', margin: '0 auto', display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: '56px', alignItems: 'start' }}>

          {/* LEFT — availability + info */}
          <div>
            <C.Eyebrow rule>2026 availability</C.Eyebrow>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '20px' }}>
              {months.map((m) => (
                <div key={m} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', background: 'var(--accent)', borderRadius: 'var(--radius-s)' }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: dot[status[m]], flex: 'none' }} />
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '17px', color: 'var(--shade-900)', flex: 1 }}>{m}</span>
                  <span style={{ fontFamily: 'var(--font-primary)', fontSize: '9px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--shade-600)' }}>{label[status[m]]}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '34px', paddingTop: '26px', borderTop: '0.5px solid var(--accent)' }}>
              {[['Studio', 'Echo Park, Los Angeles'], ['Email', 'hello@lovelacephoto.co'], ['Instagram', '@lovelacephoto']].map(([k, v]) => (
                <div key={k} style={{ marginBottom: '14px' }}>
                  <div style={{ fontFamily: 'var(--font-primary)', fontSize: '9px', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--secondary)' }}>{k}</div>
                  <div style={{ fontFamily: 'var(--font-primary)', fontSize: '14px', color: 'var(--shade-800)', marginTop: '3px' }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — inquiry form */}
          <div style={{ background: 'var(--base)', border: '0.5px solid var(--accent)', borderRadius: 'var(--radius-l)', padding: '34px', boxShadow: 'var(--shadow-m)' }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '40px 10px' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '30px', color: 'var(--action)', margin: 0 }}>Inquiry sent</p>
                <p style={{ fontFamily: 'var(--font-secondary)', fontSize: '24px', color: 'var(--secondary)', margin: '6px 0 14px' }}>talk soon</p>
                <p style={{ fontFamily: 'var(--font-primary)', fontSize: '13px', fontWeight: 300, color: 'var(--shade-600)', maxWidth: '320px', margin: '0 auto' }}>
                  Brian replies to every inquiry within 48 hours — usually with too many questions about your day.
                </p>
                <div style={{ marginTop: '22px' }}>
                  <C.Button variant="outline" onClick={() => setSent(false)}>Send another</C.Button>
                </div>
              </div>
            ) : (
              <React.Fragment>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <C.Field label="Your names" placeholder="Jordan & Sam" />
                  <C.Field label="Email" type="email" placeholder="you@email.com" />
                  <C.Field label="Wedding date" placeholder="Approx. is fine" />
                  <C.Field label="Venue / location" placeholder="Ojai, CA" />
                </div>
                <div style={{ marginTop: '20px' }}>
                  <div style={{ fontFamily: 'var(--font-primary)', fontSize: '9px', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--secondary)', marginBottom: '10px' }}>Which package fits?</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {D.packages.map((p) => (
                      <C.PackageOption key={p.value} value={p.value} title={p.name} price={p.price}
                        description={p.features[0] + ' · ' + p.features[1]}
                        selected={pkg === p.value} onSelect={setPkg} />
                    ))}
                  </div>
                </div>
                <div style={{ marginTop: '18px' }}>
                  <C.Field label="Tell me about your day" multiline rows={4} placeholder="How you met, the vibe you're after, anything…" />
                </div>
                <div style={{ marginTop: '22px' }}>
                  <C.Button variant="primary" onClick={() => setSent(true)} style={{ width: '100%' }}>Send inquiry →</C.Button>
                </div>
              </React.Fragment>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
window.ContactScreen = ContactScreen;
