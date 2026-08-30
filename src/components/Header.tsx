import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Why Us", href: "#features" },
  { label: "Our Programs", href: "#programs" },
  { label: "Campus", href: "#campus" },
  { label: "Gallery", href: "/gallery", isRoute: true },
  { label: "Download App", href: "/download-app", isRoute: true },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 60);

          // Track active section
          const sections = ["home", "features", "programs", "campus", "faq", "contact"];
          for (const section of sections.reverse()) {
            const el = document.getElementById(section);
            if (el && el.getBoundingClientRect().top <= 150) {
              setActiveSection(`#${section}`);
              break;
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (href: string, isRoute?: boolean) => {
    setMenuOpen(false);
    if (isRoute) {
      navigate(href);
    } else {
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <header
      className={`sticky top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl shadow-lg border-b border-border/30 py-0"
          : "bg-background border-b border-border/50 py-1"
      }`}
    >
      <div className="section-container flex items-center justify-between h-[72px]">
        <a href="#home" onClick={() => handleClick("#home")} className="flex items-center gap-3 group">
          <div className="relative">
            <img
              src={logo}
              alt="Chhattisgarh Coaching Centre Logo"
              className="w-12 h-12 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
            {/* Subtle glow ring */}
            <div className="absolute -inset-1 rounded-full bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm" />
          </div>
          <div>
            <h1 className="font-heading text-base sm:text-lg font-bold text-primary leading-tight">
              Chhattisgarh Coaching Institute
            </h1>
            <p className="text-[10px] text-gold font-semibold tracking-[0.15em] uppercase -mt-0.5">
              An Art  of  making Genius
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((link) => {
            const isActive = !link.isRoute && activeSection === link.href;
            return (
              <button
                key={link.label}
                onClick={() => handleClick(link.href, link.isRoute)}
                className={`relative text-sm font-medium px-3.5 py-2 rounded-lg transition-all duration-300 ${
                  isActive
                    ? "text-primary bg-primary/[0.06]"
                    : "text-foreground/75 hover:text-primary hover:bg-primary/[0.04]"
                }`}
              >
                {link.label}
                {/* Active indicator dot */}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
          <button
            onClick={() => {
              sessionStorage.removeItem("selectedCourse");
              handleClick("#contact");
            }}
            className="ml-3 bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-navy-light transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5"
            style={{ boxShadow: "0 4px 16px hsl(215 65% 16% / 0.3)" }}
          >
            Enroll Now
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-primary p-2 rounded-lg hover:bg-primary/5 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-background/95 backdrop-blur-xl border-t border-border/30 shadow-xl overflow-hidden"
          >
            <div className="flex flex-col items-center py-6 gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleClick(link.href, link.isRoute)}
                  className={`font-medium text-base py-2.5 px-6 rounded-xl transition-all duration-300 w-[80%] text-center ${
                    !link.isRoute && activeSection === link.href
                      ? "bg-primary/[0.06] text-primary"
                      : "text-foreground/75 hover:bg-primary/[0.04]"
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => {
                  sessionStorage.removeItem("selectedCourse");
                  handleClick("#contact");
                }}
                className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold mt-3 shadow-lg"
              >
                Enroll Now
              </motion.button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
