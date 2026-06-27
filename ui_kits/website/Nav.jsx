/* Lovelace Photo Co. — site navigation. Centered cursive logo, split links,
   terracotta CTA. Dark variant sits over the hero image. */
const { Button: NavButton } = window.LovelacePhotoCoDesign_8aad7d;

function Nav({ active, onNav, dark }) {
  const links = [
    { id: 'home', label: 'Portfolio' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Venues' },
  ];
  const left = links.slice(0, 2);
  const right = links.slice(2);
  const fg = dark ? 'rgba(250,247,242,0.72)' : 'var(--shade-600)';
  const logo = dark ? '../../assets/lovelace-logo-cream.svg' : '../../assets/lovelace-logo-terracotta.svg';

  const linkStyle = (id) => ({
    fontFamily: 'var(--font-primary)',
    fontSize: '10px',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: active === id ? 'var(--action)' : fg,
    cursor: 'pointer',
    padding: '4px 0',
    borderBottom: active === id ? '1px solid var(--action)' : '1px solid transparent',
    transition: 'var(--transition)',
    background: 'none', border: 'none', borderBottomWidth: '1px', borderBottomStyle: 'solid',
  });

  const Group = ({ items, justify }) => (
    <div style={{ display: 'flex', gap: '26px', flex: 1, justifyContent: justify, alignItems: 'center' }}>
      {items.map((l) => (
        <button key={l.id} style={linkStyle(l.id)} onClick={() => onNav(l.id)}>{l.label}</button>
      ))}
    </div>
  );

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 10,
      display: 'flex', alignItems: 'center', gap: '20px',
      padding: '18px 40px',
      background: dark ? 'rgba(44,35,30,0.82)' : 'var(--base)',
      backdropFilter: dark ? 'blur(8px)' : 'none',
      borderBottom: dark ? '0.5px solid rgba(122,94,42,0.25)' : '0.5px solid var(--accent)',
    }}>
      <Group items={left} justify="flex-start" />
      <button onClick={() => onNav('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', flex: 'none', padding: 0 }}>
        <img src={logo} alt="Lovelace Photo Co." style={{ height: '34px', width: 'auto', display: 'block' }} />
      </button>
      <div style={{ display: 'flex', gap: '26px', flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
        <Group items={right} justify="flex-end" />
        <NavButton variant={dark ? 'primary' : 'primary'} size="s" onClick={() => onNav('contact')}>Book a date</NavButton>
      </div>
    </nav>
  );
}

window.Nav = Nav;
