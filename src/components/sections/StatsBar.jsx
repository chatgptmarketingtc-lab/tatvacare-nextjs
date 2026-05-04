import { HOMEPAGE_STATS } from '@/lib/data';

export default function StatsBar({ stats = HOMEPAGE_STATS }) {
  return (
    <section className="py-16 bg-surface-container-lowest ghost-border border-y">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <div key={i} className="text-center">
            <div className="text-4xl lg:text-5xl font-extrabold text-primary mb-2">
              {s.decimals ? Number(s.value).toFixed(s.decimals) : s.value}{s.suffix}
            </div>
            <div className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
