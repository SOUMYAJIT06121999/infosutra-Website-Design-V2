"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import GroupsIcon from "@mui/icons-material/Groups";
import BatteryChargingFullIcon from "@mui/icons-material/BatteryChargingFull";
import DiamondIcon from "@mui/icons-material/Diamond";
import SecurityIcon from "@mui/icons-material/Security";
import PublicIcon from "@mui/icons-material/Public";
import AssignmentIcon from "@mui/icons-material/Assignment";
import PresentationChartIcon from "@mui/icons-material/BarChart";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import SpaIcon from "@mui/icons-material/Spa";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { ANIMATIONS } from "@/lib/utils/animations";

export default function CommunityDevelopmentPage() {
  const { isVisible: heroVisible, ref: heroRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: contentVisible, ref: contentRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: ctaVisible, ref: ctaRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: whyVisible, ref: whyRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: focusVisible, ref: focusRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: impactVisible, ref: impactRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: offersVisible, ref: offersRef } = useScrollAnimation({
    threshold: 0.2,
  });

  const getStaggerDelay = (index: number) => ({
    animationDelay: `${index * 100}ms`,
  });

  const initiatives = [
    "Participatory planning and development",
    "Community capacity building",
    "Livelihood enhancement programs",
    "Social infrastructure development",
    "Women's empowerment initiatives",
    "Youth engagement and leadership",
    "Community resource management",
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
            "linear-gradient(135deg, #7BAE4A 0%, #8BD3DF 50%, #53C2C5 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className={`flex justify-center mb-4 ${
              heroVisible ? ANIMATIONS.fadeIn : "opacity-0"
            }`}
          >
            <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center hover:scale-110 hover:rotate-6 transition-all duration-300">
              <GroupsIcon sx={{ fontSize: 32, color: "white" }} />
            </div>
          </div>
          <h1
            className={`text-5xl font-bold mb-4 ${
              heroVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            }`}
          >
            Community Development
          </h1>
          <p
            className={`text-xl text-white/90 ${
              heroVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Building resilient communities through participatory approaches and
            sustainable development initiatives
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
                Our Community Development Approach
              </h2>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                We work with communities to identify their needs, build their
                capacities, and create sustainable solutions. Our approach is
                participatory, inclusive, and focused on empowering communities
                to drive their own development.
              </p>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                Through partnerships with local organizations, government
                bodies, and community leaders, we implement programs that
                address multiple dimensions of development - economic, social,
                and environmental - to create lasting positive change.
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
                    <Check className="w-5 h-5 text-[#6b8e23] shrink-0 mt-0.5" />
                    <span>{initiative}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CD1: Why Choose Infosutra Section */}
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
              Why Infosutra Is Your Partner in Community Development
            </h3>
          </div>
          <div className="max-w-4xl mx-auto">
            <div
              className={`bg-[#f5f6f7] p-8 rounded-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ${
                whyVisible ? ANIMATIONS.fadeInUp : "opacity-0"
              }`}
            >
              <h3 className="text-2xl font-bold text-[#1e3a5f] mb-6">
                Key Points:
              </h3>
              <ul className="space-y-4 text-slate-700">
                <li>
                  <strong className="text-[#1e3a5f]">Proven Expertise:</strong>{" "}
                  Over two decades of experience in creating impactful community
                  programs.
                </li>
                <li>
                  <strong className="text-[#1e3a5f]">
                    Collaborative Approach:
                  </strong>{" "}
                  Partnering with governments, non-profits, and local
                  organizations for inclusive development.
                </li>
                <li>
                  <strong className="text-[#1e3a5f]">
                    Holistic Solutions:
                  </strong>{" "}
                  Addressing social, economic, and environmental needs through
                  integrated approaches.
                </li>
                <li>
                  <strong className="text-[#1e3a5f]">
                    Empowerment-Focused:
                  </strong>{" "}
                  Strengthening local leadership and fostering self-sufficiency
                  within communities.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CD2: Focus Areas Section */}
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
              Our Focus Areas in Community Development
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                icon: BatteryChargingFullIcon,
                title: "Capacity Building & Empowerment",
                description:
                  "Enhancing skills, knowledge, and abilities to empower individuals and communities to lead their own development.",
              },
              {
                icon: DiamondIcon,
                title: "Economic Development & Livelihood Support",
                description:
                  "Creating opportunities through entrepreneurship training, microfinance, and vocational skills to build economic resilience and stability.",
              },
              {
                icon: SecurityIcon,
                title: "Education & Health Initiatives",
                description:
                  "Improving access to quality education and healthcare through literacy programs, health education campaigns, and nutrition initiatives.",
              },
              {
                icon: PublicIcon,
                title: "Civic Engagement & Social Inclusion",
                description:
                  "Encouraging inclusive participation, ensuring marginalized groups are heard, and fostering a sense of collective responsibility within communities.",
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

      {/* CD3: Impact Section */}
      <section className="py-20 bg-white" ref={impactRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1e3a5f] mb-4">
              Impact Section
            </h2>
            <div className="flex justify-center items-center gap-2">
              <div className="w-12 h-1 bg-[#1e3a5f]"></div>
              <div className="w-16 h-1 bg-[#9acd32]"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                metric: "1,000+",
                description:
                  "individuals trained in capacity-building programs.",
              },
              {
                metric: "1,000+",
                description:
                  "families supported through livelihood initiatives.",
              },
              {
                metric: "20+",
                description: "inclusive development projects implemented.",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className={`bg-[#f5f6f7] p-8 rounded-lg text-center shadow-md hover:shadow-lg hover:scale-105 hover:-translate-y-1 transition-all duration-300 ${
                  impactVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={impactVisible ? getStaggerDelay(index) : undefined}
              >
                <div className="text-5xl font-bold text-[#1e3a5f] mb-4">
                  {stat.metric}
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CD4: What Infosutra Offers Section */}
      <section className="py-20 bg-white" ref={offersRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 ${
                offersVisible ? ANIMATIONS.fadeInDown : "opacity-0"
              }`}
            >
              What Infosutra Offers
            </h2>
            <div
              className={`flex justify-center items-center gap-2 mb-4 ${
                offersVisible ? ANIMATIONS.fadeIn : "opacity-0"
              } animation-delay-200`}
            >
              <div className="h-1 w-12 sm:w-16 bg-[#53C2C5]"></div>
              <div className="h-1 w-16 sm:w-24 bg-[#7BAE4A]"></div>
            </div>
            <h3
              className={`text-xl sm:text-2xl font-semibold text-[#1e3a5f] ${
                offersVisible ? ANIMATIONS.fadeInUp : "opacity-0"
              } animation-delay-300`}
            >
              How Infosutra Supports Community Development
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: AssignmentIcon,
                title: "Program Strategy & Planning",
                description:
                  "Tailored strategies to address local needs and ensure long-term sustainability.",
              },
              {
                icon: PresentationChartIcon,
                title: "Training & Capacity Building",
                description:
                  "Empowering local leaders and organizations to take active roles in addressing challenges.",
              },
              {
                icon: GroupsIcon,
                title: "Livelihood Support & Economic Development",
                description:
                  "Skills training, entrepreneurship programs, and financial services to foster economic growth.",
              },
              {
                icon: SpaIcon,
                title: "Community Engagement & Mobilization",
                description:
                  "Encouraging active participation in decision-making and development processes.",
              },
              {
                icon: TrendingUpIcon,
                title: "Impact Assessment & Evaluation",
                description:
                  "Monitoring and evaluating program outcomes to ensure continuous improvement.",
              },
            ].map((offer, index) => {
              const Icon = offer.icon;
              return (
                <div
                  key={index}
                  className={`bg-[#f5f6f7] p-6 md:p-8 rounded-xl hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 group ${
                    offersVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                  }`}
                  style={offersVisible ? getStaggerDelay(index) : undefined}
                >
                  <div className="mb-4 md:mb-6 flex justify-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Icon
                        sx={{ fontSize: { xs: 32, md: 40 }, color: "#1e3a5f" }}
                      />
                    </div>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-[#1e3a5f] mb-3 text-center">
                    {offer.title}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-center">
                    {offer.description}
                  </p>
                </div>
              );
            })}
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
            Interested in Community Development?
          </h2>
          <p
            className={`text-xl mb-8 text-white/90 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Let's discuss how we can partner to build stronger, more resilient
            communities.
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
