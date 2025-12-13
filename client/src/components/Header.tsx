import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useLanguage } from "@/lib/language-context";
import { useTheme } from "@/lib/theme-context";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, Moon, Sun, Globe, GraduationCap, ChevronDown } from "lucide-react";

export function Header() {
  const { language, setLanguage, t, isRTL } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", labelEn: "Home", labelAr: "الرئيسية" },
    { href: "/courses", labelEn: "Courses", labelAr: "الدورات" },
    { href: "/services", labelEn: "Services", labelAr: "الخدمات" },
    { href: "/certifications", labelEn: "Certifications", labelAr: "الشهادات" },
    { href: "/overseas", labelEn: "Overseas Training", labelAr: "التدريب الدولي" },
    { href: "/about", labelEn: "About Us", labelAr: "من نحن" },
    { href: "/contact", labelEn: "Contact", labelAr: "تواصل معنا" },
  ];

  const isActive = (href: string) => location === href;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2" data-testid="link-logo">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-foreground">
                {t("TechPro Academy", "أكاديمية تكنو برو")}
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex lg:items-center lg:gap-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={isActive(item.href) ? "secondary" : "ghost"}
                  size="sm"
                  data-testid={`link-nav-${item.href.replace("/", "") || "home"}`}
                >
                  {t(item.labelEn, item.labelAr)}
                </Button>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="button-language-toggle">
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align={isRTL ? "start" : "end"}>
                <DropdownMenuItem
                  onClick={() => setLanguage("en")}
                  className={language === "en" ? "bg-accent" : ""}
                  data-testid="button-language-en"
                >
                  <span className="mr-2">🇬🇧</span> English
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setLanguage("ar")}
                  className={language === "ar" ? "bg-accent" : ""}
                  data-testid="button-language-ar"
                >
                  <span className="mr-2">🇸🇦</span> العربية
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>

            <Link href="/contact" className="hidden sm:block">
              <Button data-testid="button-header-contact">
                {t("Contact Us", "تواصل معنا")}
              </Button>
            </Link>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side={isRTL ? "right" : "left"} className="w-80">
                <div className="flex flex-col gap-4 pt-8">
                  <div className="flex items-center gap-2 pb-4 border-b">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary">
                      <GraduationCap className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <span className="text-lg font-bold">
                      {t("TechPro Academy", "أكاديمية تكنو برو")}
                    </span>
                  </div>
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                    >
                      <Button
                        variant={isActive(item.href) ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        data-testid={`link-mobile-${item.href.replace("/", "") || "home"}`}
                      >
                        {t(item.labelEn, item.labelAr)}
                      </Button>
                    </Link>
                  ))}
                  <div className="pt-4 border-t">
                    <Link href="/contact" onClick={() => setMobileOpen(false)}>
                      <Button className="w-full" data-testid="button-mobile-contact">
                        {t("Contact Us", "تواصل معنا")}
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
