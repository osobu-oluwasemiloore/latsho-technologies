import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

export default function TopBar() {
  return (
    <div className="bg-[#081B4B] text-white text-sm hidden md:block">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-10">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#0057FF]" />
            No. 12 Tech Avenue, Garki, Abuja, Nigeria
          </span>

          <span className="flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[#0057FF]" />
            08145323133
          </span>

          <span className="flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-[#0057FF]" />
            latshotechnologies@gmail.com
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0057FF] transition-colors"
          >
            <FaFacebook className="w-4 h-4" />
          </a>

          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0057FF] transition-colors"
          >
            <FaTwitter className="w-4 h-4" />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0057FF] transition-colors"
          >
            <FaLinkedin className="w-4 h-4" />
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0057FF] transition-colors"
          >
            <FaInstagram className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}