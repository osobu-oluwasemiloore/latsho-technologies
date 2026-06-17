import React from "react";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, User } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import CTASection from "../components/home/CTASection";

const ABOUT_IMG_1 = "https://media.base44.com/images/public/6a32c9ce35874ff90944433d/ba3399a71_generated_e0d76a42.png";
const PROJECT_2 = "https://media.base44.com/images/public/6a32c9ce35874ff90944433d/a686dbba3_generated_f9b16ca1.png";
const PROJECT_3 = "https://media.base44.com/images/public/6a32c9ce35874ff90944433d/6f011c819_generated_95c00a39.png";
const PROJECT_5 = "https://media.base44.com/images/public/6a32c9ce35874ff90944433d/2d8489149_generated_49d4f26e.png";

const posts = [
  {
    title: "5 Reasons Your Business Needs a Professional IT Support Partner",
    excerpt: "In today's digital-first world, having reliable IT support isn't a luxury — it's a necessity. Here's why your business should partner with IT professionals.",
    image: ABOUT_IMG_1,
    date: "January 15, 2025",
    author: "Abdul Latif",
    category: "IT Support",
  },
  {
    title: "The Complete Guide to Solar Energy for Nigerian Businesses",
    excerpt: "Solar energy is transforming how businesses manage power costs in Nigeria. Learn how you can leverage solar to cut expenses and improve reliability.",
    image: PROJECT_2,
    date: "January 8, 2025",
    author: "Tunde Okafor",
    category: "Solar",
  },
  {
    title: "How CCTV Systems Enhance Security in Modern Workplaces",
    excerpt: "Discover how modern surveillance technology is keeping workplaces safer and more secure than ever before, with smart analytics and remote monitoring.",
    image: PROJECT_3,
    date: "December 20, 2024",
    author: "Chioma Eze",
    category: "Security",
  },
  {
    title: "Structured Cabling: The Backbone of Modern Network Infrastructure",
    excerpt: "A well-designed cabling infrastructure is the foundation of every reliable network. Learn the best practices for structured cabling in commercial buildings.",
    image: PROJECT_5,
    date: "December 10, 2024",
    author: "Abdul Latif",
    category: "Networking",
  },
];

export default function Blog() {
  return (
    <>
      <PageHero title="Our Blog" breadcrumbs={[{ label: "Blog" }]} />

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0057FF] mb-3">Latest Articles</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#081B4B] tracking-tight">
              Insights & Updates
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
              Stay informed with the latest technology trends, tips, and company news from Latsho Technologies.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
            {posts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-white border border-border rounded-xl overflow-hidden hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-7">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="bg-[#0057FF]/10 text-[#0057FF] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-[#081B4B] text-xl mb-3 group-hover:text-[#0057FF] transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{post.author}</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[#0057FF] text-sm font-semibold cursor-pointer group-hover:gap-2.5 transition-all">
                      Read More
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}