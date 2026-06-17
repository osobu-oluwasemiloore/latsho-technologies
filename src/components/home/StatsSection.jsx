import React from "react";
import { motion } from "framer-motion";
import { Users, FolderCheck, UserCheck, Headphones } from "lucide-react";
import AnimatedCounter from "../shared/AnimatedCounter";

const stats = [
  { icon: Users, value: 250, suffix: "+", label: "Satisfied Clients" },
  { icon: FolderCheck, value: 500, suffix: "+", label: "Projects Completed" },
  { icon: UserCheck, value: 10, suffix: "+", label: "Expert Technicians" },
  { icon: Headphones, value: 24, suffix: "/7", label: "Customer Support" },
];

export default function StatsSection() {
  return (
    <section className="relative bg-[#0057FF] py-14 lg:py-16">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDJ2LTJoMzR6TTAgMjRoMnYtMkgwdjJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center mx-auto mb-3">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="font-display font-bold text-3xl lg:text-4xl text-white">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm text-white/80 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}