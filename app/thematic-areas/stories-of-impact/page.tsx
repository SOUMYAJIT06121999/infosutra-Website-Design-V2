"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { getStaggerDelay, ANIMATIONS } from "@/lib/utils/animations";

export default function StoriesOfImpactPage() {
  const { isVisible: studiesVisible, ref: studiesRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: ctaVisible, ref: ctaRef } = useScrollAnimation({
    threshold: 0.2,
  });

  const caseStudies = [
    {
      id: 1,
      title: "Transforming Rural Education in Bihar",
      sector: "Education",
      gradientStyle: {
        background: "linear-gradient(135deg, #6b8e23, #357a38)",
      },
      image: "/Bihar-Edu.jpg",
      description:
        "A comprehensive teacher training program reached 500 schools, impacting 50,000 students through innovative pedagogy and digital learning tools.",
      challenge:
        "Rural schools lacked trained educators and modern teaching methodologies, resulting in low learning outcomes.",
      solution:
        "We implemented a 6-month teacher training program combined with digital literacy initiatives and community engagement.",
      results: [
        "500 schools trained",
        "50,000 students impacted",
        "40% improvement in learning outcomes",
        "200+ green jobs created",
      ],
    },
    {
      id: 2,
      title: "Community Health Initiative in Odisha",
      sector: "Health",
      gradientStyle: {
        background: "linear-gradient(135deg, #3ca0c1, #357a38)",
      },
      image: "/26.jpg",
      description:
        "Partnership with local health workers delivered nutrition education and preventive care to 100,000+ mothers and children.",
      challenge:
        "High rates of malnutrition and limited access to preventive healthcare in remote communities.",
      solution:
        "Created community health networks trained local workers and implemented nutrition programs with grassroots organizations.",
      results: [
        "100,000+ beneficiaries reached",
        "35% reduction in malnutrition",
        "10,000+ children enrolled in nutrition programs",
        "50+ community health centers established",
      ],
    },
    {
      id: 3,
      title: "Zero Waste Model for Smart Cities",
      sector: "Waste Management",
      gradientStyle: {
        background: "linear-gradient(135deg, #357a38, #3ca0c1)",
      },
      image: "/WM.jpg",
      description:
        "Implemented circular economy model across 3 municipalities, diverting 70% of waste from landfills while creating 200 green jobs.",
      challenge:
        "Cities struggling with waste management and environmental degradation affecting public health.",
      solution:
        "Designed and implemented integrated waste management system with community engagement and livelihood creation.",
      results: [
        "70% waste diversion achieved",
        "200+ green jobs created",
        "3 municipalities transformed",
        "₹50 crore in economic value generated",
      ],
    },
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section
        className="text-white py-20"
        style={{ background: "linear-gradient(to right, #357a38, #3ca0c1)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center">
              <MenuBookIcon sx={{ fontSize: 32, color: "white" }} />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-4 animate-fade-in-down">
            Stories of Impact
          </h1>
          <p className="text-xl text-white/90 animate-fade-in-up animation-delay-200">
            Real partnerships creating real change across communities
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-[#f5f6f7]" ref={studiesRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {caseStudies.map((study, index) => (
            <div
              key={study.id}
              className={`mb-16 ${
                index !== caseStudies.length - 1
                  ? "pb-16 border-b border-gray-300"
                  : ""
              } ${studiesVisible ? ANIMATIONS.fadeInUp : "opacity-0"}`}
              style={studiesVisible ? getStaggerDelay(index, 200) : undefined}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div
                    className="h-64 md:h-96 rounded-lg overflow-hidden shadow-lg"
                    style={study.gradientStyle}
                  >
                    <img
                      src={study.image || "/placeholder.svg"}
                      alt={study.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <span className="text-[#e48330] font-semibold text-sm">
                    {study.sector}
                  </span>
                  <h2 className="text-3xl font-bold text-[#357a38] mb-4">
                    {study.title}
                  </h2>
                  <p className="text-slate-700 mb-4">{study.description}</p>

                  <div className="space-y-4 mb-6">
                    <div>
                      <h3 className="font-bold text-[#357a38] mb-2">
                        Challenge
                      </h3>
                      <p className="text-slate-700">{study.challenge}</p>
                    </div>
                    <div>
                      <h3 className="font-bold text-[#357a38] mb-2">
                        Our Approach
                      </h3>
                      <p className="text-slate-700">{study.solution}</p>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-lg mb-6">
                    <h3 className="font-bold text-[#357a38] mb-3">Results</h3>
                    <ul className="grid grid-cols-2 gap-3">
                      {study.results.map((result, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#e48330] mt-1">✓</span>
                          <span className="text-slate-700 text-sm">
                            {result}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-[#357a38] font-semibold hover:gap-4 transition-all"
                  >
                    Share Your Vision
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white" ref={ctaRef}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2
            className={`text-4xl font-bold mb-4 gradient-text ${
              ctaVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            }`}
          >
            Have a Challenge to Solve?
          </h2>
          <p
            className={`text-xl text-slate-700 mb-8 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Let's create your impact story together.
          </p>
          <Link
            href="/contact"
            className={`btn-primary hover:scale-105 transition-transform ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-300`}
          >
            Start a Conversation
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
