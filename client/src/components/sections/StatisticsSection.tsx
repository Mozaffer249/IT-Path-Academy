import { useLanguage } from "@/lib/language-context";
import { statistics } from "@/lib/data";
import { Users, BookOpen, GraduationCap, ThumbsUp } from "lucide-react";
import { motion } from "framer-motion";

export function StatisticsSection() {
  const { t } = useLanguage();

  const stats = [
    {
      icon: Users,
      value: statistics.traineesPerYear,
      suffix: "+",
      labelEn: "Trainees Annually",
      labelAr: "متدرب سنوياً"
    },
    {
      icon: BookOpen,
      value: statistics.trainingPrograms,
      suffix: "+",
      labelEn: "Training Programs",
      labelAr: "برنامج تدريبي"
    },
    {
      icon: GraduationCap,
      value: statistics.certifiedTrainers,
      suffix: "+",
      labelEn: "Certified Trainers",
      labelAr: "مدرب معتمد"
    },
    {
      icon: ThumbsUp,
      value: statistics.satisfactionRate,
      suffix: "%",
      labelEn: "Trainee Satisfaction",
      labelAr: "نسبة رضا المتدربين"
    }
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t("Our Impact in Numbers", "تأثيرنا بالأرقام")}
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            {t(
              "Years of excellence in IT training and professional development",
              "سنوات من التميز في التدريب على تقنية المعلومات والتطوير المهني"
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-foreground/10">
                  <stat.icon className="h-8 w-8" />
                </div>
              </div>
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {stat.value.toLocaleString()}{stat.suffix}
              </div>
              <div className="text-sm md:text-base text-primary-foreground/80">
                {t(stat.labelEn, stat.labelAr)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
