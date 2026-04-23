
// Stats, Question01 (Expandable Cards), Question02 (Skill-Sharing), Question03 (Timeline)

// ── Shared hook ──────────────────────────────────────────────────────────────
function useInView(ref, threshold = 0.2) {
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return seen;
}

function useCounter(target, active, duration = 2400) {
  const [val, setVal] = React.useState(0);
  React.useEffect(() => {
    if (!active) return;
    let start = null;
    const step = ts => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      setVal(Math.round(ease * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target]);
  return val;
}

// ── Sticky Section Number ─────────────────────────────────────────────────────
function SectionNumber({ num, sectionId }) {
  const [active, setActive] = React.useState(false);
  React.useEffect(() => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [sectionId]);

  return (
    <div style={{
      position: 'absolute', left: -10, top: 0,
      fontFamily: 'Poppins, sans-serif', fontWeight: 900,
      fontSize: 'clamp(72px, 10vw, 140px)', lineHeight: 1,
      color: active ? '#FF6B35' : '#E5E7EB',
      transition: 'color 0.5s ease', userSelect: 'none',
      letterSpacing: '-0.05em', pointerEvents: 'none',
      zIndex: 0,
    }} aria-hidden="true">{num}</div>
  );
}

// ── Stats Section ─────────────────────────────────────────────────────────────
function Stats() {
  const ref = React.useRef();
  const active = useInView(ref, 0.3);
  const stats = [
    { target: 50, suffix: '+', label: 'Cities Covered', delay: 0 },
    { target: 1000, suffix: '+', label: 'Volunteers Active', delay: 100 },
    { target: 200, suffix: '+', label: 'Projects Completed', delay: 200 },
    { target: 50000, suffix: '+', label: 'Lives Impacted', delay: 300 },
  ];

  return (
    <section id="stats" ref={ref} style={{
      background: '#F0F0F0', padding: '120px 0',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#FF6B35', marginBottom: 16 }}>Our Reach</p>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 'clamp(32px,5vw,52px)', color: '#1E3A5F', margin: 0, letterSpacing: '-0.02em' }}>Impact by the Numbers</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40 }}>
          {stats.map((s, i) => (
            <StatCard key={i} {...s} active={active} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ target, suffix, label, active }) {
  const val = useCounter(target, active);
  const fmt = n => n >= 1000 ? (n/1000).toFixed(0)+'K' : n;
  return (
    <div style={{ textAlign: 'center', padding: '48px 24px' }}
      onMouseEnter={e => e.currentTarget.style.transform='translateY(-4px)'}
      onMouseLeave={e => e.currentTarget.style.transform='translateY(0)'}
      style2={{ transition: 'transform 0.3s' }}
    >
      <div style={{
        fontFamily: 'Poppins, sans-serif', fontWeight: 800,
        fontSize: 'clamp(48px,7vw,80px)', lineHeight: 1,
        color: '#1E3A5F', letterSpacing: '-0.03em',
        transition: 'transform 0.3s',
      }}>
        {fmt(val)}{suffix}
      </div>
      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#6B7280', marginTop: 12, fontWeight: 500 }}>{label}</div>
      <div style={{ width: 32, height: 3, background: '#FF6B35', margin: '16px auto 0', borderRadius: 2 }} />
    </div>
  );
}

// ── Question 01 ───────────────────────────────────────────────────────────────
// Data injected via plain <script> in HTML to avoid Babel unicode issues
const cityCards = window.cityCards || [];


function Question01() {
  const ref = React.useRef();
  const seen = useInView(ref, 0.1);
  const [expanded, setExpanded] = React.useState(null);

  return (
    <section id="q01" ref={ref} style={{ padding: '160px 0', background: '#FAF9F6', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px', position: 'relative' }}>
        <SectionNumber num="01" sectionId="q01" />
        <div style={{ paddingLeft: 'clamp(0px, 8vw, 120px)', position: 'relative', zIndex: 1 }}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#FF6B35', marginBottom: 16 }}>City Members</p>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 'clamp(28px,4.5vw,52px)', color: '#1E3A5F', maxWidth: 700, lineHeight: 1.2, letterSpacing: '-0.02em', marginBottom: 20 }}>
            What have our city members achieved?
          </h2>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#6B7280', maxWidth: 600, lineHeight: 1.7, marginBottom: 64 }}>
            Each city operates with full autonomy. Local leaders identify needs, mobilize volunteers, and deliver solutions—then share what works with the wider network.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 24 }}>
            {cityCards.map((c, i) => (
              <CityCard key={i} {...c} index={i} seen={seen} expanded={expanded === i} onToggle={() => setExpanded(expanded === i ? null : i)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CityCard({ city, icon, project, desc, story, impact, quote, index, seen, expanded, onToggle }) {
  const [height, setHeight] = React.useState(0);
  const bodyRef = React.useRef();

  React.useEffect(() => {
    if (bodyRef.current) setHeight(expanded ? bodyRef.current.scrollHeight : 0);
  }, [expanded]);

  return (
    <div style={{
      background: '#fff', border: '1px solid #E5E7EB', borderRadius: 4,
      padding: 40, transition: 'all 0.4s ease',
      transform: seen ? 'translateY(0)' : 'translateY(40px)',
      opacity: seen ? 1 : 0,
      transitionDelay: `${index * 0.1}s`,
      boxShadow: expanded ? '0 20px 60px rgba(0,0,0,0.1)' : '0 2px 8px rgba(0,0,0,0.04)',
    }}
    onMouseEnter={e => { if (!expanded) e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)'; }}
    onMouseLeave={e => { if (!expanded) e.currentTarget.style.transform = 'translateY(0)'; if (!expanded) e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)'; }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 28 }}>{icon}</span>
          <div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#FF6B35' }}>{city}</div>
            <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 20, color: '#1E3A5F', margin: '4px 0 0', lineHeight: 1.3 }}>{project}</h3>
          </div>
        </div>
      </div>
      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#6B7280', lineHeight: 1.65, marginBottom: 24 }}>{desc}</p>

      {/* Expandable body */}
      <div ref={bodyRef} style={{ height, overflow: 'hidden', transition: 'height 0.5s ease' }}>
        <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: 24 }}>
          {story.split('\n\n').map((para, i) => (
            <p key={i} style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#2D3748', lineHeight: 1.7, marginBottom: 16 }}>{para}</p>
          ))}
          <div style={{ background: '#F0F0F0', borderRadius: 4, padding: '16px 20px', marginBottom: 20 }}>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, color: '#1E3A5F', letterSpacing: '0.05em' }}>{impact}</div>
          </div>
          <blockquote style={{
            fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 16,
            color: '#2D3748', lineHeight: 1.6, margin: '0 0 8px',
            paddingLeft: 16, borderLeft: '3px solid #FF6B35',
          }}>{quote}</blockquote>
        </div>
      </div>

      <button onClick={onToggle} style={{
        background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginTop: 12,
        fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 700,
        letterSpacing: '0.12em', textTransform: 'uppercase',
        color: expanded ? '#6B7280' : '#FF6B35',
        display: 'flex', alignItems: 'center', gap: 8, transition: 'color 0.2s',
      }}>
        {expanded ? '↑  Condense to See Less' : '↓  Expand to Learn More'}
      </button>
    </div>
  );
}

// ── Question 02 ───────────────────────────────────────────────────────────────
const occupations = [
  { icon: '🏥', title: 'Healthcare Workers', offer: 'Health camps, first-aid training, maternal health guidance, medicine drives.' },
  { icon: '📚', title: 'Education Providers', offer: 'Tutoring, digital literacy, exam prep, adult education, career counselling.' },
  { icon: '⚖️', title: 'Legal Advisors', offer: 'Free consultations, legal awareness drives, document assistance, rights education.' },
  { icon: '⚙️', title: 'Technicians', offer: 'Appliance repair workshops, skill training in EVs, solar, and industrial maintenance.' },
  { icon: '🌾', title: 'Farmers & Agri Experts', offer: 'Soil testing, crop advisory, market linkages, organic farming workshops.' },
  { icon: '💻', title: 'IT Professionals', offer: 'Digital skilling, app building, cybersecurity awareness, government portal navigation.' },
  { icon: '🎨', title: 'Artists & Creatives', offer: 'Art therapy, cultural programmes, youth engagement, design skills training.' },
  { icon: '💼', title: 'Entrepreneurs', offer: 'Business mentoring, startup guidance, micro-lending circles, market access.' },
  { icon: '🏛️', title: 'Government Employees', offer: 'Scheme awareness, form-filling assistance, entitlement navigation, policy translation.' },
];

function Question02() {
  const ref = React.useRef();
  const seen = useInView(ref, 0.1);

  return (
    <section id="q02" ref={ref} style={{ padding: '160px 0', background: '#F0F0F0', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px', position: 'relative' }}>
        <SectionNumber num="02" sectionId="q02" />
        <div style={{ paddingLeft: 'clamp(0px, 8vw, 120px)', position: 'relative', zIndex: 1 }}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#FF6B35', marginBottom: 16 }}>The Model</p>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 'clamp(28px,4.5vw,52px)', color: '#1E3A5F', maxWidth: 700, lineHeight: 1.2, letterSpacing: '-0.02em', marginBottom: 20 }}>
            How does skill-sharing empower communities?
          </h2>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#6B7280', maxWidth: 600, lineHeight: 1.7, marginBottom: 64 }}>
            Every member brings a skill. Every member needs one. Our peer-to-peer model turns this exchange into community resilience—professionals from all walks of life contribute what they know and gain what they need.
          </p>

          {/* Flow diagram */}
          <FlowDiagram seen={seen} />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20, marginTop: 64 }}>
            {occupations.map((o, i) => (
              <OccupationCard key={i} {...o} index={i} seen={seen} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FlowDiagram({ seen }) {
  const items = ['Healthcare','Education','Legal','Technical','Agriculture','Digital','Arts'];
  return (
    <div style={{
      background: '#fff', border: '1px solid #E5E7EB', borderRadius: 8, padding: 40,
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 0,
      marginBottom: 8,
      opacity: seen ? 1 : 0, transition: 'opacity 0.8s ease',
    }}>
      <div style={{ textAlign: 'center', marginBottom: 8 }}>
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6B7280', marginBottom: 20 }}>Skills flow freely between all members</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 8 }}>
          {items.map((item, i) => (
            <React.Fragment key={i}>
              <div style={{
                background: '#1E3A5F', color: '#fff', borderRadius: 100,
                padding: '8px 18px', fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 500,
                transition: 'all 0.3s', cursor: 'default',
              }}
              onMouseEnter={e => { e.currentTarget.style.background='#FF6B35'; e.currentTarget.style.transform='scale(1.05)'; }}
              onMouseLeave={e => { e.currentTarget.style.background='#1E3A5F'; e.currentTarget.style.transform='scale(1)'; }}
              >{item}</div>
              {i < items.length - 1 && <span style={{ color: '#FF6B35', fontSize: 18, fontWeight: 700 }}>⇄</span>}
            </React.Fragment>
          ))}
          <div style={{ width: '100%', height: 1 }} />
          <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, background: '#FF6B35', borderRadius: '50%' }} />
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#6B7280' }}>Every skill shared creates two beneficiaries: the giver and the receiver</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function OccupationCard({ icon, title, offer, index, seen }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div style={{
      background: '#fff', border: '1px solid #E5E7EB', borderRadius: 4,
      padding: 32, transition: 'all 0.35s ease',
      transform: seen ? (hovered ? 'scale(1.02)' : 'translateY(0)') : 'translateY(30px)',
      opacity: seen ? 1 : 0, transitionDelay: `${index * 0.07}s`,
      boxShadow: hovered ? '0 16px 40px rgba(0,0,0,0.1)' : '0 2px 8px rgba(0,0,0,0.04)',
      cursor: 'default',
    }}
    onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    >
      <div style={{ fontSize: 32, marginBottom: 16 }}>{icon}</div>
      <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 17, color: '#1E3A5F', marginBottom: 10 }}>{title}</h3>
      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#6B7280', lineHeight: 1.65, margin: 0 }}>{offer}</p>
    </div>
  );
}

// ── Question 03 ───────────────────────────────────────────────────────────────
const milestones = [
  { year: '2024', label: 'Foundation registered in Uttar Pradesh', done: true },
  { year: '2025', label: '50 cities covered milestone reached', done: true },
  { year: '2026', label: '50,000 beneficiaries reached across UP', done: false },
  { year: '2027', label: 'All 75 UP districts with active chapters', done: false },
  { year: '2030', label: '10,000 volunteers · 1 million lives impacted', done: false },
];

const futureGoals = [
  { title: 'Expand to 75 Districts', desc: 'A chapter in every district of Uttar Pradesh by 2027, ensuring no community is left behind.' },
  { title: 'Skill Exchange Platform', desc: 'A digital platform enabling members to request and offer skills asynchronously across cities.' },
  { title: 'Emergency Response Network', desc: 'A rapid-deployment network of trained volunteers ready to respond to floods, heatwaves, and health crises.' },
];

function Question03() {
  const ref = React.useRef();
  const seen = useInView(ref, 0.1);

  return (
    <section id="q03" ref={ref} style={{ padding: '160px 0', background: '#FAF9F6', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px', position: 'relative' }}>
        <SectionNumber num="03" sectionId="q03" />
        <div style={{ paddingLeft: 'clamp(0px, 8vw, 120px)', position: 'relative', zIndex: 1 }}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#FF6B35', marginBottom: 16 }}>Vision</p>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 'clamp(28px,4.5vw,52px)', color: '#1E3A5F', maxWidth: 700, lineHeight: 1.2, letterSpacing: '-0.02em', marginBottom: 20 }}>
            What impact will we create together?
          </h2>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#6B7280', maxWidth: 600, lineHeight: 1.7, marginBottom: 80 }}>
            We are just getting started. Our roadmap expands the network across every district, deepens skill-sharing infrastructure, and builds systems that outlast any single leader.
          </p>

          {/* Timeline */}
          <div style={{ maxWidth: 560, marginBottom: 80 }}>
            {milestones.map((m, i) => (
              <TimelineItem key={i} {...m} index={i} seen={seen} total={milestones.length} />
            ))}
          </div>

          {/* Goals */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
            {futureGoals.map((g, i) => (
              <div key={i} style={{
                background: '#fff', border: '1px solid #E5E7EB', borderRadius: 4, padding: 40,
                opacity: seen ? 1 : 0, transform: seen ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.6s ease ${0.4 + i*0.12}s`,
                borderTop: '3px solid #FF6B35',
              }}>
                <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 20, color: '#1E3A5F', marginBottom: 12 }}>{g.title}</h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#6B7280', lineHeight: 1.65, margin: 0 }}>{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ year, label, done, index, seen, total }) {
  const isLast = index === total - 1;
  return (
    <div style={{ display: 'flex', gap: 24, opacity: seen ? 1 : 0, transform: seen ? 'translateY(0)' : 'translateY(20px)', transition: `all 0.6s ease ${0.1 + index*0.15}s` }}>
      {/* Spine */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <div style={{
          width: 18, height: 18, borderRadius: '50%', flexShrink: 0, marginTop: 3,
          background: done ? '#FF6B35' : 'transparent',
          border: `3px solid ${done ? '#FF6B35' : '#CBD5E0'}`,
          transition: 'all 0.3s', boxShadow: done ? '0 0 0 4px rgba(255,107,53,0.15)' : 'none',
        }} />
        {!isLast && <div style={{ width: 2, flex: 1, background: done ? '#FF6B35' : '#E5E7EB', minHeight: 40, marginTop: 4, transition: 'background 0.3s' }} />}
      </div>
      {/* Content */}
      <div style={{ paddingBottom: isLast ? 0 : 36 }}>
        <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 22, color: done ? '#1E3A5F' : '#CBD5E0', lineHeight: 1.1 }}>{year}</div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: done ? '#2D3748' : '#9CA3AF', lineHeight: 1.6, marginTop: 4 }}>{label}</div>
        {!done && <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#FF6B35', marginTop: 4 }}>Goal</div>}
      </div>
    </div>
  );
}

Object.assign(window, { Stats, Question01, Question02, Question03 });
