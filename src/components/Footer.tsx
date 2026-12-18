import {BUSINESS_INFO} from '../data/bakeryData';

const FOOTER_LINKS = [
  {label: 'Home', href: '#top'},
  {label: 'About', href: '#about'},
  {label: 'Signature Menu', href: '#menu'},
  {label: 'Special Offers', href: '#offers'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Testimonials', href: '#testimonials'},
  {label: 'Contact', href: '#contact'},
];

export function Footer() {
  return (
    <footer className="bg-[#26150F] text-[#FDF9F5] border-t border-[#3B231A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-[#4A2C21]">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center min-h-[44px] font-serif text-2xl font-semibold text-[#FDF9F5]"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="text-sm sm:text-[15px] text-[#E5D3C4] mt-2 max-w-sm leading-relaxed">
              Small-batch artisan bakery crafting chocolate truffle cakes, strawberry cupcakes,
              flaky croissants, and vanilla pastries each morning.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs sm:text-sm font-medium text-[#F2C9D0] mb-2">Explore</p>
            <ul className="space-y-0.5 text-sm sm:text-[15px] text-[#E5D3C4]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center min-h-[40px] py-1 hover:text-[#FDF9F5] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 min-w-0">
            <p className="text-xs sm:text-sm font-medium text-[#F2C9D0] mb-3">Visit &amp; Hours</p>
            <p className="text-sm sm:text-[15px] text-[#E5D3C4] leading-relaxed">
              {BUSINESS_INFO.address}
            </p>
            <div className="mt-2 flex flex-col items-start gap-0.5 text-sm sm:text-[15px] text-[#E5D3C4]">
              <a
                href={`tel:${BUSINESS_INFO.phone.replace(/[^\d+]/g, '')}`}
                className="inline-flex items-center min-h-[40px] hover:text-[#FDF9F5] underline underline-offset-4 decoration-[#6B493D] transition-colors"
              >
                {BUSINESS_INFO.phone}
              </a>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="inline-flex items-center min-h-[40px] hover:text-[#FDF9F5] underline underline-offset-4 decoration-[#6B493D] transition-colors break-all"
              >
                {BUSINESS_INFO.email}
              </a>
            </div>
            <p className="text-xs sm:text-sm text-[#C7B0A0] mt-3 leading-relaxed">
              Tue–Fri 7:30 AM – 6:00 PM · Sat–Sun 7:30 AM – 4:30 PM
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#C7B0A0]">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. Sample 3D showcase website.</p>
          <p>Handcrafted pastries · Cream, cocoa &amp; pastel rose</p>
        </div>
      </div>
    </footer>
  );
}
