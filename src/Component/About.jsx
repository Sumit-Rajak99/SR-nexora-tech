
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Target,
  Eye,
  Lightbulb,
  ShieldCheck,
  Rocket,
  Sparkles,
  Code2,
  BrainCircuit
} from "lucide-react";

function About() {

  const values = [
    {
      icon: Lightbulb,
      title: "Innovation First",
      description:
        "We embrace new technologies and creative thinking to develop smarter digital solutions."
    },
    {
      icon: ShieldCheck,
      title: "Quality Driven",
      description:
        "We focus on quality, reliability and performance in every solution we build."
    },
    {
      icon: Rocket,
      title: "Growth Mindset",
      description:
        "We build scalable solutions that help businesses evolve with changing technology."
    }
  ];

  return (
    <section
      id="about"
      className="relative bg-[#080D18] py-28 px-6 overflow-hidden"
    >

      {/* Background Effects */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-600/10 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 blur-[130px] rounded-full" />

      <div className="relative max-w-7xl mx-auto">

        {/* Main About Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT VISUAL */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >

            <div className="relative min-h-[420px] rounded-3xl border border-white/10 bg-gradient-to-br from-[#111d34] to-[#080D18] overflow-hidden flex items-center justify-center">

              {/* Grid */}
              <div
                className="absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    "linear-gradient(#60a5fa 1px, transparent 1px), linear-gradient(90deg, #60a5fa 1px, transparent 1px)",
                  backgroundSize: "40px 40px"
                }}
              />

              {/* Glow */}
              <div className="absolute w-64 h-64 bg-blue-600/30 blur-[90px] rounded-full" />

              {/* Animated Circle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border border-blue-400/30 flex items-center justify-center"
              >

                <div className="absolute inset-5 rounded-full border border-dashed border-cyan-400/30" />

                <div className="w-40 h-40 md:w-52 md:h-52 rounded-full bg-gradient-to-br from-blue-500 via-blue-700 to-[#071126] shadow-[0_0_80px_rgba(37,99,235,0.4)] flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 30,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  >
                    <span className="text-5xl md:text-6xl font-bold text-white">
                      SR
                    </span>
                  </motion.div>
                </div>

                <div className="absolute top-7 left-12 w-3 h-3 bg-cyan-300 rounded-full shadow-[0_0_20px_#22d3ee]" />

              </motion.div>

              {/* Floating Tech Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-7 left-5 md:left-8 p-4 rounded-xl border border-white/10 bg-[#111c31]/90 backdrop-blur-xl"
              >
                <div className="flex items-center gap-3">
                  <BrainCircuit className="text-cyan-400" size={25} />
                  <div>
                    <p className="text-white text-sm font-semibold">AI Innovation</p>
                    <p className="text-gray-500 text-xs">Building Intelligent Systems</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-7 right-5 md:right-8 p-4 rounded-xl border border-white/10 bg-[#111c31]/90 backdrop-blur-xl"
              >
                <div className="flex items-center gap-3">
                  <Code2 className="text-blue-400" size={25} />
                  <div>
                    <p className="text-white text-sm font-semibold">Technology</p>
                    <p className="text-gray-500 text-xs">Engineering The Future</p>
                  </div>
                </div>
              </motion.div>

            </div>

            <div className="mt-5 flex items-center gap-3 text-gray-500 text-sm">
              <Sparkles size={16} className="text-blue-400" />
              <span>Innovation begins with a vision.</span>
            </div>

          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-xs tracking-widest mb-7">
              <Sparkles size={14} />
              ABOUT SR NEXORA
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Turning Ideas Into
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Digital Reality.
              </span>
            </h2>

            <p className="mt-7 text-gray-400 leading-8 text-base md:text-lg">
              SR Nexora Technology is focused on building modern
              digital experiences, intelligent software and
              technology-driven solutions for businesses.
            </p>

            <p className="mt-5 text-gray-500 leading-8">
              From web development and SaaS platforms to AI-powered
              solutions and business automation, our goal is to turn
              complex challenges into simple, scalable and meaningful
              digital products.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 mt-8 px-6 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-300 shadow-lg shadow-blue-600/20"
            >
              Know More About Us
              <ArrowUpRight size={19} />
            </a>

          </motion.div>

        </div>

        {/* VISION & MISSION */}
        <div className="grid md:grid-cols-2 gap-6 mt-24">

          <motion.div
            whileHover={{ y: -6 }}
            className="p-8 md:p-10 rounded-2xl border border-white/10 bg-gradient-to-br from-[#111c31] to-[#0a1220]"
          >
            <div className="w-14 h-14 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center mb-6">
              <Eye size={27} className="text-blue-400" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-4">
              Our Vision
            </h3>

            <p className="text-gray-400 leading-8">
              To create a future where technology and innovation
              empower businesses, simplify everyday challenges and
              open new possibilities for growth.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="p-8 md:p-10 rounded-2xl border border-white/10 bg-gradient-to-br from-[#111c31] to-[#0a1220]"
          >
            <div className="w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center mb-6">
              <Target size={27} className="text-cyan-400" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-4">
              Our Mission
            </h3>

            <p className="text-gray-400 leading-8">
              To deliver innovative, reliable and scalable digital
              solutions through modern engineering, creativity
              and intelligent technology.
            </p>
          </motion.div>

        </div>

        {/* CORE VALUES */}
        <div className="mt-24">

          <div className="text-center mb-12">
            <p className="text-blue-400 text-xs tracking-[4px] mb-4">
              WHAT DEFINES US
            </p>

            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Our Core Values
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -6 }}
                  className="p-7 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-blue-500/[0.05] hover:border-blue-500/30 transition-all duration-300"
                >

                  <Icon size={30} className="text-blue-400 mb-6" />

                  <h3 className="text-xl text-white font-bold mb-3">
                    {value.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-7">
                    {value.description}
                  </p>

                </motion.div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
