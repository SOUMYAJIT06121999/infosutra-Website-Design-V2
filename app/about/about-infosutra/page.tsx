"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { getStaggerDelay, ANIMATIONS } from "@/lib/utils/animations";

export default function AboutInfosutraPage() {
  const { isVisible: missionVisible, ref: missionRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: valuesVisible, ref: valuesRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: approachVisible, ref: approachRef } = useScrollAnimation({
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
            "linear-gradient(135deg, #53C2C5 0%, #8BD3DF 50%, #7BAE4A 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4 animate-fade-in-down">
            About Infosutra
          </h1>
          <p className="text-xl text-white/90 animate-fade-in-up animation-delay-200">
            Building Sustainable Futures Through Partnership & Innovation
          </p>
        </div>
      </section>

      {/* Mission + Vision */}
      <section className="py-20 bg-[#f5f6f8]" ref={missionRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              {[
                {
                  label: "Our Mission",
                  title:
                    "To empower communities and organizations through evidence-based solutions.",
                  copy: "We focus on capacity building, collaborative innovation, and actionable insights that help partners unlock sustainable development.",
                  gradient: "linear-gradient(135deg, #39945c, #3fa6bc)",
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-8 w-8 text-white"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 8v4l2 2" />
                    </svg>
                  ),
                },
                {
                  label: "Our Vision",
                  title:
                    "A world where every community accesses quality education, healthcare, and livelihoods.",
                  copy: "We imagine inclusive futures built on partnership, learning, and collective action that uplift local realities.",
                  gradient: "linear-gradient(135deg, #2c986e, #2766b4)",
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-8 w-8 text-white"
                    >
                      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  ),
                },
              ].map((item, index) => (
                <div
                  key={item.label}
                  className={`flex gap-5 ${
                    missionVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                  }`}
                  style={
                    missionVisible ? getStaggerDelay(index, 200) : undefined
                  }
                >
                  <div
                    className="h-14 w-14 rounded-xl shadow-lg flex items-center justify-center"
                    style={{ background: item.gradient }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[#2f8a61] font-semibold text-sm uppercase tracking-[0.2em] mb-1">
                      {item.label}
                    </p>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                      {item.title}
                    </h2>
                    <p className="text-base md:text-lg text-slate-600 leading-relaxed">
                      {item.copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div
              className={`relative ${
                missionVisible ? ANIMATIONS.fadeInLeft : "opacity-0"
              }`}
              style={missionVisible ? { animationDelay: "400ms" } : undefined}
            >
              <img
                src="/AboutUs.jpg"
                alt="Infosutra team collaborating"
                className="rounded-3xl shadow-[0_30px_80px_rgba(17,35,52,0.15)] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white" ref={valuesRef}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p
            className={`text-sm uppercase tracking-[0.3em] text-[#2f8a61] font-semibold mb-3 ${
              valuesVisible ? ANIMATIONS.fadeIn : "opacity-0"
            }`}
          >
            Our Core Values
          </p>
          <h2
            className={`text-4xl font-bold text-slate-900 mb-4 ${
              valuesVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            } animation-delay-200`}
          >
            These principles guide every decision we make.
          </h2>
          <p className="text-lg text-slate-600 mb-16">
            Integrity, inclusiveness, innovation, and excellence anchor how we
            design solutions and partner with communities.
          </p>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Integrity",
                body: "We uphold the highest standards of honesty and ethical conduct in all partnerships.",
                gradient: "linear-gradient(135deg, #c78c2c, #e5b348)",
                icon: (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-8 w-8 text-white"
                  >
                    <path d="M12 21s-8-4.5-8-11a5 5 0 0 1 9-2 5 5 0 0 1 9 2c0 6.5-8 11-8 11z" />
                  </svg>
                ),
              },
              {
                title: "Inclusiveness",
                body: "Every voice matters. Diverse perspectives ensure our solutions reflect real needs.",
                gradient: "linear-gradient(135deg, #28a794, #6dd5b5)",
                icon: (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-8 w-8 text-white"
                  >
                    <circle cx="8" cy="8" r="3" />
                    <circle cx="16" cy="8" r="3" />
                    <path d="M4 20v-2a4 4 0 0 1 4-4h0a4 4 0 0 1 4 4v2" />
                    <path d="M12 20v-2a4 4 0 0 1 4-4h0a4 4 0 0 1 4 4v2" />
                  </svg>
                ),
              },
              {
                title: "Innovation",
                body: "We embrace creative approaches and evidence-based methods to solve complex challenges.",
                gradient: "linear-gradient(135deg, #2ca3e0, #57c4f5)",
                icon: (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-8 w-8 text-white"
                  >
                    <path d="M12 2v4" />
                    <path d="M12 18v4" />
                    <path d="M4.93 4.93l2.83 2.83" />
                    <path d="M16.24 16.24l2.83 2.83" />
                    <path d="M2 12h4" />
                    <path d="M18 12h4" />
                    <path d="M4.93 19.07l2.83-2.83" />
                    <path d="M16.24 7.76l2.83-2.83" />
                    <circle cx="12" cy="12" r="5" />
                  </svg>
                ),
              },
              {
                title: "Excellence",
                body: "We strive for quality and measurable impact in every project we undertake.",
                gradient: "linear-gradient(135deg, #2d7d3f, #4dac63)",
                icon: (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-8 w-8 text-white"
                  >
                    <path d="M12 17l-5 3 1.9-5.8L4 10h6l2-6 2 6h6l-4.9 4.2L17 20z" />
                  </svg>
                ),
              },
            ].map((value, index) => (
              <div
                key={value.title}
                className={`rounded-3xl border border-slate-100 shadow-lg p-8 flex flex-col items-center gap-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                  valuesVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={valuesVisible ? getStaggerDelay(index) : undefined}
              >
                <div
                  className="h-16 w-16 rounded-full shadow-lg flex items-center justify-center"
                  style={{ background: value.gradient }}
                >
                  {value.icon}
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-slate-900">
                    {value.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {value.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 bg-[#f5f6f8]" ref={approachRef}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p
            className={`text-sm uppercase tracking-[0.3em] text-[#2f8a61] font-semibold mb-3 ${
              approachVisible ? ANIMATIONS.fadeIn : "opacity-0"
            }`}
          >
            Our Approach
          </p>
          <h2
            className={`text-4xl font-bold text-slate-900 mb-4 ${
              approachVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            } animation-delay-200`}
          >
            Collaborative, context-driven solutions
          </h2>
          <p className="text-lg text-slate-600 mb-16">
            We believe in co-designing interventions with communities so that
            strengths, local knowledge, and systems inform sustainable change.
          </p>
          <div className="grid md:grid-cols-3 gap-10 text-center">
            {[
              {
                step: "1",
                title: "Listen & Learn",
                body: "We begin by understanding community needs, local context, and existing strengths.",
                color: "#357a38",
              },
              {
                step: "2",
                title: "Co-Create Solutions",
                body: "Together with partners, we design evidence-based interventions tailored to local realities.",
                color: "#3da0c1",
              },
              {
                step: "3",
                title: "Build & Sustain",
                body: "We focus on capacity building and systems strengthening for long-term impact.",
                color: "#e48330",
              },
            ].map((item, index) => (
              <div
                key={item.step}
                className={`space-y-5 ${
                  approachVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={
                  approachVisible ? getStaggerDelay(index, 150) : undefined
                }
              >
                <div
                  className="mx-auto h-20 w-20 rounded-full flex items-center justify-center text-white text-2xl font-semibold shadow-xl"
                  style={{ backgroundColor: item.color }}
                >
                  {item.step}
                </div>
                <h3 className="text-2xl font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-base leading-relaxed">
                  {item.body}
                </p>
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
            Join Our Movement for Change
          </h2>
          <p
            className={`text-xl mb-8 text-white/90 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Whether you're a partner organization, community, or potential
            collaborator, let's create sustainable impact together.
          </p>
          <Link
            href="/contact"
            className={`btn-secondary hover:scale-105 transition-transform ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-300`}
          >
            Let's Connect
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
