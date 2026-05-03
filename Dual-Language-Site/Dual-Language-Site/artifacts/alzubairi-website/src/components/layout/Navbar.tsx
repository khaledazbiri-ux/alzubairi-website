import { useI18n } from '@/lib/i18n';
import { Link, useLocation } from 'wouter';
import { Menu, X, Globe, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Navbar() {
  const { t, language, setLanguage } = useI18n();
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'nav.home' },
    { href: '/about', label: 'nav.about' },
    { href: '/services', label: 'nav.services' },
    { href: '/real-estate', label: 'nav.real_estate' },
    { href: '/portfolio', label: 'nav.portfolio' },
    { href: '/contact', label: 'nav.contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-lg py-4'
          : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/">
            <img src="/logo.png" alt="Alzubairi Logo" className="h-10 md:h-12 cursor-pointer" />
          </Link>

          <div className="hidden lg:flex items-center space-x-8 rtl:space-x-reverse">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary',
                  location === link.href ? 'text-primary' : 'text-foreground/80'
                )}
              >
                {t(link.label)}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4 rtl:space-x-reverse">
            <button
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              className="flex items-center space-x-2 rtl:space-x-reverse text-sm font-medium hover:text-primary transition-colors"
            >
              <Globe className="h-4 w-4" />
              <span>{language === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
            <a
              href="https://wa.me/967733836992"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors flex items-center space-x-2 rtl:space-x-reverse"
            >
              <Phone className="h-4 w-4" />
              <span>{t('btn.whatsapp')}</span>
            </a>
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-foreground hover:text-primary transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg py-4 px-4 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                'text-base font-medium transition-colors p-2 rounded-md hover:bg-muted',
                location === link.href ? 'text-primary bg-muted' : 'text-foreground'
              )}
            >
              {t(link.label)}
            </Link>
          ))}
          <div className="pt-4 border-t border-border flex flex-col space-y-4">
            <button
              onClick={() => {
                setLanguage(language === 'ar' ? 'en' : 'ar');
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center space-x-2 rtl:space-x-reverse text-base font-medium p-2 rounded-md hover:bg-muted"
            >
              <Globe className="h-5 w-5" />
              <span>{language === 'ar' ? 'English' : 'عربي'}</span>
            </button>
            <a
              href="https://wa.me/967733836992"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground p-3 rounded-md font-medium text-center flex justify-center items-center space-x-2 rtl:space-x-reverse"
            >
              <Phone className="h-5 w-5" />
              <span>{t('btn.whatsapp')}</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
