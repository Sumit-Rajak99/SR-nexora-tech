
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: "Home", link: "home" },
    { name: "About", link: "about" },
    { name: "Services", link: "services" },
    { name: "Products", link: "products" },
    { name: "Process", link: "process" },
    { name: "Contact", link: "contact" },
    { name: "Tech Stack", link: "techstack" }
  ];

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (link) => {
    setActiveSection(link);
    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed left-0 top-0 z-50 w-full px-4 pt-4 md:px-8"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-[#080D18]/85 px-5 py-3 shadow-2xl shadow-blue-950/30 backdrop-blur-2xl md:px-7">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => handleNavClick("home")}
          className="group flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 text-xl font-black shadow-lg shadow-blue-500/30 transition duration-300 group-hover:rotate-6">
            N
          </div>

          <div>
            <h2 className="text-lg font-bold tracking-wider text-white">
              SR <span className="text-cyan-400">NEXORA</span>
            </h2>
            <p className="text-[9px] font-medium tracking-[3px] text-gray-400">
              TECHNOLOGY
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 rounded-xl border border-white/5 bg-white/[0.03] p-1.5 lg:flex">
          {navLinks.map((item) => {
            const isActive = activeSection === item.link;

            return (
              <a
                key={item.link}
                href={`#${item.link}`}
                onClick={() => handleNavClick(item.link)}
                className={`relative rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "text-white"
                    : "text-gray-400 hover:text-cyan-300"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbarActive"
                    className="absolute inset-0 rounded-lg border border-cyan-400/20 bg-gradient-to-r from-blue-600/30 to-cyan-400/20 shadow-[0_0_18px_rgba(34,211,238,0.12)]"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

                <span className="relative z-10">{item.name}</span>

                {!isActive && (
                  <span className="absolute inset-0 rounded-lg bg-white/0 transition-all duration-300 hover:bg-white/5" />
                )}
              </a>
            );
          })}
        </div>

        {/* CTA Button */}
        <a
          href="#contact"
          onClick={() => handleNavClick("contact")}
          className="hidden items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30 sm:flex"
        >
          Let's Talk
          <ArrowUpRight size={17} />
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-white transition hover:border-cyan-400/50 hover:text-cyan-400 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#080D18]/95 p-4 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => {
                const isActive = activeSection === item.link;

                return (
                  <a
                    key={item.link}
                    href={`#${item.link}`}
                    onClick={() => handleNavClick(item.link)}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "border border-cyan-400/20 bg-blue-500/20 text-cyan-300"
                        : "text-gray-300 hover:bg-white/5 hover:text-cyan-400"
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}

              <a
                href="#contact"
                onClick={() => handleNavClick("contact")}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white"
              >
                Let's Talk
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;
