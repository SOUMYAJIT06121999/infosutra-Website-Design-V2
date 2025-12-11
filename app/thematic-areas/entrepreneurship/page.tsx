"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import PanToolIcon from "@mui/icons-material/PanTool";
import PresentationChartIcon from "@mui/icons-material/BarChart";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import GroupsIcon from "@mui/icons-material/Groups";
import ForumIcon from "@mui/icons-material/Forum";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { ANIMATIONS } from "@/lib/utils/animations";

export default function EntrepreneurshipPage() {
  const { isVisible: heroVisible, ref: heroRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: contentVisible, ref: contentRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: ctaVisible, ref: ctaRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: focusVisible, ref: focusRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: offerVisible, ref: offerRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: whyVisible, ref: whyRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: impactVisible, ref: impactRef } = useScrollAnimation({
    threshold: 0.2,
  });

  const getStaggerDelay = (index: number) => ({
    animationDelay: `${index * 100}ms`,
  });

  const initiatives = [
    "Business incubation and acceleration",
    "Entrepreneurship training and mentorship",
    "Access to finance and funding",
    "Market research and business planning",
    "Networking and ecosystem building",
    "Startup support services",
    "Innovation and technology transfer",
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="text-white py-20"
        style={{
          background:
            "linear-gradient(135deg, #53C2C5 0%, #C9D86A 50%, #7BAE4A 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className={`flex justify-center mb-4 ${
              heroVisible ? ANIMATIONS.fadeIn : "opacity-0"
            }`}
          >
            <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center hover:scale-110 hover:rotate-6 transition-all duration-300">
              <BusinessCenterIcon sx={{ fontSize: 32, color: "white" }} />
            </div>
          </div>
          <h1
            className={`text-5xl font-bold mb-4 ${
              heroVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            }`}
          >
            Entrepreneurship
          </h1>
          <p
            className={`text-xl text-white/90 ${
              heroVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Fostering entrepreneurial ecosystems and supporting startups to
            drive economic growth and job creation
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section ref={contentRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div
              className={`${
                contentVisible ? ANIMATIONS.fadeInLeft : "opacity-0"
              }`}
            >
              <h2 className="text-3xl font-bold text-[#357a38] mb-6">
                Our Entrepreneurship Approach
              </h2>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                We build vibrant entrepreneurial ecosystems by providing
                comprehensive support to startups and aspiring entrepreneurs.
                Our programs focus on building capacity, connecting resources,
                and creating opportunities for growth.
              </p>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                Through incubation, acceleration, mentorship, and access to
                networks and finance, we help entrepreneurs turn their ideas
                into successful businesses that create jobs and drive economic
                development.
              </p>
            </div>
            <div
              className={`bg-[#f5f6f7] p-8 rounded-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ${
                contentVisible ? ANIMATIONS.fadeInUp : "opacity-0"
              } animation-delay-200`}
            >
              <h3 className="text-2xl font-bold text-[#357a38] mb-6">
                What We Offer
              </h3>
              <ul className="space-y-4">
                {initiatives.map((initiative, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700">
                    <Check className="w-5 h-5 text-[#3ca0c1] shrink-0 mt-0.5" />
                    <span>{initiative}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ENT1: Focus Areas Section */}
      <section className="py-20 bg-white" ref={focusRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 ${
                focusVisible ? ANIMATIONS.fadeInDown : "opacity-0"
              }`}
            >
              Focus Areas
            </h2>
            <div
              className={`flex justify-center items-center gap-2 mb-4 ${
                focusVisible ? ANIMATIONS.fadeIn : "opacity-0"
              } animation-delay-200`}
            >
              <div className="h-1 w-12 sm:w-16 bg-[#53C2C5]"></div>
              <div className="h-1 w-16 sm:w-24 bg-[#7BAE4A]"></div>
            </div>
            <h3
              className={`text-xl sm:text-2xl font-semibold text-[#1e3a5f] ${
                focusVisible ? ANIMATIONS.fadeInUp : "opacity-0"
              } animation-delay-300`}
            >
              Our Focus Areas in Entrepreneurship Development
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                icon: LightbulbIcon,
                title: "Skill Development & Innovation",
                description:
                  "Equipping individuals with essential skills like financial literacy, marketing, and business planning, while fostering creativity and problem-solving to develop impactful ideas.",
              },
              {
                icon: RocketLaunchIcon,
                title: "Start-Up Support & Mentorship",
                description:
                  "Connecting entrepreneurs with mentors and industry experts to navigate challenges, refine ideas, and take ventures from concept to reality.",
              },
              {
                icon: AttachMoneyIcon,
                title: "Access to Finance & Funding Opportunities",
                description:
                  "Helping entrepreneurs secure funding through loans, grants, and crowdfunding platforms, paired with financial literacy training for sustainable growth.",
              },
              {
                icon: PanToolIcon,
                title: "Social Entrepreneurship & Impact",
                description:
                  "Encouraging businesses that address social and environmental challenges, combining profit with meaningful change to drive long-term impact.",
              },
            ].map((area, index) => {
              const Icon = area.icon;
              return (
                <div
                  key={index}
                  className={`bg-[#f5f6f7] p-6 md:p-8 rounded-xl hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 group ${
                    focusVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                  }`}
                  style={focusVisible ? getStaggerDelay(index) : undefined}
                >
                  <div className="mb-4 md:mb-6 flex justify-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Icon
                        sx={{ fontSize: { xs: 32, md: 40 }, color: "#1e3a5f" }}
                      />
                    </div>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-[#1e3a5f] mb-3 text-center">
                    {area.title}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-center">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENT2: What Infosutra Offers Section */}
      <section className="py-20 bg-white" ref={offerRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 ${
                offerVisible ? ANIMATIONS.fadeInDown : "opacity-0"
              }`}
            >
              What Infosutra Offers
            </h2>
            <div
              className={`flex justify-center items-center gap-2 mb-4 ${
                offerVisible ? ANIMATIONS.fadeIn : "opacity-0"
              } animation-delay-200`}
            >
              <div className="h-1 w-12 sm:w-16 bg-[#53C2C5]"></div>
              <div className="h-1 w-16 sm:w-24 bg-[#7BAE4A]"></div>
            </div>
            <h3
              className={`text-xl sm:text-2xl font-semibold text-[#1e3a5f] ${
                offerVisible ? ANIMATIONS.fadeInUp : "opacity-0"
              } animation-delay-300`}
            >
              How Infosutra Supports Entrepreneurs
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: PresentationChartIcon,
                title: "Program Strategy & Development",
                description:
                  "Tailored programs for specific target groups, ensuring a strategic and impactful approach.",
              },
              {
                icon: MenuBookIcon,
                title: "Curriculum Creation",
                description:
                  "Practical and innovative content covering business skills, leadership, and social entrepreneurship.",
              },
              {
                icon: GroupsIcon,
                title: "Training & Capacity Building",
                description:
                  "Workshops that equip participants with hands-on skills to launch and sustain businesses.",
              },
              {
                icon: ForumIcon,
                title: "Mentorship Networks",
                description:
                  "Connecting aspiring entrepreneurs with industry experts to build strong support systems.",
              },
              {
                icon: TrendingUpIcon,
                title: "Finance & Market Access",
                description:
                  "Identifying funding opportunities and connecting entrepreneurs to potential markets.",
              },
              {
                icon: AssignmentTurnedInIcon,
                title: "Impact Evaluation",
                description:
                  "Measuring program success rates, sustainability, and long-term community benefits.",
              },
            ].map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className={`bg-[#f5f6f7] p-6 md:p-8 rounded-xl hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 group ${
                    offerVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                  }`}
                  style={offerVisible ? getStaggerDelay(index) : undefined}
                >
                  <div className="mb-4 md:mb-6 flex justify-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Icon
                        sx={{ fontSize: { xs: 32, md: 40 }, color: "#1e3a5f" }}
                      />
                    </div>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-[#1e3a5f] mb-3 text-center">
                    {service.title}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-center">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENT3: Why Choose Infosutra Section */}
      <section className="py-20 bg-white" ref={whyRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 ${
                whyVisible ? ANIMATIONS.fadeInDown : "opacity-0"
              }`}
            >
              Why Choose Infosutra
            </h2>
            <div
              className={`flex justify-center items-center gap-2 mb-4 ${
                whyVisible ? ANIMATIONS.fadeIn : "opacity-0"
              } animation-delay-200`}
            >
              <div className="h-1 w-12 sm:w-16 bg-[#53C2C5]"></div>
              <div className="h-1 w-16 sm:w-24 bg-[#7BAE4A]"></div>
            </div>
            <h3
              className={`text-xl sm:text-2xl font-semibold text-[#1e3a5f] ${
                whyVisible ? ANIMATIONS.fadeInUp : "opacity-0"
              } animation-delay-300`}
            >
              Why Infosutra Is Your Partner in Entrepreneurship Development
            </h3>
          </div>
          <div className="max-w-4xl mx-auto">
            <div
              className={`bg-[#f5f6f7] border border-gray-300 p-8 rounded-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ${
                whyVisible ? ANIMATIONS.fadeInUp : "opacity-0"
              }`}
            >
              <h3 className="text-2xl font-bold text-[#1e3a5f] mb-6">
                Key Points:
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-[#1e3a5f] font-bold">•</span>
                  <span>
                    <strong className="text-[#1e3a5f]">
                      Proven Expertise:
                    </strong>{" "}
                    50+ years of collective experience in entrepreneurship
                    development.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-[#1e3a5f] font-bold">•</span>
                  <span>
                    <strong className="text-[#1e3a5f]">
                      Collaborative Approach:
                    </strong>{" "}
                    Partnerships with CSOs, educational institutions, and
                    private investors.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-[#1e3a5f] font-bold">•</span>
                  <span>
                    <strong className="text-[#1e3a5f]">
                      Holistic Support:
                    </strong>{" "}
                    From skill development to mentorship, we cover the entire
                    entrepreneurial journey.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ENT4: Impact Section */}
      <section className="py-20 bg-white" ref={impactRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 ${
                impactVisible ? ANIMATIONS.fadeInDown : "opacity-0"
              }`}
            >
              Our Impact at a Glance
            </h2>
            <div
              className={`flex justify-center items-center gap-2 ${
                impactVisible ? ANIMATIONS.fadeIn : "opacity-0"
              } animation-delay-200`}
            >
              <div className="h-1 w-12 sm:w-16 bg-[#53C2C5]"></div>
              <div className="h-1 w-16 sm:w-24 bg-[#7BAE4A]"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                metric: "1000+",
                description: "entrepreneurs trained.",
              },
              {
                metric: "100+",
                description: "businesses supported.",
              },
              {
                metric: "20+",
                description: "mentorship networks built.",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className={`bg-[#f5f6f7] border border-gray-300 p-8 rounded-lg hover:shadow-lg hover:scale-105 hover:-translate-y-1 transition-all duration-300 ${
                  impactVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={impactVisible ? getStaggerDelay(index) : undefined}
              >
                <div className="text-5xl font-bold text-[#1e3a5f] mb-4">
                  {stat.metric}
                </div>
                <p className="text-[#1e3a5f] leading-relaxed">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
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
            Interested in Entrepreneurship Programs?
          </h2>
          <p
            className={`text-xl mb-8 text-white/90 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Let's discuss how we can partner to build a thriving entrepreneurial
            ecosystem.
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
