"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const sectors = [
    { name: "Education & Learning", href: "/sectors#education" },
    { name: "Health & Nutrition", href: "/sectors#health" },
    { name: "Waste Management", href: "/sectors#waste" },
    { name: "Research & Innovation", href: "/sectors#research" },
  ];

  const aboutPages = [
    { name: "About Infosutra", href: "/about/about-infosutra" },
    { name: "Our Team", href: "/about/our-team" },
    { name: "Clients & Partners", href: "/about/clients-partners" },
    { name: "Our Footprints", href: "/about/our-footprints" },
  ];

  const resourcesPages = [
    { name: "Blog", href: "/resources/blog" },
    { name: "Newsletter", href: "/resources/newsletter" },
    { name: "Media & Publication", href: "/resources/media-publication" },
  ];

  const thematicAreasPages = [
    { name: "Research", href: "/thematic-areas/research" },
    { name: "Education", href: "/thematic-areas/education" },
    { name: "ARSH", href: "/thematic-areas/arsh" },
    { name: "Agri-Preneurship", href: "/thematic-areas/agri-preneurship" },
    { name: "Entrepreneurship", href: "/thematic-areas/entrepreneurship" },
    { name: "Waste Management", href: "/thematic-areas/waste-management" },
    {
      name: "Community Development",
      href: "/thematic-areas/community-development",
    },
    { name: "Stories of Impact", href: "/thematic-areas/stories-of-impact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-[#53C2C5]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
              <Image src="/logo.jpeg" alt="Infosutra" width={43} height={43} />
            </div>
            <span className="font-bold text-lg bg-gradient-to-r from-[#53C2C5] to-[#7BAE4A] bg-clip-text text-transparent hidden sm:inline">
              Infosutra
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-slate-700 hover:text-[#53C2C5] transition-colors font-medium"
            >
              Home
            </Link>

            {/* About Us Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-slate-700 hover:text-[#53C2C5] transition-colors font-medium">
                About Us
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 mt-2 w-56 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-[#53C2C5]/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5"></div>
                {aboutPages.map((page) => (
                  <Link
                    key={page.name}
                    href={page.href}
                    className="relative block px-4 py-2.5 text-slate-700 hover:bg-gradient-to-r hover:from-[#53C2C5]/10 hover:to-[#7BAE4A]/10 hover:text-[#53C2C5] transition-all"
                  >
                    {page.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Sectors Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-slate-700 hover:text-[#53C2C5] transition-colors font-medium">
                Services
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 mt-2 w-48 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-[#53C2C5]/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5"></div>
                {sectors.map((sector) => (
                  <Link
                    key={sector.name}
                    href={sector.href}
                    className="relative block px-4 py-2.5 text-slate-700 hover:bg-gradient-to-r hover:from-[#53C2C5]/10 hover:to-[#7BAE4A]/10 hover:text-[#53C2C5] transition-all"
                  >
                    {sector.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Resources Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-slate-700 hover:text-[#53C2C5] transition-colors font-medium">
                Resources
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 mt-2 w-56 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-[#53C2C5]/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5"></div>
                {resourcesPages.map((page) => (
                  <Link
                    key={page.name}
                    href={page.href}
                    className="relative block px-4 py-2.5 text-slate-700 hover:bg-gradient-to-r hover:from-[#53C2C5]/10 hover:to-[#7BAE4A]/10 hover:text-[#53C2C5] transition-all"
                  >
                    {page.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Thematic Areas Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-slate-700 hover:text-[#53C2C5] transition-colors font-medium">
                Thematic Areas
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 mt-2 w-56 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-[#53C2C5]/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5"></div>
                {thematicAreasPages.map((page) => (
                  <Link
                    key={page.name}
                    href={page.href}
                    className="relative block px-4 py-2.5 text-slate-700 hover:bg-gradient-to-r hover:from-[#53C2C5]/10 hover:to-[#7BAE4A]/10 hover:text-[#53C2C5] transition-all"
                  >
                    {page.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/contact"
              className="text-slate-700 hover:text-[#53C2C5] transition-colors font-medium"
            >
              Contact
            </Link>
            <Link href="/contact" className="btn-primary">
              Partner With Us
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-slate-700"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <nav className="md:hidden bg-white/95 backdrop-blur-md border-t border-[#53C2C5]/20 py-4 space-y-3">
            <Link
              href="/"
              className="block px-4 py-2 text-slate-700 hover:text-[#53C2C5] font-medium"
            >
              Home
            </Link>

            <button
              onClick={() =>
                setOpenDropdown(openDropdown === "about" ? null : "about")
              }
              className="w-full text-left px-4 py-2 text-slate-700 hover:text-[#53C2C5] flex justify-between items-center font-medium"
            >
              About Us
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openDropdown === "about" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openDropdown === "about" && (
              <div className="bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5 py-2">
                {aboutPages.map((page) => (
                  <Link
                    key={page.name}
                    href={page.href}
                    className="block px-8 py-2 text-sm text-slate-700 hover:text-[#53C2C5]"
                    onClick={() => setMobileOpen(false)}
                  >
                    {page.name}
                  </Link>
                ))}
              </div>
            )}

            <button
              onClick={() =>
                setOpenDropdown(openDropdown === "sectors" ? null : "sectors")
              }
              className="w-full text-left px-4 py-2 text-slate-700 hover:text-[#53C2C5] flex justify-between items-center font-medium"
            >
              Services
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openDropdown === "sectors" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openDropdown === "sectors" && (
              <div className="bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5 py-2">
                {sectors.map((sector) => (
                  <Link
                    key={sector.name}
                    href={sector.href}
                    className="block px-8 py-2 text-sm text-slate-700 hover:text-[#53C2C5]"
                    onClick={() => setMobileOpen(false)}
                  >
                    {sector.name}
                  </Link>
                ))}
              </div>
            )}

            <button
              onClick={() =>
                setOpenDropdown(
                  openDropdown === "resources" ? null : "resources"
                )
              }
              className="w-full text-left px-4 py-2 text-slate-700 hover:text-[#53C2C5] flex justify-between items-center font-medium"
            >
              Resources
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openDropdown === "resources" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openDropdown === "resources" && (
              <div className="bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5 py-2">
                {resourcesPages.map((page) => (
                  <Link
                    key={page.name}
                    href={page.href}
                    className="block px-8 py-2 text-sm text-slate-700 hover:text-[#53C2C5]"
                    onClick={() => setMobileOpen(false)}
                  >
                    {page.name}
                  </Link>
                ))}
              </div>
            )}

            <button
              onClick={() =>
                setOpenDropdown(
                  openDropdown === "thematic-areas" ? null : "thematic-areas"
                )
              }
              className="w-full text-left px-4 py-2 text-slate-700 hover:text-[#53C2C5] flex justify-between items-center font-medium"
            >
              Thematic Areas
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openDropdown === "thematic-areas" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openDropdown === "thematic-areas" && (
              <div className="bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5 py-2">
                {thematicAreasPages.map((page) => (
                  <Link
                    key={page.name}
                    href={page.href}
                    className="block px-8 py-2 text-sm text-slate-700 hover:text-[#53C2C5]"
                    onClick={() => setMobileOpen(false)}
                  >
                    {page.name}
                  </Link>
                ))}
              </div>
            )}
            <Link
              href="/contact"
              className="block px-4 py-2 text-slate-700 hover:text-[#53C2C5] font-medium"
              onClick={() => setMobileOpen(false)}
            >
              Contact
            </Link>
            <Link
              href="/contact"
              className="block px-4 py-2 btn-primary mx-4"
              onClick={() => setMobileOpen(false)}
            >
              Partner With Us
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
