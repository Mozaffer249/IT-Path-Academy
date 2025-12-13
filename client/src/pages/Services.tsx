import { Link } from "wouter";
import { useLanguage } from "@/lib/language-context";
import { services } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Award,
  Building2,
  Server,
  FileCheck,
  Laptop,
  MessagesSquare,
  TrendingUp,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, any> = {
  Award,
  Building2,
  Server,
  FileCheck,
  Laptop,
  MessagesSquare,
  TrendingUp,
};

export default function Services() {
  const { t, isRTL } = useLanguage();

  return (
    <main className="py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            {t("Our Services", "خدماتنا")}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t(
              "Comprehensive IT training and consulting services tailored to meet your professional and organizational needs",
              "خدمات تدريب واستشارات تقنية معلومات شاملة مصممة لتلبية احتياجاتك المهنية والمؤسسية"
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Award;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mb-6">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold mb-3">
                    {t(service.titleEn, service.titleAr)}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {t(service.descriptionEn, service.descriptionAr)}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card className="p-8 md:p-12 bg-primary text-primary-foreground">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                {t("Need a Custom Training Solution?", "هل تحتاج إلى حل تدريبي مخصص؟")}
              </h2>
              <p className="text-primary-foreground/80 mb-6">
                {t(
                  "We work with organizations to design and deliver customized training programs that address specific skill gaps and business objectives.",
                  "نعمل مع المؤسسات لتصميم وتقديم برامج تدريبية مخصصة تعالج فجوات المهارات المحددة وأهداف العمل."
                )}
              </p>
              <Link href="/contact">
                <Button variant="secondary" size="lg" className="gap-2" data-testid="button-corporate-contact">
                  {t("Contact Us for Corporate Training", "تواصل معنا للتدريب المؤسسي")}
                  {isRTL ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}
