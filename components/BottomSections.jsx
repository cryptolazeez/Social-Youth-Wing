
// Lessons Learned, Partners, Join Form, Footer

function useInView2(ref, threshold = 0.2) {
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return seen;
}

// ── Lessons Learned ───────────────────────────────────────────────────────────
const lessons = [
  { title: 'Local knowledge is power', body: 'City members understand their communities best. Top-down solutions fail; peer-led ones stick.' },
  { title: 'Skills multiply impact', body: 'A doctor + teacher + technician together create complete solutions no single professional can.' },
  { title: 'Trust beats hierarchy', body: 'Our decentralized model moves faster than any centralized structure because trust is built locally.' },
  { title: 'Youth energy is unstoppable', body: 'When young people are empowered with tools and trust, they consistently create outcomes beyond expectations.' },
];

function Lessons() {
  const ref = React.useRef();
  const seen = useInView2(ref, 0.2);
  return (
    <section ref={ref} style={{ background: '#1E3A5F', padding: '120px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
        <div style={{ marginBottom: 64 }}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#FF6B35', marginBottom: 16 }}>Reflections</p>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 'clamp(28px,4.5vw,52px)', color: '#fff', maxWidth: 600, lineHeight: 1.2, letterSpacing: '-0.02em', margin: 0 }}>
            Lessons from the Field
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
          {lessons.map((l, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 8, padding: 48,
              opacity: seen ? 1 : 0, transform: seen ? 'scale(1)' : 'scale(0.95)',
              transition: `all 0.6s ease ${i * 0.1}s`,
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; }}
            >
              <div style={{ marginBottom: 20 }}>
                <svg width="28" height="28" viewBox="0 0 28 28">
                  <circle cx="14" cy="14" r="13" stroke="#FF6B35" strokeWidth="2" fill="none" style={{ opacity: seen ? 1 : 0, transition: `opacity 0.4s ease ${0.3 + i*0.1}s` }}/>
                  <path d="M8 14l4 4 8-8" stroke="#FF6B35" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" style={{ opacity: seen ? 1 : 0, transition: `opacity 0.4s ease ${0.5 + i*0.1}s` }}/>
                </svg>
              </div>
              <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 20, color: '#fff', marginBottom: 12, lineHeight: 1.3 }}>{l.title}</h3>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, margin: 0 }}>{l.body}</p>
            </div>
          ))}
        </div>
        {/* Pull quote */}
        <div style={{
          marginTop: 80, borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: 64, textAlign: 'center',
          opacity: seen ? 1 : 0, transition: 'opacity 0.8s ease 0.6s',
        }}>
          <blockquote style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(20px,3vw,30px)', color: 'rgba(255,255,255,0.85)', lineHeight: 1.5, maxWidth: 720, margin: '0 auto 20px' }}>
            "The foundation does not belong to any one person. It belongs to every city, every volunteer, every community it touches."
          </blockquote>
          <cite style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#FF6B35', fontStyle: 'normal' }}>The Social Youth Wing Network</cite>
        </div>
      </div>
    </section>
  );
}

// ── Partners / City Spotlights ─────────────────────────────────────────────────
const partners = [
  { city: 'Gorakhpur', focus: 'Education', desc: 'Running 8 learning centres for first-generation students in underserved wards.', color: '#1E3A5F' },
  { city: 'Moradabad', focus: 'Crafts & Livelihood', desc: 'Connecting brass craft artisans with export markets through digital onboarding.', color: '#2A5298' },
  { city: 'Bareilly', focus: 'Healthcare', desc: 'Monthly mobile clinics reaching 1,200 patients in peri-urban settlements.', color: '#1B4F72' },
  { city: 'Aligarh', focus: 'Legal Aid', desc: 'Paralegals trained to assist with tenancy, wages, and domestic rights cases.', color: '#154360' },
  { city: 'Mathura', focus: 'Environment', desc: 'Youth-led river cleanup drives and sustainable farming adoption programmes.', color: '#1A5276' },
  { city: 'Jhansi', focus: 'Women Empowerment', desc: 'Skill workshops for women in self-defence, finance, and digital literacy.', color: '#1F618D' },
  { city: 'Ayodhya', focus: 'Heritage & Tourism', desc: 'Training local youth as heritage guides to drive community-based tourism.', color: '#21618C' },
  { city: 'Sitapur', focus: 'Agriculture', desc: 'Drip irrigation training and organic certification support for smallholders.', color: '#196F3D' },
  { city: 'Etawah', focus: 'Youth Sports', desc: 'Building sporting infrastructure and coaching pipelines for rural athletes.', color: '#7D6608' },
];

