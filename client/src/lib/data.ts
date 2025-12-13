import type { CourseCategory, CertificationProvider, OverseasProgram, Service, Testimonial } from "@shared/schema";

export const courseCategories: CourseCategory[] = [
  {
    id: "networking",
    nameEn: "Networking",
    nameAr: "الشبكات",
    icon: "Network",
    descriptionEn: "Master networking fundamentals, routing, switching, and enterprise network design",
    descriptionAr: "إتقان أساسيات الشبكات والتوجيه والتبديل وتصميم شبكات المؤسسات"
  },
  {
    id: "cybersecurity",
    nameEn: "Cybersecurity",
    nameAr: "الأمن السيبراني",
    icon: "Shield",
    descriptionEn: "Learn ethical hacking, penetration testing, and security architecture",
    descriptionAr: "تعلم الاختراق الأخلاقي واختبار الاختراق وهندسة الأمان"
  },
  {
    id: "databases",
    nameEn: "Databases",
    nameAr: "قواعد البيانات",
    icon: "Database",
    descriptionEn: "SQL Server, Oracle, PostgreSQL administration and development",
    descriptionAr: "إدارة وتطوير SQL Server و Oracle و PostgreSQL"
  },
  {
    id: "cloud",
    nameEn: "Cloud Computing",
    nameAr: "الحوسبة السحابية",
    icon: "Cloud",
    descriptionEn: "AWS, Azure, and Google Cloud platform certifications and skills",
    descriptionAr: "شهادات ومهارات منصات AWS و Azure و Google Cloud"
  },
  {
    id: "programming",
    nameEn: "Programming & Development",
    nameAr: "البرمجة والتطوير",
    icon: "Code",
    descriptionEn: "Full-stack development, mobile apps, and software engineering",
    descriptionAr: "تطوير الويب الكامل وتطبيقات الجوال وهندسة البرمجيات"
  },
  {
    id: "it-support",
    nameEn: "IT Support",
    nameAr: "الدعم الفني",
    icon: "Headphones",
    descriptionEn: "Technical support, help desk, and IT service management",
    descriptionAr: "الدعم الفني ومكتب المساعدة وإدارة خدمات تقنية المعلومات"
  }
];

