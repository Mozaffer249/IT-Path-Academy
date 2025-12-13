import { Link } from "wouter";
import { useLanguage } from "@/lib/language-context";
import { overseasPrograms } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Globe, ArrowRight, ArrowLeft, Plane } from "lucide-react";
import { motion } from "framer-motion";

export default function Overseas() {
  const { t, isRTL } = useLanguage();

  return (
    <main className="py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Globe className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{t("Overseas Training Programs", "برامج التدريب الدولية")}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t("Expand your horizons with international training experiences at world-renowned technology hubs and institutions", "وسّع آفاقك من خلال تجارب تدريب دولية في مراكز ومؤسسات التقنية المشهورة عالمياً")}
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/5 to-primary/10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">5+</div>
                <div className="text-muted-foreground">{t("Countries", "دول")}</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">10+</div>
                <div className="text-muted-foreground">{t("Partner Institutions", "مؤسسات شريكة")}</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">{t("Graduates", "خريجون")}</div>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="space-y-8 mb-12">
          {overseasPrograms.map((program, index) => (
            <motion.div key={program.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }}>
              <Card className="overflow-hidden">
                <div className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-4 flex-wrap">
                        <Badge variant="secondary" className="gap-1">
                          <Plane className="h-3 w-3" />
                          {t(program.country, program.countryAr)}
                        </Badge>
                      </div>
                      <h2 className="text-2xl font-bold mb-3">{t(program.titleEn, program.titleAr)}</h2>
                      <p className="text-muted-foreground mb-6">{t(program.descriptionEn, program.descriptionAr)}</p>
                      <div className="space-y-2">
                        {program.features.map((feature, fIndex) => (
                          <div key={fIndex} className="flex items-center gap-3">
                            <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                            <span className="text-muted-foreground">{t(feature.en, feature.ar)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="lg:w-48 flex-shrink-0">
                      <Link href="/contact">
                        <Button className="w-full gap-2" data-testid={`button-overseas-${program.id}`}>
                          {t("Inquire Now", "استفسر الآن")}
                          {isRTL ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }}>
          <Card className="p-8 md:p-12 bg-primary text-primary-foreground text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">{t("Ready to Go Global?", "مستعد للانطلاق عالمياً؟")}</h2>
            <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
              {t("Contact us today to learn more about our international training programs and start your journey to becoming a globally recognized IT professional.", "تواصل معنا اليوم لمعرفة المزيد عن برامجنا التدريبية الدولية وابدأ رحلتك لتصبح محترف تقنية معلومات معترف به عالمياً.")}
            </p>
            <Link href="/contact">
              <Button variant="secondary" size="lg" className="gap-2" data-testid="button-overseas-contact">
                {t("Register Now", "سجل الآن")}
                {isRTL ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
              </Button>
            </Link>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}
