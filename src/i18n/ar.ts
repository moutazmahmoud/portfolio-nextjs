import type { Dictionary } from "./config";

const ar: Dictionary = {
  meta: {
    siteName: "معتز محمود",
    title: "معتز محمود | مطوّر واجهات أمامية",
    description:
      "مطوّر واجهات أمامية أبني تطبيقات ويب سريعة ومتقنة باستخدام React و Next.js.",
  },
  nav: {
    home: "الرئيسية",
    work: "أعمالي",
    services: "خدماتي",
    about: "عنّي",
    contact: "تواصل",
    switchLabel: "EN",
    switchAria: "Switch to English",
    logoLabel: "معتز محمود، الرئيسية",
  },
  hero: {
    available: "متاح لمشاريع جديدة",
    greeting: "أهلًا! أنا",
    name: "معتز محمود",
    role: "مطوّر واجهات أمامية",
    titlePrefix: "أبني",
    words: ["مواقع", "صفحات هبوط", "أنظمة ويب"],
    titleSuffix: "سريعة ومتقنة",
    portraitHint: "مرّر أو اضغط عليّ",
    wave: "👋 أهلًا!",
    subtitle:
      "أهتم بكل بكسل حتى يعمل الموقع بأعلى أداء، فالواجهة هي أول ما يراه عميلك، وهي التي تصنع الانطباع.",
    currently: "أعمل حاليًا مهندس برمجيات في",
    whatsapp: "تواصل عبر واتساب",
    cv: "تحميل السيرة الذاتية",
    seeWork: "شاهد أعمالي",
  },
  work: {
    eyebrow: "أعمال مختارة",
    title: "مشاريع تحل مشكلات حقيقية",
    // DRAFT(content): written by Claude, review
    subtitle: "نماذج من مشاريع صممتها وبنيتها من الفكرة حتى الإطلاق.",
    featured: "مشروع مميّز",
    problem: "المشكلة",
    solution: "الحل",
    result: "النتيجة",
    live: "الموقع",
    code: "الكود",
    items: {
      cafe: {
        title: "تطبيق طلبات المقهى",
        description:
          "نظام طلبات لمقهى مناسب للجوال، مبني بـ React Native و Express. يتصفح العميل المشروبات ويخصّص طلبه ثم يستلمه من الكشك.",
        // DRAFT(content): written by Claude, review
        problem:
          "في أوقات الذروة يقف العملاء في طابور للطلب، ويتعامل الموظفون مع طلبات المشروبات المخصّصة عند الكاونتر.",
        // DRAFT(content): written by Claude, review
        solution:
          "تطبيق جوال يتصفح فيه العميل القائمة ويخصّص مشروبه ويرسل الطلب مسبقًا، ثم يستلمه من الكشك.",
        // DRAFT(content): written by Claude, review
        result:
          "يطلب العملاء مسبقًا دون انتظار في الطابور، ويستلم الموظفون طلبات واضحة ومنظّمة.",
      },
      doctor: {
        title: "نظام حجز مواعيد الأطباء",
        description:
          "منصة حجز متكاملة يحجز فيها المرضى مواعيدهم مع الأطباء أو يعدّلونها أو يلغونها، مع لوحة تحكم آمنة للإدارة وصلاحيات حسب الدور.",
        // DRAFT(content): written by Claude, review
        problem:
          "حجز موعد عند الطبيب يعني غالبًا اتصالات هاتفية في ساعات العمل، والعيادات تتابع المواعيد يدويًا.",
        // DRAFT(content): written by Claude, review
        solution:
          "يحجز المرضى مواعيدهم أو يعدّلونها أو يلغونها أونلاين، ويدير الموظفون كل شيء من لوحة تحكم آمنة بصلاحيات حسب الدور.",
        // DRAFT(content): written by Claude, review
        result:
          "يحجز المرضى في أي وقت دون اتصال، ويرى فريق العيادة جدول المواعيد كاملًا في مكان واحد.",
      },
    },
  },
  experience: {
    eyebrow: "الخبرات",
    title: "أين عملت",
    // DRAFT(content): written by Claude, review
    subtitle: "من العمل الحر مع عملاء حول العالم إلى وظيفة هندسية بدوام كامل.",
    items: {
      unlocal: {
        role: "مهندس برمجيات",
        company: "Unlocal",
        date: "2023 – الآن",
        // DRAFT(content): written by Claude, review
        description:
          "أتولّى أعمال الواجهات الأمامية من البداية للنهاية بلغة Elm، وأبني واجهات موثوقة وآمنة الأنواع مع فرق التصميم والباك إند، وأعيد هيكلة الكود لتحسين الأداء وسهولة الصيانة.",
      },
      swyftbooking: {
        role: "مطوّر Next.js (عمل حر)",
        company: "SwyftBooking",
        date: "2023",
        // DRAFT(content): written by Claude, review
        description:
          "بنيت وطوّرت مسارات الحجز وصفحات متجاوبة باستخدام Next.js و React، وحوّلت التصاميم إلى واجهات سريعة وسهلة الاستخدام للجميع.",
      },
      upwork: {
        role: "مطوّر واجهات أمامية (عمل حر)",
        company: "Upwork",
        date: "2022",
        // DRAFT(content): written by Claude, review
        description:
          "بنيت مواقع متجاوبة وواجهات React لعملاء من حول العالم، مع تواصل مباشر مع العملاء والتسليم في المواعيد المتفق عليها.",
      },
    },
  },
  services: {
    eyebrow: "الخدمات",
    title: "كيف أساعدك",
    // DRAFT(content): written by Claude, review
    subtitle: "نطاق عمل واضح، وكود نظيف، وموقع يستمتع عملاؤك باستخدامه.",
    items: {
      landing: {
        title: "صفحات هبوط ومواقع",
        // DRAFT(content): written by Claude, review
        description:
          "مواقع سريعة مصمّمة للجوال أولًا تحوّل الزوّار إلى عملاء محتملين، مبنية بعين صاحب مشروع يعرف ما يحتاجه العميل.",
      },
      webapps: {
        title: "تطبيقات ويب بـ React/Next.js",
        // DRAFT(content): written by Claude, review
        description:
          "لوحات تحكم وأنظمة حجز وطلبات قابلة للتوسّع مع نمو مشروعك.",
      },
      performance: {
        title: "تحسين الأداء والواجهات",
        // DRAFT(content): written by Claude, review
        description:
          "أسرّع موقعك البطيء وأحسّن واجهته وسهولة استخدامه، حتى يبقى الزوّار بدل أن يغادروا.",
      },
    },
  },
  servicesCta: {
    title: "عندك مشروع في بالك؟",
    text: "احكِ لي ما تحتاجه وسأرد عليك بخطة واضحة.",
    button: "لنتحدث",
  },
  about: {
    eyebrow: "عنّي",
    title: "مطوّر بعقلية صاحب مشروع",
    subtitle: "أعمل مهندس برمجيات، حاليًا في Unlocal.",
    paragraphs: [
      "مطوّر واجهات أمامية تعلّمت ذاتيًا، ولدي أكثر من 3 سنوات من الخبرة في بناء واجهات ويب حديثة باستخدام React و Next.js و TypeScript و Tailwind CSS.",
      "أستمتع بتحويل أفكار التصميم إلى تجارب جاهزة للإطلاق، مع الاهتمام بالأداء وسهولة الوصول وجودة الكود.",
      "توسّعت مؤخرًا في تطوير الـ Full-stack باستخدام Node.js و Express و MongoDB، خاصةً أثناء بناء تطبيقات حقيقية مثل نظام طلبات المقهى. وأنا منفتح حاليًا على الانضمام لفريق يهتم بواجهات نظيفة وتجربة مستخدم مدروسة وهندسة قابلة للتوسّع.",
    ],
    // DRAFT(content): written by Claude, review
    callout:
      "أنهيت برنامج ALX لهندسة البرمجيات لمدة 12 شهرًا، ولأنني أدير مشروعي الخاص فأنا أفهم ما يحتاجه أصحاب المشاريع من موقعهم: أن يكون سريعًا وواضحًا ويجلب العملاء.",
    skillsTitle: "المهارات",
    groups: { frontend: "الواجهات الأمامية", backend: "الخوادم", mobile: "الجوال" },
  },
  contact: {
    eyebrow: "تواصل",
    title: "لنبنِ شيئًا معًا",
    text: "أبحث حاليًا عن فريق متعدد التخصصات يهتم بتحسين حياة الناس من خلال تصميم سهل الوصول. أو لديك مشروع في بالك؟ لنتحدث.",
    whatsapp: "تواصل عبر واتساب",
    cv: "تحميل السيرة الذاتية",
    email: "أرسل بريدًا",
    footer: "تصميم وتطوير معتز محمود",
  },
};

export default ar;