export const certificationProviders: CertificationProvider[] = [
  {
    id: "cisco",
    name: "Cisco",
    logo: "cisco",
    courses: [
      { nameEn: "CCNA - Cisco Certified Network Associate", nameAr: "CCNA - شهادة سيسكو المعتمدة لمهندس الشبكات", examCode: "200-301" },
      { nameEn: "CCNP Enterprise", nameAr: "CCNP Enterprise - شهادة سيسكو المحترفة", examCode: "350-401" },
      { nameEn: "CCIE Enterprise Infrastructure", nameAr: "CCIE - شهادة سيسكو الخبير", examCode: "350-401 + Lab" }
    ]
  },
  {
    id: "microsoft",
    name: "Microsoft",
    logo: "microsoft",
    courses: [
      { nameEn: "Azure Administrator", nameAr: "مدير Azure", examCode: "AZ-104" },
      { nameEn: "Azure Solutions Architect", nameAr: "مهندس حلول Azure", examCode: "AZ-305" },
      { nameEn: "Microsoft 365 Administrator", nameAr: "مدير Microsoft 365", examCode: "MS-102" }
    ]
  },
  {
    id: "aws",
    name: "AWS",
    logo: "aws",
    courses: [
      { nameEn: "AWS Cloud Practitioner", nameAr: "ممارس AWS السحابي", examCode: "CLF-C02" },
      { nameEn: "AWS Solutions Architect Associate", nameAr: "مهندس حلول AWS المعتمد", examCode: "SAA-C03" },
      { nameEn: "AWS DevOps Engineer", nameAr: "مهندس DevOps في AWS", examCode: "DOP-C02" }
    ]
  },
  {
    id: "comptia",
    name: "CompTIA",
    logo: "comptia",
    courses: [
      { nameEn: "CompTIA A+", nameAr: "CompTIA A+ - أساسيات تقنية المعلومات", examCode: "220-1101/1102" },
      { nameEn: "CompTIA Network+", nameAr: "CompTIA Network+ - شهادة الشبكات", examCode: "N10-008" },
      { nameEn: "CompTIA Security+", nameAr: "CompTIA Security+ - شهادة الأمان", examCode: "SY0-701" }
    ]
  },
  {
    id: "redhat",
    name: "Red Hat",
    logo: "redhat",
    courses: [
      { nameEn: "RHCSA - Red Hat Certified System Administrator", nameAr: "RHCSA - مدير نظام ريد هات المعتمد", examCode: "EX200" },
      { nameEn: "RHCE - Red Hat Certified Engineer", nameAr: "RHCE - مهندس ريد هات المعتمد", examCode: "EX294" }
    ]
  },
  {
    id: "vmware",
    name: "VMware",
    logo: "vmware",
    courses: [
      { nameEn: "VMware vSphere Foundation", nameAr: "أساسيات VMware vSphere", examCode: "2V0-21.23" },
      { nameEn: "VMware Data Center Virtualization", nameAr: "افتراضية مركز البيانات VMware", examCode: "2V0-21.20" }
    ]
  },
  {
    id: "ec-council",
    name: "EC-Council",
    logo: "ec-council",
    courses: [
      { nameEn: "CEH - Certified Ethical Hacker", nameAr: "CEH - الهاكر الأخلاقي المعتمد", examCode: "312-50" },
      { nameEn: "CHFI - Computer Hacking Forensic Investigator", nameAr: "CHFI - محقق جرائم الحاسوب", examCode: "312-49" }
    ]
  },
  {
    id: "google",
    name: "Google Cloud",
    logo: "google",
    courses: [
      { nameEn: "Google Cloud Digital Leader", nameAr: "قائد Google Cloud الرقمي" },
      { nameEn: "Google Cloud Associate Cloud Engineer", nameAr: "مهندس Google Cloud المعتمد" }
    ]
  },
  {
    id: "pmi",
    name: "PMI",
    logo: "pmi",
    courses: [
      { nameEn: "PMP - Project Management Professional", nameAr: "PMP - محترف إدارة المشاريع" },
      { nameEn: "CAPM - Certified Associate in Project Management", nameAr: "CAPM - معتمد مساعد في إدارة المشاريع" }
    ]
  },
  {
    id: "itil",
    name: "ITIL",
    logo: "itil",
    courses: [
      { nameEn: "ITIL 4 Foundation", nameAr: "ITIL 4 - أساسيات إدارة خدمات تقنية المعلومات" },
      { nameEn: "ITIL 4 Managing Professional", nameAr: "ITIL 4 - المحترف الإداري" }
    ]
  },
  {
    id: "oracle",
    name: "Oracle",
    logo: "oracle",
    courses: [
      { nameEn: "Oracle Database SQL Certified Associate", nameAr: "Oracle SQL - المعتمد المساعد", examCode: "1Z0-071" },
      { nameEn: "Oracle Cloud Infrastructure Architect", nameAr: "مهندس Oracle Cloud", examCode: "1Z0-1072" }
    ]
  }
];