function Partners() {
  const ref = React.useRef();
  const seen = useInView2(ref, 0.1);
  return (
    <section ref={ref} style={{ padding: '120px 0', background: '#F0F0F0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#FF6B35', marginBottom: 16 }}>Across UP</p>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 'clamp(28px,4.5vw,52px)', color: '#1E3A5F', margin: 0, letterSpacing: '-0.02em' }}>City Spotlights</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
          {partners.map((p, i) => (
            <PartnerCard key={i} {...p} index={i} seen={seen} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PartnerCard({ city, focus, desc, color, index, seen }) {
  const [hov, setHov] = React.useState(false);
  return (
    <div style={{
      background: '#fff', border: '1px solid #E5E7EB', borderRadius: 4, overflow: 'hidden',
      opacity: seen ? 1 : 0, transform: seen ? 'translateY(0)' : 'translateY(30px)',
      transition: `all 0.6s ease ${index * 0.07}s`,
      boxShadow: hov ? '0 20px 40px rgba(0,0,0,0.12)' : '0 2px 8px rgba(0,0,0,0.04)',
      cursor: 'default',
    }}
    onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
    >
      {/* Image placeholder */}
      <div style={{
        height: 160, background: hov ? color : '#E5E7EB',
        transition: 'background 0.5s ease', display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.15 }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} style={{ position: 'absolute', background: 'rgba(255,255,255,0.4)', borderRadius: '50%', width: 60, height: 60, top: `${Math.sin(i)*40+30}%`, left: `${i*17+5}%`, filter: 'blur(20px)' }} />
          ))}
        </div>
        <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 28, color: hov ? '#fff' : '#CBD5E0', letterSpacing: '-0.02em', transition: 'color 0.4s', position: 'relative', zIndex: 1 }}>{city}</span>
      </div>
      <div style={{ padding: '28px 32px 32px' }}>
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#FF6B35', marginBottom: 8 }}>{focus}</div>
        <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 18, color: '#1E3A5F', marginBottom: 10 }}>{city} Chapter</h3>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#6B7280', lineHeight: 1.65, margin: '0 0 16px' }}>{desc}</p>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, color: '#1E3A5F', display: 'flex', alignItems: 'center', gap: 4, transition: 'gap 0.2s' }}>
          Learn More <span style={{ transition: 'transform 0.2s', transform: hov ? 'translateX(4px)' : 'translateX(0)', display: 'inline-block' }}>→</span>
        </span>
      </div>
    </div>
  );
}

// ── Join Us Multi-Step Form ────────────────────────────────────────────────────
const UP_CITIES = ['Agra','Aligarh','Allahabad (Prayagraj)','Ayodhya','Azamgarh','Bahraich','Ballia','Banda','Bareilly','Bijnor','Bulandshahr','Etah','Etawah','Faizabad','Farrukhabad','Fatehpur','Firozabad','Ghaziabad','Ghazipur','Gonda','Gorakhpur','Hamirpur','Hardoi','Jalaun','Jaunpur','Jhansi','Kannauj','Kanpur','Lalitpur','Lakhimpur Kheri','Lucknow','Mathura','Mau','Meerut','Mirzapur','Moradabad','Muzaffarnagar','Noida','Pratapgarh','Raebareli','Rampur','Saharanpur','Shahjahanpur','Sitapur','Sultanpur','Unnao','Varanasi'];
const OCCUPATIONS_LIST = ['Student','Teacher / Educator','Healthcare Worker','Legal Professional','Farmer','Technician / Mechanic','IT / Digital Professional','Artist / Creative','Business / Entrepreneur','Government Employee','Social Worker','Other'];
const STEPS = ['Personal Info', 'Occupation & Skills', 'Participation', 'Consent'];

