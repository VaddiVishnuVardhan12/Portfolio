import { motion } from "framer-motion";
import { certificates, codingProfiles } from "../data/portfolio";
import { FiGithub, FiLinkedin, FiExternalLink } from "react-icons/fi";
import { SiLeetcode, SiHackerrank } from "react-icons/si";

const profileIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  leetcode: SiLeetcode,
  hackerrank: SiHackerrank,
};

export default function Certificates() {
  return (
    <>
      {/* Certificates */}
      <section id="certificates" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-yellow-400 text-sm font-semibold tracking-widest uppercase">Achievements</span>
            <h2 className="section-title text-white mt-2">
              Certificates &amp; <span className="text-gradient">Recognition</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-strong rounded-2xl p-6 border border-white/10 group cursor-default relative overflow-hidden"
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl"
                  style={{ background: cert.color }}
                />
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                  style={{ background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)` }}
                />

                <div className="text-4xl mb-4">{cert.icon}</div>
                <h3 className="text-white font-bold mb-1">{cert.title}</h3>
                <div className="text-sm mb-1" style={{ color: cert.color }}>{cert.issuer}</div>
                <div className="text-xs text-slate-500">{cert.year}</div>

                {/* Reflection effect */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-white/2 to-transparent rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coding Profiles */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Online Presence</span>
            <h2 className="text-3xl font-bold text-white mt-2">
              Coding <span className="text-gradient">Profiles</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {codingProfiles.map((profile, i) => {
              const Icon = profileIcons[profile.icon];
              return (
                <motion.a
                  key={profile.name}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="glass-strong rounded-2xl p-5 border border-white/10 group relative overflow-hidden"
                  style={{ borderTop: `2px solid ${profile.color}40` }}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity"
                    style={{ background: profile.color }}
                  />
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-xl" style={{ background: `${profile.color}20` }}>
                      <Icon size={20} style={{ color: profile.color }} />
                    </div>
                    <span className="font-bold text-white">{profile.name}</span>
                  </div>
                  <div className="text-sm text-slate-400 mb-1">{profile.handle}</div>
                  <div className="text-xs font-semibold" style={{ color: profile.color }}>{profile.stat}</div>
                  <FiExternalLink size={12} className="absolute top-4 right-4 text-gray-600 group-hover:text-gray-400 transition-colors" />
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
