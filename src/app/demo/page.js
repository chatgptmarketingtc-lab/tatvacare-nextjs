import DemoForm from './DemoForm';

export const metadata = { title: 'Request a Demo — TatvaCare' };

export default function DemoPage() {
  return (
    <div className="min-h-screen ethereal-grid pt-28 pb-20 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left — context */}
          <div className="lg:sticky lg:top-32">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 ghost-border mb-8">
              <span className="w-2 h-2 rounded-full bg-primary glow-pip" />
              <span className="text-xs font-bold tracking-widest text-primary uppercase">Request a Demo</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-on-surface tracking-tight leading-tight mb-6">
              See TatvaCare<br />
              <span className="gradient-text">in action.</span>
            </h1>
            <p className="text-lg text-on-surface-variant leading-relaxed mb-10">
              Get a personalised walkthrough of the products most relevant to you — tailored to your organisation type and use case.
            </p>

            <div className="space-y-5">
              {[
                { icon: 'schedule', title: '30-minute session', desc: 'A focused demo with no fluff — just the features that matter to you.' },
                { icon: 'person', title: 'Dedicated product expert', desc: "You'll speak directly with someone who knows the product deeply." },
                { icon: 'lock', title: 'No commitment required', desc: 'Explore before you decide. No sales pressure, ever.' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary text-base">{item.icon}</span>
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-on-surface mb-0.5">{item.title}</div>
                    <div className="text-sm text-on-surface-variant">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <DemoForm />

        </div>
      </div>
    </div>
  );
}
