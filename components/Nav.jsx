
// Nav Component
function Nav({ activeSection }) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Our Impact', href: '#stats' },
    { label: 'Achievements', href: '#q01' },
    { label: 'Skill-Sharing', href: '#q02' },
    { label: 'Vision', href: '#q03' },
    { label: 'Join Us', href: '#join' },
  ];

  const scrollTo = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: scrolled ? '12px 48px' : '20px 48px',
      background: scrolled ? 'rgba(250,249,246,0.97)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid #E5E7EB' : 'none',
      transition: 'all 0.4s ease',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <a href="#" onClick={e => scrollTo(e, '#hero')} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 36, height: 36, background: '#1E3A5F', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ width: 10, height: 10, background: '#FF6B35', borderRadius: '50%' }} />
        </div>
        <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 15, color: '#1E3A5F', letterSpacing: '-0.02em' }}>
          Social Youth Wing
        </span>
      </a>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: 36, alignItems: 'center' }} className="nav-desktop">
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={e => scrollTo(e, l.href)} style={{
            fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 500,
            color: '#2D3748', textDecoration: 'none', letterSpacing: '0.01em',
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.target.style.color = '#FF6B35'}
          onMouseLeave={e => e.target.style.color = '#2D3748'}
          >{l.label}</a>
        ))}
        <a href="#join" onClick={e => scrollTo(e, '#join')} style={{
          fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600,
          color: '#fff', background: '#FF6B35', padding: '10px 22px',
          borderRadius: 4, textDecoration: 'none', letterSpacing: '0.06em',
          textTransform: 'uppercase', transition: 'all 0.2s',
        }}
        onMouseEnter={e => { e.target.style.background = '#e55a25'; e.target.style.transform = 'translateY(-1px)'; }}
        onMouseLeave={e => { e.target.style.background = '#FF6B35'; e.target.style.transform = 'translateY(0)'; }}
        >Join Us</a>
      </div>

      {/* Hamburger */}
      <button onClick={() => setMenuOpen(!menuOpen)} className="nav-hamburger" style={{
        display: 'none', background: 'none', border: 'none', cursor: 'pointer',
        padding: 8, flexDirection: 'column', gap: 5,
      }}
      aria-label="Toggle menu">
        {[0,1,2].map(i => (
          <span key={i} style={{ display: 'block', width: 24, height: 2, background: '#1E3A5F', transition: 'all 0.3s',
            transform: menuOpen ? (i===0?'rotate(45deg) translate(5px,5px)':i===2?'rotate(-45deg) translate(5px,-5px)':'') : 'none',
            opacity: menuOpen && i===1 ? 0 : 1,
          }} />
        ))}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0,
          background: 'rgba(250,249,246,0.98)', backdropFilter: 'blur(12px)',
          padding: '24px 48px', borderBottom: '1px solid #E5E7EB',
          display: 'flex', flexDirection: 'column', gap: 20,
        }}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={e => scrollTo(e, l.href)} style={{
              fontFamily: 'Inter, sans-serif', fontSize: 16, fontWeight: 500,
              color: '#2D3748', textDecoration: 'none',
            }}>{l.label}</a>
          ))}
          <a href="#join" onClick={e => scrollTo(e, '#join')} style={{
            fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 600,
            color: '#fff', background: '#FF6B35', padding: '12px 22px',
            textAlign: 'center', borderRadius: 4, textDecoration: 'none',
            letterSpacing: '0.06em', textTransform: 'uppercase',
          }}>Join Us</a>
        </div>
      )}
    </nav>
  );
}

Object.assign(window, { Nav });
