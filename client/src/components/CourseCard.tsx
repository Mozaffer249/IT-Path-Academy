import { Link } from "wouter";
import { useLanguage } from "@/lib/language-context";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, BarChart3, Award, FlaskConical, ArrowRight, ArrowLeft } from "lucide-react";

interface CourseCardProps {
  id: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  category: string;
  duration: string;
  level: string;
  certification?: string | null;
  hasLabs?: boolean;
  price?: number | null;
}

export function CourseCard({
  id,
  titleEn,
  titleAr,
  descriptionEn,
  descriptionAr,
  category,
  duration,
  level,
  certification,
  hasLabs,
  price,
}: CourseCardProps) {
  const { t, isRTL } = useLanguage();

  const levelLabels: Record<string, { en: string; ar: string }> = {
    beginner: { en: "Beginner", ar: "مبتدئ" },
    intermediate: { en: "Intermediate", ar: "متوسط" },
    advanced: { en: "Advanced", ar: "متقدم" },
  };

  const categoryLabels: Record<string, { en: string; ar: string }> = {
    networking: { en: "Networking", ar: "الشبكات" },
    cybersecurity: { en: "Cybersecurity", ar: "الأمن السيبراني" },
    databases: { en: "Databases", ar: "قواعد البيانات" },
    cloud: { en: "Cloud Computing", ar: "الحوسبة السحابية" },
    programming: { en: "Programming", ar: "البرمجة" },
    "it-support": { en: "IT Support", ar: "الدعم الفني" },
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden group" data-testid={`card-course-${id}`}>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <Badge variant="secondary" className="text-xs">
            {t(categoryLabels[category]?.en || category, categoryLabels[category]?.ar || category)}
          </Badge>
          {certification && (
            <Badge variant="outline" className="text-xs">
              {certification}
            </Badge>
          )}
        </div>

        <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {t(titleEn, titleAr)}
        </h3>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
          {t(descriptionEn, descriptionAr)}
        </p>

        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4 flex-shrink-0 text-primary" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <BarChart3 className="h-4 w-4 flex-shrink-0 text-primary" />
            <span>{t(levelLabels[level]?.en || level, levelLabels[level]?.ar || level)}</span>
          </div>
          {hasLabs && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <FlaskConical className="h-4 w-4 flex-shrink-0 text-primary" />
              <span>{t("Practical Labs", "مختبرات عملية")}</span>
            </div>
          )}
          {certification && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Award className="h-4 w-4 flex-shrink-0 text-primary" />
              <span>{t("Certification", "شهادة")}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 pt-4 border-t">
          {price && (
            <div className="font-semibold text-lg">
              <span dir="ltr">{price.toLocaleString()} SAR</span>
            </div>
          )}
          <Link href={`/courses/${id}`} className={price ? "" : "w-full"}>
            <Button className={`gap-2 ${!price ? "w-full" : ""}`} data-testid={`button-course-${id}`}>
              {t("View Details", "عرض التفاصيل")}
              {isRTL ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
