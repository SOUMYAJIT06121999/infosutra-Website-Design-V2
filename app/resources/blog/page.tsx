"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { Calendar, ArrowRight, BookOpen } from "lucide-react";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { getStaggerDelay, ANIMATIONS } from "@/lib/utils/animations";

export default function BlogPage() {
  const { isVisible: postsVisible, ref: postsRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: ctaVisible, ref: ctaRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const blogPosts = [
    {
      title: "Transforming Education Through Digital Literacy",
      excerpt:
        "How our digital literacy programs are empowering students and teachers in rural communities.",
      date: "March 15, 2024",
      category: "Education",
      href: "#",
    },
    {
      title: "Building Healthier Communities: A Success Story",
      excerpt:
        "Learn about our nutrition programs that have reduced malnutrition rates by 35% in target areas.",
      date: "February 28, 2024",
      category: "Health",
      href: "#",
    },
    {
      title: "Sustainable Waste Management: Best Practices",
      excerpt:
        "Exploring innovative approaches to waste management that create lasting environmental impact.",
      date: "February 10, 2024",
      category: "Environment",
      href: "#",
    },
    {
      title: "Research & Innovation: Driving Change",
      excerpt:
        "How research-backed solutions are transforming communities and creating measurable impact.",
      date: "January 25, 2024",
      category: "Research",
      href: "#",
    },
    {
      title: "Partnerships That Make a Difference",
      excerpt:
        "The power of collaboration in creating sustainable solutions for complex social challenges.",
      date: "January 12, 2024",
      category: "Partnerships",
      href: "#",
    },
    {
      title: "25 Years of Impact: Our Journey",
      excerpt:
        "Reflecting on our journey of creating positive change across communities over the past 25 years.",
      date: "December 20, 2023",
      category: "Impact",
      href: "#",
    },
  ];

  const categories = [
    "All",
    "Education",
    "Health",
    "Environment",
    "Research",
    "Partnerships",
    "Impact",
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section
        className="text-white py-20"
        style={{
          background:
            "linear-gradient(135deg, #7BAE4A 0%, #8BD3DF 50%, #53C2C5 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4 animate-fade-in-down">
            <BookOpen className="w-8 h-8" />
            <h1 className="text-5xl font-bold">Blog</h1>
          </div>
          <p className="text-xl text-white/90 animate-fade-in-up animation-delay-200">
            Insights, stories, and updates from our work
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

      {/* Blog Posts Grid */}
      <section className="py-20 bg-white" ref={postsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Link
                key={index}
                href={post.href}
                className={`group bg-[#f5f6f7] rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                  postsVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={postsVisible ? getStaggerDelay(index) : undefined}
              >
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold text-[#357a38] uppercase tracking-wide">
                      {post.category}
                    </span>
                    <span className="text-slate-400">•</span>
                    <div className="flex items-center gap-1 text-slate-500 text-sm">
                      <Calendar className="w-3 h-3" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#357a38] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-slate-600 mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-[#357a38] font-semibold group-hover:gap-2 transition-all">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-[#f5f6f8]" ref={ctaRef}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2
            className={`text-3xl font-bold text-slate-900 mb-4 ${
              ctaVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            }`}
          >
            Stay Updated
          </h2>
          <p
            className={`text-lg text-slate-600 mb-8 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Subscribe to our newsletter to receive the latest blog posts and
            updates directly in your inbox.
          </p>
          <Link
            href="/resources/newsletter"
            className={`btn-primary hover:scale-105 transition-transform ${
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
