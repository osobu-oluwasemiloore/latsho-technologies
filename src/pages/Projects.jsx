import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import CTASection from "../components/home/CTASection";

const PROJECT_1 = "https://media.base44.com/images/public/6a32c9ce35874ff90944433d/6899803fe_generated_51870c6a.png";
const PROJECT_2 = "https://media.base44.com/images/public/6a32c9ce35874ff90944433d/a686dbba3_generated_f9b16ca1.png";
const PROJECT_3 = "https://media.base44.com/images/public/6a32c9ce35874ff90944433d/6f011c819_generated_95c00a39.png";
const PROJECT_4 = "https://media.base44.com/images/public/6a32c9ce35874ff90944433d/662be220d_generated_36fa4142.png";
const PROJECT_5 = "https://media.base44.com/images/public/6a32c9ce35874ff90944433d/2d8489149_generated_49d4f26e.png";
const PROJECT_6 = "https://media.base44.com/images/public/6a32c9ce35874ff90944433d/c2435ea19_generated_396500f9.png";

const categories = ["All", "Networking", "CCTV", "Solar", "IT Support", "Software"];

const projects = [
  {
    title: "Corporate Network Infrastructure",
    category: "Networking",
    client: "Federal Ministry of Finance",
    image: PROJECT_1,
    description: "Complete structured cabling and network infrastructure deployment across 5 floors.",
  },
  {
    title: "Solar Farm Installation",
    category: "Solar",
    client: "GreenPower Estates",
    image: PROJECT_2,
    description: "50kW solar panel installation with battery storage for a commercial complex.",
  },
  {
    title: "CCTV Security Upgrade",
    category: "CCTV",
    client: "Transcorp Hilton Hotel",
    image: PROJECT_3,
    description: "128-camera HD surveillance system with remote monitoring and AI analytics.",
  },
  {
    title: "IT Infrastructure Setup",
    category: "IT Support",
    client: "University of Abuja",
    image: PROJECT_4,
    description: "Campus-wide IT infrastructure including 500+ workstations, servers, and support systems.",
  },
  {
    title: "Data Center Cabling",
    category: "Networking",
    client: "MainOne Data Centre",
    image: PROJECT_5,
    description: "Enterprise-grade structured cabling and fiber optic installation for a Tier III data center.",
  },
  {
    title: "Power Backup System",
    category: "IT Support",
    client: "Central Bank Branch",
    image: PROJECT_6,
    description: "Redundant UPS and power backup solution ensuring 99.9% uptime for critical banking systems.",
  },
];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <PageHero title="Our Projects" breadcrumbs={[{ label: "Projects" }]} />

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0057FF] mb-3">Our Portfolio</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#081B4B] tracking-tight">
              Completed Projects
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
              Explore our portfolio of successfully delivered technology projects across various sectors and industries.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  filter === cat
                    ? "bg-[#0057FF] text-white shadow-md shadow-blue-500/20"
                    : "bg-[#F5F7FA] text-[#081B4B] hover:bg-blue-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="group bg-white border border-border rounded-xl overflow-hidden hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 hover:-translate-y-1">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#081B4B]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                        <span className="inline-flex items-center gap-1.5 text-white text-sm font-medium">
                          <ExternalLink className="w-4 h-4" />
                          View Project
                        </span>
                      </div>
                      <span className="absolute top-4 left-4 bg-[#0057FF] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display font-semibold text-[#081B4B] text-lg mb-1">{project.title}</h3>
                      <p className="text-xs text-[#0057FF] font-medium uppercase tracking-wider mb-3">{project.client}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  );
}