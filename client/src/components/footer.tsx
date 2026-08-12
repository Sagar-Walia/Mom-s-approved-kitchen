import { MapPin, Phone, Mail } from "lucide-react";
import logo from "@assets/MAK_1754638937992.jpg";

export default function Footer() {
  const smoothScroll = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-brand-blue-900 text-brand-blue-100">
      <div className="container mx-auto px-4 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={logo}
                alt="Mom's Approved Kitchen Logo"
                className="w-11 h-11 rounded-full object-cover"
              />
              <h3 className="text-xl font-display font-bold text-white">
                Mom's Approved Kitchen
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-brand-blue-200">
              Authentic home-cooked Indian meals made with love, fresh
              ingredients, and family recipes — served with care in
              Bengaluru.
            </p>
          </div>

          <div>
            <h4 className="text-white font-display font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { id: "home", label: "Home" },
                { id: "menu", label: "Menu" },
                { id: "about", label: "About Us" },
                { id: "contact", label: "Contact" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => smoothScroll(link.id)}
                    className="text-brand-blue-200 hover:text-brand-yellow-400 transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-brand-blue-200">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-yellow-400" />
                <span>Swarna Bhavan, 132, KVP Nagar, Singapura, Bengaluru, Karnataka 560097</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0 text-brand-yellow-400" />
                <a href="tel:+918095053609" className="hover:text-brand-yellow-400 transition-colors duration-200">
                  +91 8095053609
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0 text-brand-yellow-400" />
                <a href="mailto:momsapprovedkitchen@gmail.com" className="hover:text-brand-yellow-400 transition-colors duration-200">
                  momsapprovedkitchen@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-blue-800 mt-10 pt-6 text-center">
          <p className="text-sm text-brand-blue-300">
            © {new Date().getFullYear()} Mom's Approved Kitchen. Made with love, served with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
