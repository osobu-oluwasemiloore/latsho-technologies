import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  ArrowRight,
} from "lucide-react";

import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Our Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "Blog", path: "/blog" },
  { label: "Contact Us", path: "/contact" },
];

const serviceLinks = [
  { label: "IT Support", path: "/services" },
  { label: "Networking", path: "/services" },
  { label: "Software Solutions", path: "/services" },
  { label: "CCTV & Security", path: "/services" },
  { label: "Solar & Power", path: "/services" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-[#081B4B] text-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="lg:col-span-1">
            <div className="mb-5">
              <img
                src="https://media.base44.com/images/public/6a32c9ce35874ff90944433d/5ac592c61_b1f47aee-e371-4b29-a942-a0ccb82137c4.jpg"
                alt="Latsho Technologies"
                className="h-16 w-auto object-contain bg-white rounded-lg p-1"
              />
            </div>

            <p className="text-sm text-blue-200/80 leading-relaxed mb-5">
              Delivering reliable tech solutions that empower businesses and improve lives across Africa.
            </p>

            <div className="flex items-center gap-3">
              {[FaFacebook, FaInstagram, FaLinkedin, FaTwitter].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#0057FF] transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              )}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-5">
              Quick Links
            </h4>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-blue-200/80 hover:text-[#0057FF] transition-colors flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3 h-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-5">
              Our Services
            </h4>

            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-blue-200/80 hover:text-[#0057FF] transition-colors flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3 h-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-5">
              Contact Info
            </h4>

            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-blue-200/80">
                <MapPin className="w-4 h-4 mt-0.5 text-[#0057FF] shrink-0" />
                No. 12 Tech Avenue, Garki, Abuja, Nigeria
              </li>

              <li className="flex items-center gap-3 text-sm text-blue-200/80">
                <Phone className="w-4 h-4 text-[#0057FF] shrink-0" />
                08145323133
              </li>

              <li className="flex items-center gap-3 text-sm text-blue-200/80">
                <Mail className="w-4 h-4 text-[#0057FF] shrink-0" />
                latshotechnologies@gmail.com
              </li>

              <li className="flex items-center gap-3 text-sm text-blue-200/80">
                <Globe className="w-4 h-4 text-[#0057FF] shrink-0" />
                www.latshotechnologies.com
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-5">
              Newsletter
            </h4>

            <p className="text-sm text-blue-200/80 mb-4">
              Subscribe to get updates and latest offers from us.
            </p>

            <div className="flex flex-col gap-2.5">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/10 text-sm text-white placeholder:text-blue-300/50 focus:outline-none focus:border-[#0057FF] transition-colors"
              />

              <button className="w-full bg-[#0057FF] hover:bg-[#0046cc] text-white text-sm font-semibold py-2.5 rounded-lg transition-colors uppercase tracking-wider">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-blue-200/60">
            © 2025 Latsho Technologies. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              to="/about"
              className="text-sm text-blue-200/60 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>

            <Link
              to="/about"
              className="text-sm text-blue-200/60 hover:text-white transition-colors"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}