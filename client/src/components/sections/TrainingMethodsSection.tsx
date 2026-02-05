import { useLanguage } from "@/lib/language-context";
import { Card } from "@/components/ui/card";
import { Video, BookOpen, Layers } from "lucide-react";
import { motion } from "framer-motion";

export function TrainingMethodsSection() {
  const { t } = useLanguage();

  const methods = [
    {
      icon: Video,
      titleEn: "Remote (Live)",
      titleAr: "دورات عن بُعد (مباشرة)",
      descEn: "Interactive sessions with specialized trainers, including explanation, application, and Q&A.",
      descAr: "جلسات تفاعلية مع مدربين مختصين، تشمل الشرح، التطبيق، والإجابة على الاستفسارات."
    },
    {
      icon: BookOpen,
      titleEn: "Flexible with Trainer Support",
      titleAr: "دورات مرنة بدعم المدربين",
      descEn: "Training content available anytime, with continuous communication and trainer support throughout the course.",
      descAr: "محتوى تدريبي متاح في أي وقت، مع تواصل مستمر ودعم من المدربين طوال فترة الدورة."
    },
    {
      icon: Layers,
      titleEn: "Blended (Live + Flexible)",
      titleAr: "دورات مدمجة (مباشر + مرن)",
      descEn: "A training experience combining live sessions and flexible content, with ongoing follow-up and trainer support.",
      descAr: "تجربة تدريبية تجمع بين الجلسات المباشرة والمحتوى المرن، مع متابعة ودعم مستمر من المدربين."
    }
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t("Training Methods", "طرق التدريب")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t(
              "Choose the training method that suits your schedule and learning style",
              "اختر طريقة التدريب التي تناسب جدولك وأسلوب تعلمك"
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {methods.map((method, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-shadow">
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <method.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3">
                    {t(method.titleEn, method.titleAr)}
                  </h3>
                  <p className="text-muted-foreground">
                    {t(method.descEn, method.descAr)}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
