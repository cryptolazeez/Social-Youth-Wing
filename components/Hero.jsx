
// Hero Component with Canvas Network Animation
function Hero() {
  const canvasRef = React.useRef(null);
  const animRef = React.useRef(null);
  const mouseRef = React.useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let W, H, nodes = [], reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const cityNames = ['Lucknow','Kanpur','Varanasi','Agra','Prayagraj','Meerut','Ghaziabad','Noida','Aligarh','Bareilly','Moradabad','Gorakhpur','Mathura','Firozabad','Muzaffarnagar','Saharanpur','Jhansi','Ayodhya','Sitapur','Etawah'];
    const N = 30;
    nodes = Array.from({ length: N }, (_, i) => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0003,
      vy: (Math.random() - 0.5) * 0.0003,
      r: 3 + Math.random() * 5,
      label: i < cityNames.length ? cityNames[i] : '',
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.6,
    }));

    const lerp = (a, b, t) => a + (b - a) * t;
    let mx = 0.5, my = 0.5;

    const draw = () => {
      if (!canvas.offsetParent && document.getElementById('hero')) {} 
      ctx.clearRect(0, 0, W, H);
      if (!reduced) {
        mx = lerp(mx, mouseRef.current.x / W, 0.04);
        my = lerp(my, mouseRef.current.y / H, 0.04);
      }
      const t = Date.now() / 1000;
      const px = (mx - 0.5) * 40, py = (my - 0.5) * 30;

      nodes.forEach(n => {
        if (!reduced) {
          n.x += n.vx; n.y += n.vy;
          if (n.x < 0.05 || n.x > 0.95) n.vx *= -1;
          if (n.y < 0.05 || n.y > 0.95) n.vy *= -1;
        }
      });

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = (a.x - b.x) * W, dy = (a.y - b.y) * H;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < 200) {
            const alpha = (1 - dist/200) * 0.25;
            ctx.beginPath();
            ctx.moveTo(a.x * W + px, a.y * H + py);
            ctx.lineTo(b.x * W + px, b.y * H + py);
            ctx.strokeStyle = `rgba(255,107,53,${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach((n, i) => {
        const pulse = Math.sin(t * n.speed + n.phase) * 0.15 + 1;
        const nx = n.x * W + px, ny = n.y * H + py;
        const r = n.r * pulse;

        // Glow
        const g = ctx.createRadialGradient(nx, ny, 0, nx, ny, r * 3);
        g.addColorStop(0, 'rgba(255,107,53,0.3)');
        g.addColorStop(1, 'rgba(255,107,53,0)');
        ctx.beginPath();
        ctx.arc(nx, ny, r * 3, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(nx, ny, r, 0, Math.PI * 2);
        const c = ctx.createRadialGradient(nx - r*0.3, ny - r*0.3, 0, nx, ny, r);
        c.addColorStop(0, '#FF8C5A');
        c.addColorStop(1, '#1E3A5F');
        ctx.fillStyle = c;
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    const onMouse = e => { mouseRef.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('mousemove', onMouse);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  return (
    <section id="hero" style={{
      position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', overflow: 'hidden', background: '#FAF9F6',
    }}>
      <canvas ref={canvasRef} style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.9,
      }} />

      {/* Gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 60% 50%, transparent 30%, rgba(250,249,246,0.7) 100%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative', zIndex: 2, textAlign: 'center',
        maxWidth: 820, padding: '0 48px',
      }} className="hero-fade-in">
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(30,58,95,0.06)', border: '1px solid rgba(30,58,95,0.15)',
          borderRadius: 100, padding: '6px 16px', marginBottom: 32,
          fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 500, color: '#1E3A5F',
          letterSpacing: '0.08em', textTransform: 'uppercase',
        }}>
          <span style={{ width: 6, height: 6, background: '#FF6B35', borderRadius: '50%', display: 'inline-block' }} />
          Youth-Led · Decentralized · Uttar Pradesh
        </div>

        <h1 style={{
          fontFamily: 'Poppins, sans-serif', fontWeight: 700,
          fontSize: 'clamp(42px, 7vw, 88px)', lineHeight: 1.08,
          letterSpacing: '-0.03em', color: '#1E3A5F', margin: '0 0 28px',
          textWrap: 'balance',
        }}>
          Empowering Uttar Pradesh,{' '}
          <span style={{ color: '#FF6B35', position: 'relative', display: 'inline-block' }}>
            One City at a Time
            <svg style={{ position: 'absolute', bottom: -6, left: 0, width: '100%' }} height="6" viewBox="0 0 300 6" preserveAspectRatio="none">
              <path d="M0,5 Q75,0 150,5 Q225,10 300,5" stroke="#FF6B35" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.5"/>
            </svg>
          </span>
        </h1>

        <p style={{
          fontFamily: 'Inter, sans-serif', fontSize: 'clamp(16px, 2.2vw, 20px)',
          lineHeight: 1.7, color: '#6B7280', maxWidth: 600, margin: '0 auto 48px',
        }}>
          A decentralized network of youth leaders creating change in every city, town, and village across Uttar Pradesh through peer-to-peer skill sharing.
        </p>

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => scrollTo('#join')} style={{
            fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 14,
            letterSpacing: '0.07em', textTransform: 'uppercase',
            background: '#FF6B35', color: '#fff', border: 'none',
            padding: '16px 36px', borderRadius: 4, cursor: 'pointer',
            transition: 'all 0.3s ease', boxShadow: '0 4px 20px rgba(255,107,53,0.35)',
          }}
          onMouseEnter={e => { e.currentTarget.style.background='#e55a25'; e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 30px rgba(255,107,53,0.45)'; }}
          onMouseLeave={e => { e.currentTarget.style.background='#FF6B35'; e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 20px rgba(255,107,53,0.35)'; }}
          >
            Become a City Member
          </button>
          <button onClick={() => scrollTo('#stats')} style={{
            fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 14,
            letterSpacing: '0.07em', textTransform: 'uppercase',
            background: 'transparent', color: '#1E3A5F',
            border: '2px solid #1E3A5F', padding: '14px 36px',
            borderRadius: 4, cursor: 'pointer', transition: 'all 0.3s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.background='#1E3A5F'; e.currentTarget.style.color='#fff'; }}
          onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='#1E3A5F'; }}
          >
            View Our Impact
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        opacity: 0.5, animation: 'bounce 2s infinite',
      }}>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#6B7280' }}>Scroll</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <rect x="6" y="2" width="4" height="8" rx="2" fill="#6B7280"/>
          <line x1="8" y1="14" x2="8" y2="22" stroke="#6B7280" strokeWidth="1.5"/>
          <polyline points="5,19 8,22 11,19" stroke="#6B7280" strokeWidth="1.5" fill="none"/>
        </svg>
      </div>
    </section>
  );
}

Object.assign(window, { Hero });
