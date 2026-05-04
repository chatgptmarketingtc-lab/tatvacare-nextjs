'use client';
import Link from 'next/link';

export default function HeroSection({ tag, title, subtitle, buttons = [], visual, dark = false, gradient }) {
  // Detect dark mode from legacy gradient prop or explicit dark prop
  const isDark = dark || (gradient && gradient.includes('dark'));

  if (isDark) {
    return (
      <section className="relative pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0a2e] via-[#2d1a54] to-[#130f24]" />
        <div className="absolute inset-0 ethereal-grid opacity-10" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary-container/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              {tag && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-container/20 ghost-border mb-8">
                  <span className="w-2 h-2 rounded-full bg-primary-fixed glow-pip" />
                  <span className="text-xs font-bold tracking-widest text-primary-fixed uppercase">{tag}</span>
                </div>
              )}
              <h1 className="text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08] mb-8"
                dangerouslySetInnerHTML={{ __html: title }} />
              <p className="text-xl text-white/60 leading-relaxed mb-10 max-w-xl">{subtitle}</p>
              <div className="flex flex-wrap gap-4">
                {buttons.map((btn, i) => (
                  i === 0
                    ? <Link key={i} href={btn.to || '/'}
                        className="no-underline px-8 py-4 bg-primary text-on-primary rounded-full font-bold hover:bg-primary-dim transition-colors shadow-lg shadow-primary/30 flex items-center gap-2">
                        {btn.text}
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                      </Link>
                    : <Link key={i} href={btn.to || '/'}
                        className="no-underline px-8 py-4 glass-panel ghost-border text-white rounded-full font-bold hover:bg-white/20 transition-colors">
                        {btn.text}
                      </Link>
                ))}
              </div>
            </div>
            {visual && (
              <div className="w-full lg:w-1/2 relative">{visual}</div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="ethereal-grid relative pt-36 pb-24 overflow-hidden">
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-tertiary-container/20 rounded-full blur-[80px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            {tag && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 ghost-border mb-8">
                <span className="w-2 h-2 rounded-full bg-primary glow-pip" />
                <span className="text-xs font-bold tracking-widest text-primary uppercase">{tag}</span>
              </div>
            )}
            <h1 className="text-5xl lg:text-6xl font-extrabold text-on-surface tracking-tight leading-[1.08] mb-8"
              dangerouslySetInnerHTML={{ __html: title }} />
            <p className="text-xl text-on-surface-variant leading-relaxed mb-10 max-w-xl">{subtitle}</p>
            <div className="flex flex-wrap gap-4">
              {buttons.map((btn, i) => (
                i === 0
                  ? <Link key={i} href={btn.to || '/'}
                      className="no-underline px-8 py-4 bg-primary text-on-primary rounded-full font-bold hover:bg-primary-dim transition-colors shadow-lg shadow-primary/20 flex items-center gap-2">
                      {btn.text}
                      <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </Link>
                  : <Link key={i} href={btn.to || '/'}
                      className="no-underline px-8 py-4 bg-surface-container-lowest ghost-border text-on-surface rounded-full font-bold hover:bg-surface-container-low transition-colors">
                      {btn.text}
                    </Link>
              ))}
            </div>
          </div>
          {visual && (
            <div className="w-full lg:w-1/2 relative">{visual}</div>
          )}
        </div>
      </div>
    </section>
  );
}
