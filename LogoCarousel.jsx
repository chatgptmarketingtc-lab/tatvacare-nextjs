import { CLIENT_LOGOS } from '@/lib/data';

export default function LogoCarousel({ label = 'Trusted by leading healthcare organizations', logos = CLIENT_LOGOS }) {
  const doubled = [...logos, ...logos];
  return (
    <section className="py-8 overflow-hidden bg-surface-container-lowest ghost-border border-y">
      <div className="max-w-7xl mx-auto px-8 mb-5">
        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-center">{label}</p>
      </div>
      <div className="relative overflow-hidden">
        <div className="flex gap-16 logo-scroll whitespace-nowrap">
          {doubled.map((logo, i) => (
            <span key={i} className="text-base font-extrabold text-outline-variant flex-shrink-0 px-4">{logo}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
