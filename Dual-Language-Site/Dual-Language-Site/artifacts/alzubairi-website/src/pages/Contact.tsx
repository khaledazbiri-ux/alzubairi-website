import { Layout } from '@/components/layout/Layout';
import { useI18n } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageCircle, Clock, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Contact() {
  const { t, language } = useI18n();

  const contactMethods = [
    {
      icon: <MessageCircle className="w-7 h-7" />,
      titleAr: 'واتساب',
      titleEn: 'WhatsApp',
      valueAr: '+967 733 836 992',
      valueEn: '+967 733 836 992',
      href: 'https://wa.me/967733836992',
      btnAr: 'ابدأ محادثة',
      btnEn: 'Start Chat',
      highlight: true,
    },
    {
      icon: <Phone className="w-7 h-7" />,
      titleAr: 'الهاتف',
      titleEn: 'Phone',
      valueAr: '+967 733 836 992',
      valueEn: '+967 733 836 992',
      href: 'tel:+967733836992',
      btnAr: 'اتصل الآن',
      btnEn: 'Call Now',
      highlight: false,
    },
    {
      icon: <Mail className="w-7 h-7" />,
      titleAr: 'البريد الإلكتروني',
      titleEn: 'Email',
      valueAr: 'khaledalzbiri@gmail.com',
      valueEn: 'khaledalzbiri@gmail.com',
      href: 'mailto:khaledalzbiri@gmail.com',
      btnAr: 'أرسل بريداً',
      btnEn: 'Send Email',
      highlight: false,
    },
    {
      icon: <MapPin className="w-7 h-7" />,
      titleAr: 'الموقع',
      titleEn: 'Location',
      valueAr: 'تعز، اليمن',
      valueEn: 'Taiz, Yemen',
      href: 'https://maps.google.com/?q=Taiz,Yemen',
      btnAr: 'عرض الخريطة',
      btnEn: 'View Map',
      highlight: false,
    },
  ];

  const Arrow = language === 'ar' ? ArrowLeft : ArrowRight;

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
              {language === 'ar' ? 'نحن هنا لخدمتكم' : 'We Are Here For You'}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              {t('contact.title')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t('contact.subtitle')}
            </p>
          </motion.div>

          {/* WhatsApp Hero Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="relative overflow-hidden rounded-3xl mb-16 border border-primary/20"
            style={{ background: 'linear-gradient(135deg, #0D1117 0%, #0F2218 50%, #0D1117 100%)' }}
          >
            <div className="absolute inset-0 pointer-events-none opacity-10"
              style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #C9A84C 0%, transparent 60%)' }} />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 p-10 md:p-16">
              <div className="text-center md:text-start">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-green-400" />
                  </div>
                  <span className="text-green-400 font-bold text-lg">WhatsApp</span>
                </div>
                <h2 className="text-2xl md:text-4xl font-bold text-white mb-3">
                  {language === 'ar' ? 'تواصل معنا مباشرةً عبر واتساب' : 'Chat With Us Directly on WhatsApp'}
                </h2>
                <p className="text-white/60 text-lg" dir="ltr">+967 733 836 992</p>
              </div>
              <a
                href="https://wa.me/967733836992"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0"
              >
                <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-10 h-14 rounded-xl shadow-lg shadow-green-500/20 flex items-center gap-3">
                  <MessageCircle className="w-5 h-5" />
                  {language === 'ar' ? 'ابدأ المحادثة الآن' : 'Start Chatting Now'}
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Contact Methods Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <motion.a
                key={index}
                href={method.href}
                target={method.href.startsWith('http') ? '_blank' : undefined}
                rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className={`group block bg-card border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 ${method.highlight ? 'border-green-500/30' : 'border-card-border'}`}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${method.highlight ? 'bg-green-500/10 text-green-400 group-hover:bg-green-500/20' : 'bg-primary/10 text-primary group-hover:bg-primary/20'}`}>
                  {method.icon}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {language === 'ar' ? method.titleAr : method.titleEn}
                </h3>
                <p className="text-muted-foreground text-sm mb-5 break-all" dir="ltr">
                  {language === 'ar' ? method.valueAr : method.valueEn}
                </p>
                <span className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${method.highlight ? 'text-green-400 group-hover:text-green-300' : 'text-primary group-hover:text-primary/80'}`}>
                  {language === 'ar' ? method.btnAr : method.btnEn}
                  <Arrow className="w-4 h-4" />
                </span>
              </motion.a>
            ))}
          </div>

          {/* Working Hours Note */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-12 flex items-center justify-center gap-3 text-muted-foreground"
          >
            <Clock className="w-5 h-5 text-primary" />
            <p>
              {language === 'ar'
                ? 'نعمل من السبت إلى الخميس، من 8 صباحاً حتى 6 مساءً'
                : 'We work Saturday to Thursday, from 8 AM to 6 PM'}
            </p>
          </motion.div>

        </div>
      </div>
    </Layout>
  );
}
