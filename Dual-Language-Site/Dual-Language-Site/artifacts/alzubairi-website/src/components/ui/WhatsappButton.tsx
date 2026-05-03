import { Phone } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

export function WhatsappButton() {
  const { t, language } = useI18n();
  
  return (
    <a
      href="https://wa.me/967733836992"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group flex items-center justify-center"
      aria-label={t('btn.whatsapp')}
    >
      <Phone className="h-7 w-7" />
      
      {/* Tooltip visible on hover */}
      <span className={`absolute ${language === 'ar' ? 'left-full ml-4' : 'right-full mr-4'} top-1/2 -translate-y-1/2 bg-background border border-border text-foreground px-3 py-1.5 rounded-md text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg`}>
        {t('btn.whatsapp')}
      </span>
    </a>
  );
}