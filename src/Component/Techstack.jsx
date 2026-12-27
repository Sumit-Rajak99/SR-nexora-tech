
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  BrainCircuit,
  Smartphone,
  Cloud,
  Wrench,
  Globe,
} from "lucide-react";

function Techstack() {
  const categories = [
    {
      title: "Frontend Development",
      icon: Globe,
      description: "Building modern and responsive user interfaces.",
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React.js",
        "Tailwind CSS",
        "Bootstrap",
      ],
    },
    {
      title: "Backend Development",
      icon: Code2,
      description: "Powerful server-side applications and APIs.",
      technologies: [
        "Python",
        "Django",
        "Django REST Framework",
        "Node.js",
        "REST API",
      ],
    },
    {
      title: "Database",
      icon: Database,
      description: "Reliable database management and storage.",
      technologies: [
        "MySQL",
        "PostgreSQL",
        "SQLite",
        "MongoDB",
      ],
    },
    {
      title: "AI & Machine Learning",
      icon: BrainCircuit,
      description: "Intelligent solutions powered by AI.",
      technologies: [
        "Python",
        "Machine Learning",
        "Generative AI",
        "LangChain",
        "OpenCV",
        "LLMs",
      ],
    },
    {
      title: "App & UI/UX Design",
      icon: Smartphone,
      description: "Creating seamless digital experiences.",
      technologies: [
        "Figma",
        "Responsive Design",
        "UI/UX",
        "Prototyping",
      ],
    },
    {
      title: "Tools & Deployment",
      icon: Wrench,
      description: "Development, collaboration and deployment tools.",
      technologies: [
        "Git",
        "GitHub",
        "Postman",
        "VS Code",
        "Vercel",
      ],
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#080D18] px-6 py-24 text-white md:px-12 lg:px-20">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
            <Code2 size={16} className="text-cyan-400" />
            <span className="text-xs font-semibold tracking-[2px] text-cyan-300">
              OUR TECHNOLOGIES
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Powered By{" "}
            <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Modern Technology
            </span>
          </h2>

          <p className="mt-6 text-sm leading-7 text-gray-400 md:text-base">
            We leverage modern technologies, powerful frameworks
            and innovative tools to build scalable, secure and
            future-ready digital solutions.
          </p>
        </motion.div>

        {/* Technology Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D1728]/80 p-7 transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_15px_45px_rgba(34,211,238,0.08)]"
              >
                {/* Card Glow */}
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-500/0 blur-3xl transition-all duration-500 group-hover:bg-blue-500/15" />

                {/* Icon */}
                <div className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-blue-600/20 to-cyan-400/10 text-cyan-400 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-cyan-500/20">
                  <Icon size={27} />
                </div>

                {/* Title */}
                <h3 className="relative text-xl font-bold text-white">
                  {category.title}
                </h3>

                <p className="relative mt-3 min-h-12 text-sm leading-6 text-gray-400">
                  {category.description}
                </p>

                {/* Technologies */}
                <div className="relative mt-6 flex flex-wrap gap-2">
                  {category.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-gray-300 transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Bottom Line */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />

              </motion.div>
            );
          })}

        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <p className="text-sm text-gray-400">
            Always exploring. Always innovating.
            <span className="ml-2 font-semibold text-cyan-400">
              That's the Nexora way.
            </span>
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Techstack;
