import { Link } from "wouter";
import { useLanguage } from "@/lib/language-context";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { courseCategories } from "@/lib/data";
import { Shield, Network, Database, Cloud, Code, Headphones, ArrowRight, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, any> = {
  Shield,
  Network,
  Database,
  Cloud,
  Code,
  Headphones,
};

export function TrainingFieldsSection() {
  const { t, isRTL } = useLanguage();

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t("Training Fields", "مجالات التدريب")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t(
              "Comprehensive training programs across key IT domains",
              "برامج تدريبية شاملة في مجالات تقنية المعلومات الرئيسية"
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courseCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || Network;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={`/courses?category=${category.id}`}>
                  <Card className="p-6 h-full cursor-pointer transition-all hover:shadow-lg group">
                    <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">
                      {t(category.nameEn, category.nameAr)}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {t(category.descriptionEn, category.descriptionAr)}
                    </p>
                    <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                      {t("Explore Courses", "استكشف الدورات")}
                      {isRTL ? (
                        <ArrowLeft className="h-4 w-4" />
                      ) : (
                        <ArrowRight className="h-4 w-4" />
                      )}
                    </div>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
