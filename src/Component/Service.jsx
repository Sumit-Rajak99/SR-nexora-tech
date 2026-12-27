
import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Smartphone,
  Cloud,
  Workflow,
  Palette,
  ArrowUpRight,
  Sparkles
} from "lucide-react";

function Service() {

  const services = [
    {
      number: "01",
      icon: Code2,
      title: "Web Development",
      description:
        "Building powerful, scalable and high-performance websites that transform your business ideas into digital experiences.",
      tags: ["React.js", "Django", "Next.js"]
    },
    {
      number: "02",
      icon: BrainCircuit,
      title: "AI & Machine Learning",
      description:
        "Empowering businesses with intelligent AI solutions, automation and machine learning technologies.",
      tags: ["Generative AI", "LLM", "AI Agents"]
    },
    {
      number: "03",
      icon: Smartphone,
      title: "App Development",
      description:
        "Creating modern, responsive and user-friendly applications designed for seamless digital experiences.",
      tags: ["React Native", "Flutter", "Mobile"]
    },
    {
      number: "04",
      icon: Cloud,
      title: "SaaS Development",
      description:
        "Developing scalable cloud-based software products that simplify operations and accelerate business growth.",
      tags: ["Multi-Tenant", "Cloud", "API"]
    },
    {
      number: "05",
      icon: Workflow,
      title: "Business Automation",
      description:
        "Streamlining business workflows with intelligent automation to improve efficiency and productivity.",
      tags: ["CRM", "Integration", "Automation"]
    },
    {
      number: "06",
      icon: Palette,
      title: "UI/UX Design",
      description:
        "Designing beautiful, intuitive and user-centric digital interfaces that deliver meaningful experiences.",
      tags: ["Figma", "Prototyping", "Design"]
    }
  ];

  return (
    <section
      id="services"
      className="relative bg-[#080D18] py-28 px-6 overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-80 h-80 bg-blue-600/10 blur-[130px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/10 blur-[130px] rounded-full" />

      <div className="relative max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-xs tracking-widest mb-6">
            <Sparkles size={14} />
            WHAT WE DO
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Technology That
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Drives Innovation.
            </span>
          </h2>

          <p className="text-gray-400 mt-6 text-base md:text-lg leading-8">
            We combine creativity, engineering and intelligent
            technology to build digital solutions that help
            businesses move forward.
          </p>

        </motion.div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {services.map((service, index) => {

            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1
                }}
                whileHover={{ y: -8 }}
                className="group relative p-8 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#111c31] to-[#0a1220] hover:border-blue-500/40 transition-all duration-500 overflow-hidden"
              >

                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/[0.08] to-cyan-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">

                  {/* Top */}
                  <div className="flex items-center justify-between mb-8">

                    <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-blue-500/10 border border-blue-400/20 group-hover:bg-blue-500/20 group-hover:scale-110 transition-all duration-300">
                      <Icon
                        size={27}
                        className="text-blue-400"
                      />
                    </div>

                    <span className="text-gray-600 text-sm font-medium">
                      / {service.number}
                    </span>

                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-7 min-h-[100px]">
                    {service.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-6">

                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.07] text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}

                  </div>

                  {/* Bottom */}
                  <div className="mt-8 pt-5 border-t border-white/[0.08] flex items-center justify-between">

                    <span className="text-sm text-gray-300 group-hover:text-blue-400 transition-colors">
                      Explore Service
                    </span>

                    <ArrowUpRight
                      size={19}
                      className="text-gray-500 group-hover:text-blue-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                    />

                  </div>

                </div>

              </motion.div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >

          <p className="text-gray-400 mb-5">
            Have a project in mind? Let's build something extraordinary.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-lg shadow-blue-600/20"
          >
            Discuss Your Project
            <ArrowUpRight size={18} />
          </a>

        </motion.div>

      </div>
    </section>
  );
}

export default Service;
