import Link from 'next/link';
import { CLIENT_LOGOS, HOMEPAGE_STATS } from '@/lib/data';

/* ─── Hex Tile ─── */
function HexTile({ className = '', animClass = '', size = 160, fill = 'rgba(121,67,158,0.06)', stroke = 'rgba(121,67,158,0.18)' }) {
  const h = size;
  const w = size * 0.866;
  const pts = `${w/2},2 ${w-2},${h*0.25} ${w-2},${h*0.75} ${w/2},${h-2} 2,${h*0.75} 2,${h*0.25}`;
  return (
    <div className={`absolute pointer-events-none ${animClass} ${className}`} style={{ width: w, height: h }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
        <polygon points={pts} fill={fill} stroke={stroke} strokeWidth="1.5" />
      </svg>
    </div>
  );
}

/* ─── Hero Section ─── */
function HeroSection() {
  return (
    <section className="ethereal-grid bg-surface relative min-h-screen pt-36 pb-24 overflow-hidden flex items-center">
      {/* Purple glow blobs */}
      <div className="absolute -top-20 right-1/4 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 -left-20 w-80 h-80 bg-primary-container/15 rounded-full blur-[100px] pointer-events-none" />


      <div className="max-w-7xl mx-auto px-8 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* Left: Text */}
          <div className="w-full lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 ghost-border mb-8">
              <span className="w-2 h-2 rounded-full bg-primary glow-pip" />
              <span className="text-xs font-bold tracking-widest text-primary uppercase">
                Reimagining healthcare delivery with AI
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold text-on-surface tracking-tight leading-[1.08] mb-8">
              The AI{' '}
              <span className="gradient-text">Operating</span>
              <br />System for{' '}
              <span className="gradient-text">Healthcare</span>
            </h1>

            <p className="text-xl text-on-surface-variant leading-relaxed mb-10 max-w-xl">
              From a single prescription to a lifetime of care — we build the AI that powers
              every touchpoint across doctors, patients, pharma, and payors.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/demo"
                className="no-underline px-8 py-4 bg-primary text-on-primary rounded-full font-bold text-base
                           flex items-center gap-2 hover:bg-primary-dim transition-colors shadow-lg shadow-primary/20">
                Request a Demo
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
              <Link href="#"
                className="no-underline px-8 py-4 bg-surface-container-lowest ghost-border text-on-surface
                           rounded-full font-bold text-base hover:bg-surface-container-low transition-colors">
                Watch Video
              </Link>
            </div>
          </div>

          {/* Right: Glass visual */}
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute inset-0 -inset-8 bg-primary/5 rounded-[3rem] blur-3xl pointer-events-none" />
            {/* Card itself floats gently */}
            <div className="relative z-10 anim-float1 glass-panel rounded-3xl ghost-border overflow-hidden p-1 ambient-shadow">
              <div className="bg-surface-container-lowest rounded-[calc(1.5rem-2px)] p-8">
                <div className="flex gap-1.5 mb-6">
                  <span className="w-3 h-3 rounded-full bg-red-400/60" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400/60" />
                  <span className="w-3 h-3 rounded-full bg-green-400/60" />
                  <span className="ml-3 text-[10px] font-bold text-on-surface-variant tracking-widest uppercase">Zyvelor AI — Active Session</span>
                </div>

                {/* Animated skeleton bars */}
                <div className="bg-surface-container-low rounded-2xl p-5 mb-4 border-l-4 border-primary">
                  <div className="text-[10px] font-extrabold text-primary uppercase tracking-widest mb-3">
                    AI-Powered Prescription
                  </div>
                  <div className="space-y-2">
                    {[['w-full', '0s'], ['w-4/5', '0.15s'], ['w-11/12', '0.3s'], ['w-2/3', '0.45s']].map(([w, delay], i) => (
                      <div key={i} className={`h-2.5 rounded-full ${w} overflow-hidden bg-primary/8`}>
                        <div className="h-full bg-primary/20 rounded-full" style={{ animation: `shimmer 2s ease-in-out infinite ${delay}` }} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pulsing status pill */}
                <div className="inline-flex items-center gap-2 bg-primary text-on-primary text-xs font-bold px-4 py-2 rounded-full mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-300 pulse-ring" style={{ animation: 'pulse-ring 1.4s ease-out infinite' }} />
                  ⚡ Zyvelor AI — Voice-to-Prescription Active
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: '4', label: 'AI Rx Modes' },
                    { value: '12s', label: 'Avg Rx Time' },
                    { value: '20+', label: 'Specialties' },
                  ].map((m) => (
                    <div key={m.label} className="bg-surface-container-low rounded-xl p-3 text-center">
                      <div className="text-xl font-extrabold text-primary">{m.value}</div>
                      <div className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wide mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating chips — staggered offsets so they never move in sync */}
            <div className="absolute -right-4 top-8 glass-panel ghost-border px-4 py-2.5 rounded-2xl flex items-center gap-2.5 anim-float2 shadow-lg z-20">
              <span className="text-base">🎤</span>
              <span className="text-sm font-bold text-primary">VoiceRx</span>
            </div>
            <div className="absolute -right-6 top-1/2 glass-panel ghost-border px-4 py-2.5 rounded-2xl flex items-center gap-2.5 anim-float1 shadow-lg z-20" style={{ animationDelay: '0.8s' }}>
              <span className="text-base">🔬</span>
              <span className="text-sm font-bold text-primary">DDx</span>
            </div>
            <div className="absolute -right-4 bottom-16 glass-panel ghost-border px-4 py-2.5 rounded-2xl flex items-center gap-2.5 anim-float2 shadow-lg z-20" style={{ animationDelay: '2s' }}>
              <span className="text-base">📸</span>
              <span className="text-sm font-bold text-primary">SnapRx</span>
            </div>
            <div className="absolute -left-4 top-12 glass-panel ghost-border px-4 py-2.5 rounded-2xl flex items-center gap-2.5 anim-float1 shadow-lg z-20" style={{ animationDelay: '1.2s' }}>
              <span className="text-base">✨</span>
              <span className="text-sm font-bold text-primary">Velora</span>
            </div>
            <div className="absolute -left-4 bottom-12 glass-panel ghost-border px-4 py-2.5 rounded-2xl flex items-center gap-2.5 anim-float2 shadow-lg z-20" style={{ animationDelay: '1.5s' }}>
              <span className="text-lg">🧠</span>
              <span className="text-sm font-bold text-primary">20+ AI Agents</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Logo Carousel ─── */
function LogoCarousel() {
  const logos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];
  return (
    <section className="py-8 overflow-hidden bg-surface-container-lowest ghost-border border-y">
      <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-center mb-5">
        Trusted by leading healthcare organizations
      </p>
      <div className="relative overflow-hidden">
        <div className="flex gap-16 logo-scroll whitespace-nowrap">
          {logos.map((logo, i) => (
            <span key={i} className="text-base font-extrabold text-outline-variant flex-shrink-0 px-4">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Product Feature Section ─── */
function ProductSection({ reverse = false, icon, name, tag, category, title, body, points, link, linkText, accentColor = 'bg-primary/10' }) {
  const visual = (
    <div className="flex-1 relative">
      <div className="glass-panel ghost-border rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/8 rounded-full blur-3xl" />
        <div className="flex items-center gap-3 mb-6">
          <div className={`w-12 h-12 ${accentColor} rounded-2xl flex items-center justify-center text-2xl`}>{icon}</div>
          <div>
            <div className="text-base font-extrabold text-on-surface">{name}</div>
            <div className="text-xs font-bold text-on-surface-variant">{tag}</div>
          </div>
        </div>
        <div className="bg-surface-container-low rounded-2xl p-5 mb-4 min-h-[140px] relative overflow-hidden">
          <div className="space-y-3">
            <div className="flex gap-2">
              <div className="h-3 rounded-full bg-primary/20 flex-[2]" />
              <div className="h-3 rounded-full bg-outline-variant/20 flex-1" />
            </div>
            <div className="flex gap-2">
              <div className="h-3 rounded-full bg-outline-variant/20 flex-1" />
              <div className="h-3 rounded-full bg-primary/15 flex-[2]" />
            </div>
            <div className="flex gap-2">
              <div className="h-3 rounded-full bg-primary/10 flex-1" />
              <div className="h-3 rounded-full bg-outline-variant/20 flex-[2]" />
              <div className="h-3 rounded-full bg-outline-variant/20 flex-1" />
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-5">
            {points.slice(0, 2).map((p, i) => (
              <span key={i} className="text-[10px] font-bold bg-surface-container-lowest text-primary px-3 py-1 rounded-full">{p.split(' — ')[0].split(' ')[0]}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const text = (
    <div className="flex-1">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 ghost-border mb-6">
        <span className="text-xs font-bold tracking-widest text-primary uppercase">{category}</span>
      </div>
      <h2 className="text-3xl lg:text-4xl font-extrabold text-on-surface tracking-tight leading-tight mb-6">
        {title}
      </h2>
      <p className="text-lg text-on-surface-variant leading-relaxed mb-8">{body}</p>
      <ul className="space-y-4 mb-10">
        {points.map((point, i) => (
          <li key={i} className="flex items-start gap-3 text-sm font-medium text-on-surface-variant">
            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
            {point}
          </li>
        ))}
      </ul>
      <Link href={link}
        className="no-underline text-primary font-bold inline-flex items-center gap-2 hover:gap-4 transition-all group">
        {linkText}
        <span className="material-symbols-outlined">chevron_right</span>
      </Link>
    </div>
  );

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className={`flex flex-col lg:flex-row items-center gap-16 ${reverse ? 'lg:flex-row-reverse' : ''}`}>
          {text}
          {visual}
        </div>
      </div>
    </section>
  );
}

/* ─── Zyvelor AI Section ─── */
function ZyvelorSection() {
  const agents = [
    { img: '/icons/voice-rx.png', name: 'VoiceRx', desc: 'Speech-to-Rx' },
    { img: '/icons/snap-rx.png', name: 'SnapRx', desc: 'Photo-to-Rx' },
    { img: '/icons/ddx.png', name: 'DDX', desc: 'Differential Diagnosis' },
    { img: '/icons/ambient-rx.png', name: 'AmbientRx', desc: 'Ambient capture' },
    { img: '/icons/document-extractor.png', name: 'DocExtract', desc: 'OCR pipeline' },
    { img: '/icons/DrugInteract.png', name: 'DrugCheck', desc: 'Interaction alerts' },
  ];

  const products = [
    { tag: 'Standalone API', name: 'Document Extractor', desc: 'Extract structured data from unstructured healthcare documents — prescriptions, invoices, lab reports. Available as a standalone API.' },
    { tag: 'Enterprise Platform', name: 'Velora', desc: 'Query healthcare databases using natural language instead of SQL. Built for researchers, CROs, and hospital IT teams.' },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Deep purple gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0a2e] via-[#2d1a54] to-[#130f24]" />
      <div className="absolute inset-0 ethereal-grid opacity-10" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary-container/10 rounded-full blur-[80px]" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/20 ghost-border mb-6">
            <span className="w-2 h-2 rounded-full bg-primary-fixed glow-pip" />
            <span className="text-xs font-bold tracking-widest text-primary-fixed uppercase">AI Centre of Excellence</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Meet <em className="not-italic gradient-text">Zyvelor</em> — the AI engine<br className="hidden lg:block" /> behind everything.
          </h2>
          <p className="text-xl text-white/60 max-w-2xl leading-relaxed">
            20+ purpose-built AI agents trained on real clinical data from Indian healthcare.
            Powering TatvaPractice, GoodFlip, and Evalus — and available as standalone products.
          </p>
        </div>

        {/* Agent grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {agents.map((agent) => (
            <div key={agent.name} className="bg-white rounded-2xl p-5 text-center hover:scale-105 hover:shadow-lg transition-all">
              <div className="mb-3">
                <img src={agent.img} alt={agent.name} className="w-8 h-8 mx-auto" />
              </div>
              <div className="text-sm font-extrabold text-on-surface mb-1">{agent.name}</div>
              <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">{agent.desc}</div>
            </div>
          ))}
        </div>

        {/* Standalone products */}
        <div className="grid sm:grid-cols-2 gap-6">
          {products.map((p) => (
            <div key={p.name} className="bg-white rounded-3xl p-8 hover:shadow-lg transition-all">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 mb-4">
                <span className="text-xs font-bold text-primary uppercase tracking-widest">{p.tag}</span>
              </div>
              <h3 className="text-xl font-extrabold text-on-surface mb-3">{p.name}</h3>
              <p className="text-on-surface-variant leading-relaxed text-sm">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mt-12">
          <Link href="/zyvelor"
            className="no-underline px-8 py-4 bg-primary text-on-primary rounded-full font-bold hover:bg-primary-dim transition-colors shadow-lg shadow-primary/30">
            See Zyvelor in Action
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Solutions Section ─── */
function SolutionsSection() {
  const cards = [
    { img: '/icons/for-doctors.png', title: 'For Doctors', desc: 'AI-powered prescriptions, practice analytics, and patient engagement tools.', link: '/solutions/doctors' },
    { img: '/icons/for-hospitals.png', title: 'For Hospitals', desc: 'Enterprise EMR deployment, digital clinic infrastructure, and outcomes tracking.', link: '/solutions/hospitals' },
    { img: '/icons/for-pharma.png', title: 'For Pharma', desc: 'Patient Support Programs, real-world evidence, and commercial analytics.', link: '/solutions/pharma' },
    { img: '/icons/for-payor.png', title: 'For Payors', desc: 'Fund seamless healthcare experiences. Benefit management and connected care.', link: '/solutions/payors' },
    { icon: '👤', title: 'For Individuals', desc: 'AI-powered health coaching, habit tracking, and personalised wellness programs.', link: '/products/goodflip' },
  ];

  return (
    <section className="bg-surface-container-low py-24">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 ghost-border mb-6">
            <span className="text-xs font-bold tracking-widest text-primary uppercase">Solutions</span>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-on-surface mb-4">
            Built for every healthcare stakeholder
          </h2>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
            Whether you run a clinic, manage chronic patients, lead pharma programs, or fund healthcare — we have a solution.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {cards.map((card) => (
            <Link key={card.title} href={card.link} className="no-underline group">
              <div className="bg-surface-container-lowest rounded-3xl p-8 ghost-border hover:ambient-shadow hover:scale-[1.02] transition-all duration-300 h-full flex flex-col">
                <div className="mb-5">
                  {card.img
                    ? <img src={card.img} alt={card.title} className="w-10 h-10" />
                    : <span className="text-4xl">{card.icon}</span>}
                </div>
                <h4 className="text-lg font-extrabold text-on-surface mb-3 group-hover:text-primary transition-colors">{card.title}</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-4 flex-1">{card.desc}</p>
                <div className="text-xs font-bold text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more
                  <span className="material-symbols-outlined text-sm">chevron_right</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Stats Bar ─── */
function StatsBar() {
  const stats = HOMEPAGE_STATS;
  return (
    <section className="py-16 bg-surface-container-lowest ghost-border border-y">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <div key={i} className="text-center">
            <div className="text-4xl lg:text-5xl font-extrabold text-primary mb-2">
              {s.decimals ? s.value.toFixed(s.decimals) : s.value}{s.suffix}
            </div>
            <div className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Ecosystem Section ─── */
function EcosystemSection() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 ghost-border mb-6">
          <span className="text-xs font-bold tracking-widest text-primary uppercase">Ecosystem</span>
        </div>
        <h2 className="text-4xl font-extrabold tracking-tight text-on-surface mb-4">
          Extending the care continuum
        </h2>
        <p className="text-lg text-on-surface-variant leading-relaxed max-w-2xl">
          Through strategic partnerships with Visit and PillUp, TatvaCare extends beyond the clinic — connecting patients to quality care and ensuring they stay on track with their treatment.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {[
          { logo: '/visit-logo.svg', logoClass: 'h-7 w-auto', title: 'Visit', desc: 'All-in-one health & wellness solution for Corporate India, connecting insurance companies and employers with quality care.', link: '/ecosystem/visit' },
          { logo: '/pillup-logo.svg', logoClass: 'h-10 w-auto', title: 'PillUp', desc: 'Pre-sorted medicine packaging focused on driving prescription adherence for longterm medicine users.', link: '/ecosystem/pillup' },
        ].map((item) => (
          <Link key={item.title} href={item.link} className="no-underline group flex">
            <div className="flex flex-col bg-surface-container-lowest rounded-3xl p-8 ghost-border hover:ambient-shadow transition-all duration-300 w-full">
              <div className="mb-6 h-12 flex items-center">
                <img src={item.logo} alt={item.title} className={item.logoClass} />
              </div>
              <p className="text-on-surface-variant leading-relaxed mb-4 flex-1">{item.desc}</p>
              <span className="text-sm font-bold text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn more <span className="material-symbols-outlined text-sm">chevron_right</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-10">
        <Link href="/ecosystem/visit"
          className="no-underline inline-flex items-center gap-2 px-8 py-4 bg-primary text-on-primary rounded-full font-bold hover:bg-primary-dim transition-colors shadow-lg shadow-primary/20">
          Explore the Ecosystem
          <span className="material-symbols-outlined text-lg">arrow_forward</span>
        </Link>
      </div>
    </section>
  );
}

/* ─── CTA Section ─── */
function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dim to-[#2d1a54]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-8 relative z-10 text-center">
        <h2 className="text-4xl lg:text-5xl font-extrabold text-on-primary tracking-tight mb-4">
          Ready to transform your healthcare delivery?
        </h2>
        <p className="text-on-primary/70 text-lg max-w-xl mx-auto mb-10">
          Join thousands of doctors, hospitals, and pharma companies already using TatvaCare products.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/demo"
            className="no-underline bg-surface-container-lowest text-primary px-8 py-4 rounded-full font-bold text-base hover:bg-surface-container-low transition-colors shadow-lg">
            Request a Demo →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Page ─── */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoCarousel />

      <ProductSection
        icon="💊" name="TatvaPractice" tag="Cloud EMR · ABDM Certified"
        category="For Doctors & Hospitals"
        title="Write prescriptions in seconds, not minutes."
        body="TatvaPractice gives doctors four AI-powered ways to write a prescription — speak it, photograph it, let ambient AI capture it, or type it. Deep specialty modules and clinical decision support built for the Indian clinic."
        points={[
          'Four AI Rx modes — VoiceRx, SnapRx, AmbientRx, TypeRx',
          'Clinical decision support with differential diagnosis',
          '19 feature modules across 20+ specialties',
          'ABDM-certified, fully HIPAA-compliant',
        ]}
        link="/products/tatvapractice" linkText="Explore TatvaPractice →"
        accentColor="bg-primary/10"
      />

      <ProductSection reverse
        icon="🍎" name="GoodFlip" tag="Health & Wellness App"
        category="For Patients & Consumers"
        title="Better health, one flip at a time."
        body="GoodFlip helps users build lasting health habits through AI-powered coaching, gamified challenges, and community support. From nutrition tracking to medication reminders."
        points={[
          'AI health coach with personalized recommendations',
          'Gamified health challenges and streaks',
          'Medication reminders and adherence tracking',
          'Community features for peer support',
        ]}
        link="/products/goodflip" linkText="Explore GoodFlip →"
        accentColor="bg-tertiary-container/30"
      />

      <ProductSection
        icon="📊" name="Evalus" tag="Real-World Evidence Platform"
        category="For Pharma & Research"
        title="Real-world evidence, from real Indian patients."
        body="Evalus turns structured clinical data from TatvaPractice into publication-ready real-world evidence. Build patient registries, run outcomes studies, and generate insights."
        points={[
          'AI-powered data collection from EHR workflows',
          'Patient registry building and management',
          'Automated medical writing and publication support',
          '21 CFR Part 11 compliant',
        ]}
        link="/products/evalus" linkText="Explore Evalus →"
        accentColor="bg-secondary-container/30"
      />

      <ZyvelorSection />
      <SolutionsSection />
      <EcosystemSection />
      <CTASection />
    </>
  );
}
