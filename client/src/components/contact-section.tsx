import { MapPin, Phone, Mail, Download, Navigation as NavigationIcon } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const ADDRESS = "Swarna Bhavan, 132, KVP Nagar, Singapura, Bengaluru, Karnataka 560097, India";
const MAP_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;

export default function ContactSection() {
  const handleWhatsAppMessage = () => {
    const message = "Hello! I'd like to place an order";
    window.open(`https://wa.me/918095053609?text=${encodeURIComponent(message)}`, "_blank");
  };

  const handleDirections = () => {
    window.open("https://maps.app.goo.gl/hpLpNCuXVZ7FvmYa6", "_blank");
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-block text-brand-blue-600 font-semibold text-sm tracking-wide uppercase mb-3">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-gray-900 mb-4">
            Contact &amp; Location
          </h2>
          <p className="text-lg text-gray-600">
            Visit us today and taste the difference love makes
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
          {/* Contact Information */}
          <div>
            <div className="space-y-5 mb-8">
              <div className="flex items-start gap-4 bg-gray-50 rounded-2xl p-5">
                <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-brand-blue-100 text-brand-blue-600 shrink-0">
                  <MapPin size={20} />
                </span>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{ADDRESS}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-gray-50 rounded-2xl p-5">
                <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-brand-green-50 text-brand-green-600 shrink-0">
                  <Phone size={20} />
                </span>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                  <a href="tel:+918095053609" className="text-brand-blue-600 hover:text-brand-blue-700 text-sm font-medium">
                    +91 8095053609
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-gray-50 rounded-2xl p-5">
                <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-brand-yellow-50 text-brand-yellow-600 shrink-0">
                  <Mail size={20} />
                </span>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                  <a
                    href="mailto:momsapprovedkitchen@gmail.com"
                    className="text-brand-blue-600 hover:text-brand-blue-700 text-sm font-medium"
                  >
                    momsapprovedkitchen@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleWhatsAppMessage}
                className="flex items-center justify-center gap-2 w-full bg-brand-green-500 hover:bg-brand-green-600 text-white py-3.5 rounded-xl font-semibold transition-colors duration-300"
              >
                <FaWhatsapp size={18} />
                Send WhatsApp Message
              </button>

              <a
                href="/menu.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-brand-blue-600 hover:bg-brand-blue-700 text-white py-3.5 rounded-xl font-semibold transition-colors duration-300"
              >
                <Download size={18} />
                Download Menu PDF
              </a>
            </div>
          </div>

          {/* Map Section */}
          <div>
            <div className="rounded-3xl overflow-hidden shadow-lg h-72 md:h-80 mb-4 border border-gray-100">
              <iframe
                src={MAP_EMBED_SRC}
                title="Mom's Approved Kitchen location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <button
              onClick={handleDirections}
              className="flex items-center justify-center gap-2 w-full bg-brand-blue-900 hover:bg-brand-blue-800 text-white py-3.5 rounded-xl font-semibold transition-colors duration-300"
            >
              <NavigationIcon size={18} />
              Get Directions
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
