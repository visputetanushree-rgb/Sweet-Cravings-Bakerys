import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';

interface NavbarProps {
  inquiryCount: number;
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  {label: 'Home', href: '#top'},
  {label: 'About', href: '#about'},
  {label: 'Menu', href: '#menu'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Contact', href: '#contact'},
];

export function Navbar({inquiryCount, onOpenInquiry}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleNavLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FDF9F5]/90 backdrop-blur-md border-b border-[#E8D9CA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavLinkClick('#top');
          }}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#3B231A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B231A] rounded-sm py-1"
        >
          Sweet Cravings
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center md:gap-5 lg:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavLinkClick(link.href);
              }}
              className="text-sm font-medium text-[#6B493D] hover:text-[#3B231A] border-b border-transparent hover:border-[#D48493] py-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B231A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (+ mobile drawer toggle) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenInquiry();
            }}
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-sm font-medium text-[#FDF9F5] bg-[#3B231A] hover:bg-[#4A2C21] rounded-lg shadow-sm transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B231A]"
          >
            {inquiryCount > 0 ? `Order Inquiry (${inquiryCount})` : 'Order Inquiry'}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden relative inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#3B231A] hover:bg-[#F8F0E7] active:bg-[#EFE2D4] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B231A]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            {!mobileOpen && inquiryCount > 0 && (
              <span
                aria-hidden="true"
                className="sm:hidden absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D48493] text-[#26150F] text-[11px] font-semibold leading-[18px] text-center tabular-nums"
              >
                {inquiryCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#FDF9F5] border-t border-[#E8D9CA] px-4 py-3 space-y-1 shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavLinkClick(link.href);
              }}
              className="flex items-center min-h-[44px] px-3 py-2.5 text-base font-medium text-[#3B231A] hover:bg-[#F8F0E7] active:bg-[#EFE2D4] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2.5 mt-1 border-t border-[#E8D9CA]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry();
              }}
              className="w-full min-h-[46px] py-3 px-4 text-base font-medium text-[#FDF9F5] bg-[#3B231A] hover:bg-[#4A2C21] rounded-lg transition-colors cursor-pointer"
            >
              {inquiryCount > 0 ? `Order Inquiry (${inquiryCount})` : 'Order Inquiry'}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
