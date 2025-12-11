"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import SchoolIcon from "@mui/icons-material/School";
import ChildCareIcon from "@mui/icons-material/ChildCare";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import ComputerIcon from "@mui/icons-material/Computer";
import PsychologyIcon from "@mui/icons-material/Psychology";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import GroupsIcon from "@mui/icons-material/Groups";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import DescriptionIcon from "@mui/icons-material/Description";
import CampaignIcon from "@mui/icons-material/Campaign";
import SearchIcon from "@mui/icons-material/Search";
import PresentationChartIcon from "@mui/icons-material/BarChart";
import StorageIcon from "@mui/icons-material/Storage";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import GpsFixedIcon from "@mui/icons-material/GpsFixed";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { ANIMATIONS } from "@/lib/utils/animations";

export default function EducationPage() {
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
  const { isVisible: impactVisible, ref: impactRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: whyVisible, ref: whyRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: offerVisible, ref: offerRef } = useScrollAnimation({
    threshold: 0.2,
  });

  const getStaggerDelay = (index: number) => ({
    animationDelay: `${index * 100}ms`,
  });

  const initiatives = [
    "Teacher training and professional development",
    "Curriculum design and pedagogical innovation",
    "Digital literacy and EdTech integration",
    "Learning assessments and monitoring",
    "School leadership and management",
    "Early childhood education programs",
    "Vocational training and skill development",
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
            "linear-gradient(135deg, #7BAE4A 0%, #C9D86A 50%, #53C2C5 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className={`flex justify-center mb-4 ${
              heroVisible ? ANIMATIONS.fadeIn : "opacity-0"
            }`}
          >
            <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center hover:scale-110 hover:rotate-6 transition-all duration-300">
              <SchoolIcon sx={{ fontSize: 32, color: "white" }} />
            </div>
          </div>
          <h1
            className={`text-5xl font-bold mb-4 ${
              heroVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            }`}
          >
            Education
          </h1>
          <p
            className={`text-xl text-white/90 ${
              heroVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Transforming learning ecosystems through innovative, inclusive, and
            sustainable approaches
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
                Our Education Approach
              </h2>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                We believe in creating inclusive, equitable, and quality
                education systems that empower learners and communities. Our
                programs focus on building capacity at multiple levels - from
                individual teachers to entire education systems.
              </p>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                Through innovative pedagogical approaches, technology
                integration, and community engagement, we work towards ensuring
                that every child has access to quality education that prepares
                them for the challenges of tomorrow.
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

      {/* EDU1: Focus Areas Section */}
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
              Our Focus Areas in Education
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: ChildCareIcon,
                title: "Early Childhood Care & Education (ECCE)",
                description:
                  "Nurturing care and foundational learning during the crucial early years (0-5) for cognitive, emotional, and physical development.",
              },
              {
                icon: MenuBookIcon,
                title: "Foundational Literacy & Numeracy (FLN)",
                description:
                  "Equipping young learners with core reading, writing, and math skills to lay the foundation for lifelong success.",
              },
              {
                icon: ComputerIcon,
                title: "STEM Education",
                description:
                  "Integrating Science, Technology, Engineering, and Math to inspire creativity, critical thinking, and problem-solving for real-world challenges.",
              },
              {
                icon: PsychologyIcon,
                title: "21st Century Skills",
                description:
                  "Preparing learners for the future with critical skills like digital literacy, collaboration, and innovation.",
              },
              {
                icon: AutorenewIcon,
                title: "Learning Recovery Programs",
                description:
                  "Tailored support for students to catch up, regain confidence, and reach their full potential.",
              },
              {
                icon: GroupsIcon,
                title: "Community Engagement",
                description:
                  "Actively involving parents and communities to foster accountability and collaboration in education systems.",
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

      {/* EDU2: Our Impact at a Glance Section */}
      <section className="py-20 bg-[#f5f6f7]" ref={impactRef}>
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
                description:
                  "Students supported through learning recovery programs.",
              },
              {
                metric: "50+",
                description:
                  "Curriculum resources developed for diverse learners.",
              },
              {
                metric: "50+",
                description:
                  "Partnerships with schools and CSOs to strengthen education systems.",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className={`bg-white p-8 rounded-lg text-center hover:shadow-lg transition-all duration-300 ${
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

      {/* EDU3: Why Choose Infosutra? Section */}
      <section className="py-20 bg-white" ref={whyRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 ${
                whyVisible ? ANIMATIONS.fadeInDown : "opacity-0"
              }`}
            >
              Why Choose Infosutra?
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
              Why Partner With Us for Education
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                icon: EmojiEventsIcon,
                title: "Experience",
                description: "50+ years of combined expertise in education.",
              },
              {
                icon: GroupsIcon,
                title: "Collaborative Approach",
                description:
                  "Partnerships with schools, CSOs, and government bodies.",
              },
              {
                icon: SearchIcon,
                title: "Proven Impact",
                description: "Transforming programs into meaningful results.",
              },
              {
                icon: GpsFixedIcon,
                title: "Commitment",
                description:
                  "Focused on sustainable growth and innovation in education.",
              },
            ].map((reason, index) => {
              const Icon = reason.icon;
              return (
                <div
                  key={index}
                  className={`bg-[#f5f6f7] p-6 md:p-8 rounded-xl hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 group ${
                    whyVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                  }`}
                  style={whyVisible ? getStaggerDelay(index) : undefined}
                >
                  <div className="mb-4 md:mb-6 flex justify-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Icon
                        sx={{ fontSize: { xs: 32, md: 40 }, color: "#1e3a5f" }}
                      />
                    </div>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-[#1e3a5f] mb-3 text-center">
                    {reason.title}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-center">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EDU4: What We Offer Section */}
      <section className="py-20 bg-white" ref={offerRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 ${
                offerVisible ? ANIMATIONS.fadeInDown : "opacity-0"
              }`}
            >
              What We Offer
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
              How We Support Education Initiatives
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: TrendingUpIcon,
                title: "Strategic Planning",
                description:
                  "Tailored strategies for growth and sustainable impact.",
              },
              {
                icon: DescriptionIcon,
                title: "Curriculum Design",
                description:
                  "Inclusive resources that meet diverse learning needs.",
              },
              {
                icon: CampaignIcon,
                title: "Fundraising Support",
                description:
                  "Partnerships and grant writing to secure resources.",
              },
              {
                icon: SearchIcon,
                title: "Impact Evaluation",
                description:
                  "Actionable insights to measure and enhance effectiveness.",
              },
              {
                icon: PresentationChartIcon,
                title: "Training & Capacity Building",
                description: "Building skills for successful execution.",
              },
              {
                icon: StorageIcon,
                title: "Knowledge Management",
                description:
                  "Efficiently organizing and sharing valuable insights.",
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
            Interested in Education Programs?
          </h2>
          <p
            className={`text-xl mb-8 text-white/90 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Let's discuss how we can partner to transform education in your
            community.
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
