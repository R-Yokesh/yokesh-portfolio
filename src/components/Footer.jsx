"use client";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 py-12 px-4 md:px-8 mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <h3 className="text-2xl font-bold gradient-text">YOKESH</h3>
            <p className="text-sm text-zinc-500 mt-2">Building digital experiences that matter</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap gap-6 justify-center"
          >
            <a href="#projects" className="text-sm text-zinc-400 hover:text-white transition-colors">Work</a>
            <a href="#skills" className="text-sm text-zinc-400 hover:text-white transition-colors">Skills</a>
            <a href="#experience" className="text-sm text-zinc-400 hover:text-white transition-colors">Experience</a>
            <a href="#contact" className="text-sm text-zinc-400 hover:text-white transition-colors">Contact</a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-zinc-500 text-center"
          >
            © {currentYear} Yokesh. All rights reserved.
          </motion.div>
        </div>
      </div>
    </footer>
  );
}