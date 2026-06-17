import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Monitor, Network, Code, Camera, Sun, ArrowRight } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";

const services = [
  {
    icon: Monitor,
    title: "IT Support",
    description: "Professional IT support, maintenance and troubleshooting services for businesses of all sizes.",
  },
  {
    icon: Network,
    title: "Networking",
    description: "Network installation, configuration, fiber link and internet solutions for seamless connectivity.",
  },
  {
    icon: Code,
    title: "Software Solutions",
    description: "Website development, software installation and digital solutions tailored to your needs.",
  },
  {
    icon: Camera,
    title: "CCTV & Security",
    description: "CCTV installation, surveillance systems and comprehensive security solutions.",
  },
  {
    icon: Sun,
    title: "Solar & Power",
    description: "Solar installation, inverter systems and reliable backup power solutions.",
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-20 lg:py-28 bg-white relative">
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: "linear-gradient(#081B4B 0.5px, transparent 0.5px), linear-gradient(90deg, #081B4B 0.5px, transparent 0.5px)",
        backgroundSize: "60px 60px"
      }} />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeading
          subtitle="What We Do"
          title="Our Services"
          description="We provide comprehensive technology solutions to help businesses thrive in the digital age."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div className="group relative bg-white border border-border hover:border-[#0057FF]/30 rounded-xl p-6 h-full transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-xl bg-[#0057FF]/10 flex items-center justify-center mb-5 group-hover:bg-[#0057FF] transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-[#0057FF] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-display font-semibold text-[#081B4B] text-base mb-3">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-[#0057FF] text-sm font-semibold uppercase tracking-wider group-hover:gap-2.5 transition-all"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}