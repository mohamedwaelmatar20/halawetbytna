import b from "../assets/b.png";
import s from "../assets/s.png";
import k from "../assets/k.png";
import l from "../assets/l.png";
import ko from "../assets/ko.png";
import f from "../assets/f.png";
import c from "../assets/c.png";
import h from "../assets/h.png";

export const categories = [
  { key: "all", label: "الكل" },
  { key: "trays", label: "الصواني" },
  { key: "mains", label: "أطباق رئيسية" },
  { key: "fried", label: "مقليات ومشويات" },
];

const products = [
  { id: 1, name: "صنية بتنجان ولحمة مفرومة", price: 350, image: b, category: "trays", featured: true,
    desc: "بتنجان مقلي مع لحمة مفرومة متبلة وصلصة طماطم غنية، مخبوزة في الفرن." },
  { id: 2, name: "سجق بالخلطة", price: 200, image: s, category: "fried", featured: true,
    desc: "سجق بلدي بخلطة توابلنا السرية، مقلي ومتبل على أصوله." },
  { id: 3, name: "صنية بطاطس مع الكفتة والخضروات", price: 450, image: k, category: "trays", featured: true,
    desc: "كفتة طرية مع بطاطس وخضار طازج، تكفي العيلة كلها." },
  { id: 4, name: "طبق لحمة باردة مع بطاطس مهروسة وخضار سوتيه", price: 250, image: l, category: "mains", featured: false,
    desc: "شرائح لحمة باردة مع بطاطس مهروسة كريمية وخضار سوتيه." },
  { id: 5, name: "الكبيبة (القطعة)", price: 30, image: ko, category: "fried", featured: false,
    desc: "كبيبة مقرمشة من برة وحشوة لحمة غنية من جوه. السعر للقطعة." },
  { id: 6, name: "الفراخ المقلية (٥ قطع)", price: 250, image: f, category: "fried", featured: true,
    desc: "خمس قطع فراخ مقلية ذهبية ومقرمشة بتتبيلة البيت." },
  { id: 7, name: "صنية محشي كرنب", price: 170, image: c, category: "trays", featured: true,
    desc: "ورق كرنب ملفوف بحشو الأرز والتوابل، مطبوخ ببطء لطعم أصيل." },
  { id: 8, name: "جوز حمام", price: 300, image: h, category: "mains", featured: true,
    desc: "حمام مشحّر ومحشي، طري وغني بالنكهة." },
];

export default products;