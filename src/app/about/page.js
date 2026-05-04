import { HeroSection, SolutionsGrid, SectionHeader, CTASection } from '@/components/sections';

export const metadata = { title: 'About TatvaCare — The AI Operating System for Healthcare' };

export default function AboutPage() {
  const leaders = [
    { name: 'Manoj Balaji', title: 'CEO', photo: '/team/manoj-balaji.JPG' },
    { name: 'Abhishek Verma', title: 'CBO' },
    { name: 'Javed Khan', title: 'CTO' },
    { name: 'Siddharth Rajagopal', title: 'Head — Product' },
    { name: 'Russell Mascarenhas', title: 'Head — Marketing', photo: '/team/russell-mascarenhas.jpeg' },
    { name: 'Dr. Mihir Gharia', title: 'Head — Medical Affairs' },
    { name: 'Somraj Keshori', title: 'Head — Operations' },
    { name: 'Dharmesh Ratangarhya', title: 'Head — Finance' },
    { name: 'Nutan Mishra', title: 'Head — Human Resources' },
  ];

  const values = [
    { img: '/icons/innovation-first.png', title: 'Innovation First', desc: "We build what doesn't exist yet. From VoiceRx to ambient clinical AI, we push the boundaries of what's possible in healthcare technology." },
    { img: '/icons/patient-centric.png', title: 'Patient-Centric', desc: "Every product decision starts with the patient. Better outcomes, better access, better experience — that's the bar." },
    { img: '/icons/trust-integrity.png', title: 'Trust & Integrity', desc: 'Healthcare data is sacred. We maintain the highest standards of security, privacy, and regulatory compliance across everything we build.' },
    { img: '/icons/ecosystem-thinkin.png', title: 'Ecosystem Thinking', desc: "Healthcare isn't a point solution. We build connected systems that make doctors, patients, pharma, and payors work better together." },
  ];

  return (
    <>
      <HeroSection
        tag="About TatvaCare"
        title='The AI Operating System<br/><em class="not-italic gradient-text">for Healthcare.</em>'
        subtitle="We're a healthcare AI company building the technology layer that connects every touchpoint in the care continuum."
        buttons={[{ text: 'Check Job Openings' }]}
      />

      {/* Our Story */}
      <section className="py-16 lg:py-24 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 ghost-border mb-6">
              <span className="text-xs font-bold tracking-widest text-primary uppercase">Our Story</span>
            </div>
            <h2 className="text-3xl font-extrabold text-on-surface tracking-tight mb-6">
              From a single EMR to an AI operating system.
            </h2>
            <p className="text-on-surface-variant leading-relaxed mb-5 text-lg">
              TatvaCare started with a simple observation: Indian doctors needed better tools. What began as a cloud EMR for general practitioners evolved into an AI-powered ecosystem spanning prescriptions, patient engagement, pharma partnerships, and real-world evidence generation.
            </p>
            <p className="text-on-surface-variant leading-relaxed text-lg">
              Today, with a team of 200+ and operations across Bangalore and Ahmedabad, we're building the technology layer that connects every stakeholder in the healthcare continuum — from the doctor writing a prescription to the payor funding the care.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 ghost-border mb-6">
              <span className="text-xs font-bold tracking-widest text-primary uppercase">Our Values</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-on-surface tracking-tight mb-4">What drives us</h2>
            <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">Four principles that guide every product decision, every hire, and every partnership.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((card, i) => (
              <div key={i} className="bg-surface-container-lowest rounded-3xl p-8 ghost-border h-full flex flex-col">
                <img src={card.img} alt={card.title} className="w-12 h-12 object-contain mb-5" />
                <h4 className="text-xl font-black tracking-tight leading-tight gradient-text mb-3">{card.title}</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed flex-1">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 lg:py-24 bg-[#1a0a2e] overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-fixed" />
            <span className="text-[10px] font-bold tracking-widest text-white/60 uppercase">Team</span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Meet our leadership team
          </h2>
        </div>

        {/* Horizontal scroll strip */}
        <div className="flex gap-4 overflow-x-auto pl-8 pr-8 pb-4" style={{ scrollbarWidth: 'none' }}>
          {leaders.map((l, i) => {
            const initials = l.name.split(' ').map(w => w[0]).join('').slice(0, 2);
            const hues = ['#2d1a54','#3b2068','#251548','#32195e','#1e1040','#2a1750','#38226a','#221248','#301c5c'];
            const bg = hues[i % hues.length];
            return (
              <div key={i} className="flex-shrink-0 w-52 rounded-3xl overflow-hidden relative"
                style={{ height: '320px', background: bg }}>

                {/* Full-bleed photo or initials bg */}
                {l.photo ? (
                  <img src={l.photo} alt={l.name}
                    className="absolute inset-0 w-full h-full object-cover object-top" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-7xl font-black text-white/10">{initials}</span>
                  </div>
                )}

                {/* Gradient scrim — bottom 50% */}
                <div className="absolute inset-0 rounded-3xl"
                  style={{ background: 'linear-gradient(to top, rgba(15,5,30,0.85) 0%, rgba(15,5,30,0.3) 50%, transparent 100%)' }} />

                {/* Bottom-left: name + designation */}
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="text-xl font-black text-white leading-tight tracking-tight mb-2">{l.name}</div>
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-black bg-white/50 px-2 py-1 rounded-full whitespace-nowrap inline-block">
                    {l.title}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CTASection
        title="Join us in reimagining healthcare"
        subtitle="We're always looking for passionate people to join our mission."
        primaryBtn="Check Job Openings →"
        primaryBtnHref="/careers"
        secondaryBtn="Contact Us"
        secondaryBtnHref="/contact"
      />
    </>
  );
}
