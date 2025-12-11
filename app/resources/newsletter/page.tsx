"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { Mail, Check, ArrowRight, Calendar } from "lucide-react";
import { useState } from "react";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { getStaggerDelay, ANIMATIONS } from "@/lib/utils/animations";

export default function NewsletterPage() {
  const { isVisible: formVisible, ref: formRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: featuresVisible, ref: featuresRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: recentVisible, ref: recentRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: ctaVisible, ref: ctaRef } = useScrollAnimation({
    threshold: 0.2,
  });

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription logic here
    setSubscribed(true);
    setEmail("");
  };

  const newsletterFeatures = [
    "Monthly project updates and success stories",
    "Exclusive insights from our team",
    "Early access to new publications and reports",
    "Invitations to webinars and events",
    "Impact metrics and progress reports",
  ];

  const recentNewsletters = [
    {
      title: "March 2024: Education Initiatives Update",
      date: "March 1, 2024",
      description:
        "Highlights from our digital literacy programs and teacher training initiatives.",
    },
    {
      title: "February 2024: Health & Nutrition Impact",
      date: "February 1, 2024",
      description:
        "Celebrating 35% reduction in malnutrition rates across our target communities.",
    },
    {
      title: "January 2024: New Year, New Partnerships",
      date: "January 1, 2024",
      description:
        "Welcoming new partners and expanding our reach to more communities.",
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
            "linear-gradient(135deg, #8BD3DF 0%, #53C2C5 50%, #C9D86A 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4 animate-fade-in-down">
            <Mail className="w-8 h-8" />
            <h1 className="text-5xl font-bold">Newsletter</h1>
          </div>
          <p className="text-xl text-white/90 animate-fade-in-up animation-delay-200">
            Stay connected with our latest updates and impact stories
          </p>
        </div>
      </section>

      {/* Subscription Form */}
      <section className="py-20 bg-white" ref={formRef}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`bg-[#f5f6f7] rounded-lg p-8 md:p-12 ${
              formVisible ? ANIMATIONS.fadeIn : "opacity-0"
            }`}
          >
            {!subscribed ? (
              <>
                <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
                  Subscribe to Our Newsletter
                </h2>
                <p className="text-slate-600 text-center mb-8">
                  Join thousands of subscribers who receive our monthly
                  newsletter with project updates, success stories, and
                  insights.
                </p>
                <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      required
                      className="flex-1 px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#357a38] focus:border-transparent"
                    />
                    <button
                      type="submit"
                      className="btn-primary whitespace-nowrap"
                    >
                      Subscribe
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 bg-[#357a38] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  Thank You for Subscribing!
                </h2>
                <p className="text-slate-600 mb-6">
                  You've successfully subscribed to our newsletter. Check your
                  email for a confirmation message.
                </p>
                <button
                  onClick={() => setSubscribed(false)}
                  className="text-[#357a38] font-semibold hover:underline"
                >
                  Subscribe another email
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter Features */}
      <section className="py-20 bg-[#f5f6f8]" ref={featuresRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className={`text-4xl font-bold text-slate-900 mb-4 ${
                featuresVisible ? ANIMATIONS.fadeInDown : "opacity-0"
              }`}
            >
              What You'll Receive
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our newsletter brings you valuable content directly to your inbox
              every month.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsletterFeatures.map((feature, index) => (
              <div
                key={index}
                className={`bg-white rounded-lg p-6 flex items-start gap-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                  featuresVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={featuresVisible ? getStaggerDelay(index) : undefined}
              >
                <div className="w-8 h-8 bg-[#357a38] rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <p className="text-slate-700">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Newsletters */}
      <section className="py-20 bg-white" ref={recentRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className={`text-4xl font-bold text-slate-900 mb-4 ${
                recentVisible ? ANIMATIONS.fadeInDown : "opacity-0"
              }`}
            >
              Recent Newsletters
            </h2>
            <p className="text-lg text-slate-600">
              Browse our recent newsletter editions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentNewsletters.map((newsletter, index) => (
              <div
                key={index}
                className={`bg-[#f5f6f7] rounded-lg p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                  recentVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={recentVisible ? getStaggerDelay(index, 150) : undefined}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-[#357a38]" />
                  <span className="text-sm text-slate-600">
                    {newsletter.date}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {newsletter.title}
                </h3>
                <p className="text-slate-600 mb-4">{newsletter.description}</p>
                <Link
                  href="#"
                  className="text-[#357a38] font-semibold flex items-center gap-2 hover:gap-3 transition-all"
                >
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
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
            Don't Miss Out
          </h2>
          <p
            className={`text-xl mb-8 text-white/90 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Subscribe today and be part of our community working towards
            sustainable impact.
          </p>
          {!subscribed && (
            <form
              onSubmit={handleSubscribe}
              className="max-w-md mx-auto flex gap-3"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-3 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button type="submit" className="btn-secondary whitespace-nowrap">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