function JoinForm() {
  const ref = React.useRef();
  const seen = useInView2(ref, 0.1);

  const [step, setStep] = React.useState(0);
  const [submitted, setSubmitted] = React.useState(false);
  const [errors, setErrors] = React.useState({});
  const [form, setForm] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('syw_form') || '{}'); } catch { return {}; }
  });

  const upd = (k, v) => {
    const next = { ...form, [k]: v };
    setForm(next);
    try { localStorage.setItem('syw_form', JSON.stringify(next)); } catch {}
  };

  const validate = () => {
    const e = {};
    if (step === 0) {
      if (!form.name?.trim()) e.name = 'Full name is required';
      if (!form.email?.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required';
      if (!form.phone?.match(/^[6-9]\d{9}$/)) e.phone = 'Valid 10-digit mobile number required';
      if (!form.city) e.city = 'Please select a city';
      if (!form.age) e.age = 'Please select an age group';
    }
    if (step === 1) {
      if (!form.occupation) e.occupation = 'Please select your occupation';
    }
    if (step === 3) {
      if (!form.consent) e.consent = 'You must agree to continue';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate()) setStep(s => s + 1); };
  const back = () => setStep(s => s - 1);
  const submit = () => { if (validate()) { setSubmitted(true); localStorage.removeItem('syw_form'); } };

  const inp = (label, key, type = 'text', placeholder = '', required = false) => (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, color: '#2D3748', marginBottom: 6, letterSpacing: '0.02em' }}>
        {label}{required && <span style={{ color: '#FF6B35' }}> *</span>}
      </label>
      <input type={type} value={form[key] || ''} onChange={e => { upd(key, e.target.value); if (errors[key]) setErrors(prev => { const n = {...prev}; delete n[key]; return n; }); }}
        placeholder={placeholder}
        style={{
          width: '100%', padding: '12px 16px', fontFamily: 'Inter, sans-serif', fontSize: 15,
          border: `1.5px solid ${errors[key] ? '#EF4444' : '#E5E7EB'}`, borderRadius: 4,
          background: '#fff', color: '#2D3748', outline: 'none', boxSizing: 'border-box',
          transition: 'border-color 0.2s',
        }}
        onFocus={e => e.target.style.borderColor = '#1E3A5F'}
        onBlur={e => e.target.style.borderColor = errors[key] ? '#EF4444' : '#E5E7EB'}
        aria-required={required} aria-describedby={errors[key] ? `err-${key}` : undefined}
      />
      {errors[key] && <p id={`err-${key}`} style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#EF4444', margin: '4px 0 0' }}>{errors[key]}</p>}
    </div>
  );

  const sel = (label, key, options, required = false) => (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, color: '#2D3748', marginBottom: 6 }}>
        {label}{required && <span style={{ color: '#FF6B35' }}> *</span>}
      </label>
      <select value={form[key] || ''} onChange={e => { upd(key, e.target.value); if (errors[key]) setErrors(prev => { const n = {...prev}; delete n[key]; return n; }); }}
        style={{
          width: '100%', padding: '12px 16px', fontFamily: 'Inter, sans-serif', fontSize: 15,
          border: `1.5px solid ${errors[key] ? '#EF4444' : '#E5E7EB'}`, borderRadius: 4,
          background: '#fff', color: form[key] ? '#2D3748' : '#9CA3AF', outline: 'none', boxSizing: 'border-box',
          appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236B7280' stroke-width='1.5' fill='none'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center',
        }}
        aria-required={required}
      >
        <option value="">Select…</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      {errors[key] && <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#EF4444', margin: '4px 0 0' }}>{errors[key]}</p>}
    </div>
  );

  return (
    <section id="join" ref={ref} style={{ padding: '160px 0', background: '#F0F0F0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 80, alignItems: 'start' }}>
          {/* Left */}
          <div style={{ opacity: seen ? 1 : 0, transform: seen ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.7s ease' }}>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#FF6B35', marginBottom: 16 }}>Join the Network</p>
            <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 'clamp(28px,4vw,48px)', color: '#1E3A5F', lineHeight: 1.2, letterSpacing: '-0.02em', marginBottom: 20 }}>Become a City Member</h2>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 17, color: '#6B7280', lineHeight: 1.7, marginBottom: 40 }}>
              Join our network of youth leaders creating change across Uttar Pradesh. Share your skills, learn from others, and make a difference in your community.
            </p>
            {[
              'Connect with skilled professionals across UP',
              'Access peer support for your own challenges',
              'Lead projects that matter in your city',
              'Build your network of change-makers',
              'Create lasting community impact',
            ].map((b, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 16 }}>
                <div style={{ width: 20, height: 20, background: '#10B981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                  <svg width="10" height="8" viewBox="0 0 10 8"><path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#2D3748', lineHeight: 1.5 }}>{b}</span>
              </div>
            ))}
          </div>

          {/* Form card */}
          <div style={{
            background: '#fff', borderRadius: 8, padding: 48, boxShadow: '0 4px 32px rgba(0,0,0,0.08)',
            opacity: seen ? 1 : 0, transform: seen ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.7s ease 0.15s',
          }}>
            {submitted ? (
              <SuccessState />
            ) : (
              <>
                {/* Progress */}
                <div style={{ marginBottom: 36 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    {STEPS.map((s, i) => (
                      <div key={i} style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: i === step ? 700 : 400, color: i === step ? '#1E3A5F' : i < step ? '#10B981' : '#9CA3AF', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{i + 1}. {s}</div>
                    ))}
                  </div>
                  <div style={{ height: 4, background: '#E5E7EB', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: '#FF6B35', borderRadius: 2, width: `${((step + 1) / STEPS.length) * 100}%`, transition: 'width 0.4s ease' }} />
                  </div>
                </div>

                {step === 0 && (
                  <div>
                    {inp('Full Name', 'name', 'text', 'Your full name', true)}
                    {inp('Email Address', 'email', 'email', 'your@email.com', true)}
                    {inp('Mobile Number', 'phone', 'tel', '10-digit mobile number', true)}
                    {sel('City & District', 'city', UP_CITIES, true)}
                    {sel('Age Group', 'age', ['18–24', '25–30', '31–35', '36+'], true)}
                  </div>
                )}

                {step === 1 && (
                  <div>
                    {sel('Primary Occupation', 'occupation', OCCUPATIONS_LIST, true)}
                    <div style={{ marginBottom: 20 }}>
                      <label style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, color: '#2D3748', marginBottom: 6 }}>Specific Skills</label>
                      <textarea value={form.skills || ''} onChange={e => upd('skills', e.target.value)}
                        placeholder="e.g. First-aid, Web design, Organic farming, Legal drafting…"
                        rows={3} style={{ width: '100%', padding: '12px 16px', fontFamily: 'Inter, sans-serif', fontSize: 15, border: '1.5px solid #E5E7EB', borderRadius: 4, resize: 'vertical', outline: 'none', boxSizing: 'border-box' }}
                        onFocus={e => e.target.style.borderColor = '#1E3A5F'}
                        onBlur={e => e.target.style.borderColor = '#E5E7EB'}
                      />
                    </div>
                    {sel('Years of Experience', 'experience', ['0–2 years', '3–5 years', '6–10 years', '10+ years'])}
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <div style={{ marginBottom: 24 }}>
                      <label style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, color: '#2D3748', marginBottom: 12 }}>Willingness to Share Skills</label>
                      {['Yes, I can offer 5+ hours/month', 'Yes, I can offer 2–4 hours/month', 'Yes, but only for emergencies', 'Prefer to receive support only'].map(opt => (
                        <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, cursor: 'pointer' }}>
                          <input type="radio" name="availability" value={opt} checked={form.availability === opt} onChange={() => upd('availability', opt)} style={{ accentColor: '#FF6B35', width: 16, height: 16 }} />
                          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#2D3748' }}>{opt}</span>
                        </label>
                      ))}
                    </div>
                    <div>
                      <label style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, color: '#2D3748', marginBottom: 12 }}>Areas Where I Need Support</label>
                      {['Career Guidance', 'Legal Advice', 'Health Consultation', 'Technical Help', 'Educational Resources', 'Business Mentorship'].map(opt => (
                        <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, cursor: 'pointer' }}>
                          <input type="checkbox" checked={(form.needs || []).includes(opt)} onChange={e => {
                            const cur = form.needs || [];
                            upd('needs', e.target.checked ? [...cur, opt] : cur.filter(x => x !== opt));
                          }} style={{ accentColor: '#FF6B35', width: 16, height: 16 }} />
                          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#2D3748' }}>{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#6B7280', lineHeight: 1.7, marginBottom: 24 }}>Please review and confirm before submitting your application.</p>
                    <div style={{ background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 6, padding: 20, marginBottom: 24 }}>
                      {[['Name', form.name], ['Email', form.email], ['City', form.city], ['Occupation', form.occupation]].map(([k, v]) => v && (
                        <div key={k} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #E5E7EB', padding: '8px 0', fontFamily: 'Inter, sans-serif', fontSize: 14 }}>
                          <span style={{ color: '#6B7280' }}>{k}</span><span style={{ color: '#2D3748', fontWeight: 500 }}>{v}</span>
                        </div>
                      ))}
                    </div>
                    <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 16, cursor: 'pointer' }}>
                      <input type="checkbox" checked={!!form.consent} onChange={e => { upd('consent', e.target.checked); if (errors.consent) setErrors(p => { const n={...p}; delete n.consent; return n; }); }} style={{ accentColor: '#FF6B35', width: 16, height: 16, marginTop: 2, flexShrink: 0 }} aria-required="true" />
                      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#2D3748', lineHeight: 1.6 }}>I agree to share my occupation and skills internally with verified foundation members. I understand my personal contact details remain confidential unless I explicitly permit sharing. <span style={{ color: '#FF6B35', cursor: 'pointer' }}>Read Privacy Policy</span></span>
                    </label>
                    {errors.consent && <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#EF4444', marginBottom: 12 }}>{errors.consent}</p>}
                    <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer' }}>
                      <input type="checkbox" checked={!!form.updates} onChange={e => upd('updates', e.target.checked)} style={{ accentColor: '#FF6B35', width: 16, height: 16, marginTop: 2, flexShrink: 0 }} />
                      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#2D3748', lineHeight: 1.6 }}>I want to receive updates about foundation activities and opportunities</span>
                    </label>
                  </div>
                )}

                <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
                  {step > 0 && (
                    <button onClick={back} style={{ flex: 1, padding: '14px 20px', background: 'transparent', border: '2px solid #E5E7EB', borderRadius: 4, fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 600, color: '#6B7280', cursor: 'pointer', transition: 'all 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.borderColor='#1E3A5F'}
                    onMouseLeave={e => e.currentTarget.style.borderColor='#E5E7EB'}
                    >Back</button>
                  )}
                  <button onClick={step < 3 ? next : submit} style={{
                    flex: 2, padding: '14px 20px', background: '#FF6B35', border: 'none', borderRadius: 4,
                    fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase',
                    color: '#fff', cursor: 'pointer', transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background='#e55a25'; e.currentTarget.style.transform='translateY(-1px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background='#FF6B35'; e.currentTarget.style.transform='translateY(0)'; }}
                  >{step < 3 ? 'Continue' : 'Submit Application'}</button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function SuccessState() {
  return (
    <div style={{ textAlign: 'center', padding: '40px 0' }}>
      <div style={{ width: 72, height: 72, background: 'rgba(16,185,129,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
        <svg width="32" height="32" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="14" fill="#10B981" />
          <path d="M9 16l5 5 9-9" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>
      <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 24, color: '#1E3A5F', marginBottom: 12 }}>Application Submitted!</h3>
      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#6B7280', lineHeight: 1.7, marginBottom: 32 }}>
        Thank you for joining the Social Youth Wing network. We'll review your application and reach out within 48 hours.
      </p>
      <button onClick={() => { if (navigator.share) navigator.share({ title: 'Social Youth Wing Foundation', text: 'I just joined the Social Youth Wing Foundation!', url: window.location.href }); }}
        style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 600, color: '#FF6B35', background: 'none', border: '2px solid #FF6B35', borderRadius: 4, padding: '12px 28px', cursor: 'pointer' }}>
        Share With a Friend →
      </button>
    </div>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────────
function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#1E3A5F', padding: '80px 0 0', color: '#fff' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 48, paddingBottom: 64 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 36, height: 36, background: '#FF6B35', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 10, height: 10, background: '#fff', borderRadius: '50%' }} />
              </div>
              <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 15, letterSpacing: '-0.02em' }}>Social Youth Wing</span>
            </div>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: 20 }}>Empowering Uttar Pradesh, One City at a Time.</p>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.4)', lineHeight: 1.8 }}>
              <div>Reg. No: NGO/UP/2024/XXXX</div>
              <div>PAN: XXXXXXXXXX</div>
            </div>
          </div>
          {/* Links */}
          <div>
            <h4 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 20 }}>Quick Links</h4>
            {[['About Us','#hero'],['Our Impact','#stats'],['Achievements','#q01'],['Skill-Sharing','#q02'],['Join Us','#join']].map(([l,h]) => (
              <a key={l} href={h} onClick={e => { e.preventDefault(); scrollTo(h); }} style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.65)', textDecoration: 'none', marginBottom: 12, transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color='#FF6B35'} onMouseLeave={e => e.target.style.color='rgba(255,255,255,0.65)'}>{l}</a>
            ))}
          </div>
          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 20 }}>Contact</h4>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 2 }}>
              <div>info@socialyouthwing.org</div>
              <div>+91-XXXXXXXXXX</div>
              <div style={{ lineHeight: 1.6, marginTop: 8 }}>Uttar Pradesh, India</div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              {['f','in','tw','yt'].map(s => (
                <div key={s} style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.2s', fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.6)' }}
                onMouseEnter={e => e.currentTarget.style.background='#FF6B35'}
                onMouseLeave={e => e.currentTarget.style.background='rgba(255,255,255,0.1)'}
                >{s}</div>
              ))}
            </div>
          </div>
          {/* Newsletter */}
          <div>
            <h4 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 20 }}>Stay Updated</h4>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.65, marginBottom: 16 }}>Monthly impact reports and opportunities.</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <input type="email" placeholder="your@email.com" style={{ flex: 1, padding: '10px 14px', fontFamily: 'Inter, sans-serif', fontSize: 13, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 4, color: '#fff', outline: 'none' }}
              onFocus={e => e.target.style.borderColor='#FF6B35'} onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.2)'} />
              <button style={{ padding: '10px 16px', background: '#FF6B35', border: 'none', borderRadius: 4, color: '#fff', fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 700, cursor: 'pointer', transition: 'background 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.background='#e55a25'} onMouseLeave={e => e.currentTarget.style.background='#FF6B35'}>Subscribe</button>
            </div>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 8 }}>We respect your privacy. Unsubscribe anytime.</p>
          </div>
        </div>
        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', padding: '24px 0', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>© 2025 Social Youth Wing Foundation. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {['Registered NGO', 'DPDP Act Compliant', 'Secure Site'].map(b => (
              <span key={b} style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', padding: '4px 10px', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 100 }}>{b}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Lessons, Partners, JoinForm, Footer });
