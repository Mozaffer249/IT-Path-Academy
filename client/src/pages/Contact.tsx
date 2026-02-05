import { useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast({ title: t("Error", "خطأ"), description: t("Please fill all required fields", "يرجى ملء جميع الحقول المطلوبة"), variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error("Failed to submit");
      setSubmitted(true);
      toast({
        title: t("Message Sent!", "تم إرسال الرسالة!"),
        description: t("We will get back to you within 24 hours.", "سنتواصل معك خلال 24 ساعة."),
      });
    } catch (error) {
      toast({ title: t("Error", "خطأ"), description: t("Failed to send message. Please try again.", "فشل في إرسال الرسالة. حاول مرة أخرى."), variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const subjects = [
    { value: "course-inquiry", labelEn: "Course Inquiry", labelAr: "استفسار عن دورة" },
    { value: "corporate-training", labelEn: "Corporate Training", labelAr: "تدريب مؤسسي" },
    { value: "certification", labelEn: "Certification Info", labelAr: "معلومات الشهادات" },
    { value: "general", labelEn: "General Inquiry", labelAr: "استفسار عام" },
  ];

  const contactInfo = [
    // { icon: MapPin, labelEn: "Address", labelAr: "العنوان", valueEn: "King Fahd Road, Riyadh, Saudi Arabia", valueAr: "طريق الملك فهد، الرياض، المملكة العربية السعودية" },
    { icon: Phone, labelEn: "Phone", labelAr: "الهاتف", valueEn: "+966 11 234 5678", valueAr: "+966 11 234 5678", dir: "ltr" },
    { icon: Mail, labelEn: "Email", labelAr: "البريد الإلكتروني", valueEn: "info@techproacademy.com", valueAr: "info@techproacademy.com", dir: "ltr" },
    { icon: Clock, labelEn: "Working Hours", labelAr: "ساعات العمل", valueEn: "Sun - Thu: 8:00 AM - 6:00 PM", valueAr: "الأحد - الخميس: 8:00 ص - 6:00 م" },
  ];

  return (
    <main className="py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{t("Contact Us", "تواصل معنا")}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t("Have questions? We're here to help. Reach out to us and we'll respond as soon as possible.", "لديك أسئلة؟ نحن هنا للمساعدة. تواصل معنا وسنرد في أقرب وقت ممكن.")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <Card className="p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="flex justify-center mb-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                      <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold mb-2">{t("Thank You!", "شكراً لك!")}</h2>
                  <p className="text-muted-foreground mb-6">{t("Your message has been received. We'll contact you soon.", "تم استلام رسالتك. سنتواصل معك قريباً.")}</p>
                  <Button onClick={() => { setSubmitted(false); setFormData({ name: "", email: "", phone: "", subject: "", message: "" }); }}>{t("Send Another Message", "إرسال رسالة أخرى")}</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="text-xl font-semibold mb-4">{t("Send us a Message", "أرسل لنا رسالة")}</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">{t("Full Name", "الاسم الكامل")} *</Label>
                      <Input id="name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder={t("Your name", "اسمك")} data-testid="input-contact-name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">{t("Email", "البريد الإلكتروني")} *</Label>
                      <Input id="email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder={t("your@email.com", "your@email.com")} dir="ltr" data-testid="input-contact-email" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">{t("Phone", "الهاتف")}</Label>
                      <Input id="phone" type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+966 5XX XXX XXXX" dir="ltr" data-testid="input-contact-phone" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">{t("Subject", "الموضوع")} *</Label>
                      <Select value={formData.subject} onValueChange={(value) => setFormData({ ...formData, subject: value })} required>
                        <SelectTrigger id="subject" data-testid="select-contact-subject"><SelectValue placeholder={t("Select subject", "اختر الموضوع")} /></SelectTrigger>
                        <SelectContent>
                          {subjects.map((subject) => (
                            <SelectItem key={subject.value} value={subject.value}>{t(subject.labelEn, subject.labelAr)}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">{t("Message", "الرسالة")} *</Label>
                    <Textarea id="message" required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder={t("How can we help you?", "كيف يمكننا مساعدتك؟")} rows={5} data-testid="input-contact-message" />
                  </div>
                  <Button type="submit" className="w-full gap-2" disabled={isSubmitting} data-testid="button-contact-submit">
                    {isSubmitting ? t("Sending...", "جاري الإرسال...") : (<><Send className="h-4 w-4" />{t("Send Message", "إرسال الرسالة")}</>)}
                  </Button>
                </form>
              )}
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="space-y-6">
            <Card className="p-8">
              <h2 className="text-xl font-semibold mb-6">{t("Contact Information", "معلومات الاتصال")}</h2>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                      <info.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium mb-1">{t(info.labelEn, info.labelAr)}</div>
                      <div className="text-muted-foreground" dir={info.dir}>{t(info.valueEn, info.valueAr)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
            {/* <Card className="p-0 overflow-hidden h-64 lg:h-80">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.6898279374!2d46.6752!3d24.7136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQyJzQ5LjAiTiA0NsKwNDAnMzAuNyJF!5e0!3m2!1sen!2ssa!4v1234567890" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="TechPro Academy Location" />
            </Card> */}
          </motion.div>
        </div>
      </div>
    </main>
  );
}
