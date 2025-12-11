"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import {
  FileText,
  Download,
  ExternalLink,
  Calendar,
  BookOpen,
} from "lucide-react";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { getStaggerDelay, ANIMATIONS } from "@/lib/utils/animations";

export default function MediaPublicationPage() {
  const { isVisible: pubsVisible, ref: pubsRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: mediaVisible, ref: mediaRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: ctaVisible, ref: ctaRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const publications = [
    {
      title: "Annual Impact Report 2023",
      type: "Annual Report",
      date: "December 2023",
      description:
        "Comprehensive overview of our projects, impact metrics, and achievements throughout 2023.",
      download: "#",
      view: "#",
    },
    {
      title: "Digital Literacy in Rural India: A Case Study",
      type: "Research Paper",
      date: "November 2023",
      description:
        "An in-depth analysis of our digital literacy programs and their impact on rural communities.",
      download: "#",
      view: "#",
    },
    {
      title: "Nutrition Programs: Success Stories and Best Practices",
      type: "Publication",
      date: "October 2023",
      description:
        "Documenting successful nutrition interventions and lessons learned from our health programs.",
      download: "#",
      view: "#",
    },
    {
      title: "Waste Management Solutions: A Community Approach",
      type: "Case Study",
      date: "September 2023",
      description:
        "Exploring innovative waste management solutions implemented in partnership with communities.",
      download: "#",
      view: "#",
    },
    {
      title: "Quarterly Newsletter Q3 2023",
      type: "Newsletter",
      date: "September 2023",
      description:
        "Highlights from our third quarter projects, partnerships, and community impact stories.",
      download: "#",
      view: "#",
    },
    {
      title: "Research & Innovation: Driving Social Change",
      type: "Research Paper",
      date: "August 2023",
      description:
        "How research-backed solutions are transforming communities and creating measurable impact.",
      download: "#",
      view: "#",
    },
  ];

  const mediaCoverage = [
    {
      title: "Infosutra's Education Initiative Reaches 50,000 Students",
      source: "The Times of India",
      date: "March 10, 2024",
      link: "#",
    },
    {
      title: "How Digital Literacy is Transforming Rural Communities",
      source: "Economic Times",
      date: "February 15, 2024",
      link: "#",
    },
    {
      title: "Nutrition Program Shows Promising Results",
      source: "Hindustan Times",
      date: "January 20, 2024",
      link: "#",
    },
    {
      title: "Partnership Model Creates Lasting Impact",
      source: "The Hindu",
      date: "December 5, 2023",
      link: "#",
    },
  ];

  const categories = [
    "All",
    "Annual Report",
    "Research Paper",
    "Case Study",
    "Publication",
    "Newsletter",
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section
        className="text-white py-20"
        style={{
          background:
            "linear-gradient(135deg, #C9D86A 0%, #7BAE4A 50%, #8BD3DF 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4 animate-fade-in-down">
            <FileText className="w-8 h-8" />
            <h1 className="text-5xl font-bold">Media & Publication</h1>
          </div>
          <p className="text-xl text-white/90 animate-fade-in-up animation-delay-200">
            Access our reports, research papers, and media coverage
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === "All"
                    ? "bg-[#357a38] text-white"
                    : "bg-[#f5f6f7] text-slate-700 hover:bg-[#357a38] hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section className="py-20 bg-white" ref={pubsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className={`text-4xl font-bold text-slate-900 mb-4 ${
                pubsVisible ? ANIMATIONS.fadeInDown : "opacity-0"
              }`}
            >
              Publications
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Explore our research papers, reports, case studies, and other
              publications documenting our work and impact.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {publications.map((pub, index) => (
              <div
                key={index}
                className={`bg-[#f5f6f7] rounded-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                  pubsVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={pubsVisible ? getStaggerDelay(index) : undefined}
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#357a38] to-[#3ca0c1] rounded-lg flex items-center justify-center text-white flex-shrink-0">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-semibold text-[#357a38] uppercase tracking-wide">
                      {pub.type}
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      <span className="text-sm text-slate-600">{pub.date}</span>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {pub.title}
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  {pub.description}
                </p>
                <div className="flex gap-3">
                  <Link
                    href={pub.view}
                    className="flex items-center gap-2 text-[#357a38] font-semibold hover:gap-3 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View
                  </Link>
                  <Link
                    href={pub.download}
                    className="flex items-center gap-2 text-slate-700 font-semibold hover:text-[#357a38] transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Coverage Section */}
      <section className="py-20 bg-[#f5f6f8]" ref={mediaRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className={`text-4xl font-bold text-slate-900 mb-4 ${
                mediaVisible ? ANIMATIONS.fadeInDown : "opacity-0"
              }`}
            >
              Media Coverage
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Read about our work and impact as featured in leading publications
              and media outlets.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mediaCoverage.map((item, index) => (
              <Link
                key={index}
                href={item.link}
                className={`bg-white rounded-lg p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                  mediaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={mediaVisible ? getStaggerDelay(index, 150) : undefined}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-2 hover:text-[#357a38] transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-slate-600">
                      <span className="font-semibold">{item.source}</span>
                      <span>•</span>
                      <span>{item.date}</span>
                    </div>
                  </div>
                  <ExternalLink className="w-5 h-5 text-[#357a38] flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
            Stay Updated
          </h2>
          <p
            className={`text-xl mb-8 text-white/90 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Subscribe to our newsletter to receive notifications about new
            publications and media coverage.
          </p>
          <Link
            href="/resources/newsletter"
            className={`btn-secondary hover:scale-105 transition-transform ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-300`}
          >
            Subscribe to Newsletter
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
