"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import NatureIcon from "@mui/icons-material/Nature";
import DeleteIcon from "@mui/icons-material/Delete";
import RecyclingIcon from "@mui/icons-material/Recycling";
import SpaIcon from "@mui/icons-material/Spa";
import PublicIcon from "@mui/icons-material/Public";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import GroupsIcon from "@mui/icons-material/Groups";
import ComputerIcon from "@mui/icons-material/Computer";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import BarChartIcon from "@mui/icons-material/BarChart";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { ANIMATIONS } from "@/lib/utils/animations";

export default function WasteManagementPage() {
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
    "Zero Waste Models",
    "Recycling Program Development",
    "Waste Segregation Systems",
    "Community Awareness Campaigns",
    "Green Job Creation",
    "Circular Economy Solutions",
    "Waste-to-Energy Projects",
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
            "linear-gradient(135deg, #8BD3DF 0%, #53C2C5 50%, #7BAE4A 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className={`flex justify-center mb-4 ${
              heroVisible ? ANIMATIONS.fadeIn : "opacity-0"
            }`}
          >
            <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center hover:scale-110 hover:rotate-6 transition-all duration-300">
              <NatureIcon sx={{ fontSize: 32, color: "white" }} />
            </div>
          </div>
          <h1
            className={`text-5xl font-bold mb-4 ${
              heroVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            }`}
          >
            Waste Management
          </h1>
          <p
            className={`text-xl text-white/90 ${
              heroVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Creating circular economies through innovative waste solutions and
            community recycling programs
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
                Our Waste Management Approach
              </h2>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                We design and implement comprehensive waste management solutions
                that transform waste into resources. Our approach combines
                community engagement, innovative technologies, and circular
                economy principles to create sustainable systems.
              </p>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                Through waste segregation, recycling, composting, and upcycling
                initiatives, we not only address environmental challenges but
                also create green jobs and economic opportunities for
                communities.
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

      {/* WM1: Focus Areas Section */}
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
              Our Focus Areas in Waste Management
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                icon: DeleteIcon,
                title: "Segregation & Waste Collection",
                description:
                  "Ensuring proper separation of waste at the source and efficient collection systems to minimize environmental and health risks.",
              },
              {
                icon: RecyclingIcon,
                title: "Recycling & Resource Recovery",
                description:
                  "Transforming waste into valuable resources through recycling and energy recovery, contributing to a circular economy.",
              },
              {
                icon: SpaIcon,
                title: "Composting & Organic Waste Management",
                description:
                  "Promoting composting and organic recycling to reduce landfill burden and create nutrient-rich soil for agriculture and landscaping.",
              },
              {
                icon: PublicIcon,
                title: "Plastic Waste Reduction & Circular Economy",
                description:
                  "Driving awareness and action against plastic pollution by promoting reusable materials and eco-friendly alternatives.",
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

      {/* WM2: Impact Section */}
      <section className="py-20 bg-white" ref={impactRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1e3a5f] mb-4">Impact</h2>
            <div className="flex justify-center items-center gap-2">
              <div className="w-8 h-1 bg-[#fbbf24]"></div>
              <div className="w-12 h-1 bg-[#1e3a5f]"></div>
              <div className="w-8 h-1 bg-[#fbbf24]"></div>
            </div>
          </div>
          <div className="flex justify-center">
            <div
              className={`bg-[#f5f6f7] border border-gray-300 p-12 rounded-lg shadow-lg max-w-md hover:shadow-xl hover:scale-105 transition-all duration-300 ${
                impactVisible ? ANIMATIONS.fadeInUp : "opacity-0"
              }`}
            >
              <div className="text-6xl font-bold text-[#1e3a5f] mb-4 text-center">
                5,000+
              </div>
              <p className="text-[#1e3a5f] text-center leading-relaxed">
                households trained in waste segregation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WM3: Why Choose Infosutra Section */}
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
              Why Infosutra Is Your Partner in Waste Management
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
                    Decades of experience in waste management solutions.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-[#1e3a5f] font-bold">•</span>
                  <span>
                    <strong className="text-[#1e3a5f]">
                      Innovative Approach:
                    </strong>{" "}
                    Focused on integrating technology and sustainable practices.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-[#1e3a5f] font-bold">•</span>
                  <span>
                    <strong className="text-[#1e3a5f]">
                      Collaborative Model:
                    </strong>{" "}
                    Partnerships with governments, corporations, and
                    non-profits.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-[#1e3a5f] font-bold">•</span>
                  <span>
                    <strong className="text-[#1e3a5f]">Economic Value:</strong>{" "}
                    Driving resource recovery and creating business
                    opportunities through recycling.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* WM4: What Infosutra Offers Section */}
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
              How Infosutra Supports Waste Management Efforts
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: AssignmentTurnedInIcon,
                title: "Program Strategy & Planning",
                description:
                  "Developing waste management strategies focused on sustainability, efficiency, and community involvement.",
              },
              {
                icon: MenuBookIcon,
                title: "Resource Material Creation",
                description:
                  "Designing educational tools and training programs for responsible waste management practices.",
              },
              {
                icon: GroupsIcon,
                title: "Training & Capacity Building",
                description:
                  "Providing hands-on training to local governments, workers, and communities for implementing sustainable systems.",
              },
              {
                icon: ComputerIcon,
                title: "Waste Management Technology Integration",
                description:
                  "Supporting the adoption of smart technologies like waste-to-energy solutions and IoT-enabled collection systems.",
              },
              {
                icon: VerifiedUserIcon,
                title: "Community Engagement & Awareness",
                description:
                  "Building campaigns that empower communities to take ownership of waste management.",
              },
              {
                icon: BarChartIcon,
                title: "Impact Assessment & Evaluation",
                description:
                  "Measuring the effectiveness of programs with a focus on sustainability and resource recovery.",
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
            Interested in Waste Management Solutions?
          </h2>
          <p
            className={`text-xl mb-8 text-white/90 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Let's discuss how we can partner to create sustainable waste
            management systems.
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
