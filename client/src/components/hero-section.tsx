import { UtensilsCrossed, Leaf, ChefHat, Sparkles } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import heroDish from "@assets/Chichen Masala_1754638980431.jpg";
import heroDessert from "@assets/Gulab Jamun_1754638980431.jpg";

export default function HeroSection() {
  const smoothScroll = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleWhatsAppClick = () => {
    const message = "Hello! I'd like to place an order";
    window.open(`https://wa.me/918095053609?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-warm-orange-50 via-white to-white"
    >
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-yellow-100 opacity-60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-warm-orange-100 opacity-70 blur-3xl" />

      <div className="relative container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: copy */}
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-2 bg-brand-yellow-100 text-brand-yellow-600 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
              <Sparkles size={16} />
              Home-cooked in Bengaluru
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-gray-900 leading-[1.1] mb-6">
              Food that tastes
              <br />
              like <span className="text-warm-orange-600 highlight-underline">home</span>.
            </h1>

            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8 max-w-lg mx-auto md:mx-0">
              Real family recipes, fresh ingredients, and zero shortcuts — made
              the way mom makes it, delivered straight to your door.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-10">
              <button
                onClick={() => smoothScroll("menu")}
                className="inline-flex items-center justify-center gap-2 bg-warm-orange-600 hover:bg-warm-orange-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-warm-orange-600/20"
              >
                <UtensilsCrossed size={20} />
                View Our Menu
              </button>
              <button
                onClick={handleWhatsAppClick}
                className="inline-flex items-center justify-center gap-2 bg-white border-2 border-brand-green-500 hover:bg-brand-green-500 hover:text-white text-brand-green-600 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
              >
                <FaWhatsapp size={20} />
                Order on WhatsApp
              </button>
            </div>

            <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-3">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-700">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-green-50 text-brand-green-600">
                  <Leaf size={16} />
                </span>
                Fresh Daily
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-700">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-warm-orange-50 text-warm-orange-600">
                  <ChefHat size={16} />
                </span>
                100% Home-Style
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-700">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-yellow-50 text-brand-yellow-600">
                  <FaWhatsapp size={15} />
                </span>
                Order on WhatsApp
              </span>
            </div>
          </div>

          {/* Right: photo collage */}
          <div className="relative mx-auto max-w-md md:max-w-none">
            <div className="absolute inset-6 rounded-[3rem] bg-warm-orange-200/60 blur-2xl -z-10" />

            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5]">
              <img
                src={heroDish}
                alt="Chicken Masala, home-cooked"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-8 -left-6 w-32 h-32 sm:w-36 sm:h-36 rounded-3xl overflow-hidden border-4 border-white shadow-xl rotate-[-6deg]">
              <img
                src={heroDessert}
                alt="Gulab Jamun, made fresh"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -top-4 -right-2 sm:right-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-warm-orange-100 text-warm-orange-600">
                <ChefHat size={20} />
              </span>
              <div className="text-left">
                <p className="text-sm font-bold text-gray-900 leading-tight">Home-Style</p>
                <p className="text-xs text-gray-500 leading-tight">Cooking</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
