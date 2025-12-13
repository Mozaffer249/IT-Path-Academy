import { Link } from "wouter";
import { useLanguage } from "@/lib/language-context";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, Play } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  const { t, isRTL } = useLanguage();

  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-primary/70 dark:from-primary/80 dark:via-primary/70 dark:to-primary/60" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              {t(
                "Shape Your Future in Information Technology",
                "لنصنع مستقبلك في عالم تقنية المعلومات"
              )}
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-xl md:text-2xl text-white/90 font-medium mb-4">
              {t(
                "Elevating Your Skills... Professional Certified Training Programs",
                "نرتقي بمهاراتك… برامج تدريبية احترافية ومعتمدة"
              )}
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg text-white/80 mb-8 leading-relaxed max-w-2xl">
              {t(
                "We offer specialized IT training programs designed to enhance your practical skills and prepare you for the job market.",
                "نقدم برامج تدريبية متخصصة في تقنية المعلومات (IT) مصممة لتعزيز مهاراتك العملية وتهيئتك لسوق العمل."
              )}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/courses" data-testid="link-hero-explore">
              <Button
                size="lg"
                variant="secondary"
                className="gap-2 text-base backdrop-blur-sm"
                data-testid="button-hero-explore"
              >
                {t("Explore Courses", "استكشف الدورات")}
                {isRTL ? (
                  <ArrowLeft className="h-5 w-5" />
                ) : (
                  <ArrowRight className="h-5 w-5" />
                )}
              </Button>
            </Link>
            <Link href="/contact" data-testid="link-hero-contact">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 text-base bg-white/10 border-white/30 text-white backdrop-blur-sm hover:bg-white/20"
                data-testid="button-hero-contact"
              >
                {t("Contact Us", "تواصل معنا")}
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
