"use client";
import { motion } from "framer-motion";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section className="py-24 px-4 md:px-8 bg-gradient-to-b from-white/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 font-semibold mb-4 tracking-wide">PROFESSIONAL JOURNEY</p>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Where I've made
            <br />
            <span className="gradient-text">impact</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            A track record of delivering high-quality solutions and driving 
            innovation across various roles and industries.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-px bg-gradient-to-b from-indigo-500 via-purple-500 to-transparent"></div>

          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Empty spacer for desktop */}
              <div className="hidden md:block w-1/2"></div>
              
              {/* Content Card */}
              <div className="flex-1 glass-card p-8 relative group">
                {/* Timeline Dot */}
                <div className="absolute top-8 left-0 w-4 h-4 bg-indigo-500 rounded-full -translate-x-1/2 hidden md:block ring-4 ring-indigo-500/20"></div>
                
                {/* Content */}
                <div className="flex flex-wrap justify-between items-start mb-6 gap-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold mb-2">{exp.role}</h3>
                    <p className="text-indigo-400 font-semibold">{exp.company}</p>
                  </div>
                  <span className="px-4 py-2 rounded-full bg-white/5 text-sm text-zinc-400 border border-white/10">
                    {exp.duration}
                  </span>
                </div>

                {/* Responsibilities */}
                <ul className="space-y-3">
                  {exp.points.map((point, j) => (
                    <li key={j} className="text-zinc-400 flex items-start gap-3 group-hover:text-zinc-300 transition-colors">
                      <span className="text-indigo-400 mt-1">→</span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}