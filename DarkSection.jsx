import Link from 'next/link';

export default function DarkSection({ label, title, subtitle, agents = [], products = [], children }) {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0a2e] via-[#2d1a54] to-[#130f24]" />
      <div className="absolute inset-0 ethereal-grid opacity-10" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary-container/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            {label && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/20 ghost-border mb-6">
                <span className="w-2 h-2 rounded-full bg-primary-fixed glow-pip" />
                <span className="text-xs font-bold tracking-widest text-primary-fixed uppercase">{label}</span>
              </div>
            )}
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6"
              dangerouslySetInnerHTML={{ __html: title }} />
            <p className="text-xl text-white/60 leading-relaxed mb-8">{subtitle}</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/zyvelor"
                className="no-underline px-8 py-4 bg-primary text-on-primary rounded-full font-bold hover:bg-primary-dim transition-colors shadow-lg shadow-primary/30">
                See Zyvelor in action →
              </Link>
              <Link href="/zyvelor"
                className="no-underline px-8 py-4 glass-panel ghost-border text-white rounded-full font-bold hover:bg-white/20 transition-colors">
                Learn about our AI →
              </Link>
            </div>
          </div>

          {agents.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 relative">
              {agents.map((a, i) => (
                <div key={i} className="glass-panel ghost-border rounded-2xl p-5 text-center hover:scale-105 transition-transform">
                  <div className="text-3xl mb-3">{a.icon}</div>
                  <div className="text-sm font-extrabold text-white mb-1">{a.name}</div>
                  <div className="text-[10px] font-bold text-white/50 uppercase tracking-wider">{a.desc}</div>
                </div>
              ))}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-primary text-on-primary text-[9px] font-extrabold px-4 py-2 rounded-full uppercase tracking-wider shadow-xl pulse-ring relative">
                  ⚡ 20+ AI Agents
                </div>
              </div>
            </div>
          )}
        </div>

        {products.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-6">
            {products.map((p, i) => (
              <div key={i} className="glass-panel ghost-border rounded-3xl p-8">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/20 ghost-border mb-4">
                  <span className="text-xs font-bold text-primary-fixed uppercase tracking-widest">{p.tag}</span>
                </div>
                <h3 className="text-xl font-extrabold text-white mb-3">{p.name}</h3>
                <p className="text-white/60 leading-relaxed text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
