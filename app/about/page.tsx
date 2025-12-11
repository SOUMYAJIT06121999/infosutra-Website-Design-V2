"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { ArrowRight, Users, Building2, MapPin, Info } from "lucide-react";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { getStaggerDelay, ANIMATIONS } from "@/lib/utils/animations";

export default function AboutPage() {
  const { isVisible: pagesVisible, ref: pagesRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: statsVisible, ref: statsRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: ctaVisible, ref: ctaRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const aboutPages = [
    {
      title: "About Infosutra",
      description:
        "Learn about our mission, vision, values, and approach to creating sustainable impact.",
      href: "/about/about-infosutra",
      icon: Info,
      gradient: "from-[#357a38] to-[#3ca0c1]",
    },
    {
      title: "Our Team",
      description:
        "Meet the passionate individuals driving change and making a difference in communities.",
      href: "/about/our-team",
      icon: Users,
      gradient: "from-[#3ca0c1] to-[#357a38]",
    },
    {
      title: "Clients & Partners",
      description:
        "Discover our network of trusted partners and organizations we collaborate with.",
      href: "/about/clients-partners",
      icon: Building2,
      gradient: "from-[#e48330] to-[#357a38]",
    },
    {
      title: "Our Footprints",
      description:
        "Explore our geographic presence and impact across regions and communities.",
      href: "/about/our-footprints",
      icon: MapPin,
      gradient: "from-[#6b8e23] to-[#3ca0c1]",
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
            About Us
          </h1>
          <p className="text-xl text-white/90 animate-fade-in-up animation-delay-200">
            Learn more about Infosutra, our team, partners, and impact
          </p>
        </div>
      </section>

      {/* About Pages Grid */}
      <section className="py-20 bg-white" ref={pagesRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {aboutPages.map((page, index) => {
              const Icon = page.icon;
              return (
                <Link
                  key={index}
                  href={page.href}
                  className={`group bg-[#f5f6f7] rounded-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                    pagesVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                  }`}
                  style={pagesVisible ? getStaggerDelay(index, 150) : undefined}
                >
                  <div className="flex items-start gap-6">
                    <div
                      className={`w-16 h-16 rounded-xl bg-gradient-to-br ${page.gradient} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}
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
                      <div className="flex items-center text-[#357a38] font-semibold group-hover:gap-2 transition-all">
                        Learn More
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

      {/* Quick Stats */}
      <section className="py-20 bg-[#f5f6f8]" ref={statsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500,000+", label: "Lives Impacted" },
              { value: "150+", label: "Partner Organizations" },
              { value: "12", label: "States Covered" },
              { value: "25+", label: "Years of Excellence" },
            ].map((stat, index) => (
              <div
                key={index}
                className={`bg-white rounded-lg p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                  statsVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={statsVisible ? getStaggerDelay(index) : undefined}
              >
                <p className="text-4xl font-bold text-[#357a38] mb-2">
                  {stat.value}
                </p>
                <p className="text-slate-700">{stat.label}</p>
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
            Ready to Partner With Us?
          </h2>
          <p
            className={`text-xl mb-8 text-white/90 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Join us in creating sustainable impact across communities and
            regions.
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
