import Link from 'next/link';

export default function SolutionsGrid({ title, subtitle, label, cards = [] }) {
  return (
    <section className="py-16 lg:py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-12">
          {label && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 ghost-border mb-6">
              <span className="text-xs font-bold tracking-widest text-primary uppercase">{label}</span>
            </div>
          )}
          <h2 className="text-3xl lg:text-4xl font-extrabold text-on-surface tracking-tight mb-4">{title}</h2>
          {subtitle && <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">{subtitle}</p>}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <div key={i} className={card.link ? '' : ''}>
              {card.link ? (
                <Link href={card.link} className="no-underline group block h-full">
                  <div className="bg-surface-container-lowest rounded-3xl p-8 ghost-border hover:ambient-shadow hover:scale-[1.02] transition-all duration-300 h-full flex flex-col">
                    <div className="text-4xl mb-5">{card.icon}</div>
                    <h4 className="text-lg font-extrabold text-on-surface mb-3 group-hover:text-primary transition-colors">{card.title}</h4>
                    <p className="text-sm text-on-surface-variant leading-relaxed mb-3 flex-1">{card.desc}</p>
                    {card.products && <div className="text-[10px] font-bold text-primary/70 uppercase tracking-wider mb-4">{card.products}</div>}
                    <div className="text-xs font-bold text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      Learn more
                      <span className="material-symbols-outlined text-sm">chevron_right</span>
                    </div>
                  </div>
                </Link>
              ) : (
                <div className="bg-surface-container-lowest rounded-3xl p-8 ghost-border h-full flex flex-col">
                  <div className="text-4xl mb-5">{card.icon}</div>
                  <h4 className="text-lg font-extrabold text-on-surface mb-3">{card.title}</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed flex-1">{card.desc}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
