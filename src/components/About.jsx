import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { stats, education } from "../data/portfolio";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";

function StatCard({ label, value, color, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="glass-strong rounded-2xl p-5 text-center border border-white/10"
    >
      <div className="text-3xl font-black mb-1" style={{ color }}>{value}</div>
      <div className="text-xs text-slate-400">{label}</div>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">About Me</span>
          <h2 className="section-title text-white mt-2">
            Who I <span className="text-gradient">Am</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Profile + Contact */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center lg:items-start gap-8"
          >
            {/* Profile avatar */}
            <div className="relative">
              <div
                className="w-44 h-44 rounded-full"
                style={{
                  background: "linear-gradient(135deg, #3B82F6, #8B5CF6, #06B6D4)",
                  padding: "3px",
                }}
              >
                <div
                  className="w-full h-full rounded-full flex items-center justify-center text-6xl"
                  style={{ background: "#0F172A" }}
                >
                  👨‍💻
                </div>
              </div>
              <div className="absolute inset-0 rounded-full animate-spin-slow" style={{ animationDuration: "10s" }}>
                <div
                  className="absolute -top-1 left-1/2 w-3.5 h-3.5 rounded-full bg-blue-500"
                  style={{ boxShadow: "0 0 10px #3B82F6" }}
                />
              </div>
            </div>

            {/* Contact info */}
            <div className="space-y-3 w-full">
              {[
                { Icon: FiMail, text: "vaddivishnuvardhan1@gmail.com", color: "#3B82F6" },
                { Icon: FiPhone, text: "+91 8919893087", color: "#8B5CF6" },
                { Icon: FiMapPin, text: "Andhra Pradesh, India", color: "#06B6D4" },
              ].map(({ Icon, text, color }) => (
                <div key={text} className="flex items-center gap-3 glass rounded-xl px-4 py-3">
                  <Icon style={{ color }} size={15} />
                  <span className="text-sm text-slate-300">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Bio + Education */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* Bio */}
            <div className="glass-strong rounded-2xl p-6 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-3">Introduction</h3>
              <p className="text-slate-300 leading-relaxed text-sm">
                I am a Computer Science Engineering student specializing in Computer Science and
                Engineering (Networks). I enjoy building scalable full-stack web applications and
                solving real-world problems through software. My interests include Java, Data
                Structures &amp; Algorithms, React.js, Node.js, MongoDB, Networking, and modern web
                technologies. I continuously improve my technical and communication skills while
                preparing for Software Development Engineer roles.
              </p>
            </div>

            {/* Education */}
            <div className="glass-strong rounded-2xl p-6 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-4">Education</h3>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex gap-4 items-start"
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0 mt-0.5"
                      style={{ background: `${edu.color}18`, border: `1px solid ${edu.color}30` }}
                    >
                      {edu.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-white font-semibold text-sm">{edu.degree}</div>
                      <div className="text-slate-400 text-xs mt-0.5">{edu.branch}</div>
                      <div className="text-slate-500 text-xs">{edu.institution}</div>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-slate-500">{edu.period}</span>
                        <span
                          className="text-xs font-semibold px-2 py-0.5 rounded-full"
                          style={{ background: `${edu.color}18`, color: edu.color }}
                        >
                          {edu.score}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
