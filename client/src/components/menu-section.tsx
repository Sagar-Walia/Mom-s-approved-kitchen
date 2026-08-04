import { useState } from "react";
import { Download } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import menuData from "@/menudata";

const CATEGORIES: { id: "main" | "desserts" | "fresh"; label: string }[] = [
  { id: "main", label: "Main Menu" },
  { id: "desserts", label: "Desserts" },
  { id: "fresh", label: "Freshly Made" },
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<"main" | "desserts" | "fresh">("main");

  const handleWhatsAppOrder = (itemName: string, price: number) => {
    const message = `Hello! I'd like to order ${itemName} (₹${price}). Please let me know the availability and delivery details.`;
    window.open(`https://wa.me/918095053609?text=${encodeURIComponent(message)}`, "_blank");
  };

  const filteredItems = menuData.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 bg-warm-orange-50/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <span className="inline-block text-warm-orange-600 font-semibold text-sm tracking-wide uppercase mb-3">
            What We Serve
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-gray-900 mb-4">
            Mom's Menu
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Craft your perfect meal effortlessly with authentic home-cooked dishes
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mb-10 overflow-x-auto">
          <div className="w-max mx-auto bg-white rounded-full p-1.5 flex gap-1 shadow-sm">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap px-4 sm:px-6 py-2.5 rounded-full font-semibold text-sm sm:text-base transition-colors duration-300 ${
                  activeCategory === cat.id
                    ? "bg-warm-orange-600 text-white shadow-md"
                    : "text-gray-600 hover:bg-warm-orange-50 hover:text-warm-orange-600"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-[4/3]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full font-bold text-warm-orange-600 shadow-sm text-sm">
                  ₹{item.price}
                  <span className="text-xs text-gray-500 font-medium">/{item.weight}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-display font-bold text-gray-900 mb-2">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
                  {item.description}
                </p>
                <button
                  onClick={() => handleWhatsAppOrder(item.name, item.price)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-green-50 hover:bg-brand-green-500 text-brand-green-600 hover:text-white py-2.5 rounded-xl font-semibold text-sm transition-colors duration-300"
                >
                  <FaWhatsapp size={16} />
                  Order via WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No items available in this category yet.</p>
          </div>
        )}

        {/* Menu PDF Download */}
        <div className="text-center mt-14">
          <a
            href="/menu.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-warm-orange-600 hover:bg-warm-orange-700 text-white px-6 py-3 rounded-full font-semibold transition-colors duration-300 shadow-md"
          >
            <Download size={18} />
            Download Full Menu PDF
          </a>
        </div>
      </div>
    </section>
  );
}
