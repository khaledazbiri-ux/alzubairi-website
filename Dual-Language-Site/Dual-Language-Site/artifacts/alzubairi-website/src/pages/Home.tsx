import { Layout } from '@/components/layout/Layout';
import { useI18n } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import {
  Building2, Home as HomeIcon, Hammer, Ruler,
  Zap, Wrench, ShieldCheck, TrendingUp, Globe
} from 'lucide-react';
import { projects } from '@/data/mock';

export default function Home() {
  const { t, language } = useI18n();

  const stats = [
    { value: '150+', labelKey: 'stat.projects' },
    { value: '25+', labelKey: 'stat.experience' },
    { value: '300+', labelKey: 'stat.clients' },
    { value: '50+', labelKey: 'stat.team' },
  ];

  const highlights = [
    {
      icon: <HomeIcon className="w-7 h-7" />,
      titleAr: 'البناء السكني',
      titleEn: 'Residential Construction',
      descAr: 'تشييد عمارات وفلل سكنية بأعلى معايير الجودة والتشطيب الفاخر',
      descEn: 'Building residential apartments and villas with the highest quality and luxury finishing standards',
      href: '/services'
    },
    {
      icon: <Building2 className="w-7 h-7" />,
      titleAr: 'المباني التجارية',
      titleEn: 'Commercial Buildings',
      descAr: 'إنشاء مجمعات تجارية ومكتبية متكاملة تلبي احتياجات الأعمال',
      descEn: 'Constructing integrated commercial and office complexes meeting all business needs',
      href: '/services'
    },
    {
      icon: <Hammer className="w-7 h-7" />,
      titleAr: 'التشطيبات الفاخرة',
      titleEn: 'Luxury Finishing',
      descAr: 'تشطيب داخلي وخارجي احترافي بأرقى الخامات والتصاميم العصرية',
      descEn: 'Professional interior and exterior finishing with premium materials and modern designs',
      href: '/services'
    },
    {
      icon: <Ruler className="w-7 h-7" />,
      titleAr: 'الإشراف الهندسي',
      titleEn: 'Engineering Supervision',
      descAr: 'متابعة دقيقة وإشراف هندسي كامل على جميع مراحل التنفيذ',
      descEn: 'Precise follow-up and full engineering supervision over all execution phases',
      href: '/services'
    },
    {
      icon: <TrendingUp className="w-7 h-7" />,
      titleAr: 'الخدمات العقارية',
      titleEn: 'Real Estate Services',
      descAr: 'بيع وشراء الأراضي والعقارات وأفضل الفرص الاستثمارية في اليمن',
      descEn: 'Buying and selling lands and properties with the best investment opportunities in Yemen',
      href: '/real-estate'
    },
    {
      icon: <Globe className="w-7 h-7" />,
      titleAr: 'عقارات في تركيا',
      titleEn: 'Properties in Turkey',
      descAr: 'فرص استثمارية مميزة في إسطنبول وأنقرة وطرابزون بمعايير دولية',
      descEn: 'Prime investment opportunities in Istanbul, Ankara, and Trabzon with international standards',
      href: '/real-estate'
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero.png"
            alt="Luxury Construction"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent rtl:bg-gradient-to-l" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 h-14" asChild>
                <Link href="/portfolio">{t('nav.portfolio')}</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 h-14" asChild>
                <a href="https://wa.me/967733836992" target="_blank" rel="noopener noreferrer">
                  {t('btn.whatsapp')}
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Services Highlights */}
      <section className="py-24 bg-card border-t border-border/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full border border-primary/30 text-primary text-sm font-semibold mb-4 bg-primary/5"
            >
              {language === 'ar' ? 'ما نقدمه لكم' : 'What We Offer'}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-4 text-gradient-gold inline-block"
            >
              {language === 'ar' ? 'أبرز خدماتنا' : 'Our Key Services'}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              {language === 'ar'
                ? 'من المقاولات والإنشاء إلى الخدمات العقارية — نحن شريكك الأمثل في بناء مستقبلك'
                : 'From construction to real estate services — we are your ideal partner in building your future'}
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Link href={item.href}>
                  <div className="group bg-background border border-border p-8 rounded-2xl hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all cursor-pointer h-full flex flex-col">
                    <div className="w-14 h-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {language === 'ar' ? item.titleAr : item.titleEn}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed flex-1">
                      {language === 'ar' ? item.descAr : item.descEn}
                    </p>
                    <div className="mt-6 text-primary text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                      {language === 'ar' ? '← اعرف أكثر' : 'Learn more →'}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats / Why Us */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/project-real-1.png"
            alt="Background"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-secondary/90" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
              {t('home.why_us.title')}
            </h2>
            <p className="text-primary max-w-2xl mx-auto text-lg">
              {t('home.why_us.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 border border-primary/20 rounded-xl bg-background/10 backdrop-blur-sm"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-white/80 font-medium">{t(stat.labelKey)}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-4"
            >
              {t('home.portfolio.title')}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              {t('home.portfolio.subtitle')}
            </motion.p>
          </div>

          {/* Masonry-style grid: 1 large + 2 small */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Large featured */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl lg:row-span-2 cursor-pointer"
              style={{ minHeight: '400px' }}
            >
              <img
                src={projects[0].image}
                alt={language === 'ar' ? projects[0].nameAr : projects[0].nameEn}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-primary font-semibold text-sm block mb-1">
                  {language === 'ar' ? projects[0].categoryAr : projects[0].categoryEn}
                </span>
                <h3 className="text-2xl font-bold text-white">
                  {language === 'ar' ? projects[0].nameAr : projects[0].nameEn}
                </h3>
              </div>
            </motion.div>

            {/* Remaining 4 projects in 2×2 grid */}
            {projects.slice(1, 5).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                style={{ height: '280px' }}
              >
                <img
                  src={project.image}
                  alt={language === 'ar' ? project.nameAr : project.nameEn}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform">
                  <span className="text-primary font-medium text-xs block mb-1">
                    {language === 'ar' ? project.categoryAr : project.categoryEn}
                  </span>
                  <h3 className="text-lg font-bold text-white">
                    {language === 'ar' ? project.nameAr : project.nameEn}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-10" asChild>
              <Link href="/portfolio">
                {language === 'ar' ? 'عرض جميع المشاريع' : 'View All Projects'}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