export const overseasPrograms: OverseasProgram[] = [
  {
    id: "uk",
    country: "United Kingdom",
    countryAr: "المملكة المتحدة",
    titleEn: "Advanced IT Leadership Program",
    titleAr: "برنامج القيادة المتقدمة في تقنية المعلومات",
    descriptionEn: "Experience world-class IT training at leading UK institutions with industry immersion",
    descriptionAr: "استمتع بتدريب تقنية المعلومات من الدرجة الأولى في المؤسسات البريطانية الرائدة مع الانغماس في الصناعة",
    features: [
      { en: "Training at top UK tech hubs", ar: "التدريب في أفضل مراكز التقنية البريطانية" },
      { en: "Industry visits and networking", ar: "زيارات صناعية وبناء علاقات مهنية" },
      { en: "Certificate from UK institution", ar: "شهادة من مؤسسة بريطانية" }
    ]
  },
  {
    id: "singapore",
    country: "Singapore",
    countryAr: "سنغافورة",
    titleEn: "Smart City & Digital Transformation",
    titleAr: "المدينة الذكية والتحول الرقمي",
    descriptionEn: "Learn from Singapore's world-leading smart city initiatives and digital government",
    descriptionAr: "تعلم من مبادرات سنغافورة الرائدة عالمياً في المدن الذكية والحكومة الرقمية",
    features: [
      { en: "Smart city technology exposure", ar: "التعرف على تقنيات المدن الذكية" },
      { en: "Government digital services study", ar: "دراسة الخدمات الحكومية الرقمية" },
      { en: "Innovation hub visits", ar: "زيارات مراكز الابتكار" }
    ]
  },
  {
    id: "malaysia",
    country: "Malaysia",
    countryAr: "ماليزيا",
    titleEn: "Enterprise IT Solutions Training",
    titleAr: "تدريب حلول تقنية المعلومات للمؤسسات",
    descriptionEn: "Comprehensive enterprise IT training with regional technology leaders",
    descriptionAr: "تدريب شامل على تقنية المعلومات للمؤسسات مع قادة التقنية الإقليميين",
    features: [
      { en: "Hands-on enterprise labs", ar: "مختبرات عملية للمؤسسات" },
      { en: "Regional tech company visits", ar: "زيارات شركات التقنية الإقليمية" },
      { en: "Cultural exchange program", ar: "برنامج التبادل الثقافي" }
    ]
  },
  {
    id: "turkey",
    country: "Turkey",
    countryAr: "تركيا",
    titleEn: "Cybersecurity & Innovation Program",
    titleAr: "برنامج الأمن السيبراني والابتكار",
    descriptionEn: "Advanced cybersecurity training combined with tech startup ecosystem exposure",
    descriptionAr: "تدريب متقدم في الأمن السيبراني مع التعرف على منظومة الشركات الناشئة التقنية",
    features: [
      { en: "Cybersecurity bootcamp", ar: "معسكر تدريب الأمن السيبراني" },
      { en: "Tech startup ecosystem", ar: "منظومة الشركات الناشئة التقنية" },
      { en: "Historical & cultural tours", ar: "جولات تاريخية وثقافية" }
    ]
  },
  {
    id: "india",
    country: "India",
    countryAr: "الهند",
    titleEn: "Software Development Excellence",
    titleAr: "التميز في تطوير البرمجيات",
    descriptionEn: "Immersive software development training at India's premier tech centers",
    descriptionAr: "تدريب غامر في تطوير البرمجيات في أفضل مراكز التقنية الهندية",
    features: [
      { en: "Agile & DevOps training", ar: "تدريب Agile و DevOps" },
      { en: "IT outsourcing insights", ar: "رؤى حول الاستعانة بمصادر خارجية في تقنية المعلومات" },
      { en: "Tech giant campus visits", ar: "زيارات حرم عمالقة التقنية" }
    ]
  }
];

