"use client";

import Link from "next/link";
import Image from "next/image";
import { Linkedin, Twitter, Mail, MapPin, Phone } from "lucide-react";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { getStaggerDelay, ANIMATIONS } from "@/lib/utils/animations";

export function Footer() {
  const { isVisible: footerVisible, ref: footerRef } = useScrollAnimation({
    threshold: 0.1,
  });

  const footerColumns = [
    {
      title: (
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Image src="/logo.jpeg" alt="Infosutra" width={43} height={43} />
          Infosutra
        </h3>
      ),
      content: (
        <p className="text-sm text-white/80 leading-relaxed">
          Partnering for sustainable development, innovation, and inclusive
          growth across communities.
        </p>
      ),
    },
    {
      title: <h3 className="font-bold text-lg mb-4">Quick Links</h3>,
      content: (
        <ul className="space-y-2 text-sm">
          <li>
            <Link
              href="/about/about-infosutra"
              className="text-white/80 hover:text-white transition-colors"
            >
              About Us
            </Link>
          </li>
          <li>
            <Link
              href="/sectors#education"
              className="text-white/80 hover:text-white transition-colors"
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              href="/thematic-areas"
              className="text-white/80 hover:text-white transition-colors"
            >
              Thematic Areas
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="text-white/80 hover:text-white transition-colors"
            >
              Contact
            </Link>
          </li>
        </ul>
      ),
    },
    {
      title: <h3 className="font-bold text-lg mb-4">Our Focus Areas</h3>,
      content: (
        <ul className="space-y-2 text-sm">
          <li>
            <Link
              href="/sectors#education"
              className="text-white/80 hover:text-white transition-colors"
            >
              Education & Learning
            </Link>
          </li>
          <li>
            <Link
              href="/sectors#health"
              className="text-white/80 hover:text-white transition-colors"
            >
              Health & Nutrition
            </Link>
          </li>
          <li>
            <Link
              href="/sectors#waste"
              className="text-white/80 hover:text-white transition-colors"
            >
              Waste Management
            </Link>
          </li>
          <li>
            <Link
              href="/sectors#research"
              className="text-white/80 hover:text-white transition-colors"
            >
              Research & Innovation
            </Link>
          </li>
        </ul>
      ),
    },
    {
      title: <h3 className="font-bold text-lg mb-4">Get In Touch</h3>,
      content: (
        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <a
              href="mailto:contact@infosutra.co.in"
              className="text-white/80 hover:text-white transition-colors"
            >
              contact@infosutra.co.in
            </a>
          </li>
          <li className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <a
              href="tel:+911234567890"
              className="text-white/80 hover:text-white transition-colors"
            >
              +91 9721663322
              <br />
              +91 8527697795
            </a>
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span className="text-white/80">
              LUCKNOW, UTTAR PRADESH PIN-226010 (INDIA)
            </span>
          </li>
        </ul>
      ),
    },
  ];

  return (
    <footer
      className="text-white"
      style={{ background: "linear-gradient(to right,#7BAE4A, #2d6930 )" }}
      ref={footerRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {footerColumns.map((column, index) => (
            <div
              key={index}
              className={footerVisible ? ANIMATIONS.fadeInUp : "opacity-0"}
              style={footerVisible ? getStaggerDelay(index, 100) : undefined}
            >
              {column.title}
              {column.content}
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div
          className={`border-t border-white/20 pt-8 flex justify-between items-center flex-wrap gap-4 ${
            footerVisible ? ANIMATIONS.fadeIn : "opacity-0"
          }`}
          style={footerVisible ? { animationDelay: "400ms" } : undefined}
        >
          <p className="text-sm text-white/60">
            © 2025 Infosutra. All rights reserved. Building partnerships for
            sustainable change.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-white/60 hover:text-white transition-all hover:scale-110"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-white/60 hover:text-white transition-all hover:scale-110"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-white/60 hover:text-white transition-all hover:scale-110"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
