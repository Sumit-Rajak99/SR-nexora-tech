
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  ArrowUp,
} from "lucide-react";

function Footer() {
  const quickLinks = [
    { name: "Home", link: "#home" },
    { name: "About Us", link: "#about" },
    { name: "Services", link: "#services" },
    { name: "Products", link: "#products" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" },
  ];

  const services = [
    "Web Development",
    "AI & Machine Learning",
    "App Development",
    "SaaS Development",
    "Business Automation",
    "UI/UX Design",
  ];

  const socialLinks = [
    { name: "GitHub", link: "https://github.com/" },
    { name: "LinkedIn", link: "https://linkedin.com/" },
    { name: "Instagram", link: "https://instagram.com/" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#060B14] px-6 pt-20 text-white md:px-12 lg:px-20">

      {/* Background Glow */}
      <div className="absolute -right-40 top-10 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Top Footer */}
        <div className="grid gap-14 border-b border-white/10 pb-16 md:grid-cols-2 lg:grid-cols-4">

          {/* Company Branding */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 text-xl font-bold shadow-lg shadow-blue-500/20">
                N
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-wide">
                  SR NEXORA
                </h2>
                <p className="text-xs tracking-[3px] text-blue-400">
                  TECHNOLOGY
                </p>
              </div>
            </a>

            <p className="mt-7 max-w-xs text-sm leading-7 text-gray-400">
              Empowering businesses with innovative technology,
              intelligent AI solutions and powerful digital
              experiences.
            </p>

            <p className="mt-5 text-sm font-medium text-blue-400">
              Beyond Technology. Into Possibilities.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-400 transition hover:border-blue-500 hover:text-blue-400"
                >
                  {social.name}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-7 text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.link}
                    className="group flex items-center gap-2 text-sm text-gray-400 transition hover:translate-x-1 hover:text-blue-400"
                  >
                    {item.name}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-7 text-lg font-semibold">
              Our Services
            </h3>

            <ul className="space-y-4">
              {services.map((service) => (
                <li
                  key={service}
                  className="text-sm text-gray-400 transition hover:translate-x-1 hover:text-blue-400"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="mb-7 text-lg font-semibold">
              Contact Us
            </h3>

            <div className="space-y-6">

              <a
                href="mailto:contact@srnexora7.com"
                className="flex items-start gap-4 text-sm text-gray-400 transition hover:text-blue-400"
              >
                <Mail size={19} className="shrink-0 text-blue-400" />
                <span>contact@srnexora7.com</span>
              </a>

              <a
                href="tel:+919926381513"
                className="flex items-center gap-4 text-sm text-gray-400 transition hover:text-blue-400"
              >
                <Phone size={19} className="text-blue-400" />
                +91 9926381513
              </a>

              <a
                href="https://maps.google.com/?q=Bhopal"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 text-sm text-gray-400 transition hover:text-blue-400"
              >
                <MapPin size={19} className="shrink-0 text-blue-400" />
                Bhopal, Madhya Pradesh, India
              </a>
            </div>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold transition hover:scale-105"
            >
              Let's Talk
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 py-7 text-center md:flex-row md:text-left">

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} SR Nexora Technology.
            All Rights Reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            <a href="#contact" className="transition hover:text-blue-400">
              Privacy Policy
            </a>

            <a href="#contact" className="transition hover:text-blue-400">
              Terms & Conditions
            </a>
          </div>

          <button
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
          >
            Back to Top
            <ArrowUp size={17} />
          </button>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
