import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import logo from "@assets/MAK_1754638937992.jpg";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "menu", label: "Menu" },
  { id: "about", label: "About Us" },
  { id: "contact", label: "Contact" },
];

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const smoothScroll = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileMenuOpen(false);
  };

  const handleWhatsAppClick = () => {
    const message = "Hello! I'd like to place an order";
    window.open(`https://wa.me/918095053609?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <nav
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-lg" : "shadow-sm"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          <button
            onClick={() => smoothScroll("home")}
            className="flex items-center gap-3"
          >
            <img
              src={logo}
              alt="Mom's Approved Kitchen Logo"
              className="w-11 h-11 rounded-full object-cover ring-2 ring-warm-orange-100"
            />
            <span className="text-xl font-display font-bold text-gray-900 leading-tight text-left">
              Mom's Approved
              <span className="block text-warm-orange-600">Kitchen</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => smoothScroll(link.id)}
                className="font-medium text-gray-700 hover:text-warm-orange-600 transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <button
              onClick={handleWhatsAppClick}
              className="inline-flex items-center gap-2 bg-brand-green-500 hover:bg-brand-green-600 text-white px-5 py-2.5 rounded-full font-semibold transition-all duration-200 hover:scale-105 shadow-md"
            >
              <FaWhatsapp className="text-lg" />
              Order Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 p-2 -mr-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? "max-h-96 border-t" : "max-h-0"
          }`}
        >
          <div className="py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => smoothScroll(link.id)}
                className="block w-full text-left px-2 py-2.5 rounded-lg font-medium text-gray-700 hover:bg-warm-orange-50 hover:text-warm-orange-600 transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={handleWhatsAppClick}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 bg-brand-green-500 hover:bg-brand-green-600 text-white px-5 py-3 rounded-full font-semibold transition-colors duration-200"
            >
              <FaWhatsapp className="text-lg" />
              Order Now
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
