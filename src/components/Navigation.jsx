'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { NAV_PRODUCTS, NAV_ZYVELOR, NAV_SOLUTIONS } from '@/lib/data';

function MegaMenu({ items, featured }) {
  return (
    <div className="mega-menu absolute top-full left-1/2 w-[700px] bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-primary/10 ghost-border z-50"
      style={{ transform: 'translateX(-50%) translateY(12px)' }}>
      <div className="absolute -top-4 left-0 right-0 h-4" />
      <div className="grid grid-cols-[260px_1fr] min-h-[200px]">
        <div className="bg-surface-container-low rounded-l-2xl p-7 flex flex-col justify-center">
          <h4 className="text-base font-black mb-2 text-on-surface" dangerouslySetInnerHTML={{ __html: featured.title }} />
          <p className="text-xs text-on-surface-variant leading-relaxed mb-3">{featured.desc}</p>
          <Link href={featured.link} className="text-xs font-bold text-primary hover:text-primary-dim inline-flex items-center gap-1 no-underline">
            {featured.linkText} →
          </Link>
        </div>
        <div className="p-6">
          <div className="text-[10px] font-extrabold uppercase tracking-[2px] text-on-surface-variant mb-4">{featured.label}</div>
          {items.map((item, i) => (
            <Link key={i} href={item.path}
              className="flex items-start gap-3.5 p-3 rounded-2xl hover:bg-surface-container-low transition-colors no-underline group">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0 bg-primary/5">
                {item.icon}
              </div>
              <div>
                <div className="text-sm font-extrabold text-on-surface group-hover:text-primary transition-colors">{item.name}</div>
                <div className="text-[11.5px] text-on-surface-variant leading-snug">{item.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5 pointer-events-none">
      <nav className={`pointer-events-auto w-[95%] max-w-7xl transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-2xl shadow-[0_8px_40px_-8px_rgba(121,67,158,0.15)]'
          : 'bg-white/75 backdrop-blur-xl shadow-[0_4px_24px_-4px_rgba(121,67,158,0.08)]'
        } rounded-full px-6 py-2.5 ghost-border`}>

        <div className="flex items-center justify-between">
          <Link href="/" className="no-underline flex items-center">
            <img src="/tatvacare-logo.svg" alt="TatvaCare" className="h-8 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="nav-item relative">
              <Link href="/products/tatvapractice"
                className="text-[13px] font-semibold text-on-surface-variant no-underline hover:text-primary transition-colors py-4 inline-flex items-center gap-1">
                Products <span className="chevron text-[9px] text-on-surface-variant transition-transform duration-200">▾</span>
              </Link>
              <MegaMenu items={NAV_PRODUCTS} featured={{
                icon: '🏥', bg: 'linear-gradient(135deg, #ede6f6, #d8ccf0)',
                title: 'The full care continuum, <em class="not-italic text-primary">connected.</em>',
                desc: 'Three products that span doctors, patients, and pharma — powered by a shared AI layer.',
                link: '/products/tatvapractice', linkText: 'Explore all products', label: 'Products'
              }} />
            </div>

            <div className="nav-item relative">
              <Link href="/zyvelor"
                className="text-[13px] font-semibold text-on-surface-variant no-underline hover:text-primary transition-colors py-4 inline-flex items-center gap-1">
                Zyvelor AI <span className="chevron text-[9px] text-on-surface-variant transition-transform duration-200">▾</span>
              </Link>
              <MegaMenu items={NAV_ZYVELOR} featured={{
                icon: '🧠', bg: 'linear-gradient(135deg, #2d1a54, #442c84)',
                title: 'Healthcare-native AI, <em class="not-italic text-primary-fixed">in production.</em>',
                desc: '20+ AI agents trained on real clinical data from real Indian healthcare workflows.',
                link: '/zyvelor', linkText: 'Learn about Zyvelor', label: 'Capabilities'
              }} />
            </div>

            <div className="nav-item relative">
              <Link href="/solutions/doctors"
                className="text-[13px] font-semibold text-on-surface-variant no-underline hover:text-primary transition-colors py-4 inline-flex items-center gap-1">
                Solutions <span className="chevron text-[9px] text-on-surface-variant transition-transform duration-200">▾</span>
              </Link>
              <MegaMenu items={NAV_SOLUTIONS} featured={{
                icon: '🎯', bg: 'linear-gradient(135deg, #e8e4f4, #d8ccf0)',
                title: 'Built for <em class="not-italic text-primary">your world.</em>',
                desc: 'Whether you run a clinic, lead pharma programs, or fund healthcare — we have a solution.',
                link: '/solutions/doctors', linkText: 'See all solutions', label: 'By Stakeholder'
              }} />
            </div>

            <Link href="/ecosystem/visit" className="text-[13px] font-semibold text-on-surface-variant no-underline hover:text-primary transition-colors">Ecosystem</Link>
            <Link href="/about" className="text-[13px] font-semibold text-on-surface-variant no-underline hover:text-primary transition-colors">About</Link>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link href="/demo"
              className="no-underline bg-primary text-on-primary px-5 py-2.5 rounded-full text-sm font-bold hover:bg-primary-dim transition-colors shadow-lg shadow-primary/20">
              Request a Demo
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button className="lg:hidden flex flex-col gap-1.5 p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            <span className={`w-5 h-0.5 bg-on-surface transition-all ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-5 h-0.5 bg-on-surface transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`w-5 h-0.5 bg-on-surface transition-all ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-[500px] opacity-100 pt-4' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col gap-3 pb-4">
            {[...NAV_PRODUCTS, ...NAV_SOLUTIONS].map((item, i) => (
              <Link key={i} href={item.path} onClick={() => setMobileOpen(false)}
                className="text-sm font-semibold text-on-surface-variant no-underline hover:text-primary px-2">
                {item.name}
              </Link>
            ))}
            <Link href="/zyvelor" onClick={() => setMobileOpen(false)} className="text-sm font-semibold text-on-surface-variant no-underline hover:text-primary px-2">Zyvelor AI</Link>
            <Link href="/ecosystem/visit" onClick={() => setMobileOpen(false)} className="text-sm font-semibold text-on-surface-variant no-underline hover:text-primary px-2">Ecosystem</Link>
            <Link href="/about" onClick={() => setMobileOpen(false)} className="text-sm font-semibold text-on-surface-variant no-underline hover:text-primary px-2">About</Link>
            <Link href="/demo" className="self-start mt-2 no-underline bg-primary text-on-primary px-5 py-2.5 rounded-full text-sm font-bold">
              Request a Demo
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
}
