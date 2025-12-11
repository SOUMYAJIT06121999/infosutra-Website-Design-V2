"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import {
  GraduationCap,
  Heart,
  Leaf,
  Lightbulb,
  Sprout,
  Briefcase,
  Users,
  BookOpen,
} from "lucide-react";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { getStaggerDelay, ANIMATIONS } from "@/lib/utils/animations";

export default function ThematicAreasPage() {
  const { isVisible: areasVisible, ref: areasRef } = useScrollAnimation({
    threshold: 0.1,
  });

  const thematicAreas = [
    {
      id: "research",
      name: "Research",
      icon: Lightbulb,
      href: "/thematic-areas/research",
      gradientStyle: {
        background: "linear-gradient(135deg, #C9D86A, #7BAE4A)",
      },
      description:
        "Driving evidence-based solutions through rigorous research, data analytics, and collaborative innovation.",
    },
    {
      id: "education",
      name: "Education",
      icon: GraduationCap,
      href: "/thematic-areas/education",
      gradientStyle: {
        background: "linear-gradient(135deg, #7BAE4A, #53C2C5)",
      },
      description:
        "Transforming learning ecosystems through innovative, inclusive, and sustainable approaches.",
    },
    {
      id: "arsh",
      name: "ARSH",
      icon: Heart,
      href: "/thematic-areas/arsh",
      gradientStyle: {
        background: "linear-gradient(135deg, #53C2C5, #8BD3DF)",
      },
      description:
        "Adolescent Reproductive and Sexual Health programs that empower young people with knowledge and resources.",
    },
    {
      id: "agri-preneurship",
      name: "Agri-Preneurship",
      icon: Sprout,
      href: "/thematic-areas/agri-preneurship",
      gradientStyle: {
        background: "linear-gradient(135deg, #7BAE4A, #C9D86A)",
      },
      description:
        "Supporting agricultural innovation and entrepreneurship to create sustainable livelihoods in rural communities.",
    },
    {
      id: "entrepreneurship",
      name: "Entrepreneurship",
      icon: Briefcase,
      href: "/thematic-areas/entrepreneurship",
      gradientStyle: {
        background: "linear-gradient(135deg, #53C2C5, #C9D86A)",
      },
      description:
        "Fostering entrepreneurial ecosystems and supporting startups to drive economic growth and job creation.",
    },
    {
      id: "waste-management",
      name: "Waste Management",
      icon: Leaf,
      href: "/thematic-areas/waste-management",
      gradientStyle: {
        background: "linear-gradient(135deg, #8BD3DF, #53C2C5)",
      },
      description:
        "Creating circular economies through innovative waste solutions and community recycling programs.",
    },
    {
      id: "community-development",
      name: "Community Development",
      icon: Users,
      href: "/thematic-areas/community-development",
      gradientStyle: {
        background: "linear-gradient(135deg, #7BAE4A, #8BD3DF)",
      },
      description:
        "Building resilient communities through participatory approaches and sustainable development initiatives.",
    },
    {
      id: "stories-of-impact",
      name: "Stories of Impact",
      icon: BookOpen,
      href: "/thematic-areas/stories-of-impact",
      gradientStyle: {
        background: "linear-gradient(135deg, #7BAE4A, #53C2C5)",
      },
      description:
        "Real partnerships creating real change across communities - our journey of impact and transformation.",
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
            Thematic Areas
          </h1>
          <p className="text-xl text-white/90 animate-fade-in-up animation-delay-200">
            Exploring our diverse areas of expertise and impact
          </p>
        </div>
      </section>

      {/* Thematic Areas Grid */}
      <section className="py-20 bg-[#f5f6f7]" ref={areasRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {thematicAreas.map((area, index) => {
              const AreaIcon = area.icon;
              return (
                <Link
                  key={area.id}
                  href={area.href}
                  className={`group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 ${
                    areasVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                  }`}
                  style={areasVisible ? getStaggerDelay(index, 100) : undefined}
                >
                  <div
                    className="h-32 flex items-center justify-center"
                    style={area.gradientStyle}
                  >
                    <AreaIcon className="w-12 h-12 text-white group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#7BAE4A] mb-3 group-hover:text-[#53C2C5] transition-colors">
                      {area.name}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
