import { Layout } from '@/components/layout/Layout';
import { useI18n } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { projects } from '@/data/mock';
import { MapPin } from 'lucide-react';

export default function Portfolio() {
  const { t, language } = useI18n();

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
              {language === 'ar' ? 'سجلنا الحافل' : 'Our Track Record'}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              {t('nav.portfolio')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t('home.portfolio.subtitle')}
            </p>
          </motion.div>

          {/* First project — full width hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden rounded-2xl mb-5 border border-primary/10 hover:border-primary/40 transition-colors shadow-2xl"
            style={{ height: '500px' }}
          >
            <img
              src={projects[0].image}
              alt={language === 'ar' ? projects[0].nameAr : projects[0].nameEn}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-10">
              <span className="inline-block px-4 py-1.5 bg-primary text-primary-foreground text-sm font-bold rounded-md mb-4">
                {language === 'ar' ? projects[0].categoryAr : projects[0].categoryEn}
              </span>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                {language === 'ar' ? projects[0].nameAr : projects[0].nameEn}
              </h3>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <MapPin className="w-4 h-4" />
                <span>{language === 'ar' ? projects[0].locationAr : projects[0].locationEn}</span>
              </div>
            </div>
          </motion.div>

          {/* Remaining projects — 3-column grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.slice(1).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="group relative overflow-hidden rounded-2xl border border-primary/10 hover:border-primary/40 transition-colors shadow-xl"
                style={{ height: '320px' }}
              >
                <img
                  src={project.image}
                  alt={language === 'ar' ? project.nameAr : project.nameEn}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform">
                  <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded mb-3">
                    {language === 'ar' ? project.categoryAr : project.categoryEn}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {language === 'ar' ? project.nameAr : project.nameEn}
                  </h3>
                  <div className="flex items-center gap-2 text-white/50 text-sm">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{language === 'ar' ? project.locationAr : project.locationEn}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { value: '150+', labelAr: 'مشروع منجز', labelEn: 'Completed Projects' },
              { value: '25+', labelAr: 'سنوات خبرة', labelEn: 'Years Experience' },
              { value: '300+', labelAr: 'عميل سعيد', labelEn: 'Happy Clients' },
              { value: '50+', labelAr: 'مهندس وخبير', labelEn: 'Engineers & Experts' },
            ].map((stat, i) => (
              <div key={i} className="text-center p-6 bg-card border border-border rounded-xl">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground text-sm">
                  {language === 'ar' ? stat.labelAr : stat.labelEn}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
