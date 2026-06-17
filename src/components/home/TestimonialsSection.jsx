import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";

const testimonials = [
  {
    name: "Emeka Nwachukwu",
    role: "Business Owner",
    text: "Latsho Technologies provided us with excellent network solutions. Their team is professional and reliable. They went above and beyond to ensure our office network was set up perfectly.",
    initials: "EN",
  },
  {
    name: "Chioma Okafur",
    role: "Hotel Manager",
    text: "Their CCTV installation and support services are top-notch. I highly recommend them. The security system has been running flawlessly since installation.",
    initials: "CO",
  },
  {
    name: "John Dankoli",
    role: "Logistics Manager",
    text: "Our solar system installation was done perfectly. Great job and excellent customer service. The backup power solution has saved us from countless outages.",
    initials: "JD",
  },
  {
    name: "Amina Ibrahim",
    role: "School Administrator",
    text: "Latsho Technologies transformed our school's IT infrastructure. From networking to software setup, everything was handled professionally and on time.",
    initials: "AI",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const visibleCount = typeof window !== "undefined" && window.innerWidth >= 1024 ? 3 : 1;

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const getVisibleTestimonials = () => {
    const items = [];
    for (let i = 0; i < Math.min(visibleCount, testimonials.length); i++) {
      items.push(testimonials[(current + i) % testimonials.length]);
    }
    return items;
  };

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="What Our Clients Say"
          title="Client Testimonials"
          description="Don't just take our word for it. Here's what our valued clients have to say about our services."
        />

        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {getVisibleTestimonials().map((t, i) => (
              <motion.div
                key={`${current}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white border border-border rounded-xl p-7 relative hover:shadow-lg hover:shadow-blue-500/5 transition-shadow"
              >
                <Quote className="w-8 h-8 text-[#0057FF]/20 mb-4" />
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-11 h-11 rounded-full bg-[#0057FF] flex items-center justify-center text-white font-semibold text-sm">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-display font-semibold text-[#081B4B] text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-border hover:bg-[#0057FF] hover:text-white hover:border-[#0057FF] flex items-center justify-center transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? "bg-[#0057FF]" : "bg-gray-300"}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-border hover:bg-[#0057FF] hover:text-white hover:border-[#0057FF] flex items-center justify-center transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}