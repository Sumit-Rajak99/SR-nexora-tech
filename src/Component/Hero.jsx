
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Play,
  Sparkles,
  Code2,
  BrainCircuit,
  Globe
} from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#080D18] flex items-center pt-32 pb-20 px-6"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[130px]" />

        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-400/20 bg-blue-500/10 text-blue-300 text-xs tracking-wider mb-8">
            <Sparkles size={14} />
            INNOVATION • TECHNOLOGY • FUTURE
          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.12] tracking-tight text-white">
            Building The
            <br />

            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Digital Future
            </span>

            <br />
            Together.
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-gray-400 text-base md:text-lg leading-8">
            We transform ambitious ideas into powerful digital
            experiences through innovative technology, AI solutions
            and next-generation software development.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-9">

            <a
              href="#services"
              className="group flex items-center gap-3 px-7 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-300 shadow-xl shadow-blue-600/20"
            >
              Explore Our Services
              <ArrowUpRight
                size={19}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>

            <a
              href="#about"
              className="flex items-center gap-3 px-7 py-4 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/10 text-white transition-all duration-300"
            >
              <Play size={17} />
              Discover Us
            </a>

          </div>

          {/* Bottom Features */}
          <div className="flex flex-wrap gap-7 mt-12 pt-8 border-t border-white/10">

            <div className="flex items-center gap-3">
              <Code2 className="text-blue-400" size={22} />
              <span className="text-gray-400 text-sm">
                Smart Development
              </span>
            </div>

            <div className="flex items-center gap-3">
              <BrainCircuit className="text-cyan-400" size={22} />
              <span className="text-gray-400 text-sm">
                AI Innovation
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Globe className="text-blue-400" size={22} />
              <span className="text-gray-400 text-sm">
                Digital Solutions
              </span>
            </div>

          </div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative flex justify-center items-center min-h-[400px] lg:min-h-[550px]"
        >

          {/* Glow */}
          <div className="absolute w-72 h-72 md:w-[430px] md:h-[430px] bg-blue-600/20 blur-[100px] rounded-full" />

          {/* Orbit */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="absolute w-72 h-72 md:w-[440px] md:h-[440px] rounded-full border border-blue-400/20"
          >
            <div className="absolute top-8 left-16 w-3 h-3 rounded-full bg-cyan-300 shadow-[0_0_20px_#22d3ee]" />
          </motion.div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            className="absolute w-60 h-60 md:w-[350px] md:h-[350px] rounded-full border border-dashed border-cyan-400/20"
          />

          {/* Main Orb */}
          <motion.div
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-52 h-52 md:w-80 md:h-80 rounded-full flex items-center justify-center"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, #60a5fa, #1d4ed8 35%, #0b1635 70%, #080d18)",
              boxShadow:
                "inset -20px -20px 60px #020617, 0 0 80px rgba(37,99,235,0.35)"
            }}
          >
            <div className="absolute inset-5 rounded-full border border-white/10" />

            <div className="text-center">
              <Sparkles
                size={48}
                className="mx-auto text-cyan-200 mb-4"
              />
              <h2 className="text-3xl md:text-4xl font-bold tracking-widest text-white">
                NEXORA
              </h2>
              <p className="text-xs text-blue-100 tracking-[5px] mt-2">
                INNOVATE BEYOND
              </p>
            </div>
          </motion.div>

          {/* Floating Card */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-16 right-0 md:right-4 p-4 rounded-2xl border border-white/10 bg-[#111c31]/80 backdrop-blur-xl"
          >
            <BrainCircuit className="text-cyan-400 mb-2" size={24} />
            <p className="text-white text-sm font-semibold">AI Powered</p>
            <p className="text-gray-500 text-xs">Intelligent Solutions</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute bottom-16 left-0 md:left-0 p-4 rounded-2xl border border-white/10 bg-[#111c31]/80 backdrop-blur-xl"
          >
            <Code2 className="text-blue-400 mb-2" size={24} />
            <p className="text-white text-sm font-semibold">Next Gen Tech</p>
            <p className="text-gray-500 text-xs">Built For Tomorrow</p>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
