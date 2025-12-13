import { useParams, Link } from "wouter";
import { useLanguage } from "@/lib/language-context";
import { sampleCourses, courseCategories } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Clock,
  BarChart3,
  Award,
  FlaskConical,
  Users,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  MessageCircle,
} from "lucide-react";
import { motion } from "framer-motion";

export default function CourseDetail() {
  const { id } = useParams();
  const { t, isRTL } = useLanguage();

  const course = sampleCourses.find((c) => c.id === id);

  if (!course) {
    return (
      <main className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-bold mb-4">
            {t("Course Not Found", "لم يتم العثور على الدورة")}
          </h1>
          <Link href="/courses">
            <Button>{t("Back to Courses", "العودة للدورات")}</Button>
          </Link>
        </div>
      </main>
    );
  }

  const category = courseCategories.find((c) => c.id === course.category);
  
  const levelLabels: Record<string, { en: string; ar: string }> = {
    beginner: { en: "Beginner", ar: "مبتدئ" },
    intermediate: { en: "Intermediate", ar: "متوسط" },
    advanced: { en: "Advanced", ar: "متقدم" },
  };

  const highlights = [
    { en: "Expert-led instruction", ar: "تدريب بقيادة خبراء" },
    { en: "Hands-on practical labs", ar: "مختبرات عملية تطبيقية" },
    { en: "Real-world projects", ar: "مشاريع واقعية" },
    { en: "Certification preparation", ar: "التحضير للشهادات" },
    { en: "Post-course support", ar: "دعم ما بعد الدورة" },
    { en: "Career guidance", ar: "إرشاد مهني" },
  ];

  return (
    <main className="py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 text-sm text-muted-foreground mb-6 flex-wrap"
        >
          <Link href="/" className="hover:text-foreground transition-colors">
            {t("Home", "الرئيسية")}
          </Link>
          {isRTL ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          <Link href="/courses" className="hover:text-foreground transition-colors">
            {t("Courses", "الدورات")}
          </Link>
          {isRTL ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          <span className="text-foreground">{t(course.titleEn, course.titleAr)}</span>
        </motion.nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="mb-6">
              <div className="flex flex-wrap gap-2 mb-4">
                {category && (
                  <Badge variant="secondary">
                    {t(category.nameEn, category.nameAr)}
                  </Badge>
                )}
                {course.certification && (
                  <Badge variant="outline">{course.certification}</Badge>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                {t(course.titleEn, course.titleAr)}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t(course.descriptionEn, course.descriptionAr)}
              </p>
            </div>

            <Card className="p-6 mb-8">
              <h2 className="text-xl font-semibold mb-4">
                {t("What You Will Learn", "ما ستتعلمه")}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {highlights.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      {t(item.en, item.ar)}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">
                {t("Course Overview", "نظرة عامة على الدورة")}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {t(
                  `This comprehensive ${course.duration} course is designed for ${levelLabels[course.level]?.en.toLowerCase() || course.level} learners who want to master the essential skills and knowledge required for the ${course.certification || "professional"} certification. Through hands-on labs and real-world scenarios, you'll gain practical experience that prepares you for both the certification exam and real-world challenges.`,
                  `هذه الدورة الشاملة التي تستمر ${course.duration} مصممة للمتعلمين على مستوى ${levelLabels[course.level]?.ar || course.level} الذين يريدون إتقان المهارات والمعرفة الأساسية المطلوبة للحصول على شهادة ${course.certification || "احترافية"}. من خلال المختبرات العملية والسيناريوهات الواقعية، ستكتسب خبرة عملية تعدك لكل من امتحان الشهادة والتحديات الحقيقية.`
                )}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {t(
                  "Our expert instructors bring years of industry experience to the classroom, providing insights and best practices that go beyond textbook learning. You'll have access to our state-of-the-art lab environment where you can practice and experiment with real technologies.",
                  "يجلب مدربونا الخبراء سنوات من الخبرة الصناعية إلى الفصل الدراسي، مقدمين رؤى وأفضل الممارسات التي تتجاوز التعلم من الكتب. ستتمكن من الوصول إلى بيئة المختبر الحديثة لدينا حيث يمكنك الممارسة والتجربة مع التقنيات الحقيقية."
                )}
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-6 sticky top-24">
              <div className="space-y-4">
                {course.price && (
                  <div className="text-center pb-4 border-b">
                    <div className="text-3xl font-bold" dir="ltr">
                      {course.price.toLocaleString()} SAR
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {t("Full course price", "سعر الدورة الكامل")}
                    </p>
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">{t("Duration", "المدة")}</div>
                      <div className="text-sm text-muted-foreground">{course.duration}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <BarChart3 className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">{t("Level", "المستوى")}</div>
                      <div className="text-sm text-muted-foreground">
                        {t(levelLabels[course.level]?.en || course.level, levelLabels[course.level]?.ar || course.level)}
                      </div>
                    </div>
                  </div>
                  {course.certification && (
                    <div className="flex items-center gap-3">
                      <Award className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{t("Certification", "الشهادة")}</div>
                        <div className="text-sm text-muted-foreground">{course.certification}</div>
                      </div>
                    </div>
                  )}
                  {course.hasLabs && (
                    <div className="flex items-center gap-3">
                      <FlaskConical className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{t("Labs", "المختبرات")}</div>
                        <div className="text-sm text-muted-foreground">
                          {t("Hands-on practical labs included", "مختبرات عملية مشمولة")}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <Separator />

                <div className="space-y-3">
                  <Link href="/contact">
                    <Button className="w-full gap-2" size="lg" data-testid="button-register-course">
                      {t("Register Now", "سجل الآن")}
                      {isRTL ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button variant="outline" className="w-full gap-2" data-testid="button-inquire-course">
                      <MessageCircle className="h-4 w-4" />
                      {t("Inquire About This Course", "استفسر عن هذه الدورة")}
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
