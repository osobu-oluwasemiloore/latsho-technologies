import React from "react";
import { motion } from "framer-motion";

export default function SectionHeading({ subtitle, title, description, light = false, center = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className={`mb-12 lg:mb-16 ${center ? "text-center" : ""}`}
    >
      {subtitle && (
        <span className={`inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-3 ${light ? "text-blue-300" : "text-[#0057FF]"}`}>
          {subtitle}
        </span>
      )}
      <h2 className={`font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight tracking-tight ${light ? "text-white" : "text-[#081B4B]"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 max-w-2xl text-base leading-relaxed ${center ? "mx-auto" : ""} ${light ? "text-blue-200/80" : "text-muted-foreground"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}