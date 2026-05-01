export default function SectionHeader({ label, title, subtitle, align = 'center' }) {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : ''}`}>
      {label && (
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 ghost-border mb-6 ${align === 'center' ? '' : ''}`}>
          <span className="text-xs font-bold tracking-widest text-primary uppercase">{label}</span>
        </div>
      )}
      <h2 className="text-3xl lg:text-4xl font-extrabold text-on-surface tracking-tight mb-4"
        dangerouslySetInnerHTML={{ __html: title }} />
      {subtitle && (
        <p className={`text-on-surface-variant text-lg leading-relaxed ${align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-xl'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
