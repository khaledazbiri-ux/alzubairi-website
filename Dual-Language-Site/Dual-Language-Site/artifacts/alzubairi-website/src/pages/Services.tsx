import { Layout } from '@/components/layout/Layout';
import { useI18n } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Building2, Home, Hammer, Ruler, Zap, Wrench, ShieldCheck } from 'lucide-react';

export default function Services() {
  const { t, language } = useI18n();

  const services = [
    { icon: <Home className="w-10 h-10" />, titleKey: 'service.building', desc: 'نقدم خدمات بناء متكاملة للمنازل والفلل بتصاميم عصرية تناسب ذوقك وتلبي احتياجاتك.' },
    { icon: <Building2 className="w-10 h-10" />, titleKey: 'service.residential', desc: 'تنفيذ شامل للعمارات السكنية والمشاريع التجارية بأعلى معايير السلامة والجودة.' },
    { icon: <Hammer className="w-10 h-10" />, titleKey: 'service.finishing', desc: 'أعمال تشطيبات فاخرة للواجهات الداخلية والخارجية بمواد بناء عالية الجودة.' },
    { icon: <Ruler className="w-10 h-10" />, titleKey: 'service.concrete', desc: 'تنفيذ الأعمال الخرسانية والهياكل الإنشائية بدقة متناهية وتحت إشراف هندسي.' },
    { icon: <Zap className="w-10 h-10" />, titleKey: 'service.plumbing', desc: 'تمديدات كهربائية وسباكة متكاملة باستخدام أفضل المواد لضمان الاستدامة.' },
    { icon: <Wrench className="w-10 h-10" />, titleKey: 'service.restoration', desc: 'خدمات ترميم وصيانة شاملة للمباني لإعادة تأهيلها والمحافظة على قيمتها.' },
    { icon: <ShieldCheck className="w-10 h-10" />, titleKey: 'service.management', desc: 'إدارة احترافية للمشاريع وإشراف هندسي دقيق لضمان سير العمل وفق الخطط.' },
  ];

  return (
    <Layout>
      <div className="pt-32 pb-24 bg-background min-h-screen">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              {t('services.construction.title')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              نلتزم بتقديم أرقى خدمات المقاولات المعتمدة على الابتكار، الجودة العالية، والالتزام بالمواعيد لتجسيد رؤيتك على أرض الواقع.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card border border-card-border p-8 rounded-2xl hover:border-primary/50 transition-colors group"
              >
                <div className="w-20 h-20 bg-background border border-primary/20 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors shadow-lg">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">{t(service.titleKey)}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}