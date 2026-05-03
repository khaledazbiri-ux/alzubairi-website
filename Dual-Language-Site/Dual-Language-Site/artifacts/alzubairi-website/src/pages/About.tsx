import { Layout } from '@/components/layout/Layout';
import { useI18n } from '@/lib/i18n';
import { motion } from 'framer-motion';

export default function About() {
  const { t } = useI18n();

  return (
    <Layout>
      <div className="pt-32 pb-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              {t('nav.about')}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              شركة الزبيري للمقاولات والعقارات هي إحدى الشركات الرائدة في اليمن، متخصصة في تقديم خدمات بناء وتطوير عقاري بأعلى معايير الجودة والفخامة. منذ تأسيسنا، سعينا دائماً لتغيير المشهد العمراني وتقديم مساحات سكنية وتجارية تلبي تطلعات عملائنا.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img src="/images/project-2.png" alt="About Alzubairi" className="rounded-2xl shadow-2xl border border-primary/20" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-foreground">رؤيتنا</h2>
              <p className="text-muted-foreground text-lg">
                أن نكون الخيار الأول في قطاع المقاولات والعقارات في اليمن من خلال تقديم مشاريع مستدامة وفاخرة تساهم في التنمية العمرانية.
              </p>
              
              <h2 className="text-3xl font-bold text-foreground pt-4">مهمتنا</h2>
              <p className="text-muted-foreground text-lg">
                تقديم خدمات البناء والتسويق العقاري باحترافية ومصداقية، مع الالتزام بالجودة والتسليم في المواعيد المحددة لبناء علاقات طويلة الأمد مع عملائنا.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}