export const services: Service[] = [
  {
    id: "certified-training",
    titleEn: "Professional Certified Training",
    titleAr: "التدريب الاحترافي المعتمد",
    descriptionEn: "Industry-recognized certification programs with expert instructors and comprehensive curriculum",
    descriptionAr: "برامج شهادات معترف بها في الصناعة مع مدربين خبراء ومناهج شاملة",
    icon: "Award"
  },
  {
    id: "corporate-training",
    titleEn: "Corporate Training Solutions",
    titleAr: "حلول التدريب للشركات",
    descriptionEn: "Customized training programs designed for your organization's specific needs and goals",
    descriptionAr: "برامج تدريبية مخصصة مصممة لتلبية احتياجات وأهداف مؤسستك المحددة",
    icon: "Building2"
  },
  {
    id: "lab-setup",
    titleEn: "IT Labs Setup & Configuration",
    titleAr: "إعداد وتجهيز مختبرات تقنية المعلومات",
    descriptionEn: "Complete laboratory design, equipment procurement, and configuration services",
    descriptionAr: "خدمات كاملة لتصميم المختبرات وشراء المعدات والتجهيز",
    icon: "Server"
  },
  {
    id: "exam-prep",
    titleEn: "Exam Preparation & Certification Readiness",
    titleAr: "التحضير للاختبارات والاستعداد للشهادات",
    descriptionEn: "Focused exam preparation with practice tests, study materials, and expert guidance",
    descriptionAr: "إعداد مركز للاختبارات مع اختبارات تدريبية ومواد دراسية وإرشاد الخبراء",
    icon: "FileCheck"
  },
  {
    id: "hands-on-labs",
    titleEn: "Hands-on Practical Labs",
    titleAr: "المختبرات العملية التطبيقية",
    descriptionEn: "Real-world lab environments with the latest technologies for practical skill development",
    descriptionAr: "بيئات مختبرية واقعية بأحدث التقنيات لتطوير المهارات العملية",
    icon: "Laptop"
  },
  {
    id: "consultancy",
    titleEn: "Technical & Training Consultancy",
    titleAr: "الاستشارات التقنية والتدريبية",
    descriptionEn: "Expert advice on IT strategy, infrastructure planning, and training roadmaps",
    descriptionAr: "استشارات خبراء في استراتيجية تقنية المعلومات وتخطيط البنية التحتية وخرائط التدريب",
    icon: "MessagesSquare"
  },
  {
    id: "career-development",
    titleEn: "Career Development & Coaching",
    titleAr: "التطوير الوظيفي والتدريب المهني",
    descriptionEn: "Career guidance, resume building, interview preparation, and job placement support",
    descriptionAr: "التوجيه المهني وبناء السيرة الذاتية والتحضير للمقابلات ودعم التوظيف",
    icon: "TrendingUp"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    nameEn: "Ahmed Al-Rashid",
    nameAr: "أحمد الراشد",
    roleEn: "Network Engineer at Saudi Telecom",
    roleAr: "مهندس شبكات في الاتصالات السعودية",
    contentEn: "The best place I've ever learned IT practically and clearly. The trainers are exceptional and support continues even after the course ends.",
    contentAr: "أفضل مكان تعلمت فيه IT بشكل عملي وواضح. المدربون متميزون والدعم مستمر حتى بعد انتهاء الدورة."
  },
  {
    id: "2",
    nameEn: "Sara Al-Otaibi",
    nameAr: "سارة العتيبي",
    roleEn: "Cybersecurity Analyst",
    roleAr: "محللة الأمن السيبراني",
    contentEn: "The CEH certification program completely transformed my career. The hands-on labs and expert guidance were invaluable.",
    contentAr: "برنامج شهادة CEH غير مساري المهني بالكامل. المختبرات العملية وإرشاد الخبراء كانت لا تقدر بثمن."
  },
  {
    id: "3",
    nameEn: "Mohammed Al-Harbi",
    nameAr: "محمد الحربي",
    roleEn: "Cloud Architect at SABIC",
    roleAr: "مهندس سحابي في سابك",
    contentEn: "Excellent Azure certification program. The trainers have real industry experience and the materials are always up-to-date.",
    contentAr: "برنامج شهادة Azure ممتاز. المدربون لديهم خبرة صناعية حقيقية والمواد محدثة دائماً."
  }
];

export const statistics = {
  traineesPerYear: 3000,
  trainingPrograms: 150,
  certifiedTrainers: 20,
  satisfactionRate: 95
};

