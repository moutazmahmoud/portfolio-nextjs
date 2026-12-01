import type { Dictionary } from "./config";

const ar: Dictionary = {
  meta: {
    siteName: "معتز محمود",
    title: "معتز محمود | مطوّر أنظمة ومواقع مستقل",
    description:
      "مطوّر مستقل أبني الأنظمة والمواقع وأتولّى المشروع كاملًا بنفسي، لأجعل عملك أكثر تنظيمًا وأوفر وقتًا وأقرب إلى عملائك.",
  },
  nav: {
    home: "الرئيسية",
    work: "أعمالي",
    services: "خدماتي",
    about: "نبذة عنّي",
    contact: "تواصل معي",
    switchLabel: "EN",
    switchAria: "Switch to English",
    logoLabel: "معتز محمود، الرئيسية",
  },
  hero: {
    available: "متاح لمشاريع جديدة",
    greeting: "مرحبًا، أنا",
    name: "معتز محمود",
    role: "مطوّر أنظمة ومواقع مستقل",
    titlePrefix: "أبني",
    words: ["أنظمة", "مواقع", "لوحات تحكم"],
    titleSuffix: "تجعل عملك أفضل",
    portraitHint: "مرّر المؤشر أو انقر هنا",
    wave: "👋 مرحبًا!",
    subtitle:
      "أعمل بشكل مستقل من الفكرة حتى الإطلاق: أفهم كيف يسير عملك، ثم أبني لك النظام أو الموقع الذي يوفّر وقتك ويجلب لك عملاء أكثر.",
    currently: "أعمل أيضًا مهندس برمجيات في",
    whatsapp: "تواصل عبر واتساب",
    cv: "تنزيل السيرة الذاتية",
    seeWork: "تصفّح أعمالي",
  },
  work: {
    eyebrow: "أعمال مختارة",
    title: "مشاريع تحلّ مشكلات حقيقية",
    // DRAFT(content): written by Claude, review
    subtitle: "نماذج من أنظمة صمّمتها وبنيتها بنفسي من الفكرة حتى الإطلاق.",
    featured: "مشروع مميّز",
    problem: "المشكلة",
    solution: "الحل",
    result: "النتيجة",
    live: "زيارة الموقع",
    code: "الشيفرة",
    items: {
      cafe: {
        title: "نظام طلبات المقهى",
        description:
          "نظام طلبات لمقهى يعمل على الجوال، مبني بـ React Native و Express. يتصفّح العميل المشروبات ويخصّص طلبه ثم يستلمه من نقطة الاستلام.",
        // DRAFT(content): written by Claude, review
        problem:
          "في أوقات الذروة يصطفّ العملاء طويلًا للطلب، ويتعامل الموظفون مع طلبات المشروبات المخصّصة عند منضدة الطلب.",
        // DRAFT(content): written by Claude, review
        solution:
          "تطبيق للجوال يتصفّح فيه العميل القائمة ويخصّص مشروبه ويرسل طلبه مسبقًا، ثم يستلمه من نقطة الاستلام.",
        // DRAFT(content): written by Claude, review
        result:
          "يطلب العملاء مسبقًا دون انتظار في الصف، ويستلم الموظفون طلبات واضحة ومنظّمة.",
      },
      doctor: {
        title: "نظام حجز مواعيد الأطباء",
        description:
          "منصة حجز متكاملة يحجز فيها المرضى مواعيدهم مع الأطباء أو يعدّلونها أو يلغونها، مع لوحة تحكم آمنة للإدارة وصلاحيات بحسب الدور.",
        // DRAFT(content): written by Claude, review
        problem:
          "يعني حجز موعد عند الطبيب غالبًا اتصالات هاتفية في ساعات العمل، وتتابع العيادات مواعيدها يدويًا.",
        // DRAFT(content): written by Claude, review
        solution:
          "يحجز المرضى مواعيدهم أو يعدّلونها أو يلغونها عبر الإنترنت، ويدير الموظفون كل شيء من لوحة تحكم آمنة بصلاحيات بحسب الدور.",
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
          "أتولّى تطوير الواجهات من البداية إلى النهاية بلغة Elm، وأبني واجهات موثوقة وآمنة الأنواع بالتعاون مع فريقَي التصميم والخوادم، وأعيد هيكلة الشيفرة لتحسين الأداء وتسهيل الصيانة.",
      },
      swyftbooking: {
        role: "مطوّر Next.js (عمل حر)",
        company: "SwyftBooking",
        date: "2023",
        // DRAFT(content): written by Claude, review
        description:
          "بنيت مسارات الحجز وصفحات متجاوبة وطوّرتها باستخدام Next.js و React، وحوّلت التصاميم إلى واجهات سريعة وسهلة الاستخدام للجميع.",
      },
      upwork: {
        role: "مطوّر ويب (عمل حر)",
        company: "Upwork",
        date: "2022",
        // DRAFT(content): written by Claude, review
        description:
          "بنيت مواقع متجاوبة وواجهات React لعملاء من حول العالم، وتواصلت مع العملاء مباشرةً وسلّمت الأعمال في مواعيدها.",
      },
    },
  },
  services: {
    eyebrow: "الخدمات",
    title: "كيف أجعل عملك أفضل",
    // DRAFT(content): written by Claude, review
    subtitle: "نطاق عمل واضح، وتنفيذ متقن، ونتيجة تلمسها في عملك.",
    items: {
      landing: {
        title: "مواقع وصفحات هبوط",
        // DRAFT(content): written by Claude, review
        description:
          "مواقع سريعة مصمّمة للجوال أولًا، تعرض عملك بوضوح وتحوّل الزوّار إلى عملاء.",
      },
      webapps: {
        title: "أنظمة إدارة ولوحات تحكم",
        // DRAFT(content): written by Claude, review
        description:
          "أنظمة حجز وطلبات ولوحات تحكم تنظّم عملك وتوفّر وقت فريقك، وتنمو مع نموّ مشروعك.",
      },
      performance: {
        title: "تطوير ما لديك وتحسينه",
        // DRAFT(content): written by Claude, review
        description:
          "أسرّع موقعك أو نظامك الحالي وأحسّن سهولة استخدامه، حتى يبقى عملاؤك بدل أن يغادروا.",
      },
    },
  },
  servicesCta: {
    title: "هل لديك مشروع تفكّر فيه؟",
    text: "أخبرني بما تحتاجه، وسأعود إليك بخطة واضحة.",
    button: "لنتحدّث",
  },
  about: {
    eyebrow: "نبذة عنّي",
    title: "مطوّر مستقل يهمّه نجاح عملك",
    subtitle: "أعمل مع العملاء بشكل مستقل، وأعمل أيضًا مهندس برمجيات في Unlocal.",
    paragraphs: [
      // DRAFT(content): written by Claude, review
      "تعلّمت البرمجة ذاتيًا، ولديّ أكثر من 3 سنوات من الخبرة في بناء المواقع والأنظمة باستخدام React و Next.js و TypeScript و Node.js.",
      // DRAFT(content): written by Claude, review
      "أتولّى المشروع وحدي من البداية إلى النهاية: أفهم احتياجك، وأصمّم الحل، وأبنيه، وأطلقه، ثم أتابعه بعد الإطلاق. شخص واحد مسؤول عن النتيجة، فلا ضياع بين الوسطاء ولا تشتّت بين الفرق.",
      // DRAFT(content): written by Claude, review
      "بنيت أنظمة حقيقية مثل نظام طلبات المقهى ونظام حجز مواعيد الأطباء، وأهتم دائمًا بالسرعة وسهولة الاستخدام وجودة الشيفرة، لأن هذه التفاصيل هي ما يشعر به عملاؤك.",
    ],
    // DRAFT(content): written by Claude, review
    callout:
      "أنهيت برنامج ALX لهندسة البرمجيات لمدة 12 شهرًا. وفي كل مشروع أبدأ بسؤال واحد: كيف سيجعل هذا المشروع عملك أفضل؟",
    skillsTitle: "المهارات",
    groups: { frontend: "الواجهات", backend: "الخوادم وقواعد البيانات", mobile: "الجوال" },
  },
  contact: {
    eyebrow: "تواصل معي",
    title: "لنبنِ ما يجعل عملك أفضل",
    text: "هل تحتاج نظامًا ينظّم عملك، أو موقعًا يجلب لك عملاء أكثر؟ أخبرني بما تحتاجه، وسأعود إليك بخطة واضحة.",
    whatsapp: "تواصل عبر واتساب",
    cv: "تنزيل السيرة الذاتية",
    email: "أرسل بريدًا إلكترونيًا",
    footer: "تصميم وتطوير معتز محمود",
  },
};

export default ar;
