"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { ArrowRight, BookOpen, Mail, FileText } from "lucide-react";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { getStaggerDelay, ANIMATIONS } from "@/lib/utils/animations";

export default function ResourcesPage() {
  const { isVisible: cardsVisible, ref: cardsRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: ctaVisible, ref: ctaRef } = useScrollAnimation({
    threshold: 0.2,
  });

  const resourcesPages = [
    {
      title: "Blog",
      description:
        "Read our latest articles, insights, and stories about our work and impact in communities.",
      href: "/resources/blog",
      icon: BookOpen,
      gradient: "from-[#357a38] to-[#3ca0c1]",
    },
    {
      title: "Newsletter",
      description:
        "Stay updated with our monthly newsletter featuring project updates, success stories, and more.",
      href: "/resources/newsletter",
      icon: Mail,
      gradient: "from-[#3ca0c1] to-[#357a38]",
    },
    {
      title: "Media & Publication",
      description:
        "Access our publications, reports, research papers, and media coverage.",
      href: "/resources/media-publication",
      icon: FileText,
      gradient: "from-[#e48330] to-[#357a38]",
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
            "linear-gradient(135deg, #53C2C5 0%, #C9D86A 50%, #7BAE4A 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4 animate-fade-in-down">
            Resources
          </h1>
          <p className="text-xl text-white/90 animate-fade-in-up animation-delay-200">
            Explore our blog, newsletters, publications, and media coverage
          </p>
        </div>
      </section>

      {/* Resources Pages Grid */}
      <section className="py-20 bg-white" ref={cardsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {resourcesPages.map((page, index) => {
              const Icon = page.icon;
              return (
                <Link
                  key={index}
                  href={page.href}
                  className={`group bg-[#f5f6f7] rounded-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                    cardsVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                  }`}
                  style={cardsVisible ? getStaggerDelay(index) : undefined}
                >
                  <div className="flex flex-col items-center text-center">
                    <div
                      className={`w-16 h-16 rounded-xl bg-gradient-to-br ${page.gradient} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform mb-6`}
                    >
                      <Icon className="w-8 h-8" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-[#357a38] transition-colors">
                        {page.title}
                      </h2>
                      <p className="text-slate-600 mb-4 leading-relaxed">
                        {page.description}
                      </p>
                      <div className="flex items-center justify-center text-[#357a38] font-semibold group-hover:gap-2 transition-all">
                        Explore
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        ref={ctaRef}
        className={`py-20 text-white text-center ${
          ctaVisible ? ANIMATIONS.fadeIn : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(135deg, #53C2C5 0%, #7BAE4A 50%, #8BD3DF 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto px-4">
          <h2
            className={`text-4xl font-bold mb-4 ${
              ctaVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            }`}
          >
            Stay Connected
          </h2>
          <p
            className={`text-xl mb-8 text-white/90 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Subscribe to our newsletter to receive updates on our latest
            projects and impact stories.
          </p>
          <Link
            href="/resources/newsletter"
            className={`btn-secondary ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-300`}
          >
            Subscribe Now
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
