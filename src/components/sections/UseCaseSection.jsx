import Link from 'next/link';

export default function UseCaseSection({ icon, iconBg, name, desc, pills = [], category, title, body, points = [], link, linkText, reverse = false }) {
  const visual = (
    <div className="flex-1 relative">
      <div className="glass-panel ghost-border rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/8 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl text-white shrink-0"
            style={{ background: iconBg || 'linear-gradient(135deg, #79439e, #6c3791)' }}>
            {icon}
          </div>
          <div>
            <div className="text-base font-extrabold text-on-surface">{name}</div>
            <div className="text-xs font-bold text-on-surface-variant">{desc}</div>
          </div>
        </div>
        <div className="bg-surface-container-low rounded-2xl p-5 min-h-[140px] relative">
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
          {pills.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-5">
              {pills.map((p, i) => (
                <span key={i} className="text-[10px] font-bold bg-surface-container-lowest text-primary px-3 py-1 rounded-full">{p}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const text = (
    <div className="flex-1">
      {category && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 ghost-border mb-6">
          <span className="text-xs font-bold tracking-widest text-primary uppercase">{category}</span>
        </div>
      )}
      <h2 className="text-3xl lg:text-4xl font-extrabold text-on-surface tracking-tight leading-tight mb-6">
        {title}
      </h2>
      <p className="text-lg text-on-surface-variant leading-relaxed mb-8">{body}</p>
      {points.length > 0 && (
        <ul className="space-y-4 mb-10">
          {points.map((pt, i) => (
            <li key={i} className="flex items-start gap-3 text-sm font-medium text-on-surface-variant">
              <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold mt-0.5 shrink-0">✓</span>
              {pt}
            </li>
          ))}
        </ul>
      )}
      {link && (
        <Link href={link}
          className="no-underline text-primary font-bold inline-flex items-center gap-2 hover:gap-4 transition-all">
          {linkText || 'Learn more'}
          <span className="material-symbols-outlined">chevron_right</span>
        </Link>
      )}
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
