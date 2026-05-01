import Link from 'next/link';

export default function Footer() {
  const cols = [
    { title: 'Products', links: [
      { name: 'TatvaPractice', to: '/products/tatvapractice' },
      { name: 'GoodFlip', to: '/products/goodflip' },
      { name: 'Evalus', to: '/products/evalus' },
    ]},
    { title: 'Zyvelor AI', links: [
      { name: 'Capabilities', to: '/zyvelor' },
      { name: 'Velora', to: '/zyvelor' },
    ]},
    { title: 'Solutions', links: [
      { name: 'For Doctors', to: '/solutions/doctors' },
      { name: 'For Hospitals', to: '/solutions/hospitals' },
      { name: 'For Pharma', to: '/solutions/pharma' },
      { name: 'For Payors', to: '/solutions/payors' },
    ]},
    { title: 'Company', links: [
      { name: 'About', to: '/about' },
      { name: 'Ecosystem', to: '/ecosystem/visit' },
      { name: 'Blogs', to: '/blogs' },
      { name: 'Careers', to: '/about' },
      { name: 'Contact', to: '/about' },
    ]},
  ];

  return (
    <footer className="bg-surface-container-low w-full mt-0 py-12 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-8 mb-10">
          <div className="col-span-2 flex flex-col items-start">
            <img src="/tatvacare-logo.svg" alt="TatvaCare" className="h-8 w-auto mb-4 -ml-[45px]" />
            <p className="text-sm text-on-surface-variant leading-relaxed">
              The AI Operating System for Healthcare.<br />
              Digicare Health Solutions Pvt. Ltd.<br />
              Bangalore · Ahmedabad
            </p>
          </div>
          {cols.map((col, i) => (
            <div key={i}>
              <h5 className="text-on-surface font-bold text-sm mb-4">{col.title}</h5>
              <div className="flex flex-col gap-2.5">
                {col.links.map((link, j) => (
                  <Link key={j} href={link.to}
                    className="text-sm text-on-surface-variant no-underline hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-outline-variant/20 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Safety'].map((item) => (
              <a key={item} href="#"
                className="text-on-surface-variant hover:text-primary transition-colors no-underline text-xs">
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.linkedin.com/company/tatvacare" target="_blank" rel="noopener noreferrer"
              className="text-on-surface-variant hover:text-primary transition-colors" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <span className="text-xs text-on-surface-variant">© 2026 TatvaCare</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