export const sampleCourses = [
  {
    id: "ccna-course",
    titleEn: "CCNA - Cisco Certified Network Associate",
    titleAr: "CCNA - شهادة سيسكو المعتمدة لمهندس الشبكات",
    descriptionEn: "Master networking fundamentals including IP addressing, routing, switching, and network security. This comprehensive course prepares you for the Cisco CCNA certification exam.",
    descriptionAr: "إتقان أساسيات الشبكات بما في ذلك عنونة IP والتوجيه والتبديل وأمن الشبكات. هذه الدورة الشاملة تعدك لامتحان شهادة Cisco CCNA.",
    category: "networking",
    duration: "60 hours",
    level: "beginner",
    certification: "CCNA",
    hasLabs: true,
    price: 3500
  },
  {
    id: "ceh-course",
    titleEn: "CEH - Certified Ethical Hacker",
    titleAr: "CEH - الهاكر الأخلاقي المعتمد",
    descriptionEn: "Learn ethical hacking techniques, penetration testing methodologies, and security assessment tools used by professionals worldwide.",
    descriptionAr: "تعلم تقنيات الاختراق الأخلاقي ومنهجيات اختبار الاختراق وأدوات تقييم الأمان المستخدمة من قبل المحترفين حول العالم.",
    category: "cybersecurity",
    duration: "40 hours",
    level: "intermediate",
    certification: "CEH",
    hasLabs: true,
    price: 4500
  },
  {
    id: "azure-admin",
    titleEn: "Microsoft Azure Administrator",
    titleAr: "مدير Microsoft Azure",
    descriptionEn: "Learn to implement, manage, and monitor an organization's Microsoft Azure environment including virtual networks, storage, compute, identity, security, and governance.",
    descriptionAr: "تعلم تنفيذ وإدارة ومراقبة بيئة Microsoft Azure للمؤسسة بما في ذلك الشبكات الافتراضية والتخزين والحوسبة والهوية والأمان والحوكمة.",
    category: "cloud",
    duration: "50 hours",
    level: "intermediate",
    certification: "AZ-104",
    hasLabs: true,
    price: 4000
  },
  {
    id: "sql-server",
    titleEn: "SQL Server Database Administration",
    titleAr: "إدارة قواعد بيانات SQL Server",
    descriptionEn: "Master SQL Server installation, configuration, maintenance, security, and performance optimization for enterprise database environments.",
    descriptionAr: "إتقان تثبيت وتكوين وصيانة وأمان وتحسين أداء SQL Server لبيئات قواعد بيانات المؤسسات.",
    category: "databases",
    duration: "45 hours",
    level: "intermediate",
    certification: "Microsoft SQL Server",
    hasLabs: true,
    price: 3000
  },
  {
    id: "python-dev",
    titleEn: "Python for Developers",
    titleAr: "بايثون للمطورين",
    descriptionEn: "Learn Python programming from basics to advanced concepts including web development, data analysis, automation, and API development.",
    descriptionAr: "تعلم برمجة بايثون من الأساسيات إلى المفاهيم المتقدمة بما في ذلك تطوير الويب وتحليل البيانات والأتمتة وتطوير API.",
    category: "programming",
    duration: "50 hours",
    level: "beginner",
    certification: "Python Developer Certificate",
    hasLabs: true,
    price: 2500
  },
  {
    id: "comptia-a",
    titleEn: "CompTIA A+ Certification",
    titleAr: "شهادة CompTIA A+",
    descriptionEn: "Master IT fundamentals including hardware, software, networking, security, and troubleshooting. Perfect for starting your IT career.",
    descriptionAr: "إتقان أساسيات تقنية المعلومات بما في ذلك الأجهزة والبرمجيات والشبكات والأمان واستكشاف الأخطاء وإصلاحها. مثالي لبدء مسيرتك في تقنية المعلومات.",
    category: "it-support",
    duration: "60 hours",
    level: "beginner",
    certification: "CompTIA A+",
    hasLabs: true,
    price: 2800
  },
  {
    id: "aws-saa",
    titleEn: "AWS Solutions Architect Associate",
    titleAr: "مهندس حلول AWS المعتمد",
    descriptionEn: "Design and deploy scalable, highly available systems on AWS. Master core AWS services, architectural best practices, and cost optimization.",
    descriptionAr: "تصميم ونشر أنظمة قابلة للتطوير وعالية التوفر على AWS. إتقان خدمات AWS الأساسية وأفضل الممارسات المعمارية وتحسين التكلفة.",
    category: "cloud",
    duration: "55 hours",
    level: "intermediate",
    certification: "AWS SAA-C03",
    hasLabs: true,
    price: 4200
  },
  {
    id: "security-plus",
    titleEn: "CompTIA Security+",
    titleAr: "شهادة CompTIA Security+",
    descriptionEn: "Learn essential security concepts, threats, vulnerabilities, and security best practices for protecting enterprise networks and systems.",
    descriptionAr: "تعلم مفاهيم الأمان الأساسية والتهديدات ونقاط الضعف وأفضل ممارسات الأمان لحماية شبكات وأنظمة المؤسسات.",
    category: "cybersecurity",
    duration: "40 hours",
    level: "beginner",
    certification: "Security+ SY0-701",
    hasLabs: true,
    price: 3200
  }
];
