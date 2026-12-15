import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

export type PageView = 'index' | 'contact';
export type NavSection = 'home' | 'about' | 'skills' | 'projects';

interface NavbarProps {
  activePage: PageView;
  activeSection: NavSection;
  onNavigate: (page: PageView, sectionId?: NavSection) => void;
}

const NAV_LINKS: { label: string; sectionId: NavSection }[] = [
  { label: 'Home', sectionId: 'home' },
  { label: 'About', sectionId: 'about' },
  { label: 'Skills', sectionId: 'skills' },
  { label: 'Projects', sectionId: 'projects' },
];

export function Navbar({ activePage, activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isOverlayHero = activePage === 'index' && !isScrolled && !mobileMenuOpen;

  const handleSectionClick = (sectionId: NavSection) => {
    setMobileMenuOpen(false);
    onNavigate('index', sectionId);
  };

  const handleActionClick = () => {
    setMobileMenuOpen(false);
    onNavigate(activePage === 'index' ? 'contact' : 'index');
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        isOverlayHero
          ? 'bg-transparent border-b border-transparent text-white'
          : 'bg-[#f6f7f8]/95 backdrop-blur-md border-b border-neutral-300/80 text-[#181c20] shadow-xs'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigate('index', 'home');
          }}
          className={`font-mono font-bold text-lg tracking-tight transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isOverlayHero
              ? 'text-white hover:text-white/80 hero-subtitle-shadow'
              : 'text-[#181c20] hover:text-[#c93b3b]'
          }`}
        >
          {PROFILE_INFO.brandName}
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 font-mono text-sm"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activePage === 'index' && activeSection === item.sectionId;
            return (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleSectionClick(item.sectionId)}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isOverlayHero
                    ? isActive
                      ? 'border-white text-white hero-subtitle-shadow'
                      : 'border-transparent text-white/90 hover:text-white hover:border-white/60 hero-subtitle-shadow'
                    : isActive
                      ? 'border-[#c93b3b] text-[#181c20]'
                      : 'border-transparent text-neutral-700 hover:text-[#181c20] hover:border-neutral-400'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleActionClick}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2 font-mono text-xs font-bold tracking-wider uppercase rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              isOverlayHero
                ? 'border-white/85 text-white bg-black/25 hover:bg-white hover:text-[#181c20] backdrop-blur-[2px]'
                : 'border-[#c93b3b] text-[#c93b3b] bg-white hover:bg-[#c93b3b] hover:text-white'
            }`}
          >
            {activePage === 'index' ? 'Contact' : 'Back to Home'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border transition-colors cursor-pointer ${
              isOverlayHero
                ? 'border-white/60 bg-black/30 text-white hover:bg-black/50'
                : 'border-neutral-300 bg-white text-[#181c20] hover:bg-neutral-100'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileMenuOpen ? (
        <div className="md:hidden border-t border-neutral-300 bg-white px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2 font-mono text-sm">
            {NAV_LINKS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleSectionClick(item.sectionId)}
                className="text-left px-3 py-2.5 rounded-md text-[#181c20] hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleActionClick}
              className="mt-2 w-full px-4 py-2.5 font-mono text-xs font-bold tracking-wider uppercase rounded-md border border-[#c93b3b] text-[#c93b3b] bg-white hover:bg-[#c93b3b] hover:text-white transition-colors cursor-pointer"
            >
              {activePage === 'index' ? 'Contact' : 'Back to Home'}
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
