import whatsappLogo from "@/assets/whatsapp.png";
import { motion } from "framer-motion";

const WhatsAppButton = () => {
  const phoneNumber = "919131860077";
  const whatsappLink = `https://wa.me/${phoneNumber}?text=Hello%20CCI%2C%20I%20would%20like%20to%20know%20more%20about%20your%20coaching%20programs.`;

  return (
    <motion.a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 group"
      aria-label="Open WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Pulse ring */}
      <div className="absolute inset-0 rounded-full bg-green-500/40 animate-ping" style={{ animationDuration: "2s" }} />

      {/* Button */}
      <div className="relative bg-green-500 hover:bg-green-600 text-white p-3.5 rounded-full shadow-xl transition-all duration-300"
        style={{ boxShadow: "0 8px 24px rgba(37, 211, 102, 0.4)" }}
      >
        <img
          src={whatsappLogo}
          alt="WhatsApp"
          className="w-9 h-9"
        />
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 pointer-events-none">
        <div className="bg-foreground text-background text-xs font-semibold px-3 py-2 rounded-lg whitespace-nowrap shadow-lg">
          Chat with us
          <div className="absolute top-full right-4 w-2 h-2 bg-foreground rotate-45 -mt-1" />
        </div>
      </div>
    </motion.a>
  );
};

export default WhatsAppButton;
