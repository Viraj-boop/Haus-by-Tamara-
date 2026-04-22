import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";

export type Lang = "en" | "ar";

const translations = {
  en: {
    nav: {
      collections: "Collections",
      atelier: "Atelier",
      ourStory: "Our Story",
      privateViewing: "Private Viewing",
      contact: "Contact",
    },
    hero: {
      subtitle: "Dubai — Zurich — Milan",
      titleLine1: "Timeless",
      titleAccent: "Elegance.",
      titleLine2: "Crafted Between Cultures.",
      ctaExplore: "Explore Collection",
      ctaBooking: "Book Private Viewing",
    },
    collection: {
      label: "The Collection",
      titleLine1: "Where Heritage Meets",
      titleAccent: "Haute Couture",
      viewDetails: "View Details",
      inquireWhatsApp: "Inquire via WhatsApp",
      limitedEdition: "Limited Edition",
    },
    craftsmanship: {
      label: "The Atelier",
      titleLine1: "Crafted by Hand.",
      titleAccent: "Worn with Soul.",
      description: "Every Haus by Tamara piece is a conversation between centuries-old embroidery traditions and contemporary silhouette design. Our artisans in Milan and Dubai spend over 200 hours on each limited piece — hand-stitching Italian silk with 24-karat gold thread, shaping fabric into sculpture.",
      stats: [
        { value: "200+", label: "Hours per piece" },
        { value: "24K", label: "Gold thread" },
        { value: "100%", label: "Italian silk" },
      ],
    },
    founder: {
      label: "The Visionary",
      titleLine1: "A Story Woven",
      titleAccent: "Between Two Worlds",
      para1: "Born between the Swiss Alps and the Arabian Gulf, Tamara carries two worlds in her veins. A mother of seven, she understands that true luxury isn't about excess — it's about intention. Every stitch, every fold, every choice of fabric reflects her belief that modesty and magnificence are not opposites, but partners.",
      para2: "After years of searching for abayas that matched her refined taste and cultural pride, she created Haus by Tamara — a maison where Emirati tradition meets European couture sensibility. Each collection tells the story of a woman who refuses to choose between heritage and haute couture.",
      quote: '"I design for women who carry their culture like a crown — with quiet power and unmistakable grace."',
      quoteAuthor: "— Tamara, Founder",
    },
    testimonials: {
      label: "Voices of Elegance",
      titlePre: "Worn by",
      titleAccent: "Extraordinary",
      titlePost: "Women",
      items: [
        { quote: "Haus by Tamara transformed how I think about luxury modest fashion. The attention to detail is unparalleled.", name: "Sheikha Al Maktoum", title: "Dubai" },
        { quote: "Every piece feels like it was made specifically for me. The craftsmanship rivals the finest European ateliers.", name: "Fatima Al Qasimi", title: "Abu Dhabi" },
        { quote: "I've worn Chanel, Dior, Valentino — but nothing makes me feel more myself than Haus by Tamara.", name: "Layla Khoury", title: "Beirut" },
      ],
    },
    booking: {
      label: "By Invitation",
      titlePre: "Book a",
      titleAccent: "Private Viewing",
      description: "Experience our collection in an intimate setting. Our Dubai atelier awaits you for a personal consultation with champagne and bespoke styling.",
      fullName: "Full Name",
      email: "Email",
      preferredDate: "Preferred Date",
      preferredTime: "Preferred Time",
      selectTime: "Select time",
      message: "Message (Optional)",
      namePlaceholder: "Your name",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "Any special requests or preferences...",
      submit: "Request Private Viewing",
      thankYou: "Thank You",
      thankYouMessage: "Our team will contact you within 24 hours to confirm your private viewing.",
    },
    vip: {
      label: "Inner Circle",
      titlePre: "Join the",
      titleAccent: "VIP List",
      description: "Be the first to access limited editions, private events, and exclusive collections before they are revealed to the world.",
      placeholder: "Enter your email",
      submit: "Join VIP",
      welcome: "Welcome to the Inner Circle",
      welcomeMessage: "You will hear from us soon.",
    },
    footer: {
      description: "Where Emirati heritage meets European haute couture. Crafted in Dubai, designed for the world's most discerning women.",
      explore: "Explore",
      visitUs: "Visit Us",
      address1: "Dubai Design District",
      address2: "Building 7, Studio 301",
      address3: "Dubai, UAE",
      byAppointment: "By appointment only",
      copyright: "© 2025 Haus by Tamara. All rights reserved.",
    },
    product: {
      fabric: "Fabric & Materials",
      origin: "Origin",
      careInstructions: "Care Instructions",
      addToCart: "Add to Cart",
      buyNow: "Purchase Now",
      backToCollection: "Back to Collection",
      details: "Details",
      craftsmanship: "Craftsmanship",
      shipping: "Shipping & Returns",
      shippingInfo: "Complimentary worldwide shipping. White-glove delivery within the UAE. Returns accepted within 14 days in original condition.",
      zoomHint: "Click image to zoom",
    },
  },
  ar: {
    nav: {
      collections: "المجموعات",
      atelier: "المشغل",
      ourStory: "قصتنا",
      privateViewing: "عرض خاص",
      contact: "تواصل",
    },
    hero: {
      subtitle: "دبي — زيوريخ — ميلان",
      titleLine1: "أناقة",
      titleAccent: "خالدة.",
      titleLine2: "صُنعت بين الثقافات.",
      ctaExplore: "استكشف المجموعة",
      ctaBooking: "احجز عرضاً خاصاً",
    },
    collection: {
      label: "المجموعة",
      titleLine1: "حيث يلتقي التراث",
      titleAccent: "بالأزياء الراقية",
      viewDetails: "عرض التفاصيل",
      inquireWhatsApp: "استفسر عبر واتساب",
      limitedEdition: "إصدار محدود",
    },
    craftsmanship: {
      label: "المشغل",
      titleLine1: "صُنع يدوياً.",
      titleAccent: "يُرتدى بروح.",
      description: "كل قطعة من هاوس باي تمارا هي حوار بين تقاليد التطريز العريقة وتصميم الصور الظلية المعاصر. يقضي حرفيونا في ميلان ودبي أكثر من 200 ساعة على كل قطعة محدودة — خياطة يدوية للحرير الإيطالي بخيوط الذهب عيار 24 قيراطاً.",
      stats: [
        { value: "+200", label: "ساعة لكل قطعة" },
        { value: "24K", label: "خيط ذهبي" },
        { value: "100%", label: "حرير إيطالي" },
      ],
    },
    founder: {
      label: "صاحبة الرؤية",
      titleLine1: "قصة منسوجة",
      titleAccent: "بين عالمين",
      para1: "وُلدت بين جبال الألب السويسرية والخليج العربي، تحمل تمارا عالمين في عروقها. أم لسبعة أطفال، تدرك أن الفخامة الحقيقية ليست في الإسراف — بل في القصد. كل غرزة وكل طية وكل اختيار للقماش يعكس إيمانها بأن الحشمة والعظمة ليستا نقيضين، بل شريكتين.",
      para2: "بعد سنوات من البحث عن عباءات تتناسب مع ذوقها الرفيع وفخرها الثقافي، أسست تمارا هاوس باي تمارا — دار أزياء حيث يلتقي التراث الإماراتي بحس الأزياء الأوروبية الراقية.",
      quote: '"أصمم للنساء اللواتي يحملن ثقافتهن كالتاج — بقوة هادئة ورقي لا يُخطأ."',
      quoteAuthor: "— تمارا، المؤسسة",
    },
    testimonials: {
      label: "أصوات الأناقة",
      titlePre: "ترتديها نساء",
      titleAccent: "استثنائيات",
      titlePost: "",
      items: [
        { quote: "غيّرت هاوس باي تمارا نظرتي للأزياء المحتشمة الفاخرة. الاهتمام بالتفاصيل لا مثيل له.", name: "الشيخة آل مكتوم", title: "دبي" },
        { quote: "كل قطعة تشعرني أنها صُنعت خصيصاً لي. الحرفية تنافس أرقى المشاغل الأوروبية.", name: "فاطمة القاسمي", title: "أبوظبي" },
        { quote: "ارتديت شانيل وديور وفالنتينو — لكن لا شيء يجعلني أشعر بذاتي أكثر من هاوس باي تمارا.", name: "ليلى خوري", title: "بيروت" },
      ],
    },
    booking: {
      label: "بدعوة خاصة",
      titlePre: "احجز",
      titleAccent: "عرضاً خاصاً",
      description: "عيش تجربة مجموعتنا في أجواء حميمة. مشغلنا في دبي ينتظرك لاستشارة شخصية مع شمبانيا وتصميم حسب الطلب.",
      fullName: "الاسم الكامل",
      email: "البريد الإلكتروني",
      preferredDate: "التاريخ المفضل",
      preferredTime: "الوقت المفضل",
      selectTime: "اختر الوقت",
      message: "رسالة (اختياري)",
      namePlaceholder: "اسمك",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "أي طلبات أو تفضيلات خاصة...",
      submit: "طلب عرض خاص",
      thankYou: "شكراً لك",
      thankYouMessage: "سيتواصل معك فريقنا خلال 24 ساعة لتأكيد العرض الخاص.",
    },
    vip: {
      label: "الدائرة الداخلية",
      titlePre: "انضم إلى",
      titleAccent: "قائمة VIP",
      description: "كن أول من يصل إلى الإصدارات المحدودة والفعاليات الخاصة والمجموعات الحصرية قبل الكشف عنها للعالم.",
      placeholder: "أدخل بريدك الإلكتروني",
      submit: "انضم VIP",
      welcome: "مرحباً في الدائرة الداخلية",
      welcomeMessage: "ستسمع منا قريباً.",
    },
    footer: {
      description: "حيث يلتقي التراث الإماراتي بالأزياء الأوروبية الراقية. صُنع في دبي، صُمم لأكثر النساء تميزاً في العالم.",
      explore: "استكشف",
      visitUs: "زورونا",
      address1: "حي دبي للتصميم",
      address2: "المبنى 7، الاستوديو 301",
      address3: "دبي، الإمارات",
      byAppointment: "بموعد مسبق فقط",
      copyright: "© 2025 هاوس باي تمارا. جميع الحقوق محفوظة.",
    },
    product: {
      fabric: "الأقمشة والمواد",
      origin: "المنشأ",
      careInstructions: "تعليمات العناية",
      addToCart: "أضف إلى السلة",
      buyNow: "اشترِ الآن",
      backToCollection: "العودة للمجموعة",
      details: "التفاصيل",
      craftsmanship: "الحرفية",
      shipping: "الشحن والإرجاع",
      shippingInfo: "شحن مجاني حول العالم. توصيل فاخر داخل الإمارات. قبول الإرجاع خلال 14 يوماً بالحالة الأصلية.",
      zoomHint: "اضغط على الصورة للتكبير",
    },
  },
} as const;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Translations = any;

interface I18nContextType {
  lang: Lang;
  t: Translations;
  setLang: (lang: Lang) => void;
  dir: "ltr" | "rtl";
}

const I18nContext = createContext<I18nContextType>({
  lang: "en",
  t: translations.en,
  setLang: () => {},
  dir: "ltr",
});

export const useI18n = () => useContext(I18nContext);

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>("en");

  const setLang = useCallback((newLang: Lang) => {
    setLangState(newLang);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  const value: I18nContextType = {
    lang,
    t: translations[lang],
    setLang,
    dir: lang === "ar" ? "rtl" : "ltr",
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};
