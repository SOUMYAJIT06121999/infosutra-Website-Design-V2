"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { getStaggerDelay, ANIMATIONS } from "@/lib/utils/animations";

export default function ClientsPartnersPage() {
  const { isVisible: partnersVisible, ref: partnersRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: logosVisible, ref: logosRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: ctaVisible, ref: ctaRef } = useScrollAnimation({
    threshold: 0.2,
  });
  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section
        className="text-white py-20"
        style={{
          background:
            "linear-gradient(135deg, #C9D86A 0%, #7BAE4A 50%, #53C2C5 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4 animate-fade-in-down">
            Clients & Partners
          </h1>
          <p className="text-xl text-white/90 animate-fade-in-up animation-delay-200">
            Building strong partnerships for sustainable impact
          </p>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-[#2f8a61] font-semibold mb-3">
              Our Network
            </p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Trusted by leading organizations
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We collaborate with government agencies, NGOs, corporate partners,
              and community organizations to drive meaningful change.
            </p>
          </div>

          {/* Partner Categories */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
            ref={partnersRef}
          >
            {[
              {
                title: "Government Agencies",
                count: "50+",
                color: "from-[#357a38] to-[#2d6930]",
              },
              {
                title: "NGOs & Foundations",
                count: "80+",
                color: "from-[#3ca0c1] to-[#2ca3e0]",
              },
              {
                title: "Corporate Partners",
                count: "30+",
                color: "from-[#e48330] to-[#d97706]",
              },
              {
                title: "Community Organizations",
                count: "100+",
                color: "from-[#6b8e23] to-[#357a38]",
              },
            ].map((category, index) => (
              <div
                key={index}
                className={`bg-[#f5f6f7] rounded-lg p-8 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                  partnersVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={partnersVisible ? getStaggerDelay(index) : undefined}
              >
                <div
                  className={`w-20 h-20 bg-gradient-to-br ${category.color} rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold`}
                >
                  {category.count}
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {category.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Partner Logos Placeholder */}
          <div
            className={`bg-[#f5f6f7] rounded-lg p-12 ${
              logosVisible ? ANIMATIONS.fadeIn : "opacity-0"
            }`}
            ref={logosRef}
          >
            <p className="text-center text-slate-600 mb-8">
              Clients & Partners
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div
                  key={i}
                  className={`bg-white rounded-lg p-6 h-24 flex items-center justify-center border border-slate-200 hover:shadow-xl hover:scale-105 transition-all duration-300 ${
                    logosVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                  }`}
                  style={logosVisible ? getStaggerDelay(i - 1) : undefined}
                >
                  <img
                    src={`/P-Logo/${i}.jpg`}
                    alt={`Partner ${i}`}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partnership CTA */}
      <section className="py-20 bg-[#f5f6f8]" ref={ctaRef}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className={`text-4xl font-bold text-slate-900 mb-4 ${
              ctaVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            }`}
          >
            Become a Partner
          </h2>
          <p
            className={`text-lg text-slate-600 mb-8 max-w-2xl mx-auto ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Join our network of partners working together to create sustainable
            impact across communities.
          </p>
          <Link
            href="/contact"
            className={`btn-primary hover:scale-105 transition-transform ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-300`}
          >
            Partner With Us
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
