import { useLanguage } from "@/lib/language-context";
import { Card } from "@/components/ui/card";
import { GraduationCap, Users, Award, Clock } from "lucide-react";
import { motion } from "framer-motion";

export function AboutSection() {
  const { t, isRTL } = useLanguage();

  const features = [
    {
      icon: GraduationCap,
      titleEn: "Expert Instructors",
      titleAr: "مدربون خبراء",
      descEn: "Certified professionals with industry experience",
      descAr: "محترفون معتمدون ذوو خبرة صناعية"
    },
    {
      icon: Users,
      titleEn: "Interactive Learning",
      titleAr: "تعلم تفاعلي",
      descEn: "Hands-on labs and real-world projects",
      descAr: "مختبرات عملية ومشاريع واقعية"
    },
    {
      icon: Award,
      titleEn: "Recognized Certifications",
      titleAr: "شهادات معترف بها",
      descEn: "International certifications that employers trust",
      descAr: "شهادات دولية يثق بها أصحاب العمل"
    },
    {
      icon: Clock,
      titleEn: "Flexible Schedule",
      titleAr: "جدول مرن",
      descEn: "In-person and remote training options",
      descAr: "خيارات التدريب الحضوري وعن بُعد"
    }
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t("About The Center", "عن المركز")}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {t(
                "We are a specialized training center offering IT programs at various levels, from beginners to professionals, through certified trainers, modern training content, and an interactive learning experience.",
                "نحن مركز تدريب متخصص في تقديم برامج تقنية المعلومات بمستويات مختلفة، من المبتدئين وحتى المحترفين، من خلال مدربين معتمدين ومحتوى تدريبي حديث وتجربة تعليمية تفاعلية."
              )}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {t(
                "Our mission is to bridge the gap between academic knowledge and industry requirements, empowering individuals and organizations with the skills they need to succeed in the digital age.",
                "مهمتنا هي سد الفجوة بين المعرفة الأكاديمية ومتطلبات الصناعة، وتمكين الأفراد والمؤسسات بالمهارات التي يحتاجونها للنجاح في العصر الرقمي."
              )}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {features.map((feature, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">
                    {t(feature.titleEn, feature.titleAr)}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  {t(feature.descEn, feature.descAr)}
                </p>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
