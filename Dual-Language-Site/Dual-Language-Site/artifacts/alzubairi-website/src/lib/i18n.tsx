import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'ar' | 'en';

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'rtl' | 'ltr';
}

const translations = {
  ar: {
    // General
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.services': 'خدمات المقاولات',
    'nav.real_estate': 'الخدمات العقارية',
    'nav.portfolio': 'أعمالنا',
    'nav.contact': 'تواصل معنا',
    
    // Buttons
    'btn.view_properties': 'عرض العقارات',
    'btn.whatsapp': 'تواصل عبر واتساب',
    'btn.details': 'تفاصيل',
    'btn.learn_more': 'اعرف المزيد',
    'btn.send_message': 'إرسال رسالة',
    
    // Hero
    'hero.title': 'نبني أحلامكم... ونوفر لكم أفضل الفرص العقارية في اليمن',
    'hero.subtitle': 'شركة الزبيري للمقاولات والعقارات، اسم يجسد الفخامة، الثقة، والريادة في بناء مستقبل اليمن وتوفير أرقى العقارات.',
    
    // Home - Sections
    'home.services.title': 'خدماتنا المتميزة',
    'home.services.subtitle': 'نقدم مجموعة متكاملة من خدمات المقاولات والعقارات بأعلى معايير الجودة.',
    'home.properties.title': 'أحدث العقارات',
    'home.properties.subtitle': 'اكتشف مجموعة منتقاة من أفضل العقارات المتاحة للبيع والاستثمار.',
    'home.portfolio.title': 'أعمالنا وإنجازاتنا',
    'home.portfolio.subtitle': 'سجل حافل بالمشاريع الناجحة التي ساهمت في تشكيل النهضة العمرانية.',
    'home.why_us.title': 'لماذا تختار الزبيري؟',
    'home.why_us.subtitle': 'نلتزم بالتميز والابتكار في كل ما نقدمه لعملائنا.',
    
    // Services
    'services.construction.title': 'خدمات المقاولات',
    'services.real_estate.title': 'الخدمات العقارية',
    
    'service.building': 'بناء المنازل والفلل',
    'service.residential': 'تنفيذ العمارات السكنية والتجارية',
    'service.finishing': 'التشطيب الداخلي والخارجي',
    'service.concrete': 'أعمال الخرسانة والهيكل الإنشائي',
    'service.plumbing': 'الكهرباء والسباكة',
    'service.restoration': 'الترميم والصيانة',
    'service.management': 'إدارة المشاريع والإشراف الهندسي',
    
    'service.land': 'بيع وشراء الأراضي',
    'service.houses': 'بيع المنازل والفلل',
    'service.marketing': 'تسويق العقارات',
    'service.consulting': 'استشارات عقارية',
    'service.investment': 'فرص استثمارية',
    
    // Stats
    'stat.projects': 'مشروع منجز',
    'stat.experience': 'سنوات خبرة',
    'stat.clients': 'عميل سعيد',
    'stat.team': 'مهندس وخبير',
    
    // Footer
    'footer.description': 'شركة رائدة في مجال المقاولات والعقارات في اليمن، نقدم خدمات متكاملة بمعايير عالمية.',
    'footer.quick_links': 'روابط سريعة',
    'footer.contact_info': 'معلومات التواصل',
    'footer.rights': 'جميع الحقوق محفوظة لشركة الزبيري للمقاولات والعقارات © 2025',
    
    // Contact
    'contact.title': 'تواصل معنا',
    'contact.subtitle': 'نحن هنا للإجابة على استفساراتكم وتقديم أفضل الخدمات.',
    'contact.form.name': 'الاسم الكامل',
    'contact.form.email': 'البريد الإلكتروني',
    'contact.form.phone': 'رقم الهاتف',
    'contact.form.message': 'رسالتك',
    'contact.address': 'تعز، اليمن',
  },
  en: {
    // General
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Construction Services',
    'nav.real_estate': 'Real Estate Services',
    'nav.portfolio': 'Portfolio',
    'nav.contact': 'Contact Us',
    
    // Buttons
    'btn.view_properties': 'View Properties',
    'btn.whatsapp': 'Contact via WhatsApp',
    'btn.details': 'Details',
    'btn.learn_more': 'Learn More',
    'btn.send_message': 'Send Message',
    
    // Hero
    'hero.title': 'Building Your Dreams... Providing the Best Real Estate Opportunities in Yemen',
    'hero.subtitle': 'Alzubairi for Contracting & Real Estate, a name embodying luxury, trust, and leadership in building Yemen\'s future and providing the finest properties.',
    
    // Home - Sections
    'home.services.title': 'Our Premium Services',
    'home.services.subtitle': 'We offer a comprehensive range of construction and real estate services with the highest quality standards.',
    'home.properties.title': 'Latest Properties',
    'home.properties.subtitle': 'Discover a curated selection of the best properties available for sale and investment.',
    'home.portfolio.title': 'Our Portfolio & Achievements',
    'home.portfolio.subtitle': 'A proven track record of successful projects that have contributed to shaping the urban renaissance.',
    'home.why_us.title': 'Why Choose Alzubairi?',
    'home.why_us.subtitle': 'We are committed to excellence and innovation in everything we offer to our clients.',
    
    // Services
    'services.construction.title': 'Construction Services',
    'services.real_estate.title': 'Real Estate Services',
    
    'service.building': 'Building Houses & Villas',
    'service.residential': 'Residential & Commercial Buildings',
    'service.finishing': 'Interior & Exterior Finishing',
    'service.concrete': 'Concrete & Structural Works',
    'service.plumbing': 'Electrical & Plumbing',
    'service.restoration': 'Restoration & Maintenance',
    'service.management': 'Project Management & Engineering Supervision',
    
    'service.land': 'Land Buying & Selling',
    'service.houses': 'Houses & Villas',
    'service.marketing': 'Real Estate Marketing',
    'service.consulting': 'Real Estate Consulting',
    'service.investment': 'Investment Opportunities',
    
    // Stats
    'stat.projects': 'Completed Projects',
    'stat.experience': 'Years Experience',
    'stat.clients': 'Happy Clients',
    'stat.team': 'Engineers & Experts',
    
    // Footer
    'footer.description': 'A leading contracting and real estate company in Yemen, providing comprehensive services with global standards.',
    'footer.quick_links': 'Quick Links',
    'footer.contact_info': 'Contact Info',
    'footer.rights': 'All rights reserved to Alzubairi for Contracting & Real Estate © 2025',
    
    // Contact
    'contact.title': 'Contact Us',
    'contact.subtitle': 'We are here to answer your inquiries and provide the best services.',
    'contact.form.name': 'Full Name',
    'contact.form.email': 'Email Address',
    'contact.form.phone': 'Phone Number',
    'contact.form.message': 'Your Message',
    'contact.address': 'Taiz, Yemen',
  }
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    // @ts-ignore
    return translations[language][key] || key;
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <I18nContext.Provider value={{ language, setLanguage, t, dir }}>
      <div dir={dir}>{children}</div>
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
