import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";

const AdmissionCTA = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container px-4 mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-navy rounded-3xl p-8 md:p-16 text-center max-w-5xl mx-auto relative overflow-hidden"
          style={{ boxShadow: "0 30px 60px -15px rgba(15, 36, 68, 0.4)" }}
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 blur-[80px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Start Your <span className="text-gold-light italic">Preparation?</span>
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-10 max-w-2xl mx-auto">
              Join hundreds of successful students who have achieved their dreams with CCI. Book a free counselling session today and take the first step towards excellence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => {
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gold text-primary-foreground px-8 py-4 rounded-full font-bold text-base hover:bg-gold-light transition-all duration-300 shadow-lg hover:shadow-gold/30 hover:-translate-y-1"
              >
                <Phone className="w-5 h-5" />
                Book Free Counselling
              </button>
              
              <a
                href="https://wa.me/917987258384"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-base hover:bg-[#20bd5a] transition-all duration-300 shadow-lg hover:shadow-[#25D366]/30 hover:-translate-y-1"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AdmissionCTA;
