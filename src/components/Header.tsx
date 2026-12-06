import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Courses", href: "#courses" },
  { label: "Results", href: "#results" },
  { label: "NCERT", href: "/ncert-solutions", isRoute: true },
  { label: "About", href: "#about" },
  { label: "Campus", href: "#campus" },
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
          setScrolled(window.scrollY > 40);

          const sections = ["home", "courses", "results", "features", "about", "campus", "testimonials", "faq", "contact"];
          for (const section of sections.reverse()) {
            const el = document.getElementById(section);
            if (el && el.getBoundingClientRect().top <= 140) {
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
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`sticky top-0 w-full z-50 border-b transition-colors duration-200 ${
        scrolled
          ? "bg-card/80 backdrop-blur-[20px] backdrop-saturate-[180%] border-border shadow-[0_1px_2px_rgba(31,27,22,0.04)]"
          : "bg-card/95 border-border/70"
      }`}
    >
      <div className="section-container flex items-center justify-between h-16">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleClick("#home");
          }}
          className="flex items-center gap-3"
        >
          <img
            src={logo}
            alt="Chhattisgarh Coaching Institute Logo"
            className="w-9 h-9 sm:w-10 sm:h-10 object-contain shrink-0"
          />
          <div className="min-w-0">
            <span className="font-heading text-sm sm:text-lg font-medium text-foreground leading-tight block truncate">
              Chhattisgarh Coaching Institute
            </span>
            <span className="text-[11px] sm:text-xs text-muted-foreground block truncate">
              An Art of making Genius
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = link.isRoute
              ? location.pathname === link.href
              : location.pathname === "/" && activeSection === link.href;
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => handleClick(link.href, link.isRoute)}
                className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors duration-150 ${
                  isActive
                    ? "text-primary bg-muted"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem("selectedCourse");
              handleClick("#contact");
            }}
            className="ml-3 bg-primary text-primary-foreground px-4 h-9 rounded-lg font-medium text-sm hover:bg-navy-light active:scale-[0.98] transition-colors duration-150"
          >
            Book counselling
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="lg:hidden text-foreground p-2.5 rounded-lg hover:bg-muted transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav
          className="lg:hidden bg-card border-t border-border px-4 py-4 space-y-1"
          aria-label="Mobile"
        >
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleClick(link.href, link.isRoute)}
              className={`w-full text-left font-medium text-sm py-3 px-4 rounded-lg transition-colors min-h-[44px] ${
                (link.isRoute ? location.pathname === link.href : location.pathname === "/" && activeSection === link.href)
                  ? "bg-muted text-primary"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem("selectedCourse");
              handleClick("#contact");
            }}
            className="w-full bg-primary text-primary-foreground py-3 px-4 rounded-lg font-medium text-sm mt-2 min-h-[44px] hover:bg-navy-light transition-colors"
          >
            Book counselling
          </button>
        </nav>
      )}
    </header>
  );
};

export default Header;
