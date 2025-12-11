"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { getStaggerDelay, ANIMATIONS } from "@/lib/utils/animations";

export default function OurFootprintsPage() {
  const { isVisible: statsVisible, ref: statsRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: statesVisible, ref: statesRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: mapVisible, ref: mapRef } = useScrollAnimation({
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
            "linear-gradient(135deg, #8BD3DF 0%, #53C2C5 50%, #7BAE4A 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4 animate-fade-in-down">
            Our Footprints
          </h1>
          <p className="text-xl text-white/90 animate-fade-in-up animation-delay-200">
            Making an impact across regions and communities
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-[#2f8a61] font-semibold mb-3">
              Our Reach
            </p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Spanning across India
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our work extends across multiple states, touching the lives of
              communities in urban and rural areas.
            </p>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
            ref={statsRef}
          >
            {[
              {
                value: "12",
                label: "States Covered",
                icon: MapPin,
                gradient: "from-[#357a38] to-[#2d6930]",
              },
              {
                value: "500,000+",
                label: "Lives Impacted",
                icon: MapPin,
                gradient: "from-[#3ca0c1] to-[#2ca3e0]",
              },
              {
                value: "25+",
                label: "Years of Service",
                icon: MapPin,
                gradient: "from-[#e48330] to-[#d97706]",
              },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className={`bg-[#f5f6f7] rounded-lg p-8 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                    statsVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                  }`}
                  style={statsVisible ? getStaggerDelay(index) : undefined}
                >
                  <div
                    className={`w-16 h-16 bg-linear-to-br ${stat.gradient} rounded-full mx-auto mb-4 flex items-center justify-center text-white`}
                  >
                    <Icon className="w-8 h-8" />
                  </div>
                  <p className="text-4xl font-bold text-[#357a38] mb-2">
                    {stat.value}
                  </p>
                  <p className="text-slate-700">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Geographic Coverage */}
      <section className="py-20 bg-[#f5f6f8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Where We Work
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our projects span across multiple states, bringing our expertise
              to diverse communities.
            </p>
          </div>

          {/* States/Regions Placeholder */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            ref={statesRef}
          >
            {[
              "Assam",
              "Jharkhand",
              "Uttar Pradesh",
              "New Delhi",
              "Uttarakhand",
              "Haryana",
              "Rajasthan",
              "Maharashtra",
              "Telangana",
              "Karnataka",
              "Tamil Nadu",
              "Kerala",
            ].map((state, index) => (
              <div
                key={index}
                className={`bg-white rounded-lg p-6 border border-slate-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                  statesVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={statesVisible ? getStaggerDelay(index, 80) : undefined}
              >
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#357a38]" />
                  <h3 className="text-lg font-semibold text-slate-900">
                    {state}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 mt-2">
                  Active projects and partnerships
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Map */}
      <section className="py-20 bg-white" ref={mapRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`bg-[#f5f6f7] rounded-lg p-8 md:p-12 ${
              mapVisible ? ANIMATIONS.fadeIn : "opacity-0"
            }`}
          >
            <div className="text-center mb-10">
              <p className="text-sm uppercase tracking-[0.3em] text-[#2f8a61] font-semibold mb-3">
                Our Presence
              </p>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Interactive Impact Map
              </h2>
              <p className="text-slate-600">
                Visualizing the breadth of communities we partner with across
                India.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden">
              <div className="relative">
                <Image
                  src="/map.jpg"
                  alt="Impact map illustrating Infosutra's projects across India"
                  width={960}
                  height={720}
                  className="w-full h-auto object-cover"
                  priority
                />
                {/* <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-3 rounded-lg shadow">
                  <p className="text-xs font-semibold text-slate-700 uppercase tracking-widest">Legend</p>
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-600">
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#ff5630]" />
                      Key program hubs
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#2f8a61]" />
                      State/UT presence
                    </span>
                  </div>
                </div> */}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-6 bg-slate-50">
                {[
                  {
                    label: "North India",
                    detail: "Education, skill development, public health",
                  },
                  {
                    label: "Western India",
                    detail: "Urban livelihoods and waste management",
                  },
                  {
                    label: "Central India",
                    detail: "Nutrition, agriculture and rural development",
                  },
                  {
                    label: "Eastern India",
                    detail: "Women empowerment and digital literacy",
                  },
                  {
                    label: "North-East India",
                    detail: "Youth engagement and capacity building",
                  },
                  {
                    label: "Southern India",
                    detail: "Sustainability, climate action and CSR advisory",
                  },
                ].map((region, index) => (
                  <div
                    key={region.label}
                    className="bg-white rounded-lg border border-slate-200 p-4"
                  >
                    <p className="text-sm font-semibold text-slate-900">
                      {region.label}
                    </p>
                    <p className="text-sm text-slate-600 mt-1">
                      {region.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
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
            Expand Our Footprint Together
          </h2>
          <p
            className={`text-xl mb-8 text-white/90 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Partner with us to bring sustainable solutions to your region and
            community.
          </p>
          <Link
            href="/contact"
            className={`btn-secondary hover:scale-105 transition-transform ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-300`}
          >
            Connect With Us
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
