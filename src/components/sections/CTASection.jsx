import Link from 'next/link';

export default function CTASection({
  title = 'Ready to transform your healthcare delivery?',
  subtitle = 'Join thousands of doctors, hospitals, and pharma companies already using TatvaCare.',
  primaryBtn = 'Request a Demo →',
  primaryBtnHref = '/demo',
  secondaryBtn = 'Learn more',
  secondaryBtnHref = '/about',
}) {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dim to-[#2d1a54]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/3 rounded-full blur-[80px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-8 relative z-10 text-center">
        <h2 className="text-4xl lg:text-5xl font-extrabold text-on-primary tracking-tight mb-4">
          {title}
        </h2>
        <p className="text-on-primary/70 text-lg max-w-xl mx-auto mb-10">
          {subtitle}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href={primaryBtnHref}
            className="no-underline bg-surface-container-lowest text-primary px-8 py-4 rounded-full font-bold hover:bg-surface-container-low transition-colors shadow-lg">
            {primaryBtn}
          </Link>
          <Link href={secondaryBtnHref}
            className="no-underline ghost-border text-on-primary px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors">
            {secondaryBtn}
          </Link>
        </div>
      </div>
    </section>
  );
}
