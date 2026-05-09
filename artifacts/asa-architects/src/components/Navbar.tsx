import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Interiors", href: "#interiors" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        data-testid="navbar"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.33, 1, 0.68, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 glass-dark border-b border-primary/20"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <motion.div
            className="flex flex-col cursor-pointer"
            onClick={() => handleNavClick("#home")}
            whileHover={{ scale: 1.02 }}
            data-testid="logo"
          >
            <span className="font-serif text-2xl text-primary font-light tracking-[0.15em] leading-none">
              ASA
            </span>
            <span className="text-[8px] tracking-[0.25em] text-muted-foreground uppercase leading-tight mt-0.5">
              Architects & Designers
            </span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink key={item.label} item={item} onClick={handleNavClick} />
            ))}
          </div>

          <button
            data-testid="mobile-menu-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="block w-6 h-[1px] bg-primary transition-all"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-4 h-[1px] bg-primary ml-auto transition-all"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="block w-6 h-[1px] bg-primary transition-all"
            />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
            className="fixed inset-0 z-40 bg-background flex flex-col items-center justify-center"
            data-testid="mobile-menu"
          >
            <div className="absolute inset-0 opacity-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute border-t border-primary/30"
                  style={{ top: `${i * 14}%`, left: 0, right: 0 }}
                />
              ))}
            </div>
            <div className="flex flex-col items-center gap-8 relative z-10">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, ease: [0.33, 1, 0.68, 1] }}
                  onClick={() => handleNavClick(item.href)}
                  className="font-serif text-4xl text-foreground/80 hover:text-primary transition-colors duration-300"
                  data-testid={`mobile-nav-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ item, onClick }: { item: { label: string; href: string }; onClick: (h: string) => void }) {
  return (
    <motion.button
      onClick={() => onClick(item.href)}
      className="relative text-xs tracking-[0.15em] uppercase text-foreground/70 hover:text-primary transition-colors duration-300 group"
      data-testid={`nav-${item.label.toLowerCase()}`}
      whileHover={{ y: -1 }}
    >
      {item.label}
      <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-primary transition-all duration-300 group-hover:w-full" />
    </motion.button>
  );
}
