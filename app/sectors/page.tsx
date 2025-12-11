"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { GraduationCap, Heart, Leaf, Lightbulb, Check } from "lucide-react";
import * as Tabs from "@radix-ui/react-tabs";
import { useState, useEffect } from "react";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { ANIMATIONS } from "@/lib/utils/animations";

export default function SectorsPage() {
  const [activeTab, setActiveTab] = useState("education");
  const { isVisible: ctaVisible, ref: ctaRef } = useScrollAnimation({
    threshold: 0.2,
  });

  // Handle URL hash to set active tab
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.slice(1); // Remove the '#' symbol
      if (hash && ["education", "health", "waste", "research"].includes(hash)) {
        setActiveTab(hash);
        // Scroll to tabs section after a brief delay to ensure DOM is ready
        setTimeout(() => {
          const tabsSection = document.getElementById("tabs-section");
          if (tabsSection) {
            tabsSection.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 100);
      }
    };

    // Check hash on initial load
    handleHash();

    // Listen for hash changes (e.g., when clicking links from footer)
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const sectors = [
    {
      id: "education",
      name: "Education",
      icon: GraduationCap,
      gradientStyle: {
        background: "linear-gradient(135deg, #7BAE4A, #C9D86A)",
      },
      image: "/EDU.jpg",
      description:
        "Transforming learning ecosystems through innovative, inclusive, and sustainable approaches.",
      initiatives: [
        "Teacher training and professional development",
        "Curriculum design and pedagogical innovation",
        "Digital literacy and EdTech integration",
        "Learning assessments and monitoring",
        "School leadership and management",
      ],
    },
    {
      id: "health",
      name: "Health & Nutrition",
      icon: Heart,
      gradientStyle: {
        background: "linear-gradient(135deg, #53C2C5, #8BD3DF)",
      },
      image: "/HN.jpg",
      description:
        "Building healthier communities through evidence-based interventions, preventive healthcare programs, and nutrition initiatives that strengthen community resilience.",
      initiatives: [
        "Community Health Programs",
        "Nutrition & Food Security",
        "Maternal & Child Health",
        "Disease Prevention & Awareness",
        "Health Systems Strengthening",
      ],
    },
    {
      id: "waste",
      name: "Waste Management",
      icon: Leaf,
      gradientStyle: {
        background: "linear-gradient(135deg, #8BD3DF, #53C2C5)",
      },
      image: "/WM.jpg",
      description:
        "Creating circular economies through innovative waste solutions, community recycling programs, and environmental awareness that drive sustainable livelihoods.",
      initiatives: [
        "Zero Waste Models",
        "Recycling Program Development",
        "Waste Segregation Systems",
        "Community Awareness Campaigns",
        "Green Job Creation",
      ],
    },
    {
      id: "research",
      name: "Research & Innovation",
      icon: Lightbulb,
      gradientStyle: {
        background: "linear-gradient(135deg, #C9D86A, #7BAE4A)",
      },
      image: "/Reserch.jpg",
      description:
        "Driving evidence-based solutions through rigorous research, data analytics, and collaborative innovation that inform policy and practice.",
      initiatives: [
        "Applied Research Studies",
        "Data Analytics & Insights",
        "Impact Evaluation",
        "Policy Research",
        "Innovation Labs",
      ],
    },
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section
        className="text-white py-20"
        style={{
          background:
            "linear-gradient(135deg, #53C2C5 0%, #7BAE4A 50%, #8BD3DF 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4 animate-fade-in-down">
            Our Sector Expertise
          </h1>
          <p className="text-xl text-white/90 animate-fade-in-up animation-delay-200">
            Deep domain knowledge across education, health, environment, and
            research
          </p>
        </div>
      </section>

      {/* Tabs Section */}
      <section id="tabs-section" className="py-20 bg-[#f5f6f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs.Root
            value={activeTab}
            onValueChange={(value) => {
              setActiveTab(value);
              // Update URL hash when tab changes
              window.history.replaceState(null, "", `#${value}`);
            }}
            className="w-full"
          >
            {/* Tab Navigation */}
            <Tabs.List className="flex flex-wrap justify-center gap-4 mb-12 border-b border-gray-300 pb-4">
              {sectors.map((sector) => {
                const SectorIcon = sector.icon;
                const isActive = activeTab === sector.id;
                return (
                  <Tabs.Trigger
                    key={sector.id}
                    value={sector.id}
                    className={`
                      flex min-w-[220px] items-center justify-center gap-3 px-6 py-4 rounded-t-lg font-semibold text-lg transition-all duration-200 text-center border-b-2 border-transparent
                      ${
                        isActive
                          ? "bg-white text-[#53C2C5] border-[#53C2C5] shadow-sm"
                          : "text-slate-600 hover:text-[#53C2C5] hover:bg-white/50"
                      }
                    `}
                  >
                    <SectorIcon
                      className={`w-5 h-5 ${
                        isActive ? "text-[#53C2C5]" : "text-slate-500"
                      }`}
                    />
                    <span>{sector.name}</span>
                  </Tabs.Trigger>
                );
              })}
            </Tabs.List>

            {/* Tab Content */}
            {sectors.map((sector) => {
              const SectorIcon = sector.icon;
              return (
                <Tabs.Content
                  key={sector.id}
                  value={sector.id}
                  className="mt-8"
                >
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                      {/* Image */}
                      <div className="h-[500px] md:h-auto">
                        <div
                          className="h-full w-full"
                          style={sector.gradientStyle}
                        >
                          <img
                            src={sector.image || "/placeholder.svg"}
                            alt={sector.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-8 md:p-12 flex flex-col justify-between">
                        <div>
                          {/* Header with Icon */}
                          <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 bg-[#53C2C5] rounded-lg flex items-center justify-center">
                              <SectorIcon className="w-6 h-6 text-white" />
                            </div>
                            <h2 className="text-3xl font-bold text-[#53C2C5]">
                              {sector.name}
                            </h2>
                          </div>

                          {/* Description */}
                          <p className="text-lg text-slate-700 mb-8 leading-relaxed">
                            {sector.description}
                          </p>

                          {/* What We Offer */}
                          <div className="mb-8">
                            <h3 className="text-xl font-bold text-[#53C2C5] mb-4">
                              What We Offer
                            </h3>
                            <ul className="space-y-3">
                              {sector.initiatives.map((initiative, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-3 text-slate-700"
                                >
                                  <Check className="w-5 h-5 text-[#53C2C5] shrink-0 mt-0.5" />
                                  <span>{initiative}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* CTA Button */}
                        <Link
                          href="/contact"
                          className="inline-block w-full md:w-auto text-center px-8 py-3 bg-[#53C2C5] text-white font-semibold rounded-lg hover:bg-[#7BAE4A] transition-colors duration-200"
                        >
                          Discuss This Service
                        </Link>
                      </div>
                    </div>
                  </div>
                </Tabs.Content>
              );
            })}
          </Tabs.Root>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 text-white text-center"
        style={{
          background:
            "linear-gradient(135deg, #53C2C5 0%, #7BAE4A 50%, #8BD3DF 100%)",
        }}
        ref={ctaRef}
      >
        <div className="max-w-4xl mx-auto px-4">
          <h2
            className={`text-4xl font-bold mb-4 ${
              ctaVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            }`}
          >
            Interested in Collaboration?
          </h2>
          <p
            className={`text-xl mb-8 text-white/90 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Let's discuss how we can partner to create sustainable impact in
            your community.
          </p>
          <Link
            href="/contact"
            className={`btn-secondary hover:scale-105 transition-transform ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-300`}
          >
            Get in Touch
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
