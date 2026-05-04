import Link from 'next/link';
import { CTASection } from '@/components/sections';

export const metadata = { title: 'Ecosystem — TatvaCare Strategic Partnerships' };

export default function EcosystemPage() {
  return (
    <>
      {/* Masthead */}
      <section className="ethereal-grid bg-surface relative pt-36 pb-24 px-8 overflow-hidden">
        <div className="absolute -top-20 right-1/4 w-[500px] h-[500px] bg-primary/6 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 ghost-border mb-8">
            <span className="w-2 h-2 rounded-full bg-primary glow-pip" />
            <span className="text-xs font-bold tracking-widest text-primary uppercase">Ecosystem</span>
          </div>
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-extrabold text-on-surface tracking-tight leading-[1.08] mb-6">
              Extending the care continuum<br />
              <span className="gradient-text">through strategic partnerships.</span>
            </h1>
            <p className="text-xl text-on-surface-variant leading-relaxed max-w-2xl">
              TatvaCare partners with Visit and Pillup to close the gaps in the care journey — bringing together clinic access, chronic care management, and health commerce into one connected ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* Partnership cards */}
      <section className="py-16 lg:py-24 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-8">

            {/* Visit */}
            <div className="glass-panel ghost-border rounded-3xl overflow-hidden ambient-shadow">
              <div className="bg-primary/5 px-8 pt-10 pb-8 border-b border-outline-variant/10">
                <img src="/visit-logo.svg" alt="Visit" className="h-8 w-auto mb-6" />
                <h2 className="text-2xl font-extrabold text-on-surface tracking-tight mb-3">
                  All-in-one health & wellness benefits
                </h2>
                <p className="text-on-surface-variant leading-relaxed">
                  Visit is an integrated health and wellness platform that delivers OPD benefits, telemedicine, lab services, and employee wellness programs to corporates across India — implemented in as little as 72 hours.
                </p>
              </div>
              <div className="px-8 py-6">
                <div className="space-y-3 mb-8">
                  {[
                    'Group health insurance, OPD benefits, and wellness in one platform',
                    'Telemedicine, lab tests, and medicine delivery for employees',
                    'EAP support covering mental health, financial, and legal guidance',
                  ].map((pt, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span className="text-sm text-on-surface-variant">{pt}</span>
                    </div>
                  ))}
                </div>
                <Link href="/ecosystem/visit"
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary no-underline hover:gap-3 transition-all">
                  Learn more about Visit
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Pillup */}
            <div className="glass-panel ghost-border rounded-3xl overflow-hidden ambient-shadow">
              <div className="bg-primary/5 px-8 pt-10 pb-8 border-b border-outline-variant/10">
                <img src="/pillup-logo.svg" alt="Pillup" className="h-8 w-auto mb-6" />
                <h2 className="text-2xl font-extrabold text-on-surface tracking-tight mb-3">
                  India's first medication management pharmacy
                </h2>
                <p className="text-on-surface-variant leading-relaxed">
                  Pillup goes beyond medicine delivery — it manages medication. Chronic care patients receive their medicines pre-sorted by dose and time, reviewed by a licensed pharmacist, and auto-refilled so they never run out.
                </p>
              </div>
              <div className="px-8 py-6">
                <div className="space-y-3 mb-8">
                  {[
                    'Medicines pre-sorted into labelled pouches by Morning, Afternoon, and Evening doses',
                    'Licensed pharmacist reviews every prescription before dispatch',
                    'Automatic refills dispatched before the patient needs to reorder',
                  ].map((pt, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span className="text-sm text-on-surface-variant">{pt}</span>
                    </div>
                  ))}
                </div>
                <Link href="/ecosystem/pillup"
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary no-underline hover:gap-3 transition-all">
                  Learn more about Pillup
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Why the ecosystem matters */}
      <section className="py-16 lg:py-24 bg-[#1a0a2e]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-2xl mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 mb-6">
              <span className="text-[10px] font-bold tracking-widest text-white/60 uppercase">Why it matters</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Healthcare doesn't end at the prescription.
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: '🔗', title: 'Connected care', desc: 'A patient diagnosed by a TatvaPractice doctor can book a follow-up through Visit and have their prescription managed and auto-refilled through Pillup — all without leaving the ecosystem.' },
              { icon: '📊', title: 'Shared data layer', desc: 'Every touchpoint — clinical, logistical, and adherence — feeds back into a unified patient record, giving doctors a complete picture of whether care plans are actually being followed.' },
              { icon: '💊', title: 'Closing the adherence gap', desc: 'Over 50% of chronic care patients in India miss doses. Pillup\'s pre-sorted pouches and auto-refills directly address the last mile of care that a prescription alone cannot fix.' },
            ].map((item, i) => (
              <div key={i} className="rounded-3xl p-8 border border-white/10 bg-white/5">
                <div className="text-3xl mb-5">{item.icon}</div>
                <h4 className="text-lg font-extrabold text-white mb-3">{item.title}</h4>
                <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Interested in partnering with TatvaCare?"
        subtitle="Whether you're a clinic network, insurer, or health brand — let's explore how we build together."
        primaryBtn="Request a Demo"
        primaryBtnHref="/demo"
        secondaryBtn="Learn about TatvaCare"
        secondaryBtnHref="/about"
      />
    </>
  );
}
