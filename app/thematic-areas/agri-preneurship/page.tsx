"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import SpaIcon from "@mui/icons-material/Spa";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import LinkIcon from "@mui/icons-material/Link";
import WifiIcon from "@mui/icons-material/Wifi";
import NatureIcon from "@mui/icons-material/Nature";
import SettingsIcon from "@mui/icons-material/Settings";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import GroupsIcon from "@mui/icons-material/Groups";
import ForumIcon from "@mui/icons-material/Forum";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { ANIMATIONS } from "@/lib/utils/animations";

export default function AgriPreneurshipPage() {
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
    "Agricultural innovation and technology",
    "Farmer entrepreneurship training",
    "Market linkage and value chain development",
    "Sustainable farming practices",
    "Agri-business incubation",
    "Financial literacy for farmers",
    "Climate-resilient agriculture",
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
            "linear-gradient(135deg, #7BAE4A 0%, #C9D86A 50%, #8BD3DF 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className={`flex justify-center mb-4 ${
              heroVisible ? ANIMATIONS.fadeIn : "opacity-0"
            }`}
          >
            <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center hover:scale-110 hover:rotate-6 transition-all duration-300">
              <SpaIcon sx={{ fontSize: 32, color: "white" }} />
            </div>
          </div>
          <h1
            className={`text-5xl font-bold mb-4 ${
              heroVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            }`}
          >
            Agri-Preneurship
          </h1>
          <p
            className={`text-xl text-white/90 ${
              heroVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Supporting agricultural innovation and entrepreneurship to create
            sustainable livelihoods in rural communities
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
                Our Agri-Preneurship Approach
              </h2>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                We support farmers and rural entrepreneurs in building
                sustainable, profitable agricultural businesses. Our programs
                combine modern agricultural practices with entrepreneurial
                skills to create lasting economic impact.
              </p>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                Through training, mentorship, market linkages, and access to
                finance, we help transform traditional farming into modern
                agri-businesses that are resilient, profitable, and
                environmentally sustainable.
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
                    <Check className="w-5 h-5 text-[#357a38] shrink-0 mt-0.5" />
                    <span>{initiative}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* AGR1: Focus Areas Section */}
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
              Our Focus Areas in Agri-preneurship
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                icon: LightbulbIcon,
                title: "Skill Development & Modern Farming Techniques",
                description:
                  "Training in precision agriculture, drone technology, irrigation, and data-driven farming to optimize productivity and reduce environmental impact.",
              },
              {
                icon: LinkIcon,
                title: "Value Chain Development & Agro-Processing",
                description:
                  "Enhancing market value through post-harvest management, packaging, storage, and distribution to reduce losses and expand opportunities.",
              },
              {
                icon: WifiIcon,
                title: "Agri-Technology & Innovation",
                description:
                  "Promoting the adoption of IoT, mobile apps, and blockchain to improve farm monitoring, market access, and supply chain efficiency.",
              },
              {
                icon: NatureIcon,
                title: "Sustainability & Climate-Resilient Farming",
                description:
                  "Encouraging eco-friendly practices like organic farming, soil health management, and water conservation to ensure long-term viability and sustainability.",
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

      {/* AGR2: What Infosutra Offers Section */}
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
              How Infosutra Supports Agripreneurs
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: SettingsIcon,
                title: "Program Strategy & Planning",
                description:
                  "Tailored models to address local challenges and promote sustainable farming practices.",
              },
              {
                icon: MenuBookIcon,
                title: "Curriculum Development",
                description:
                  "Comprehensive content combining modern techniques, value chain development, and business management.",
              },
              {
                icon: GroupsIcon,
                title: "Training & Capacity Building",
                description:
                  "Hands-on workshops in agri-tech, sustainable practices, and market access.",
              },
              {
                icon: ForumIcon,
                title: "Mentorship & Networking",
                description:
                  "Connecting agripreneurs with agriculture and business experts for guidance and investment opportunities.",
              },
              {
                icon: AssignmentTurnedInIcon,
                title: "Impact Assessment",
                description:
                  "Evaluating outcomes, environmental sustainability, and the social impact of ventures.",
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

      {/* AGR3: Why Choose Infosutra Section */}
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
              Why Infosutra Is Your Agripreneurship Partner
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
                    Decades of experience in agripreneurship development, from
                    grassroots to high-tech agriculture.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-[#1e3a5f] font-bold">•</span>
                  <span>
                    <strong className="text-[#1e3a5f]">
                      Collaborative Approach:
                    </strong>{" "}
                    Partnerships with governments, farmer cooperatives, and
                    agribusinesses.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-[#1e3a5f] font-bold">•</span>
                  <span>
                    <strong className="text-[#1e3a5f]">
                      Innovative Focus:
                    </strong>{" "}
                    Bridging traditional farming with modern solutions to drive
                    impact.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-[#1e3a5f] font-bold">•</span>
                  <span>
                    <strong className="text-[#1e3a5f]">Sustainability:</strong>{" "}
                    Emphasizing eco-friendly practices and climate-resilient
                    agriculture.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* AGR4: Impact Section */}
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
                description: "agripreneurs trained.",
              },
              {
                metric: "20+",
                description: "agro-processing units supported.",
              },
              {
                metric: "100+",
                description: "mentorships facilitated.",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className={`bg-[#f5f6f7] p-8 rounded-lg hover:shadow-lg hover:scale-105 hover:-translate-y-1 transition-all duration-300 ${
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
            Interested in Agri-Preneurship Programs?
          </h2>
          <p
            className={`text-xl mb-8 text-white/90 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Let's discuss how we can partner to support agricultural
            entrepreneurship in your region.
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
