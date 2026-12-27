
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Users,
  GraduationCap,
  ScanFace,
  Sparkles,
  ExternalLink,
  Layers3
} from "lucide-react";

function Product() {

  const products = [
    {
      number: "01",
      name: "LeadHub CRM",
      category: "BUSINESS MANAGEMENT",
      status: "CRM PLATFORM",
      icon: Users,
      description:
        "A smart CRM platform designed to simplify lead management, organize customer relationships and streamline business operations.",
      features: [
        "Lead Management",
        "Team Collaboration",
        "Sales Tracking",
        "Role-Based Access"
      ],
      gradient: "from-blue-500 to-cyan-400",
      glow: "bg-blue-500/20",
      iconColor: "text-blue-400"
    },
    {
      number: "02",
      name: "EduFlow",
      category: "EDUCATION TECHNOLOGY",
      status: "EDTECH PLATFORM",
      icon: GraduationCap,
      description:
        "An intelligent institute management solution that helps educational institutions manage students, fees, attendance and daily operations.",
      features: [
        "Student Management",
        "Fee Management",
        "Attendance Tracking",
        "Institute Dashboard"
      ],
      gradient: "from-purple-500 to-blue-400",
      glow: "bg-purple-500/20",
      iconColor: "text-purple-400"
    },
    {
      number: "03",
      name: "Nexora FaceTrack",
      category: "AI & AUTOMATION",
      status: "AI ATTENDANCE",
      icon: ScanFace,
      description:
        "An AI-powered attendance management concept designed to simplify identity verification and attendance workflows for institutions.",
      features: [
        "Face Recognition",
        "Smart Attendance",
        "Attendance Reports",
        "Institution Management"
      ],
      gradient: "from-cyan-400 to-emerald-400",
      glow: "bg-cyan-500/20",
      iconColor: "text-cyan-400"
    }
  ];

  return (
    <section
      id="products"
      className="relative bg-[#080D18] py-28 px-6 overflow-hidden"
    >

      {/* Background Effects */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-blue-600/10 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 blur-[140px] rounded-full" />

      <div className="relative max-w-7xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-xs tracking-widest mb-6">
            <Sparkles size={14} />
            OUR DIGITAL PRODUCTS
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Innovation Built Into
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              Every Product.
            </span>
          </h2>

          <p className="text-gray-400 mt-6 text-base md:text-lg leading-8">
            We develop intelligent digital products that help
            businesses simplify operations, improve productivity
            and embrace the future of technology.
          </p>

        </motion.div>

        {/* Products Grid */}
        <div className="grid lg:grid-cols-3 gap-7">

          {products.map((product, index) => {

            const Icon = product.icon;

            return (
              <motion.div
                key={product.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15
                }}
                whileHover={{ y: -10 }}
                className="group relative rounded-3xl border border-white/10 bg-gradient-to-b from-[#111c31] to-[#090f1d] overflow-hidden transition-all duration-500 hover:border-blue-400/40"
              >

                {/* Top Glow */}
                <div className={`absolute -top-24 -right-20 w-64 h-64 ${product.glow} blur-[100px] rounded-full group-hover:scale-150 transition-transform duration-700`} />

                <div className="relative z-10 p-7">

                  {/* Product Header */}
                  <div className="flex items-center justify-between mb-8">

                    <span className="text-xs text-gray-500 tracking-[3px]">
                      PRODUCT / {product.number}
                    </span>

                    <span className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-[10px] tracking-wider text-gray-300">
                      {product.status}
                    </span>

                  </div>

                  {/* Icon Box */}
                  <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${product.gradient} p-[1px] mb-7`}>
                    <div className="w-full h-full rounded-2xl bg-[#101b30] flex items-center justify-center">
                      <Icon
                        size={37}
                        className={product.iconColor}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <p className="text-blue-400 text-[10px] tracking-[3px] mb-3">
                    {product.category}
                  </p>

                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-gray-400 text-sm leading-7 min-h-[120px]">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="mt-7 space-y-3">

                    {product.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 text-sm text-gray-300"
                      >
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${product.gradient}`} />
                        {feature}
                      </div>
                    ))}

                  </div>

                  {/* Footer */}
                  <div className="mt-9 pt-6 border-t border-white/10">

                    <a
                      href="#contact"
                      className="flex items-center justify-between text-white group/link"
                    >
                      <span className="text-sm font-semibold">
                        Explore Product
                      </span>

                      <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover/link:bg-blue-600 group-hover/link:border-blue-600 transition-all">
                        <ArrowUpRight size={19} />
                      </div>
                    </a>

                  </div>

                </div>

              </motion.div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 relative p-8 md:p-12 rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600/10 via-[#101b30] to-cyan-500/10 overflow-hidden"
        >

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">

            <div>
              <div className="flex items-center gap-2 text-blue-400 text-xs tracking-widest mb-4">
                <Layers3 size={16} />
                HAVE AN IDEA?
              </div>

              <h3 className="text-2xl md:text-4xl font-bold text-white">
                Let's Build Your Next Big Idea.
              </h3>

              <p className="text-gray-400 mt-3">
                Turn your business challenges into powerful digital products.
              </p>
            </div>

            <a
              href="#contact"
              className="shrink-0 flex items-center gap-3 px-7 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-lg shadow-blue-600/20"
            >
              Start a Project
              <ExternalLink size={18} />
            </a>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Product;
