"use client";
import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import { useState } from "react";

export default function Projects() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 font-semibold mb-4 tracking-wide">FEATURED WORK</p>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Projects that define
            <br />
            <span className="gradient-text">excellence</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Each project represents a unique challenge solved with creativity, 
            technical expertise, and attention to detail.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onHoverStart={() => setHoveredId(project.id)}
              onHoverEnd={() => setHoveredId(null)}
              className="group relative glass-card overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className="p-8">
                {/* Project Header */}
                <div className="mb-6">
                  <span className="text-sm text-indigo-400 font-semibold uppercase tracking-wider">
                    {project.subtitle}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold mt-3 mb-4">{project.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{project.description}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.slice(0, 4).map((tag, j) => (
                    <span
                      key={j}
                      className="px-3 py-1.5 rounded-full bg-white/5 text-sm text-zinc-300 hover:bg-indigo-500/10 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Expandable Details */}
                <motion.div
                  animate={{ 
                    height: hoveredId === project.id ? "auto" : 0, 
                    opacity: hoveredId === project.id ? 1 : 0,
                    marginTop: hoveredId === project.id ? "1.5rem" : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 border-t border-white/10">
                    <p className="font-semibold mb-4 text-indigo-400">Key Features:</p>
                    <ul className="space-y-3">
                      {project.keyFeatures.slice(0, 3).map((feature, j) => (
                        <li key={j} className="text-sm text-zinc-400 flex items-start gap-3">
                          <span className="text-indigo-400 mt-0.5">▹</span>
                          <span className="leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                {/* View Link */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 mt-6 text-indigo-400 font-semibold group/link hover:gap-3 transition-all"
                >
                  View Case Study
                  <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                </a>
              </div>

              {/* Hover Gradient Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/5 group-hover:to-purple-500/5 transition-all duration-500 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}