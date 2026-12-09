import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FIRM_INFO } from '../data/chambersData';
import { Wordmark } from './Wordmark';

export interface NavItem {
  label: string;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About the Firm', path: '/about' },
  { label: 'Partners', path: '/partners' },
  { label: 'Practice Areas', path: '/practice-areas' },
  { label: 'Insights', path: '/insights' },
  { label: 'Careers & Internships', path: '/careers' },
  { label: 'Contact', path: '/contact' },
];

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const dialog = menuDialog.current;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    const desktop = window.matchMedia('(min-width: 64rem)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileMenuOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      dialog?.close();
      document.body.style.overflow = '';
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [mobileMenuOpen]);

  const isActive = (itemPath: string) => {
    if (itemPath === '/') return currentPath === '/';
    return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
  };

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-paper focus:text-navy focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:outline-2 focus:outline-bronze"
      >
        Skip to content
      </a>

      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
          scrolled
            ? 'bg-navy-deep border-bronze/35'
            : 'bg-navy border-bronze/25'
        }`}
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 h-[74px] sm:h-[80px] flex items-center justify-between gap-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            className="focus-ring-dark py-1 shrink-0"
            aria-label="KEN Advocates — Home"
          >
            <Wordmark variant="light" />
          </a>

          <nav
            className="hidden lg:flex items-center gap-5 xl:gap-7"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.path);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`focus-ring-dark relative py-2 font-sans text-[13.5px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    active
                      ? 'text-paper'
                      : 'text-paper/80 hover:text-gold'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-bronze"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="focus-ring-dark lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-paper hover:text-gold transition-colors cursor-pointer"
          >
            <Menu className="h-6 w-6" strokeWidth={1.35} />
          </button>
        </div>
      </header>

      {/* Full-screen Deep Navy Mobile Menu */}
      {mobileMenuOpen && (
        <dialog
          ref={menuDialog}
          className="brand-backdrop fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col justify-between overflow-y-auto bg-navy-deep px-6 py-6 text-paper open:flex lg:hidden"
          aria-label="Mobile Navigation"
          onCancel={(event) => {
            event.preventDefault();
            menuDialog.current?.close();
            setMobileMenuOpen(false);
          }}
        >
          <div>
            <div className="flex items-center justify-between border-b border-bronze/30 pb-4">
              <Wordmark variant="light" />
              <button
                type="button"
                autoFocus
                onClick={() => {
                  menuDialog.current?.close();
                  setMobileMenuOpen(false);
                }}
                aria-label="Close navigation menu"
                className="focus-ring-dark min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-paper hover:text-gold transition-colors cursor-pointer"
              >
                <X className="h-6 w-6" strokeWidth={1.35} />
              </button>
            </div>

            <nav className="mt-8 flex flex-col space-y-1" aria-label="Mobile Primary Navigation">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.path);
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.path);
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`focus-ring-dark min-h-[50px] flex items-center justify-between border-b border-paper/10 py-3 font-display text-[25px] font-medium transition-colors ${
                      active ? 'text-gold' : 'text-paper hover:text-gold'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="h-px w-6 bg-bronze" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="mt-10 border-t border-bronze/30 pt-5">
            <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-gold">
              Chambers Address
            </p>
            <p className="mt-1.5 font-sans text-[14px] leading-[1.6] text-paper/90">
              {FIRM_INFO.address}
            </p>
            <a
              href={`mailto:${FIRM_INFO.email}`}
              className="focus-ring-dark mt-3 inline-block font-sans text-[14px] text-gold underline underline-offset-4"
            >
              {FIRM_INFO.email}
            </a>
          </div>
        </dialog>
      )}
    </>
  );
}
