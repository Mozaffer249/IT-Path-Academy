import { useState } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/lib/language-context";
import { certificationProviders } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Award, BookOpen, ArrowRight, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function Certifications() {
  const { t, isRTL } = useLanguage();
  const [activeProvider, setActiveProvider] = useState(certificationProviders[0].id);

  return (
    <main className="py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Award className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{t("Professional Certifications", "الشهادات الاحترافية")}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t("Prepare for industry-leading certifications with our comprehensive training programs designed to help you pass your exams and advance your career", "استعد للشهادات الرائدة في الصناعة من خلال برامجنا التدريبية الشاملة المصممة لمساعدتك على اجتياز امتحاناتك وتطوير مسارك المهني")}
          </p>
        </motion.div>

        <div className="hidden md:block mb-8">
          <Tabs value={activeProvider} onValueChange={setActiveProvider}>
            <TabsList className="flex-wrap h-auto gap-2 bg-transparent p-0">
              {certificationProviders.map((provider) => (
                <TabsTrigger key={provider.id} value={provider.id} className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" data-testid={`tab-cert-${provider.id}`}>
                  {provider.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="md:hidden mb-8">
          <Select value={activeProvider} onValueChange={setActiveProvider}>
            <SelectTrigger data-testid="select-cert-provider">
              <SelectValue placeholder={t("Select Provider", "اختر المزود")} />
            </SelectTrigger>
            <SelectContent>
              {certificationProviders.map((provider) => (
                <SelectItem key={provider.id} value={provider.id}>{provider.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} key={activeProvider}>
          {certificationProviders.filter((p) => p.id === activeProvider).map((provider) => (
            <div key={provider.id}>
              <Card className="p-8 mb-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                    <Award className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{provider.name}</h2>
                    <p className="text-muted-foreground">{t(`${provider.courses.length} certification tracks available`, `${provider.courses.length} مسارات شهادات متاحة`)}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {provider.courses.map((course, index) => (
                    <Card key={index} className="p-6 bg-muted/30">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 flex-shrink-0">
                          <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold mb-1 line-clamp-2">{t(course.nameEn, course.nameAr)}</h3>
                          {course.examCode && <Badge variant="outline" className="text-xs">{course.examCode}</Badge>}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
          <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/5 to-primary/10 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">{t("Ready to Get Certified?", "مستعد للحصول على الشهادة؟")}</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              {t("Contact us to learn about our exam preparation programs and start your certification journey today.", "تواصل معنا للتعرف على برامج التحضير للامتحانات وابدأ رحلة شهادتك اليوم.")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/courses">
                <Button size="lg" className="gap-2" data-testid="button-browse-cert-courses">
                  {t("Browse Courses", "تصفح الدورات")}
                  {isRTL ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" data-testid="button-cert-contact">{t("Contact Us", "تواصل معنا")}</Button>
              </Link>
            </div>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}
