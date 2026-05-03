import { useI18n } from '@/lib/i18n';
import { Link } from 'wouter';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export function Footer() {
  const { t, language } = useI18n();

  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8 border-t border-border/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <img src="/logo.png" alt="Alzubairi Logo" className="h-12 brightness-0 invert opacity-90" />
            <p className="text-secondary-foreground/70 leading-relaxed">
              {t('footer.description')}
            </p>
            <a
              href="https://wa.me/967733836992"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20 transition-colors text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 border-b border-primary/30 pb-2 inline-block">
              {t('footer.quick_links')}
            </h3>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-secondary-foreground/70 hover:text-primary transition-colors inline-block">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-secondary-foreground/70 hover:text-primary transition-colors inline-block">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-secondary-foreground/70 hover:text-primary transition-colors inline-block">
                  {t('nav.services')}
                </Link>
              </li>
              <li>
                <Link href="/real-estate" className="text-secondary-foreground/70 hover:text-primary transition-colors inline-block">
                  {t('nav.real_estate')}
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-secondary-foreground/70 hover:text-primary transition-colors inline-block">
                  {t('nav.portfolio')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-secondary-foreground/70 hover:text-primary transition-colors inline-block">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 border-b border-primary/30 pb-2 inline-block">
              {t('services.construction.title')}
            </h3>
            <ul className="space-y-4">
              <li className="text-secondary-foreground/70">{t('service.building')}</li>
              <li className="text-secondary-foreground/70">{t('service.residential')}</li>
              <li className="text-secondary-foreground/70">{t('service.finishing')}</li>
              <li className="text-secondary-foreground/70">{t('service.management')}</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 border-b border-primary/30 pb-2 inline-block">
              {t('footer.contact_info')}
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4 rtl:space-x-reverse">
                <MapPin className="h-6 w-6 text-primary shrink-0" />
                <span className="text-secondary-foreground/70">{t('contact.address')}</span>
              </li>
              <li className="flex items-start space-x-4 rtl:space-x-reverse">
                <Phone className="h-6 w-6 text-primary shrink-0" />
                <div className="flex flex-col">
                  <span className="text-secondary-foreground/70" dir="ltr">+967 733 836 992</span>
                </div>
              </li>
              <li className="flex items-start space-x-4 rtl:space-x-reverse">
                <Mail className="h-6 w-6 text-primary shrink-0" />
                <span className="text-secondary-foreground/70 break-all">khaledalzbiri@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-border/20 text-center text-sm text-secondary-foreground/50">
          <p>{t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}
