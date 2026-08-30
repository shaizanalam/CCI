import logo from "@/assets/logo.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ArrowUp } from "lucide-react";

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollTo = (id: string) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Courses", href: "#courses" },
    { label: "Results", href: "#results" },
    { label: "Campus", href: "#campus" },
    { label: "Contact Us", href: "#contact" },
  ];

  const courseLinks = [
    "11th & 12th Maths (PCM)",
    "11th & 12th Science (PCB)",
    "School Curriculum (1–12)",
    "NEET Preparation",
    "JEE Foundation",
  ];

  const socialLinks = [
    { label: "F", href: "https://facebook.com/chhattisgarhcoachinginstitute", name: "Facebook" },
    { label: "I", href: "https://instagram.com/chhattisgarhcoachinginstitute", name: "Instagram" },
    { label: "Y", href: "https://youtube.com/@chhattisgarhcoachinginstitute", name: "YouTube" },
    { label: "W", href: "https://wa.me/919131860077", name: "WhatsApp" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-0 relative overflow-hidden mt-[-1px]">
      {/* Wave Transition from White to Navy */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[40px] sm:h-[60px]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V0H0Z" fill="#ffffff" />
        </svg>
      </div>

      {/* Decorative orb */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-gold/5 blur-[100px] pointer-events-none" />

      {/* Back to top */}
      <motion.button
        onClick={() => scrollTo("#home")}
        whileHover={{ scale: 1.1, y: -3 }}
        whileTap={{ scale: 0.95 }}
        className="absolute top-6 right-8 w-10 h-10 rounded-full bg-primary-foreground/[0.08] border border-primary-foreground/15 flex items-center justify-center text-primary-foreground/60 hover:text-gold hover:border-gold/40 transition-all duration-300"
        aria-label="Back to top"
      >
        <ArrowUp className="w-4 h-4" />
      </motion.button>

      <div className="section-container relative">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-primary-foreground/8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Logo" className="w-11 h-11 object-contain" />
              <div>
                <h3 className="font-heading text-base font-bold text-primary-foreground leading-tight">
                  Chhattisgarh Coaching Institute
                </h3>
                <span className="text-gold text-[10px] font-semibold tracking-[0.12em] uppercase">
                  An Art  of making Genius
                </span>
              </div>
            </div>
            <p className="text-primary-foreground/45 text-sm leading-relaxed mb-5">
              Premier coaching institute in Mathpurena, Raipur for NEET, JEE, and Board Exam preparation. Learn better, prepare smarter, achieve more.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-primary-foreground/[0.06] border border-primary-foreground/8 flex items-center justify-center text-primary-foreground/50 text-xs font-bold hover:bg-gold hover:border-gold hover:text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-gold/20 hover:-translate-y-0.5"
                  aria-label={social.name}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.12em] uppercase text-primary-foreground mb-5 flex items-center gap-2">
              <span className="w-5 h-px bg-gold" />
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-primary-foreground/45 text-sm hover:text-gold hover:pl-1.5 transition-all duration-300 flex items-center gap-1"
                  >
                    <span className="w-0 h-px bg-gold group-hover:w-2 transition-all" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.12em] uppercase text-primary-foreground mb-5 flex items-center gap-2">
              <span className="w-5 h-px bg-gold" />
              Our Courses
            </h4>
            <ul className="space-y-2.5">
              {courseLinks.map((course) => (
                <li key={course}>
                  <button
                    onClick={() => scrollTo("#courses")}
                    className="text-primary-foreground/45 text-sm hover:text-gold hover:pl-1.5 transition-all duration-300"
                  >
                    {course}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.12em] uppercase text-primary-foreground mb-5 flex items-center gap-2">
              <span className="w-5 h-px bg-gold" />
              Contact Info
            </h4>
            <ul className="space-y-3 text-sm text-primary-foreground/45">
              <li className="leading-relaxed">
                Sai Ssimran City, Mathpurena<br />
                Raipur, CG 492013
              </li>
              <li>
                <a href="tel:+919131860077" className="hover:text-gold transition-colors duration-300">
                  +91 91318 60077
                </a>
              </li>
              <li>
                <a href="mailto:info@chhattisgarhcoachinginstitute.com" className="hover:text-gold transition-colors duration-300 break-all">
                  info@chhattisgarhcoachinginstitute.com
                </a>
              </li>
              <li>
                <a href="mailto:support@chhattisgarhcoachinginstitute.com" className="hover:text-gold transition-colors duration-300 break-all">
                  support@chhattisgarhcoachinginstitute.com
                </a>
              </li>
              <li>Mon–Sat: 8AM–8PM</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="text-center py-5 text-primary-foreground/25 text-xs">
          <div className="mb-2 flex items-center justify-center gap-4 text-primary-foreground/45">
            <Link to="/privacy" className="hover:text-gold transition-colors duration-300">
              Privacy Policy
            </Link>
            <span className="text-primary-foreground/15">|</span>
            <Link to="/terms" className="hover:text-gold transition-colors duration-300">
              Terms &amp; Conditions
            </Link>
          </div>
          <span className="flex items-center justify-center gap-1">
            © 2026 Chhattisgarh Coaching Institute. All Rights Reserved. | Made with
            <Heart className="w-3 h-3 text-red-400 inline" />
            by Shaizan Alam
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
