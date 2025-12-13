import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "@/lib/language-context";
import { CourseCard } from "@/components/CourseCard";
import { courseCategories, sampleCourses } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, Filter, X, SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { motion } from "framer-motion";

export default function Courses() {
  const { t, isRTL } = useLanguage();
  const [location] = useLocation();
  const searchParams = new URLSearchParams(location.split("?")[1] || "");
  const initialCategory = searchParams.get("category") || "";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const levels = [
    { id: "beginner", labelEn: "Beginner", labelAr: "مبتدئ" },
    { id: "intermediate", labelEn: "Intermediate", labelAr: "متوسط" },
    { id: "advanced", labelEn: "Advanced", labelAr: "متقدم" },
  ];

  const filteredCourses = useMemo(() => {
    return sampleCourses.filter((course) => {
      const matchesSearch =
        searchQuery === "" ||
        course.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.titleAr.includes(searchQuery) ||
        course.descriptionEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.descriptionAr.includes(searchQuery);

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(course.category);

      const matchesLevel =
        selectedLevels.length === 0 || selectedLevels.includes(course.level);

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [searchQuery, selectedCategories, selectedLevels]);

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((c) => c !== categoryId)
        : [...prev, categoryId]
    );
  };

  const toggleLevel = (levelId: string) => {
    setSelectedLevels((prev) =>
      prev.includes(levelId)
        ? prev.filter((l) => l !== levelId)
        : [...prev, levelId]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedLevels([]);
  };

  const hasActiveFilters = searchQuery || selectedCategories.length > 0 || selectedLevels.length > 0;

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-3">{t("Categories", "التصنيفات")}</h3>
        <div className="space-y-2">
          {courseCategories.map((category) => (
            <div key={category.id} className="flex items-center gap-2">
              <Checkbox
                id={`category-${category.id}`}
                checked={selectedCategories.includes(category.id)}
                onCheckedChange={() => toggleCategory(category.id)}
                data-testid={`checkbox-category-${category.id}`}
              />
              <Label
                htmlFor={`category-${category.id}`}
                className="text-sm cursor-pointer"
              >
                {t(category.nameEn, category.nameAr)}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">{t("Level", "المستوى")}</h3>
        <div className="space-y-2">
          {levels.map((level) => (
            <div key={level.id} className="flex items-center gap-2">
              <Checkbox
                id={`level-${level.id}`}
                checked={selectedLevels.includes(level.id)}
                onCheckedChange={() => toggleLevel(level.id)}
                data-testid={`checkbox-level-${level.id}`}
              />
              <Label
                htmlFor={`level-${level.id}`}
                className="text-sm cursor-pointer"
              >
                {t(level.labelEn, level.labelAr)}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <Button
          variant="outline"
          size="sm"
          onClick={clearFilters}
          className="w-full gap-2"
          data-testid="button-clear-filters"
        >
          <X className="h-4 w-4" />
          {t("Clear All Filters", "مسح جميع الفلاتر")}
        </Button>
      )}
    </div>
  );

  return (
    <main className="py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            {t("Training Courses", "الدورات التدريبية")}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            {t(
              "Explore our comprehensive range of IT training courses designed to advance your career",
              "استكشف مجموعتنا الشاملة من دورات تدريب تقنية المعلومات المصممة لتطوير مسارك المهني"
            )}
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <Card className="p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="h-5 w-5" />
                <h2 className="font-semibold">{t("Filters", "الفلاتر")}</h2>
              </div>
              <FilterContent />
            </Card>
          </aside>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder={t("Search courses...", "البحث عن دورات...")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 rtl:pl-3 rtl:pr-10"
                  data-testid="input-search-courses"
                />
              </div>

              <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                <SheetTrigger asChild className="lg:hidden">
                  <Button variant="outline" className="gap-2" data-testid="button-mobile-filters">
                    <SlidersHorizontal className="h-4 w-4" />
                    {t("Filters", "الفلاتر")}
                    {hasActiveFilters && (
                      <Badge variant="secondary" className="ml-1">
                        {selectedCategories.length + selectedLevels.length}
                      </Badge>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side={isRTL ? "right" : "left"}>
                  <SheetHeader>
                    <SheetTitle>{t("Filters", "الفلاتر")}</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <FilterContent />
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedCategories.map((catId) => {
                  const cat = courseCategories.find((c) => c.id === catId);
                  return (
                    <Badge
                      key={catId}
                      variant="secondary"
                      className="gap-1 cursor-pointer"
                      onClick={() => toggleCategory(catId)}
                    >
                      {cat ? t(cat.nameEn, cat.nameAr) : catId}
                      <X className="h-3 w-3" />
                    </Badge>
                  );
                })}
                {selectedLevels.map((levelId) => {
                  const level = levels.find((l) => l.id === levelId);
                  return (
                    <Badge
                      key={levelId}
                      variant="secondary"
                      className="gap-1 cursor-pointer"
                      onClick={() => toggleLevel(levelId)}
                    >
                      {level ? t(level.labelEn, level.labelAr) : levelId}
                      <X className="h-3 w-3" />
                    </Badge>
                  );
                })}
              </div>
            )}

            <div className="mb-4 text-sm text-muted-foreground">
              {t(
                `Showing ${filteredCourses.length} courses`,
                `عرض ${filteredCourses.length} دورات`
              )}
            </div>

            {filteredCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCourses.map((course, index) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <CourseCard {...course} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <div className="text-muted-foreground mb-4">
                  <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-semibold mb-2">
                    {t("No courses found", "لم يتم العثور على دورات")}
                  </h3>
                  <p>
                    {t(
                      "Try adjusting your search or filters to find what you're looking for",
                      "جرب تعديل البحث أو الفلاتر للعثور على ما تبحث عنه"
                    )}
                  </p>
                </div>
                <Button onClick={clearFilters} variant="outline" data-testid="button-clear-search">
                  {t("Clear Filters", "مسح الفلاتر")}
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
