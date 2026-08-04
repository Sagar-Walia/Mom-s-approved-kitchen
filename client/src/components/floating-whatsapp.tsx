import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsApp() {
  const handleWhatsAppClick = () => {
    const message = "Hello! I'd like to place an order";
    window.open(`https://wa.me/918095053609?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 md:hidden">
      <button
        onClick={handleWhatsAppClick}
        aria-label="Order via WhatsApp"
        className="bg-brand-green-500 hover:bg-brand-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 transform hover:scale-110"
      >
        <FaWhatsapp size={28} />
      </button>
    </div>
  );
}
