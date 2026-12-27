
import { motion } from "framer-motion";
import {
  Search,
  Lightbulb,
  Palette,
  Code2,
  FlaskConical,
  Rocket,
  ArrowRight,
  Sparkles
} from "lucide-react";

function Process() {

  const steps = [
    {
      number: "01",
      title: "Discover",
      subtitle: "Understanding Your Vision",
      description:
        "We understand your business goals, challenges and requirements to identify the right digital solution.",
      icon: Search,
      color: "text-blue-400",
      glow: "bg-blue-500"
    },
    {
      number: "02",
      title: "Strategize",
      subtitle: "Planning The Right Approach",
      description:
        "We define the project roadmap, select the right technologies and create a clear development strategy.",
      icon: Lightbulb,
      color: "text-cyan-400",
      glow: "bg-cyan-500"
    },
    {
      number: "03",
      title: "Design",
      subtitle: "Crafting Digital Experiences",
      description:
        "We create modern, intuitive and user-focused interfaces that combine aesthetics with functionality.",
      icon: Palette,
      color: "text-purple-400",
      glow: "bg-purple-500"
    },
    {
      number: "04",
      title: "Develop",
      subtitle: "Turning Ideas Into Reality",
      description:
        "Our development process transforms approved designs into scalable, secure and high-performance applications.",
      icon: Code2,
      color: "text-blue-400",
      glow: "bg-blue-500"
    },
    {
      number: "05",
      title: "Test",
      subtitle: "Quality & Performance",
      description:
        "We test functionality, responsiveness, performance and reliability to deliver a quality product.",
      icon: FlaskConical,
      color: "text-orange-400",
      glow: "bg-orange-500"
    },
    {
      number: "06",
      title: "Launch",
      subtitle: "Bringing Your Vision Live",
      description:
        "We deploy the final product and help you move forward with a reliable digital solution.",
      icon: Rocket,
      color: "text-emerald-400",
      glow: "bg-emerald-500"
    }
  ];

  return (
    <section
      id="process"
      className="relative bg-[#080D18] py-28 px-6 overflow-hidden"
    >

      {/* Background Effects */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-blue-600/10 blur-[140px] rounded-full" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-cyan-500/10 blur-[140px] rounded-full" />

      <div className="relative max-w-7xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-xs tracking-widest mb-6">
            <Sparkles size={14} />
            HOW WE WORK
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            From Vision To
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              Reality.
            </span>
          </h2>

          <p className="text-gray-400 mt-6 text-base md:text-lg leading-8">
            Every great digital product starts with a clear vision.
            Our structured process ensures that every idea moves
            towards a meaningful solution.
          </p>

        </motion.div>

        {/* Process Timeline */}
        <div className="relative">

          {/* Connecting Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/0 via-blue-500/50 to-cyan-500/0 -translate-x-1/2" />

          <div className="space-y-10 lg:space-y-16">

            {steps.map((step, index) => {

              const Icon = step.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={step.number}
                  initial={{
                    opacity: 0,
                    x: isLeft ? -50 : 50
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: 0.1
                  }}
                  className={`relative flex flex-col lg:flex-row items-center gap-8 ${
                    isLeft ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >

                  {/* Content Card */}
                  <div className="w-full lg:w-[calc(50%-50px)]">

                    <motion.div
                      whileHover={{ y: -6 }}
                      className="group relative p-7 md:p-9 rounded-2xl border border-white/10 bg-gradient-to-br from-[#111c31] to-[#0a1220] hover:border-blue-500/40 transition-all duration-500 overflow-hidden"
                    >

                      {/* Hover Glow */}
                      <div className={`absolute -top-20 -right-20 w-48 h-48 ${step.glow}/10 blur-[70px] rounded-full group-hover:scale-150 transition-transform duration-500`} />

                      <div className="relative z-10">

                        <div className="flex items-center justify-between mb-7">

                          <span className="text-sm font-semibold tracking-[3px] text-gray-500">
                            STEP / {step.number}
                          </span>

                          <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
                            <Icon size={23} className={step.color} />
                          </div>

                        </div>

                        <p className={`text-xs tracking-[2px] mb-3 ${step.color}`}>
                          {step.subtitle.toUpperCase()}
                        </p>

                        <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors">
                          {step.title}
                        </h3>

                        <p className="text-gray-400 text-sm leading-7">
                          {step.description}
                        </p>

                        <div className="mt-7 flex items-center gap-2 text-gray-500 text-xs">
                          <span className={`w-2 h-2 rounded-full ${step.glow}`} />
                          SR Nexora Workflow
                        </div>

                      </div>

                    </motion.div>

                  </div>

                  {/* Center Number */}
                  <div className="hidden lg:flex relative z-10 w-12 h-12 shrink-0 rounded-full bg-[#080D18] border border-blue-500/50 items-center justify-center shadow-[0_0_25px_rgba(37,99,235,0.25)]">
                    <span className="text-blue-400 text-sm font-bold">
                      {step.number}
                    </span>
                  </div>

                  {/* Empty Space */}
                  <div className="hidden lg:block w-[calc(50%-50px)]" />

                </motion.div>
              );
            })}

          </div>

        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >

          <p className="text-gray-400 mb-6">
            Have an idea? Let's turn it into something extraordinary.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-lg shadow-blue-600/20"
          >
            Start Your Project
            <ArrowRight size={19} />
          </a>

        </motion.div>

      </div>
    </section>
  );
}

export default Process;
