"use client";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for reaching out! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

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
          <p className="text-indigo-400 font-semibold mb-4 tracking-wide">GET IN TOUCH</p>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Let's create something
            <br />
            <span className="gradient-text">extraordinary</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Have a project in mind? I'd love to hear about it. 
            Let's bring your ideas to life with cutting-edge technology.
          </p>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold mb-6 gradient-text">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-indigo-500/20 flex items-center justify-center text-2xl">
                    📧
                  </div>
                  <div>
                    <p className="text-sm text-zinc-400 mb-1">Email</p>
                    <p className="font-semibold text-lg">{personalInfo.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-purple-500/20 flex items-center justify-center text-2xl">
                    📱
                  </div>
                  <div>
                    <p className="text-sm text-zinc-400 mb-1">Phone</p>
                    <p className="font-semibold text-lg">{personalInfo.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-pink-500/20 flex items-center justify-center text-2xl">
                    📍
                  </div>
                  <div>
                    <p className="text-sm text-zinc-400 mb-1">Location</p>
                    <p className="font-semibold text-lg">Available Worldwide</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold mb-6 gradient-text">Connect with me</h3>
              <div className="flex gap-4">
                <a href={personalInfo.github} target="_blank" className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-2xl hover:bg-indigo-500/20 hover:scale-110 transition-all duration-300">
                  🐙
                </a>
                <a href={personalInfo.linkedin} target="_blank" className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-2xl hover:bg-indigo-500/20 hover:scale-110 transition-all duration-300">
                  🔗
                </a>
                <a href={`mailto:${personalInfo.email}`} className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-2xl hover:bg-indigo-500/20 hover:scale-110 transition-all duration-300">
                  ✉️
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-zinc-300">Your Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500 focus:outline-none transition-all text-white"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-zinc-300">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500 focus:outline-none transition-all text-white"
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-zinc-300">Message</label>
                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500 focus:outline-none transition-all text-white resize-none"
                  placeholder="Tell me about your project..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold hover:shadow-2xl hover:shadow-indigo-500/25 transition-all duration-300"
              >
                Send Message
                <span className="inline-block ml-2">→</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}