import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Monitor, Network, Code, Camera, Shield, Sun, BatteryCharging, Globe, ArrowRight } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import CTASection from "../components/home/CTASection";

const services = [
  {
    icon: Monitor,
    title: "IT Support",
    description: "Comprehensive IT support services including hardware repairs, system maintenance, software troubleshooting, and technical consultation. We keep your business running smoothly with proactive monitoring and rapid response times.",
  },
  {
    icon: Network,
    title: "Networking Solutions",
    description: "End-to-end networking services from structured cabling and fiber optic installation to wireless network setup and network security configuration. We design and implement networks that scale with your business.",
  },
  {
    icon: Code,
    title: "Software Development",
    description: "Custom software development, web applications, and mobile solutions tailored to your business requirements. From concept to deployment, we build software that drives efficiency and growth.",
  },
  {
    icon: Camera,
    title: "CCTV Installation",
    description: "Professional CCTV and surveillance system installation for homes and businesses. We provide HD cameras, DVR/NVR systems, remote monitoring, and complete security coverage for your premises.",
  },
  {
    icon: Shield,
    title: "Security Systems",
    description: "Comprehensive security solutions including access control systems, alarm systems, biometric authentication, and integrated security platforms to protect your assets and personnel.",
  },
  {
    icon: Sun,
    title: "Solar Installation",
    description: "High-quality solar panel installation for residential and commercial properties. We design and install complete solar energy systems that reduce your electricity costs and carbon footprint.",
  },
  {
    icon: BatteryCharging,
    title: "Power Backup Solutions",
    description: "Reliable power backup systems including UPS, inverter installations, and generator integration. We ensure your business stays operational even during power outages with seamless failover systems.",
  },
  {
    icon: Globe,
    title: "Website Development",
    description: "Professional website design and development services. From corporate websites to e-commerce platforms, we create responsive, user-friendly, and SEO-optimized websites that drive results.",
  },
];

export default function Services() {
  return (
    <>
      <PageHero title="Our Services" breadcrumbs={[{ label: "Services" }]} />

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0057FF] mb-3">What We Offer</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#081B4B] tracking-tight">
              Comprehensive Technology Solutions
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
              From IT infrastructure to renewable energy, we provide end-to-end technology services that empower your business to operate efficiently and securely.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <div className="group relative bg-white border border-border hover:border-[#0057FF]/30 rounded-xl p-7 h-full transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-xl bg-[#0057FF]/10 flex items-center justify-center mb-5 group-hover:bg-[#0057FF] transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-[#0057FF] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-display font-semibold text-[#081B4B] text-lg mb-3">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">{service.description}</p>
                  <Link
                    to="/contact"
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

      <CTASection />
    </>
  );
}