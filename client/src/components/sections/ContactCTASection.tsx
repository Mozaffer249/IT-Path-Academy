import { Link } from "wouter";
import { useLanguage } from "@/lib/language-context";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, MessageCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";

export function ContactCTASection() {
  const { t, isRTL } = useLanguage();

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t(
              "Ready for the Next Step in Your Career?",
              "هل أنت مستعد للخطوة التالية في مسارك المهني؟"
            )}
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            {t(
              "Contact us now and book your seat in our professional training programs",
              "تواصل معنا الآن واحجز مقعدك في برامجنا التدريبية الاحترافية"
            )}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="gap-2" data-testid="button-cta-contact">
                <MessageCircle className="h-5 w-5" />
                {t("Contact Us", "تواصل معنا")}
              </Button>
            </Link>
            <Link href="/courses">
              <Button size="lg" variant="outline" className="gap-2" data-testid="button-cta-courses">
                {t("Browse Courses", "تصفح الدورات")}
                {isRTL ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
