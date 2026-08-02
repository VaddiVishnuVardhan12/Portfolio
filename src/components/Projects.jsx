import { useRef } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "../data/portfolio";

function ProjectCard({ title, description, tech, features, github, live, color, index }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
    card.style.boxShadow = `0 24px 48px rgba(0,0,0,0.4), 0 0 30px ${color}20`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1000px) rotateY(0) rotateX(0) translateY(0)";
      cardRef.current.style.boxShadow = "";
    }
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-strong rounded-2xl overflow-hidden border border-white/10 group flex flex-col"
      style={{ transition: "transform 0.15s ease, box-shadow 0.3s ease", background: "rgba(15,23,42,0.6)" }}
    >
      {/* Color header bar */}
      <div
        className="h-1.5 w-full"
        style={{ background: `linear-gradient(90deg, ${color}, ${color}60)` }}
      />

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        {/* Title row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-lg font-bold text-white leading-snug">{title}</h3>
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ background: `${color}18`, border: `1px solid ${color}30` }}
          >
            <div className="w-2 h-2 rounded-full" style={{ background: color }} />
          </div>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-4">{description}</p>

        {/* Feature badges */}
        {features && features.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {features.map((f) => (
              <span
                key={f}
                className="text-xs px-2 py-0.5 rounded-md text-slate-300"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                {f}
              </span>
            ))}
          </div>
        )}

        {/* Tech chips */}
        <div className="flex flex-wrap gap-2 mb-5 mt-auto">
          {tech.map((t) => (
            <span
              key={t}
              className="text-xs px-2.5 py-1 rounded-full font-medium"
              style={{ background: `${color}12`, color, border: `1px solid ${color}25` }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <motion.a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium glass border border-white/10 text-slate-300 hover:text-white hover:border-white/25 transition-all"
          >
            <FiGithub size={14} /> GitHub
          </motion.a>
          <motion.a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white"
            style={{ background: `linear-gradient(135deg, ${color}, ${color}80)` }}
          >
            <FiExternalLink size={14} /> Live Demo
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 text-sm font-semibold tracking-widest uppercase">Portfolio</span>
          <h2 className="section-title text-white mt-2">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            Projects I have built that demonstrate my full-stack development skills.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} {...project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
