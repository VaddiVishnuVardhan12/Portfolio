import { motion } from "framer-motion";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-emerald-400 text-sm font-semibold tracking-widest uppercase">Internship</span>
          <h2 className="section-title text-white mt-2">
            Work <span className="text-gradient">Experience</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-violet-500/50 to-transparent" />

          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className={`relative flex items-start gap-6 mb-12 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } flex-row pl-16 md:pl-0`}
            >
              {/* Dot */}
              <div
                className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full border-2 border-white z-10 mt-6"
                style={{
                  background: exp.color,
                  boxShadow: `0 0 15px ${exp.color}, 0 0 30px ${exp.color}50`,
                }}
              >
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{ background: exp.color }}
                  animate={{ scale: [1, 1.8, 1], opacity: [0.8, 0, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>

              {/* Card */}
              <div className={`w-full md:w-5/12 ${i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glass-strong rounded-2xl p-6 border border-white/10"
                  style={{ borderLeft: `3px solid ${exp.color}` }}
                >
                  <div className="text-xs font-semibold mb-2 px-2 py-1 rounded-full inline-block"
                    style={{ background: `${exp.color}20`, color: exp.color }}>
                    {exp.period}
                  </div>
                  <h3 className="text-lg font-bold text-white mt-2">{exp.role}</h3>
                  <div className="text-sm font-medium mb-3" style={{ color: exp.color }}>{exp.company}</div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span key={t} className="text-xs px-2 py-1 rounded-lg glass text-gray-300 border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
