import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";

const ABOUT_IMG_1 = "https://media.base44.com/images/public/6a32c9ce35874ff90944433d/ba3399a71_generated_e0d76a42.png";
const ABOUT_IMG_2 = "https://media.base44.com/images/public/6a32c9ce35874ff90944433d/33cf1d572_generated_5df25005.png";

const features = [
  "Quality & Reliable Services",
  "Affordable Pricing",
  "Fast Service Delivery",
  "Customer Satisfaction Guaranteed",
];

export default function AboutPreview() {
  return (
    <section className="py-20 lg:py-28 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-xl overflow-hidden aspect-[3/4]">
                <img src={ABOUT_IMG_1} alt="Modern server room" className="w-full h-full object-cover" />
              </div>
              <div className="relative rounded-xl overflow-hidden aspect-[3/4] mt-8">
                <img src={ABOUT_IMG_2} alt="Network infrastructure" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#0057FF] text-white rounded-xl px-6 py-4 shadow-xl shadow-blue-500/20">
              <div className="text-center">
                <span className="font-display font-bold text-3xl">8+</span>
                <p className="text-sm text-white/80 mt-0.5">Years of Experience</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0057FF] mb-3">About Us</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#081B4B] leading-tight tracking-tight">
              Your Trusted Technology Partner
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Latsho Technologies is a modern ICT company dedicated to providing reliable and innovative technology solutions. We help businesses improve productivity, security and connectivity through smart and dependable systems.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#0057FF] shrink-0" />
                  <span className="text-sm font-medium text-[#081B4B]">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-6">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 bg-[#0057FF] hover:bg-[#0046cc] text-white px-6 py-3 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25"
              >
                Read More About Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-4 pt-6 border-t border-border">
              <div className="w-12 h-12 rounded-full bg-[#081B4B] flex items-center justify-center text-white font-display font-bold text-sm">AL</div>
              <div>
                <p className="font-display font-semibold text-[#081B4B] text-sm">Abdul Latif</p>
                <p className="text-xs text-muted-foreground">Managing Director</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}