import { Link } from "wouter";
import { useLanguage } from "@/lib/language-context";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { SiCisco, SiAmazon, SiRedhat, SiVmware, SiOracle, SiGooglecloud } from "react-icons/si";
import { Building2 } from "lucide-react";
import { ArrowRight, ArrowLeft } from "lucide-react";

export function CertificationsSection() {
  const { t, isRTL } = useLanguage();

  const certifications = [
    { name: "Cisco", Icon: SiCisco },
    { name: "Microsoft", Icon: Building2 },
    { name: "AWS", Icon: SiAmazon },
    { name: "Red Hat", Icon: SiRedhat },
    { name: "VMware", Icon: SiVmware },
    { name: "Oracle", Icon: SiOracle },
    { name: "Google Cloud", Icon: SiGooglecloud },
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t("Global References for Our Training Paths", "مرجعيات عالمية لمساراتنا التدريبية")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t(
              "Training programs from global curricula and standards, designed to prepare trainees for job market requirements.",
              "برامج تدريبية من مناهج ومعايير عالمية، صُممت لتأهيل المتدربين لمتطلبات سوق العمل"
            )}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 lg:gap-8 mb-10"
        >
          {certifications.map((cert, index) => (
            <div
              key={cert.name}
              className="flex flex-col items-center justify-center p-4 rounded-lg bg-background border transition-all hover:shadow-md group"
            >
              <cert.Icon className="h-12 w-12 md:h-14 md:w-14 text-primary group-hover:text-primary/80 transition-colors" />
              <span className="text-xs md:text-sm font-medium mt-3 text-muted-foreground group-hover:text-foreground transition-colors">
                {cert.name}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Link href="/certifications">
            <Button size="lg" className="gap-2" data-testid="button-view-certifications">
              {t("View All Certifications", "عرض جميع الشهادات")}
              {isRTL ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
