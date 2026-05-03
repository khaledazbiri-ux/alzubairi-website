import { Layout } from '@/components/layout/Layout';
import { useI18n } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MapPin, TrendingUp, Landmark, Building2, Globe, ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';

export default function RealEstate() {
  const { t, language } = useI18n();
  const Arrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const services = [
    {
      icon: <Landmark className="w-8 h-8" />,
      titleAr: 'بيع وشراء الأراضي',
      titleEn: 'Land Buying & Selling',
      descAr: 'نوفر لكم أفضل قطع الأراضي السكنية والتجارية في تعز ومختلف مناطق اليمن، مع ضمان سلامة العقود وإتمام الإجراءات القانونية.',
      descEn: 'We provide the best residential and commercial land plots in Taiz and across Yemen, ensuring legal contracts and smooth transactions.',
      features: {
        ar: ['أراضي سكنية', 'أراضي تجارية', 'أراضي زراعية', 'ضمان توثيق رسمي'],
        en: ['Residential Plots', 'Commercial Plots', 'Agricultural Land', 'Official Documentation'],
      },
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      titleAr: 'بيع وشراء العقارات',
      titleEn: 'Property Buying & Selling',
      descAr: 'نتولى عمليات البيع والشراء للشقق السكنية والفلل والعمارات التجارية، مع تقديم أفضل الأسعار وضمان حقوق الطرفين.',
      descEn: 'We handle buying and selling of residential apartments, villas, and commercial buildings, with the best prices and full rights protection.',
      features: {
        ar: ['شقق سكنية', 'فلل ومنازل', 'عمارات ومبانٍ', 'توثيق وضمان'],
        en: ['Residential Apartments', 'Villas & Houses', 'Buildings & Towers', 'Documentation & Guarantee'],
      },
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      titleAr: 'الفرص الاستثمارية',
      titleEn: 'Investment Opportunities',
      descAr: 'نقدم لكم فرصاً استثمارية مدروسة في قطاع العقارات اليمني، مع استشارات متخصصة لضمان أعلى عائد على استثماركم.',
      descEn: 'We offer carefully studied investment opportunities in the Yemeni real estate sector, with expert consulting to ensure maximum return on your investment.',
      features: {
        ar: ['تحليل جدوى اقتصادية', 'استشارات استثمارية', 'إدارة العقارات', 'ضمان العوائد'],
        en: ['Feasibility Analysis', 'Investment Consulting', 'Property Management', 'Return Guarantee'],
      },
    },
    {
      icon: <Globe className="w-8 h-8" />,
      titleAr: 'عقارات في تركيا',
      titleEn: 'Properties in Turkey',
      descAr: 'نوفر لكم فرص تملك العقارات في تركيا، استفيدوا من الموقع الاستراتيجي والأسعار التنافسية والإقامة العقارية في قلب أوروبا والشرق الأوسط.',
      descEn: "We provide property ownership opportunities in Turkey — benefit from the strategic location, competitive prices, and residency permits in the heart of Europe and the Middle East.",
      features: {
        ar: ['شقق في إسطنبول وأنقرة', 'إقامة عقارية تركية', 'أسعار تنافسية', 'متابعة وإتمام الإجراءات'],
        en: ['Apartments in Istanbul & Ankara', 'Turkish Real Estate Residency', 'Competitive Prices', 'Full Process Follow-Up'],
      },
      isTurkey: true,
    },
  ];

  return (
    <Layout>
      <div className="pt-32 pb-24 bg-background min-h-screen">
        <div className="container mx-auto px-4">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 text-primary text-sm font-semibold mb-6 bg-primary/5">
              {language === 'ar' ? 'خدمات عقارية متكاملة' : 'Comprehensive Real Estate Services'}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              {language === 'ar' ? 'خدماتنا العقارية' : 'Our Real Estate Services'}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {language === 'ar'
                ? 'من الأراضي إلى الفلل، ومن اليمن إلى تركيا — نحن شريككم الموثوق في كل رحلتك العقارية.'
                : 'From land to villas, from Yemen to Turkey — we are your trusted partner in every step of your real estate journey.'}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative overflow-hidden bg-card border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 group ${service.isTurkey ? 'border-primary/30 lg:col-span-2' : 'border-card-border'}`}
              >
                {service.isTurkey && (
                  <div className="absolute inset-0 pointer-events-none"
                    style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.05) 0%, transparent 60%)' }} />
                )}

                <div className="relative z-10 flex flex-col md:flex-row gap-8">
                  <div className="flex-1">
                    <div className="flex items-start gap-5 mb-6">
                      <div className={`w-16 h-16 rounded-xl flex items-center justify-center shrink-0 transition-colors ${service.isTurkey ? 'bg-primary/15 text-primary group-hover:bg-primary/25' : 'bg-primary/10 text-primary group-hover:bg-primary/20'}`}>
                        {service.icon}
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-foreground">
                          {language === 'ar' ? service.titleAr : service.titleEn}
                        </h2>
                        {service.isTurkey && (
                          <div className="flex items-center gap-2 mt-1">
                            <MapPin className="w-4 h-4 text-primary" />
                            <span className="text-primary text-sm font-medium">
                              {language === 'ar' ? 'إسطنبول · أنقرة · طرابزون' : 'Istanbul · Ankara · Trabzon'}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {language === 'ar' ? service.descAr : service.descEn}
                    </p>

                    <ul className="grid grid-cols-2 gap-2 mb-8">
                      {(language === 'ar' ? service.features.ar : service.features.en).map((feat, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          {feat}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={`https://wa.me/967733836992?text=${encodeURIComponent(language === 'ar' ? `مرحباً، أريد الاستفسار عن: ${service.titleAr}` : `Hello, I'd like to inquire about: ${service.titleEn}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        size="lg"
                        className={`font-bold text-base px-8 h-12 flex items-center gap-3 ${service.isTurkey ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-card border border-primary text-primary hover:bg-primary hover:text-primary-foreground'}`}
                      >
                        <MessageCircle className="w-5 h-5" />
                        {language === 'ar' ? 'تواصل معنا عبر واتساب' : 'Contact Us via WhatsApp'}
                        <Arrow className="w-4 h-4" />
                      </Button>
                    </a>
                  </div>

                  {service.isTurkey && (
                    <div className="md:w-64 shrink-0 flex items-center justify-center">
                      <div className="text-center p-6 rounded-2xl border border-primary/20 bg-primary/5 w-full">
                        <div className="text-5xl mb-3">🇹🇷</div>
                        <p className="text-primary font-bold text-lg mb-1">
                          {language === 'ar' ? 'جمهورية تركيا' : 'Republic of Turkey'}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          {language === 'ar' ? 'استثمر بذكاء في قلب العالم' : 'Invest Smart in the Heart of the World'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center bg-card border border-primary/20 rounded-3xl p-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">
              {language === 'ar' ? 'هل تبحث عن عقار بمواصفات محددة؟' : 'Looking for a Property with Specific Requirements?'}
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              {language === 'ar'
                ? 'أخبرنا بما تحتاجه وسنجد لك أفضل الخيارات.'
                : 'Tell us what you need and we will find you the best options.'}
            </p>
            <a href="https://wa.me/967733836992" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-10 h-14 font-bold flex items-center gap-3 mx-auto">
                <MessageCircle className="w-5 h-5" />
                {language === 'ar' ? 'تواصل معنا الآن' : 'Contact Us Now'}
              </Button>
            </a>
          </motion.div>

        </div>
      </div>
    </Layout>
  );
}
