import { Leaf, ScrollText, Heart } from "lucide-react";
import aboutPhoto from "@assets/Kadhai Paneer_1754638980431.jpg";

const VALUES = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "We source locally and prepare everything fresh daily — nothing frozen, nothing sitting around.",
    bg: "bg-brand-green-50",
    fg: "text-brand-green-600",
  },
  {
    icon: ScrollText,
    title: "Family Recipes",
    description: "Every recipe has been passed down through generations of home cooks, not written by a chef.",
    bg: "bg-brand-yellow-50",
    fg: "text-brand-yellow-600",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every dish is prepared with the same care and attention you'd find in a loving home kitchen.",
    bg: "bg-warm-orange-50",
    fg: "text-warm-orange-600",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto mb-16">
          <div className="order-2 md:order-1 text-center md:text-left">
            <span className="inline-block text-warm-orange-600 font-semibold text-sm tracking-wide uppercase mb-3">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-gray-900 mb-6 leading-tight">
              A kitchen that
              <br />
              feels like <span className="text-warm-orange-600 highlight-underline">home</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              Mom's Approved Kitchen was born from a simple belief: that the
              best meals are made with love, fresh ingredients, and
              time-honored recipes passed down through generations.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our founder, inspired by her grandmother's cooking, wanted to
              create a place where families could enjoy authentic home-cooked
              meals without the hassle of cooking — the same care and
              attention you'd find in a loving home kitchen, in every box.
            </p>
          </div>

          <div className="order-1 md:order-2 relative mx-auto max-w-sm">
            <div className="absolute inset-4 rounded-[2.5rem] bg-brand-yellow-100/70 blur-2xl -z-10" />
            <div className="rounded-[2.5rem] overflow-hidden shadow-xl aspect-square">
              <img
                src={aboutPhoto}
                alt="Freshly prepared Kadhai Paneer at Mom's Approved Kitchen"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {VALUES.map(({ icon: Icon, title, description, bg, fg }) => (
            <div
              key={title}
              className="text-center bg-gray-50 rounded-3xl p-8 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              <div className={`w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center ${bg} ${fg}`}>
                <Icon size={28} />
              </div>
              <h3 className="text-xl font-display font-bold text-gray-900 mb-3">
                {title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
