import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Users, Headphones } from "lucide-react";

const HERO_IMG = "https://media.base44.com/images/public/6a32c9ce35874ff90944433d/4acca5371_generated_946281b3.png";

export default function HeroSection() {
  return (
    <section className="relative bg-[#081B4B] overflow-hidden min-h-[600px] lg:min-h-[700px]">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={HERO_IMG} alt="Professional IT engineer working on servers" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081B4B] via-[#081B4B]/90 to-[#081B4B]/40" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
        backgroundSize: "80px 80px"
      }} />

      {/* Optic flare */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#0057FF]/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 lg:py-32 flex items-center min-h-[600px] lg:min-h-[700px]">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.1] tracking-tight">
              RELIABLE<br />
              <span className="text-[#0057FF]">TECH SOLUTIONS</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 text-lg lg:text-xl text-blue-100/80 leading-relaxed max-w-xl"
          >
            Professional IT, Networking, Software, CCTV & Solar Solutions for Businesses and Individuals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-[#0057FF] hover:bg-[#0046cc] text-white px-7 py-3.5 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/30"
            >
              Get Started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 px-7 py-3.5 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-300"
            >
              Our Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex flex-wrap gap-8"
          >
            {[
              { icon: Shield, label: "Reliable Services" },
              { icon: Users, label: "Expert Technicians" },
              { icon: Headphones, label: "24/7 Support" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#0057FF]/20 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-[#0057FF]" />
                </div>
                <span className="text-sm text-white/80 font-medium">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}