import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Globe } from "lucide-react";
import PageHero from "../components/shared/PageHero";

const contactInfo = [
  { icon: MapPin, title: "Our Office", lines: ["No. 12 Tech Avenue,", "Garki, Abuja, Nigeria"] },
  { icon: Phone, title: "Call Us", lines: ["08145323133", "08145323133"] },
  { icon: Mail, title: "Email Us", lines: ["latshotechnologies@gmail.com", "latshotechnologies@gmail.com"] },
  { icon: Clock, title: "Working Hours", lines: ["Mon – Fri: 8:00 AM – 6:00 PM", "Sat: 9:00 AM – 2:00 PM"] },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <>
      <PageHero title="Contact Us" breadcrumbs={[{ label: "Contact Us" }]} />

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Contact cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white border border-border rounded-xl p-6 text-center hover:shadow-lg hover:shadow-blue-500/5 hover:border-[#0057FF]/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0057FF]/10 flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-5 h-5 text-[#0057FF]" />
                </div>
                <h3 className="font-display font-semibold text-[#081B4B] mb-2">{info.title}</h3>
                {info.lines.map((line, j) => (
                  <p key={j} className="text-sm text-muted-foreground">{line}</p>
                ))}
              </motion.div>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid lg:grid-cols-2 gap-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0057FF] mb-3">Get In Touch</span>
              <h2 className="font-display font-bold text-3xl text-[#081B4B] tracking-tight mb-2">
                Send Us A Message
              </h2>
              <p className="text-muted-foreground mb-8">
                Have a question or need a quote? Fill out the form and our team will get back to you within 24 hours.
              </p>

              {submitted && (
                <div className="mb-6 bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 text-sm font-medium">
                  Thank you! Your message has been sent successfully. We'll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-[#081B4B] mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-[#F5F7FA] text-sm focus:outline-none focus:border-[#0057FF] focus:ring-1 focus:ring-[#0057FF] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#081B4B] mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-[#F5F7FA] text-sm focus:outline-none focus:border-[#0057FF] focus:ring-1 focus:ring-[#0057FF] transition-colors"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-[#081B4B] mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+234 800 000 0000"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-[#F5F7FA] text-sm focus:outline-none focus:border-[#0057FF] focus:ring-1 focus:ring-[#0057FF] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#081B4B] mb-1.5">Subject *</label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      placeholder="How can we help?"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-[#F5F7FA] text-sm focus:outline-none focus:border-[#0057FF] focus:ring-1 focus:ring-[#0057FF] transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#081B4B] mb-1.5">Your Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us about your project or inquiry..."
                    className="w-full px-4 py-3 rounded-lg border border-border bg-[#F5F7FA] text-sm focus:outline-none focus:border-[#0057FF] focus:ring-1 focus:ring-[#0057FF] transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 bg-[#0057FF] hover:bg-[#0046cc] text-white px-8 py-3.5 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25"
                >
                  Send Message
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col"
            >
              {/* Map placeholder */}
              <div className="flex-1 rounded-xl overflow-hidden bg-[#081B4B] min-h-[400px] relative">
                <div className="absolute inset-0 flex items-center justify-center flex-col gap-4">
                  <div className="w-20 h-20 rounded-full bg-[#0057FF]/20 flex items-center justify-center">
                    <MapPin className="w-8 h-8 text-[#0057FF]" />
                  </div>
                  <div className="text-center">
                    <h3 className="font-display font-semibold text-white text-lg">Our Location</h3>
                    <p className="text-sm text-blue-200/70 mt-1">No. 12 Tech Avenue, Garki, Abuja</p>
                  </div>
                  {/* Animated pulse dots */}
                  <div className="absolute top-1/3 left-1/2 -translate-x-1/2">
                    <div className="relative">
                      <div className="w-4 h-4 bg-[#0057FF] rounded-full" />
                      <div className="absolute inset-0 bg-[#0057FF] rounded-full animate-ping opacity-30" />
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 opacity-[0.04]" style={{
                  backgroundImage: "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
                  backgroundSize: "40px 40px"
                }} />
              </div>

              {/* Quick contact */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <a href="https://wa.me/2348145323133" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-[#F5F7FA] rounded-lg p-4 hover:bg-blue-50 transition-colors">
                  <MessageCircle className="w-5 h-5 text-[#0057FF]" />
                  <div>
                    <p className="text-xs text-muted-foreground">WhatsApp</p>
                    <p className="text-sm font-medium text-[#081B4B]">Chat Now</p>
                  </div>
                </a>
                <a href="https://www.latshotechnologies.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-[#F5F7FA] rounded-lg p-4 hover:bg-blue-50 transition-colors">
                  <Globe className="w-5 h-5 text-[#0057FF]" />
                  <div>
                    <p className="text-xs text-muted-foreground">Website</p>
                    <p className="text-sm font-medium text-[#081B4B]">Visit Us</p>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}