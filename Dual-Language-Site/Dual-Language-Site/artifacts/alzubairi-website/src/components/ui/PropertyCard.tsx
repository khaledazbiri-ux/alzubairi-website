import { useI18n } from '@/lib/i18n';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PropertyCardProps {
  property: {
    id: number;
    image: string;
    nameAr: string;
    nameEn: string;
    locationAr: string;
    locationEn: string;
    price: string;
  };
  index: number;
}

export function PropertyCard({ property, index }: PropertyCardProps) {
  const { t, language } = useI18n();
  const name = language === 'ar' ? property.nameAr : property.nameEn;
  const location = language === 'ar' ? property.locationAr : property.locationEn;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-card border border-card-border rounded-xl overflow-hidden hover:border-primary/50 transition-colors"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.image}
          alt={name}
          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
          <span className="text-primary font-bold text-lg">{property.price}</span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-card-foreground mb-2 line-clamp-1">{name}</h3>
        <div className="flex items-center text-muted-foreground mb-6">
          <MapPin className="w-4 h-4 mr-1 rtl:ml-1 shrink-0" />
          <span className="text-sm">{location}</span>
        </div>
        
        <div className="flex gap-3">
          <Button asChild className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
            <a href={`https://wa.me/967733836992?text=${encodeURIComponent(`مرحباً، أود الاستفسار عن ${name}`)}`} target="_blank" rel="noopener noreferrer">
              <Phone className="w-4 h-4 mr-2 rtl:ml-2" />
              {t('btn.whatsapp')}
            </a>
          </Button>
          <Button variant="outline" asChild className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <Link href={`/real-estate`}>
              {t('btn.details')}
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
