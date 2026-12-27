
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

function Contact() {
  const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    value: "@srnexora7.com",
    link: "mailto:@srnexora7.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 9926381513",
    link: "tel:+919926381513",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Bhopal, Madhya Pradesh, India",
    link: "https://maps.google.com/?q=Bhopal",
  },
];

  const socialLinks = [
    { name: "GitHub", link: "https://github.com/Sumit-Rajak99" },
    { name: "LinkedIn", link: "https://www.linkedin.com/in/sumit-rajak14/" },
    { name: "Instagram", link: "https://www.instagram.com/sr_nexora.tech/" },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#080D18] px-6 py-24 text-white md:px-12 lg:px-20"
    >
      {/* Background Glow */}
      <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-400">
            GET IN TOUCH
          </span>

          <h2 className="mt-7 text-4xl font-bold md:text-6xl">
            Let's Build Something
            <span className="block bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Extraordinary.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Have an idea, project, or business challenge?
            Let's discuss how SR Nexora Technology can help
            you turn your vision into reality.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-semibold">
              Let's Start a Conversation
            </h3>

            <p className="mt-4 leading-7 text-gray-400">
              We're always interested in discussing new projects,
              creative ideas and opportunities to collaborate.
            </p>

            <div className="mt-10 space-y-6">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    key={index}
                    href={item.link}
                    target={item.title === "Location" ? "_blank" : undefined}
                    rel={item.title === "Location" ? "noreferrer" : undefined}
                    whileHover={{ x: 8 }}
                    className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-blue-500/40 hover:bg-blue-500/[0.05]"
                  >
                    <div className="rounded-xl bg-blue-500/10 p-4 text-blue-400">
                      <Icon size={24} />
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">{item.title}</p>
                      <p className="mt-1 font-medium">{item.value}</p>
                    </div>

                    <ArrowUpRight className="ml-auto text-gray-500" />
                  </motion.a>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="mt-10">
              <p className="mb-4 text-sm text-gray-400">
                Connect With Us
              </p>

              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -5 }}
                    className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-gray-400 transition hover:border-blue-500 hover:bg-blue-500/10 hover:text-blue-400"
                  >
                    {social.name}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-white/10 bg-[#101827]/80 p-7 shadow-2xl shadow-blue-950/20 md:p-10"
          >
            <h3 className="text-2xl font-semibold">
              Send Us a Message
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Fill out the form and let's discuss your project.
            </p>

           
<form
  onSubmit={(e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    // SR Nexora WhatsApp Number
    const phoneNumber = "919926381513";

    const whatsappMessage = `
Hello SR Nexora Technology!

New Website Inquiry

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
    `;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank");
    e.currentTarget.reset();
  }}
  className="mt-8 space-y-5"
>
  <div>
    <label className="mb-2 block text-sm text-gray-300">
      Full Name
    </label>
    <input
      type="text"
      name="name"
      placeholder="Enter your name"
      required
      className="w-full rounded-xl border border-white/10 bg-[#080D18] px-5 py-4 text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
    />
  </div>

  <div>
    <label className="mb-2 block text-sm text-gray-300">
      Email Address
    </label>
    <input
      type="email"
      name="email"
      placeholder="Enter your email"
      required
      className="w-full rounded-xl border border-white/10 bg-[#080D18] px-5 py-4 text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
    />
  </div>

  <div>
    <label className="mb-2 block text-sm text-gray-300">
      Subject
    </label>
    <input
      type="text"
      name="subject"
      placeholder="How can we help?"
      required
      className="w-full rounded-xl border border-white/10 bg-[#080D18] px-5 py-4 text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
    />
  </div>

  <div>
    <label className="mb-2 block text-sm text-gray-300">
      Your Message
    </label>
    <textarea
      name="message"
      rows="4"
      placeholder="Tell us about your project..."
      required
      className="w-full resize-none rounded-xl border border-white/10 bg-[#080D18] px-5 py-4 text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
    />
  </div>

  <button
    type="submit"
    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 font-semibold text-white transition hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/20"
  >
    Send Message
    <Send
      size={18}
      className="transition group-hover:translate-x-1"
    />
  </button>
</form>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
