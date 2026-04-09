"use client";
import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";

const skillIcons: Record<string, string> = {
  "React": "⚛️",
  "Next.js": "▲",
  "TypeScript": "📘",
  "Node.js": "🟢",
  "Python": "🐍",
  "Tailwind CSS": "🎨",
  "MongoDB": "🍃",
  "PostgreSQL": "🐘",
  "Firebase": "🔥",
  "Git": "📝",
  "Docker": "🐳",
  "AWS": "☁️",
};

export default function Skills() {
  return (
    <section className="py-24 px-4 md:px-8 bg-gradient-to-b from-transparent to-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 font-semibold mb-4 tracking-wide">TECHNICAL EXPERTISE</p>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Tools I master to
            <br />
            <span className="gradient-text">build magic</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Leveraging cutting-edge technologies to create robust, scalable, and 
            performant web applications that solve real-world problems.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 group hover:scale-[1.02] transition-all duration-300"
            >
              <h3 className="text-xl font-bold mb-6 gradient-text">{skill.category}</h3>
              <div className="flex flex-wrap gap-3">
                {skill.items.map((item, j) => (
                  <span
                    key={j}
                    className="px-4 py-2 rounded-full bg-white/5 text-zinc-300 text-sm group-hover:bg-indigo-500/10 group-hover:text-indigo-400 transition-all duration-300 inline-flex items-center gap-2"
                  >
                    {skillIcons[item] && <span>{skillIcons[item]}</span>}
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}