import { useLanguage } from "@/lib/language-context";
import { Card } from "@/components/ui/card";
import { Target, Eye, Heart, Lightbulb, Users, Award, Rocket } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const { t } = useLanguage();

  const values = [
    { icon: Award, titleEn: "Excellence", titleAr: "التميز", descEn: "Striving for the highest standards in all we do", descAr: "السعي لأعلى المعايير في كل ما نقوم به" },
    { icon: Lightbulb, titleEn: "Innovation", titleAr: "الابتكار", descEn: "Embracing new technologies and teaching methods", descAr: "تبني التقنيات الجديدة وأساليب التدريس" },
    { icon: Users, titleEn: "Collaboration", titleAr: "التعاون", descEn: "Working together to achieve shared goals", descAr: "العمل معاً لتحقيق الأهداف المشتركة" },
    { icon: Heart, titleEn: "Integrity", titleAr: "النزاهة", descEn: "Acting with honesty and transparency", descAr: "التصرف بأمانة وشفافية" },
  ];

  const goals = [
    { en: "Develop highly skilled IT professionals ready for the global market", ar: "تطوير محترفي تقنية معلومات مؤهلين تأهيلاً عالياً وجاهزين للسوق العالمي" },
    { en: "Bridge the gap between academic knowledge and industry requirements", ar: "سد الفجوة بين المعرفة الأكاديمية ومتطلبات الصناعة" },
    { en: "Provide accessible, high-quality training to all learners", ar: "توفير تدريب عالي الجودة ومتاح لجميع المتعلمين" },
    { en: "Foster a culture of continuous learning and professional growth", ar: "تعزيز ثقافة التعلم المستمر والنمو المهني" },
  ];

  return (
    <main className="py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{t("About Us", "من نحن")}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t("Empowering IT professionals with the skills and certifications they need to succeed in the digital age", "تمكين محترفي تقنية المعلومات بالمهارات والشهادات التي يحتاجونها للنجاح في العصر الرقمي")}
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <Card className="p-8 mb-12">
            <h2 className="text-2xl font-bold mb-4">{t("Who We Are", "من نحن")}</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {t("We are a specialized training center dedicated to delivering comprehensive IT programs across all skill levels. From beginners taking their first steps into technology to seasoned professionals seeking advanced certifications, we provide expert-led training, cutting-edge curriculum, and an interactive learning experience.", "نحن مركز تدريب متخصص ملتزم بتقديم برامج تقنية معلومات شاملة لجميع مستويات المهارة. من المبتدئين الذين يتخذون خطواتهم الأولى في التقنية إلى المحترفين المتمرسين الذين يسعون للحصول على شهادات متقدمة، نقدم تدريباً بقيادة خبراء ومناهج متطورة وتجربة تعليمية تفاعلية.")}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {t("Our certified trainers bring real-world experience to every classroom, ensuring that our students gain practical skills that translate directly to career success.", "يجلب مدربونا المعتمدون خبرة حقيقية إلى كل فصل دراسي، مما يضمن اكتساب طلابنا مهارات عملية تترجم مباشرة إلى نجاح مهني.")}
            </p>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <Card className="p-8 h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">{t("Our Vision", "رؤيتنا")}</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {t("To be the leading IT training institution in the region, recognized for producing highly skilled professionals who drive digital transformation and innovation across industries.", "أن نكون المؤسسة التدريبية الرائدة في تقنية المعلومات في المنطقة، والمعروفة بإنتاج محترفين ذوي مهارات عالية يقودون التحول الرقمي والابتكار عبر الصناعات.")}
              </p>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
            <Card className="p-8 h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">{t("Our Mission", "مهمتنا")}</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {t("To empower individuals and organizations with world-class IT training, practical skills, and internationally recognized certifications that open doors to career advancement and business success.", "تمكين الأفراد والمؤسسات من خلال تدريب تقنية معلومات عالمي المستوى ومهارات عملية وشهادات معترف بها دولياً تفتح أبواب التقدم الوظيفي ونجاح الأعمال.")}
              </p>
            </Card>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">{t("Our Core Values", "قيمنا الأساسية")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mx-auto mb-4">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{t(value.titleEn, value.titleAr)}</h3>
                <p className="text-sm text-muted-foreground">{t(value.descEn, value.descAr)}</p>
              </Card>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}>
          <Card className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Rocket className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">{t("Our Goals", "أهدافنا")}</h2>
            </div>
            <ul className="space-y-4">
              {goals.map((goal, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 flex-shrink-0 mt-0.5">
                    <span className="text-xs font-semibold text-primary">{index + 1}</span>
                  </div>
                  <span className="text-muted-foreground">{t(goal.en, goal.ar)}</span>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}
