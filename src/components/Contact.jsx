import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin } from "react-icons/fi";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const formRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // Replace with your EmailJS credentials
      await emailjs.sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        formRef.current,
        "YOUR_PUBLIC_KEY"
      );
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
    setTimeout(() => setStatus(null), 4000);
  };

  const contactInfo = [
    { Icon: FiMail, label: "Email", value: "vaddivishnuvardhan1@gmail.com", color: "#3B82F6" },
    { Icon: FiPhone, label: "Phone", value: "+91 8919893087", color: "#8B5CF6" },
    { Icon: FiMapPin, label: "Location", value: "Andhra Pradesh, India", color: "#06B6D4" },
  ];

  const socials = [
    { Icon: FiGithub, url: "https://github.com/VaddiVishnuVardhan12", color: "#ffffff" },
    { Icon: FiLinkedin, url: "https://www.linkedin.com/in/vishnu-vardhan-67056927a", color: "#0A66C2" },
    { Icon: FiMail, url: "mailto:vaddivishnuvardhan1@gmail.com", color: "#06B6D4" },
  ];

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Get In Touch</span>
          <h2 className="section-title text-white mt-2">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            Have a project in mind or want to discuss opportunities? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {contactInfo.map(({ Icon, label, value, color }) => (
              <div key={label} className="flex items-center gap-4 glass-strong rounded-2xl p-5 border border-white/10">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}20`, border: `1px solid ${color}40` }}>
                  <Icon style={{ color }} size={20} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">{label}</div>
                  <div className="text-white font-medium">{value}</div>
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="glass-strong rounded-2xl p-5 border border-white/10">
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-4">Follow Me</div>
              <div className="flex gap-4">
                {socials.map(({ Icon, url, color }) => (
                  <motion.a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-xl glass flex items-center justify-center border border-white/10 hover:border-white/30 transition-colors"
                    style={{ color }}
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="glass-strong rounded-2xl p-5 border border-emerald-500/20">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 font-semibold">Available for opportunities</span>
              </div>
              <p className="text-slate-400 text-sm mt-2">
                Currently open to internships, full-time roles, and collaborative projects.
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="glass-strong rounded-3xl p-8 border border-white/10 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { name: "name", label: "Your Name", type: "text" },
                  { name: "email", label: "Email Address", type: "email" },
                ].map(({ name, label, type }) => (
                  <div key={name} className="relative group">
                    <input
                      type={type}
                      name={name}
                      value={form[name]}
                      onChange={handleChange}
                      required
                      placeholder=" "
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white text-sm peer transition-all focus:border-blue-500/50 focus:bg-white/8"
                    />
                    <label className="absolute left-4 top-4 text-gray-500 text-xs transition-all peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-blue-400 peer-focus:text-xs peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-xs">
                      {label}
                    </label>
                  </div>
                ))}
              </div>

              <div className="relative">
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  placeholder=" "
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white text-sm peer transition-all focus:border-blue-500/50"
                />
                <label className="absolute left-4 top-4 text-gray-500 text-xs transition-all peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-blue-400 peer-focus:text-xs peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-xs">
                  Subject
                </label>
              </div>

              <div className="relative">
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder=" "
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white text-sm peer transition-all focus:border-blue-500/50 resize-none"
                />
                <label className="absolute left-4 top-4 text-gray-500 text-xs transition-all peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-blue-400 peer-focus:text-xs peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-xs">
                  Message
                </label>
              </div>

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-primary relative z-10 flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-white disabled:opacity-60"
              >
                {status === "sending" ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                ) : (
                  <><FiSend /> Send Message</>
                )}
              </motion.button>

              {status === "success" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="text-center text-emerald-400 text-sm">
                  ✅ Message sent successfully!
                </motion.div>
              )}
              {status === "error" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="text-center text-red-400 text-sm">
                  ❌ Failed to send. Please try again.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
