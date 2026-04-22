import productAbaya1 from "@/assets/product-abaya-1.jpg";
import productAbaya2 from "@/assets/product-abaya-2.jpg";
import productAbaya3 from "@/assets/product-abaya-3.jpg";

export interface Product {
  id: string;
  name: { en: string; ar: string };
  description: { en: string; ar: string };
  longDescription: { en: string; ar: string };
  price: number;
  priceFormatted: string;
  fabric: { en: string; ar: string };
  origin: { en: string; ar: string };
  careInstructions: { en: string; ar: string };
  craftsmanshipDetails: { en: string; ar: string };
  images: string[];
  limited: boolean;
}

export const products: Product[] = [
  {
    id: "noir-majesty",
    name: { en: "The Noir Majesty", ar: "النوار الملكي" },
    description: {
      en: "Hand-embroidered Italian silk abaya with 24k gold thread detailing. A masterpiece of understated power.",
      ar: "عباءة حرير إيطالي مطرزة يدوياً بخيوط ذهب عيار 24. تحفة من القوة الهادئة.",
    },
    longDescription: {
      en: "The Noir Majesty represents the pinnacle of Haus by Tamara's craftsmanship. Each piece begins as raw Italian silk, carefully selected from the finest mills in Como. Over 200 hours of meticulous hand-embroidery transform the fabric into a wearable masterpiece, with 24-karat gold thread creating intricate floral motifs that catch the light with every movement.",
      ar: "يمثل النوار الملكي ذروة حرفية هاوس باي تمارا. تبدأ كل قطعة كحرير إيطالي خام، يُختار بعناية من أفضل مصانع كومو. أكثر من 200 ساعة من التطريز اليدوي الدقيق تحول القماش إلى تحفة قابلة للارتداء.",
    },
    price: 12800,
    priceFormatted: "12,800",
    fabric: { en: "Italian Silk · 24K Gold Thread", ar: "حرير إيطالي · خيط ذهب 24 قيراط" },
    origin: { en: "Silk sourced from Como, Italy. Embroidery by master artisans in Dubai.", ar: "حرير من كومو، إيطاليا. تطريز بواسطة حرفيين في دبي." },
    careInstructions: { en: "Dry clean only. Store in provided garment bag. Avoid direct sunlight for extended periods.", ar: "تنظيف جاف فقط. يُحفظ في حقيبة الملابس المرفقة. تجنب أشعة الشمس المباشرة." },
    craftsmanshipDetails: { en: "200+ hours of hand embroidery. Each motif is individually stitched using traditional goldwork techniques passed down through five generations of artisans.", ar: "أكثر من 200 ساعة تطريز يدوي. كل زخرفة مخيطة فردياً باستخدام تقنيات التذهيب التقليدية." },
    images: [productAbaya1],
    limited: true,
  },
  {
    id: "desert-pearl",
    name: { en: "The Desert Pearl", ar: "لؤلؤة الصحراء" },
    description: {
      en: "Ivory chiffon mukhaweer layered with Swiss organza. Ethereal grace meets architectural precision.",
      ar: "مخاوير شيفون عاجي مع أورغنزا سويسري. رقة أثيرية تلتقي بالدقة المعمارية.",
    },
    longDescription: {
      en: "The Desert Pearl is an ode to the luminous beauty of the Arabian coastline. Multiple layers of Swiss organza create a sense of weightless movement, while Japanese pearl beading adds subtle shimmer. The silhouette is both architectural and flowing — structured shoulders give way to cascading panels that move like water.",
      ar: "لؤلؤة الصحراء هي قصيدة لجمال الساحل العربي المضيء. طبقات متعددة من الأورغنزا السويسرية تخلق إحساساً بالحركة الخفيفة.",
    },
    price: 9500,
    priceFormatted: "9,500",
    fabric: { en: "Swiss Organza · Japanese Pearl Beading", ar: "أورغنزا سويسري · خرز لؤلؤ ياباني" },
    origin: { en: "Organza from Zurich, Switzerland. Pearl beading sourced from Mikimoto, Japan.", ar: "أورغنزا من زيوريخ، سويسرا. خرز لؤلؤ من ميكيموتو، اليابان." },
    careInstructions: { en: "Professional dry clean only. Handle with care — delicate pearl beading. Store flat.", ar: "تنظيف جاف احترافي فقط. التعامل بعناية — خرز لؤلؤ رقيق." },
    craftsmanshipDetails: { en: "150+ hours of layering and beading. Each pearl is hand-sewn using silk thread for secure yet invisible attachment.", ar: "أكثر من 150 ساعة من التطبيق والخرز. كل لؤلؤة مخيطة يدوياً." },
    images: [productAbaya2],
    limited: false,
  },
  {
    id: "burgundy-reign",
    name: { en: "The Burgundy Reign", ar: "حكم العنابي" },
    description: {
      en: "Deep burgundy crepe with cascading gold embroidery. For women who command every room.",
      ar: "كريب عنابي غامق مع تطريز ذهبي متدفق. للنساء اللواتي يقدن كل غرفة.",
    },
    longDescription: {
      en: "The Burgundy Reign commands attention with its rich, saturated color and bold embroidery. French crepe provides the perfect canvas — structured enough to hold the garment's architectural lines, yet soft enough for graceful movement. The cascading gold embroidery tells a visual story from neckline to hem.",
      ar: "يجذب حكم العنابي الانتباه بلونه الغني المشبع وتطريزه الجريء. الكريب الفرنسي يوفر اللوحة المثالية.",
    },
    price: 14200,
    priceFormatted: "14,200",
    fabric: { en: "French Crepe · Artisan Gold Embroidery", ar: "كريب فرنسي · تطريز ذهبي حرفي" },
    origin: { en: "Crepe from Lyon, France. Embroidery designed in Milan, executed in Dubai.", ar: "كريب من ليون، فرنسا. تطريز مصمم في ميلان، منفذ في دبي." },
    careInstructions: { en: "Dry clean only. Hang using padded hanger. Avoid folding over embroidered areas.", ar: "تنظيف جاف فقط. يُعلق بعلاقة مبطنة. تجنب الطي فوق المناطق المطرزة." },
    craftsmanshipDetails: { en: "180+ hours of hand embroidery. The cascading motif is a single continuous design — no two pieces are exactly alike.", ar: "أكثر من 180 ساعة تطريز يدوي. الزخرفة المتدفقة تصميم واحد مستمر — لا يوجد قطعتان متطابقتان." },
    images: [productAbaya3],
    limited: true,
  },
];

export const getProductById = (id: string) => products.find((p) => p.id === id);
