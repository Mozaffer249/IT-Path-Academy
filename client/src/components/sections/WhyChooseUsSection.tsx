import { useLanguage } from "@/lib/language-context";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Award, Users, HeadphonesIcon, Laptop, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export function WhyChooseUsSection() {
  const { t } = useLanguage();

  const reasons = [
    {
      icon: Award,
      titleEn: "Accredited Training Programs",
      titleAr: "برامج تدريبية معتمدة",
      descEn: "Industry-recognized certifications from leading technology vendors",
      descAr: "شهادات معترف بها في الصناعة من كبار مزودي التقنية"
    },
    {
      icon: Users,
      titleEn: "Professional & Experienced Trainers",
      titleAr: "مدربون محترفون وذوو خبرة",
      descEn: "Learn from experts with real-world industry experience",
      descAr: "تعلم من خبراء لديهم خبرة صناعية حقيقية"
    },
    {
      icon: HeadphonesIcon,
      titleEn: "Continuous Support After Course",
      titleAr: "دعم مستمر بعد انتهاء الدورة",
      descEn: "Ongoing assistance and resources even after completion",
      descAr: "مساعدة وموارد مستمرة حتى بعد الانتهاء"
    },
    {
      icon: Laptop,
      titleEn: "Practical Training for Job Market",
      titleAr: "تدريب عملي يواكب سوق العمل",
      descEn: "Hands-on labs and projects aligned with industry needs",
      descAr: "مختبرات عملية ومشاريع متوافقة مع احتياجات الصناعة"
    },
    {
      icon: Calendar,
      titleEn: "Flexible Training Plans",
      titleAr: "خطط تدريب مرنة",
      descEn: "In-person and remote options to fit your schedule",
      descAr: "خيارات حضوري وعن بُعد لتناسب جدولك"
    }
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
            {t("Why Choose Us?", "لماذا تختارنا؟")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t(
              "Discover why thousands of professionals trust us for their IT training needs",
              "اكتشف لماذا يثق بنا آلاف المحترفين لتلبية احتياجاتهم التدريبية في تقنية المعلومات"
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                    <reason.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">
                      {t(reason.titleEn, reason.titleAr)}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {t(reason.descEn, reason.descAr)}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
