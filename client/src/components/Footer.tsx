import { Link } from "wouter";
import { useLanguage } from "@/lib/language-context";
import { GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  const { t, isRTL } = useLanguage();

  const quickLinks = [
    { href: "/courses", labelEn: "Courses", labelAr: "الدورات" },
    { href: "/certifications", labelEn: "Certifications", labelAr: "الشهادات" },
    { href: "/services", labelEn: "Services", labelAr: "الخدمات" },
    { href: "/overseas", labelEn: "Overseas Training", labelAr: "التدريب الدولي" },
  ];

  const companyLinks = [
    { href: "/about", labelEn: "About Us", labelAr: "من نحن" },
    { href: "/contact", labelEn: "Contact", labelAr: "تواصل معنا" },
  ];

  return (
    <footer className="bg-card border-t">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2" data-testid="link-footer-logo">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">
                {t("TechPro Academy", "أكاديمية تكنو برو")}
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t(
                "Your gateway to professional IT training and internationally recognized certifications.",
                "بوابتك للتدريب الاحترافي في تقنية المعلومات والشهادات المعترف بها دولياً."
              )}
            </p>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" data-testid="button-social-facebook">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-social-twitter">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-social-linkedin">
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-social-instagram">
                <Instagram className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("Quick Links", "روابط سريعة")}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    data-testid={`link-footer-${link.href.replace("/", "")}`}
                  >
                    {t(link.labelEn, link.labelAr)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("Company", "الشركة")}</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    data-testid={`link-footer-${link.href.replace("/", "")}`}
                  >
                    {t(link.labelEn, link.labelAr)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("Contact Info", "معلومات الاتصال")}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>
                  {t(
                    "King Fahd Road, Riyadh, Saudi Arabia",
                    "طريق الملك فهد، الرياض، المملكة العربية السعودية"
                  )}
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span dir="ltr">+966 11 234 5678</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span dir="ltr">info@techproacademy.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              {t(
                "© 2024 TechPro Academy. All rights reserved.",
                "© 2024 أكاديمية تكنو برو. جميع الحقوق محفوظة."
              )}
            </p>
            <div className="flex items-center gap-4 flex-wrap justify-center">
              <span className="text-xs text-muted-foreground">
                {t("Certified Partner:", "شريك معتمد:")}
              </span>
              <div className="flex items-center gap-3 opacity-60">
                <span className="text-xs font-semibold">Cisco</span>
                <span className="text-xs font-semibold">Microsoft</span>
                <span className="text-xs font-semibold">AWS</span>
                <span className="text-xs font-semibold">CompTIA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
