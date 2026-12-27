
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  BrainCircuit,
  Rocket,
  Sparkles,
  Play,
  ShieldCheck,
  Zap,
} from "lucide-react";

function Home() {
  const floatingCards = [
    {
      icon: BrainCircuit,
      title: "AI Solutions",
      subtitle: "Intelligent Automation",
      position: "top-10 -left-2 md:-left-16",
      delay: 0.2,
    },
    {
      icon: Code2,
      title: "Web Development",
      subtitle: "Modern Digital Experiences",
      position: "bottom-12 -right-2 md:-right-16",
      delay: 0.5,
    },
  ];

  const stats = [
    { value: "AI", label: "Smart Solutions" },
    { value: "24/7", label: "Digital Innovation" },
    { value: "∞", label: "Possibilities" },
  ];

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#080D18] px-6 pb-16 pt-32 text-white md:px-12 lg:px-20">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[150px]" />

        <div className="absolute -bottom-40 -right-20 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[150px]" />

        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
            <Sparkles size={15} className="text-cyan-400" />

            <span className="text-xs font-medium tracking-wider text-cyan-300 md:text-sm">
              INNOVATING THE DIGITAL WORLD
            </span>

            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
          </div>

          {/* Heading */}
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl xl:text-7xl">
            Building The

            <span className="mt-2 block bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Digital Future
            </span>

            Together.
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
            We transform ideas into powerful digital experiences
            through innovative web development, intelligent AI
            solutions and next-generation technology.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">

            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30"
            >
              Start Your Project

              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-7 py-4 text-sm font-semibold text-gray-200 transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/5 hover:text-cyan-300"
            >
              <Play size={17} />
              Explore Services
            </a>

          </div>

          {/* Stats */}
          <div className="mt-16 grid max-w-lg grid-cols-3 gap-5 border-t border-white/10 pt-8">

            {stats.map((item, index) => (
              <div key={index}>
                <h3 className="text-2xl font-bold text-cyan-400 md:text-3xl">
                  {item.value}
                </h3>

                <p className="mt-2 text-xs text-gray-500 md:text-sm">
                  {item.label}
                </p>
              </div>
            ))}

          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative mx-auto flex aspect-square w-full max-w-[500px] items-center justify-center"
        >

          {/* Outer Circle */}
          <div className="absolute h-[95%] w-[95%] rounded-full border border-blue-400/10" />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[82%] w-[82%] rounded-full border border-dashed border-cyan-400/20"
          />

          {/* Orbit Circle */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[65%] w-[65%] rounded-full border border-blue-500/30"
          >
            <div className="absolute -left-2 top-1/2 h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_20px_#22d3ee]" />

            <div className="absolute -right-2 top-1/2 h-4 w-4 rounded-full bg-blue-500 shadow-[0_0_20px_#3b82f6]" />
          </motion.div>

          {/* Central Orb */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative flex h-52 w-52 items-center justify-center rounded-full border border-cyan-300/30 bg-gradient-to-br from-blue-600/30 via-blue-900/60 to-cyan-500/20 shadow-[0_0_100px_rgba(37,99,235,0.3)] backdrop-blur-xl md:h-64 md:w-64"
          >
            <div className="absolute inset-4 rounded-full border border-cyan-300/20" />

            <div className="text-center">
              <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-cyan-400 shadow-xl shadow-cyan-500/30">
                <Zap size={42} className="text-white" />
              </div>

              <h2 className="text-2xl font-black tracking-widest">
                NEXORA
              </h2>

              <p className="mt-1 text-[10px] tracking-[4px] text-cyan-300">
                TECHNOLOGY
              </p>
            </div>
          </motion.div>

          {/* Floating Cards */}
          {floatingCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 4,
                  delay: card.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`absolute ${card.position} rounded-2xl border border-white/10 bg-[#101D30]/90 p-4 shadow-2xl backdrop-blur-xl`}
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-blue-500/15 p-3 text-cyan-400">
                    <Icon size={24} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {card.title}
                    </h3>

                    <p className="mt-1 text-[10px] text-gray-400">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Bottom Trust Card */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-[#101D30]/90 px-5 py-3 shadow-xl backdrop-blur-xl"
          >
            <ShieldCheck size={19} className="text-cyan-400" />

            <span className="whitespace-nowrap text-xs font-medium text-gray-300">
              Technology Meets Innovation
            </span>
          </motion.div>

        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-gray-500 md:flex"
      >
        <span className="text-[10px] tracking-[3px]">
          SCROLL TO EXPLORE
        </span>

        <div className="h-8 w-5 rounded-full border border-cyan-400/40 p-1">
          <div className="mx-auto h-2 w-1 rounded-full bg-cyan-400" />
        </div>
      </motion.a>

    </section>
  );
}

export default Home;
