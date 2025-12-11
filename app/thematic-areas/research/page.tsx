"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import GpsFixedIcon from "@mui/icons-material/GpsFixed";
import StorageIcon from "@mui/icons-material/Storage";
import ManageSearchIcon from "@mui/icons-material/ManageSearch";
import HandshakeIcon from "@mui/icons-material/Handshake";
import PresentationChartIcon from "@mui/icons-material/BarChart";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { ANIMATIONS } from "@/lib/utils/animations";

export default function ResearchPage() {
  const { isVisible: heroVisible, ref: heroRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: expertiseVisible, ref: expertiseRef } = useScrollAnimation(
    {
      threshold: 0.2,
    }
  );
  const { isVisible: helpVisible, ref: helpRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: whyVisible, ref: whyRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: ctaVisible, ref: ctaRef } = useScrollAnimation({
    threshold: 0.2,
  });

  const getStaggerDelay = (index: number) => ({
    animationDelay: `${index * 100}ms`,
  });

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative text-white py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #C9D86A 0%, #7BAE4A 50%, #53C2C5 100%)",
        }}
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute top-10 right-10 w-64 h-64 bg-white rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-white rounded-full blur-3xl animate-float animation-delay-500"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className={`flex justify-center mb-4 ${
              heroVisible ? ANIMATIONS.fadeIn : "opacity-0"
            }`}
          >
            <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center hover:scale-110 hover:rotate-6 transition-all duration-300">
              <LightbulbIcon sx={{ fontSize: 32, color: "white" }} />
            </div>
          </div>
          <h1
            className={`text-5xl font-bold mb-4 ${
              heroVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            }`}
          >
            Research
          </h1>
          <p
            className={`text-xl text-white/90 ${
              heroVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Driving evidence-based solutions through rigorous research, data
            analytics, and collaborative innovation
          </p>
        </div>
      </section>

      {/* Our Research Expertise Section - RE1 Style */}
      <section ref={expertiseRef} className="py-16 md:py-20 bg-[#f5f6f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 ${
                expertiseVisible ? ANIMATIONS.fadeInDown : "opacity-0"
              }`}
            >
              Our Research Expertise
            </h2>
            <div
              className={`flex justify-center items-center gap-2 ${
                expertiseVisible ? ANIMATIONS.fadeIn : "opacity-0"
              } animation-delay-200`}
            >
              <div className="h-1 w-12 sm:w-16 bg-[#53C2C5]"></div>
              <div className="h-1 w-16 sm:w-24 bg-[#7BAE4A]"></div>
            </div>
          </div>

          <div className="space-y-10 md:space-y-16">
            {[
              {
                number: "1",
                title: "Applied Research & Innovation",
                whatWeDo:
                  "We take bold ideas and turn them into practical solutions. From developing new technologies to optimizing processes and creating innovative services, our research bridges the gap between theory and real-world application.",
                whyItMatters: [
                  "Solve specific, practical problems with tailored strategies.",
                  "Drive innovation that fosters growth and addresses community challenges.",
                ],
              },
              {
                number: "2",
                title: "Policy Research",
                whatWeDo:
                  "We connect data with decisions. Our rigorous research evaluates existing policies, identifies gaps, and proposes evidence-based solutions that influence change.",
                whyItMatters: [
                  "Guide legislative agendas with actionable insights.",
                  "Ensure data-driven frameworks for meaningful societal outcomes.",
                ],
              },
              {
                number: "3",
                title: "Impact Assessment & Evaluation",
                whatWeDo:
                  "We measure what matters. Through comprehensive evaluations, we assess how programs and policies affect communities, economies, and the environment.",
                whyItMatters: [
                  "Uncover the short-term and long-term effects of initiatives.",
                  "Make informed decisions for future investments and scaling.",
                ],
              },
              {
                number: "4",
                title: "Collaborative Research & Knowledge Sharing",
                whatWeDo:
                  "We connect the dots. By fostering collaboration across institutions, governments, and communities, we create a shared knowledge base that drives continuous improvement.",
                whyItMatters: [
                  "Enhance outcomes through resource and idea exchange.",
                  "Build stronger networks for long-term impact.",
                ],
              },
            ].map((expertise, index) => (
              <div
                key={index}
                className={`space-y-4 md:space-y-6 ${
                  expertiseVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={expertiseVisible ? getStaggerDelay(index) : undefined}
              >
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1e3a5f]">
                  {expertise.number}. {expertise.title}
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                  {/* What we do card */}
                  <div className="bg-white p-6 md:p-8 rounded-xl shadow-md hover:shadow-xl hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 border-l-4 border-[#53C2C5]">
                    <h4 className="text-lg sm:text-xl font-bold text-[#1e3a5f] mb-3 md:mb-4">
                      What we do:
                    </h4>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {expertise.whatWeDo}
                    </p>
                  </div>
                  {/* Why it matters card */}
                  <div className="bg-white p-6 md:p-8 rounded-xl shadow-md hover:shadow-xl hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 border-l-4 border-[#7BAE4A]">
                    <h4 className="text-lg sm:text-xl font-bold text-[#1e3a5f] mb-3 md:mb-4">
                      Why it matters:
                    </h4>
                    <ul className="space-y-2 md:space-y-3">
                      {expertise.whyItMatters.map((point, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 md:gap-3 text-slate-700"
                        >
                          <span className="text-[#1e3a5f] mt-1 text-lg font-bold">
                            •
                          </span>
                          <span className="text-sm sm:text-base leading-relaxed">
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Infosutra Can Help You Section - RE3 Style */}
      <section ref={helpRef} className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 ${
                helpVisible ? ANIMATIONS.fadeInDown : "opacity-0"
              }`}
            >
              How Infosutra Can Help You
            </h2>
            <div
              className={`flex justify-center items-center gap-2 mb-4 ${
                helpVisible ? ANIMATIONS.fadeIn : "opacity-0"
              } animation-delay-200`}
            >
              <div className="h-1 w-12 sm:w-16 bg-[#e48330]"></div>
              <div className="h-1 w-16 sm:w-24 bg-[#1e3a5f]"></div>
            </div>
            <h3
              className={`text-xl sm:text-2xl font-semibold text-[#1e3a5f] ${
                helpVisible ? ANIMATIONS.fadeInUp : "opacity-0"
              } animation-delay-300`}
            >
              Interactive Features
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: GpsFixedIcon,
                title: "Research Design & Strategy",
                description:
                  "Tailored strategies that translate insights into action.",
              },
              {
                icon: StorageIcon,
                title: "Data Collection & Analysis",
                description:
                  "Technology-driven tools for real-time, accurate data.",
              },
              {
                icon: ManageSearchIcon,
                title: "Impact Evaluation & Monitoring",
                description: "Assess and improve program effectiveness.",
              },
              {
                icon: HandshakeIcon,
                title: "Research Partnerships",
                description:
                  "Seamless collaboration with institutions and stakeholders.",
              },
              {
                icon: PresentationChartIcon,
                title: "Training & Capacity Building",
                description: "Building skills for successful execution.",
              },
              {
                icon: MenuBookIcon,
                title: "Knowledge Management",
                description:
                  "User-friendly platforms for sharing insights efficiently.",
              },
            ].map((feature, index) => {
              const FeatureIcon = feature.icon;
              return (
                <div
                  key={index}
                  className={`bg-[#f5f6f7] p-6 md:p-8 rounded-xl hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 group ${
                    helpVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                  }`}
                  style={helpVisible ? getStaggerDelay(index) : undefined}
                >
                  <div className="mb-4 md:mb-6 flex justify-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <FeatureIcon
                        sx={{ fontSize: { xs: 32, md: 40 }, color: "#1e3a5f" }}
                      />
                    </div>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-[#1e3a5f] mb-3 text-center">
                    {feature.title}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-center">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Infosutra Section - RE2 Style */}
      <section ref={whyRef} className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 ${
                whyVisible ? ANIMATIONS.fadeInDown : "opacity-0"
              }`}
            >
              Why Choose Infosutra?
            </h2>
            <div
              className={`flex justify-center items-center gap-2 mb-6 md:mb-8 ${
                whyVisible ? ANIMATIONS.fadeIn : "opacity-0"
              } animation-delay-200`}
            >
              <div className="h-1 w-12 sm:w-16 bg-[#e48330]"></div>
              <div className="h-1 w-16 sm:w-24 bg-[#1e3a5f]"></div>
            </div>
            <p
              className={`text-base sm:text-lg md:text-xl text-[#1e3a5f] max-w-4xl mx-auto leading-relaxed px-4 ${
                whyVisible ? ANIMATIONS.fadeInUp : "opacity-0"
              } animation-delay-300`}
            >
              Our experience speaks for itself. With expertise across education,
              public policy, healthcare, and business, Infosutra specializes in
              research that delivers results. Whether we're designing
              field-based studies, evaluating programs, or shaping
              evidence-based strategies, our goal is to empower your
              organization with the insights needed to drive sustainable change.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div
              className={`relative border-2 border-[#1e3a5f] rounded-2xl p-6 sm:p-8 md:p-10 bg-white shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ${
                whyVisible ? ANIMATIONS.fadeInUp : "opacity-0"
              } animation-delay-400`}
            >
              {/* Decorative corner triangle */}
              <div
                className="absolute top-0 left-0 rounded-tl-2xl"
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: "50px solid #1e3a5f",
                  borderBottom: "50px solid transparent",
                }}
              ></div>
              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1e3a5f] mb-6 md:mb-8">
                  What sets us apart
                </h3>
                <ul className="space-y-4 md:space-y-5">
                  {[
                    "Deep domain expertise across sectors.",
                    "Advanced research tools for actionable insights.",
                    "Proven impact through policy and program advancements.",
                  ].map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 md:gap-4 text-[#1e3a5f]"
                    >
                      <span className="w-2 h-2 bg-[#1e3a5f] rounded-full mt-2 shrink-0"></span>
                      <span className="text-base sm:text-lg md:text-xl leading-relaxed">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="relative py-24 text-white text-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #53C2C5 0%, #7BAE4A 50%, #8BD3DF 100%)",
        }}
        ref={ctaRef}
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float animation-delay-500"></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-4">
          <h2
            className={`text-4xl font-bold mb-4 ${
              ctaVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            }`}
          >
            Interested in Research Collaboration?
          </h2>
          <p
            className={`text-xl mb-8 text-white/90 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Let's discuss how we can partner to generate evidence-based insights
            for your organization.
          </p>
          <Link
            href="/contact"
            className={`inline-flex items-center gap-2 btn-secondary hover:scale-105 transition-transform ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-300`}
          >
            Get in Touch
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
