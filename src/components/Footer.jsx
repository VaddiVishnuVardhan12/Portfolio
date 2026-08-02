import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const socials = [
  { Icon: FiGithub, url: "https://github.com/VaddiVishnuVardhan12" },
  { Icon: FiLinkedin, url: "https://www.linkedin.com/in/vishnu-vardhan-67056927a" },
  { Icon: FiMail, url: "mailto:vaddivishnuvardhan1@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <div className="text-gradient font-bold text-lg mb-1">Vaddi Vishnuvardhan</div>
          <div className="text-gray-500 text-xs">Designed &amp; Developed by Vaddi Vishnuvardhan</div>
        </div>

        <div className="flex items-center gap-3">
          {socials.map(({ Icon, url }) => (
            <motion.a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -2 }}
              className="w-9 h-9 rounded-xl glass flex items-center justify-center border border-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <Icon size={16} />
            </motion.a>
          ))}
        </div>

        <div className="text-gray-600 text-xs">
          © {new Date().getFullYear()} All rights reserved.
        </div>
      </div>
    </footer>
  );
}
