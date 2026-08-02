import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiDownload, FiArrowRight, FiMail } from "react-icons/fi";
import {
  SiReact, SiNodedotjs, SiMongodb, SiGit, SiPython,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

const roles = ["CSE (Networks) Student", "Full Stack Developer", "Java Developer", "Problem Solver"];

const floatingIcons = [
  { Icon: SiReact, color: "#61DAFB", x: "8%", y: "20%", delay: 0 },
  { Icon: FaJava, color: "#ED8B00", x: "88%", y: "15%", delay: 0.8 },
  { Icon: SiNodedotjs, color: "#339933", x: "88%", y: "65%", delay: 1.6 },
  { Icon: SiMongodb, color: "#47A248", x: "6%", y: "70%", delay: 2.4 },
  { Icon: SiGit, color: "#F05032", x: "50%", y: "6%", delay: 3.2 },
];

function TypingText() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[idx];
    let timeout;
    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), 80);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(text.slice(0, -1)), 40);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setIdx((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, idx]);

  return (
    <span className="text-gradient">
      {text}
      <span className="animate-pulse text-blue-400">|</span>
    </span>
  );
}

function WorkspaceCard() {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 15}deg) rotateX(${-y * 15}deg) translateZ(20px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)";
    }
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-lg mx-auto"
      style={{ transition: "transform 0.1s ease", transformStyle: "preserve-3d" }}
    >
      {/* Glow */}
      <div className="absolute inset-0 rounded-3xl blur-3xl opacity-30"
        style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)" }} />

      {/* Main card */}
      <div className="relative glass-strong rounded-3xl p-6 border border-white/10">
        {/* Window bar */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="ml-3 text-xs text-white/40 font-mono">workspace.tsx</span>
        </div>

        {/* Code editor */}
        <div className="font-mono text-xs leading-6 space-y-1">
          <div><span className="text-violet-400">const</span> <span className="text-blue-300">developer</span> <span className="text-white/60">= {"{"}</span></div>
          <div className="pl-4"><span className="text-cyan-300">name</span><span className="text-white/60">: </span><span className="text-emerald-300">"Vaddi Vishnuvardhan"</span><span className="text-white/60">,</span></div>
          <div className="pl-4"><span className="text-cyan-300">role</span><span className="text-white/60">: </span><span className="text-emerald-300">"CSE (Networks) Student"</span><span className="text-white/60">,</span></div>
          <div className="pl-4"><span className="text-cyan-300">skills</span><span className="text-white/60">: [</span><span className="text-yellow-300">"React"</span><span className="text-white/60">, </span><span className="text-yellow-300">"Java"</span><span className="text-white/60">, </span><span className="text-yellow-300">"Node"</span><span className="text-white/60">],</span></div>
          <div className="pl-4"><span className="text-cyan-300">college</span><span className="text-white/60">: </span><span className="text-emerald-300">"MITS, Andhra Pradesh"</span></div>
          <div><span className="text-white/60">{"}"}</span></div>
          <div className="mt-2 text-white/30">// Ready to build the future 🚀</div>
        </div>

        {/* Tech icons row */}
        <div className="flex items-center gap-3 mt-5 pt-4 border-t border-white/10">
          {[
            { Icon: SiReact, color: "#61DAFB" },
            { Icon: FaJava, color: "#ED8B00" },
            { Icon: SiNodedotjs, color: "#339933" },
            { Icon: SiMongodb, color: "#47A248" },
            { Icon: SiGit, color: "#F05032" },
          ].map(({ Icon, color }, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
              className="p-2 rounded-lg glass"
              style={{ color }}
            >
              <Icon size={18} />
            </motion.div>
          ))}
        </div>

        {/* Status bar */}
        <div className="flex items-center gap-2 mt-4">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-white/40">Available for opportunities</span>
        </div>
      </div>

      {/* Floating network nodes */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-blue-400"
          style={{
            top: `${20 + i * 15}%`,
            right: `-${10 + i * 5}px`,
            boxShadow: "0 0 8px #3B82F6",
          }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
        />
      ))}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 px-6 overflow-hidden">
      {/* Floating tech icons */}
      {floatingIcons.map(({ Icon, color, x, y, delay }, i) => (
        <motion.div
          key={i}
          className="absolute hidden lg:block opacity-20 hover:opacity-60 transition-opacity"
          style={{ left: x, top: y }}
          animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 5 + i, delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon size={32} color={color} />
        </motion.div>
      ))}

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-blue-400 mb-6 border border-blue-500/20"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Open to Work · CSE Student
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight tracking-tight mb-4"
          >
            <span className="text-white">Vaddi</span>
            <br />
            <span className="text-gradient">Vishnuvardhan</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-2xl sm:text-3xl font-bold mb-6 h-10"
          >
            <TypingText />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg"
          >
            Computer Science Engineering student at MITS, Andhra Pradesh.
            Building full-stack web applications and solving real-world problems with Java, React, and Node.js.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary relative z-10 flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white"
            >
              <FiDownload /> Download Resume
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-outline flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white"
            >
              View Projects <FiArrowRight />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-gray-300 hover:text-white transition-colors"
            >
              <FiMail /> Contact Me
            </motion.button>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex gap-8 mt-10"
          >
            {[["2+", "Projects"], ["15+", "Technologies"], ["1", "Internship"]].map(([val, label]) => (
              <div key={label}>
                <div className="text-2xl font-black text-gradient-blue">{val}</div>
                <div className="text-xs text-gray-500">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right */}
        <WorkspaceCard />
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
      >
        <span className="text-xs">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>
    </section>
  );
}
