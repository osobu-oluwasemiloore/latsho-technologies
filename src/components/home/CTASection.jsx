import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Phone, MessageCircle, Mail } from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative bg-[#0057FF] py-16 lg:py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white rounded-full blur-[100px]" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white rounded-full blur-[100px]" />
      </div>
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Ready To Get Started?
            </h2>
            <p className="mt-3 text-white/80 max-w-lg">
              Let us help you power your business with reliable tech solutions. Contact us today for a free consultation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-white text-[#0057FF] px-7 py-3.5 rounded-lg text-sm font-semibold uppercase tracking-wider hover:bg-white/90 transition-all duration-300 hover:shadow-lg"
            >
              Get A Free Quote
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 px-7 py-3.5 rounded-lg text-sm font-semibold uppercase tracking-wider hover:bg-white/20 backdrop-blur-sm transition-all duration-300"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: Phone, label: "Call Us", value: "08145323133" },
            { icon: MessageCircle, label: "WhatsApp", value: "08145323133" },
            { icon: Mail, label: "Email Us", value: "latshotechnologies@gmail.com" },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/60 uppercase tracking-wider">{label}</p>
                <p className="text-sm text-white font-medium">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}