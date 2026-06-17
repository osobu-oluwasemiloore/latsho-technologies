import React from "react";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Zap, Shield, Clock, ThumbsUp, Users, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/shared/PageHero";
import StatsSection from "../components/home/StatsSection";
import CTASection from "../components/home/CTASection";

const ABOUT_IMG_1 = "https://media.base44.com/images/public/6a32c9ce35874ff90944433d/ba3399a71_generated_e0d76a42.png";
const ABOUT_IMG_2 = "https://media.base44.com/images/public/6a32c9ce35874ff90944433d/33cf1d572_generated_5df25005.png";

const values = [
  { icon: Shield, title: "Integrity", description: "We operate with transparency and honesty in every project we undertake." },
  { icon: Zap, title: "Innovation", description: "We embrace cutting-edge technologies to deliver forward-thinking solutions." },
  { icon: Heart, title: "Excellence", description: "We are committed to delivering the highest quality in every service." },
  { icon: Users, title: "Teamwork", description: "We collaborate closely with our clients to achieve shared success." },
];

const whyChooseUs = [
  { icon: CheckCircle, title: "Experienced Team", description: "Our technicians bring years of hands-on expertise across all ICT domains." },
  { icon: Clock, title: "Fast Turnaround", description: "We understand urgency. Our rapid response ensures minimal downtime for your business." },
  { icon: ThumbsUp, title: "Affordable Pricing", description: "Premium quality services at competitive prices that fit your budget." },
  { icon: Shield, title: "Reliable Support", description: "24/7 customer support with dedicated account managers for every client." },
];

export default function About() {
  return (
    <>
      <PageHero title="About Us" breadcrumbs={[{ label: "About Us" }]} />

      {/* Company Overview */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-xl overflow-hidden aspect-[4/3]">
                <img src={ABOUT_IMG_1} alt="Latsho Technologies office" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-xl overflow-hidden border-4 border-white shadow-xl hidden sm:block">
                <img src={ABOUT_IMG_2} alt="Network infrastructure" className="w-full h-full object-cover" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0057FF] mb-3">Who We Are</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#081B4B] leading-tight tracking-tight">
                Empowering Africa Through Technology
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Latsho Technologies is a leading ICT company based in Abuja, Nigeria, specializing in IT infrastructure, networking, security systems, software development, and renewable energy solutions. Founded with a vision to bridge the technology gap in Africa, we have grown into a trusted partner for businesses, institutions, and individuals seeking reliable technology solutions.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                With over 8 years of experience and a team of certified professionals, we have successfully delivered 500+ projects across various sectors including government, education, healthcare, hospitality, and corporate enterprises.
              </p>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 mt-8 bg-[#0057FF] hover:bg-[#0046cc] text-white px-6 py-3 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25"
              >
                Get In Touch
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-28 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl p-8 lg:p-10 border border-border"
            >
              <div className="w-14 h-14 rounded-xl bg-[#0057FF]/10 flex items-center justify-center mb-5">
                <Target className="w-6 h-6 text-[#0057FF]" />
              </div>
              <h3 className="font-display font-bold text-2xl text-[#081B4B] mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide innovative, reliable, and affordable technology solutions that empower businesses and individuals to achieve their goals. We are committed to delivering exceptional service through cutting-edge technology and a customer-first approach.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-xl p-8 lg:p-10 border border-border"
            >
              <div className="w-14 h-14 rounded-xl bg-[#0057FF]/10 flex items-center justify-center mb-5">
                <Eye className="w-6 h-6 text-[#0057FF]" />
              </div>
              <h3 className="font-display font-bold text-2xl text-[#081B4B] mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the leading technology solutions provider in Africa, recognized for our innovation, reliability, and commitment to excellence. We envision a future where every business has access to world-class technology infrastructure.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0057FF] mb-3">Our Foundation</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#081B4B] tracking-tight">Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="text-center p-7 rounded-xl border border-border hover:border-[#0057FF]/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-[#0057FF]/10 flex items-center justify-center mx-auto mb-5">
                  <val.icon className="w-6 h-6 text-[#0057FF]" />
                </div>
                <h3 className="font-display font-semibold text-[#081B4B] text-lg mb-2">{val.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28 bg-[#081B4B]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 mb-3">Our Advantage</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">Why Choose Us</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-7 hover:bg-white/10 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0057FF]/20 flex items-center justify-center mb-5">
                  <item.icon className="w-5 h-5 text-[#0057FF]" />
                </div>
                <h3 className="font-display font-semibold text-white text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-blue-200/70 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />
      <CTASection />
    </>
  );
}