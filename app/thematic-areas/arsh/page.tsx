"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AssignmentIcon from "@mui/icons-material/Assignment";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import GroupsIcon from "@mui/icons-material/Groups";
import HandshakeIcon from "@mui/icons-material/Handshake";
import SearchIcon from "@mui/icons-material/Search";
import GpsFixedIcon from "@mui/icons-material/GpsFixed";
import BalanceIcon from "@mui/icons-material/Balance";
import PsychologyIcon from "@mui/icons-material/Psychology";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { ANIMATIONS } from "@/lib/utils/animations";

export default function ARSHPage() {
  const { isVisible: heroVisible, ref: heroRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: contentVisible, ref: contentRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: ctaVisible, ref: ctaRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: offersVisible, ref: offersRef } = useScrollAnimation({
    threshold: 0.2,
  });
  const { isVisible: focusVisible, ref: focusRef } = useScrollAnimation({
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
    "Adolescent health awareness programs",
    "Reproductive health education",
    "Sexual health counseling and support",
    "Life skills education",
    "Peer educator training",
    "Youth-friendly health services",
    "Community awareness campaigns",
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
            "linear-gradient(135deg, #53C2C5 0%, #8BD3DF 50%, #7BAE4A 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className={`flex justify-center mb-4 ${
              heroVisible ? ANIMATIONS.fadeIn : "opacity-0"
            }`}
          >
            <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center hover:scale-110 hover:rotate-6 transition-all duration-300">
              <FavoriteIcon sx={{ fontSize: 32, color: "white" }} />
            </div>
          </div>
          <h1
            className={`text-5xl font-bold mb-4 ${
              heroVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            }`}
          >
            ARSH
          </h1>
          <p
            className={`text-xl text-white/90 ${
              heroVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Adolescent Reproductive and Sexual Health programs that empower
            young people with knowledge and resources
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
                Our ARSH Approach
              </h2>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                We work to empower adolescents with accurate information,
                skills, and access to services related to reproductive and
                sexual health. Our programs are designed to be age-appropriate,
                culturally sensitive, and youth-friendly.
              </p>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                Through peer education, community engagement, and partnerships
                with healthcare providers, we create safe spaces where young
                people can learn, ask questions, and make informed decisions
                about their health and well-being.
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

      {/* AR1: What Infosutra Offers Section */}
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
              Comprehensive ARSH Solutions
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: AssignmentIcon,
                title: "Program Strategy & Planning",
                description:
                  "Collaborative designs for impactful ARSH programs tailored to diverse contexts.",
              },
              {
                icon: MenuBookIcon,
                title: "Curriculum Development",
                description:
                  "Comprehensive and culturally relevant ARSH tools aligned with global and local standards.",
              },
              {
                icon: GroupsIcon,
                title: "Training & Capacity Building",
                description:
                  "Effective training for educators, healthcare workers, and peer leaders to deliver empathetic education.",
              },
              {
                icon: HandshakeIcon,
                title: "Community Engagement",
                description:
                  "Engaging parents, community leaders, and health workers to support adolescent well-being.",
              },
              {
                icon: SearchIcon,
                title: "Impact Assessment",
                description:
                  "Continuous evaluations to refine programs and maximize impact.",
              },
            ].map((service, index) => {
              const Icon = service.icon;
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

      {/* AR2: Focus Areas Section */}
      <section className="py-20 bg-[#f5f6f7]" ref={focusRef}>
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
              Our Focus Areas in ARSH
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: GpsFixedIcon,
                title: "Puberty Education & Reproductive Health Awareness",
                description:
                  "Supporting adolescents through physical, emotional, and psychological changes with education that normalizes and demystifies reproductive health topics.",
              },
              {
                icon: GpsFixedIcon,
                title: "Sexual Health Education & Prevention",
                description:
                  "Teaching adolescents about contraception, STI prevention, consent, and respectful relationships to encourage safe and informed choices.",
              },
              {
                icon: BalanceIcon,
                title: "Gender Equality & Empowerment",
                description:
                  "Challenging harmful stereotypes, promoting bodily autonomy, and fostering mutual respect to advance gender equity.",
              },
              {
                icon: PsychologyIcon,
                title: "Mental & Emotional Health Support",
                description:
                  "Equipping adolescents with coping mechanisms and promoting open communication to address challenges like peer pressure, body image, and relationships.",
              },
              {
                icon: VolunteerActivismIcon,
                title: "Adolescent-Friendly Health Services",
                description:
                  "Ensuring access to confidential, adolescent-specific counseling and healthcare services that respect privacy and cater to their unique needs.",
              },
            ].map((area, index) => {
              const Icon = area.icon;
              return (
                <div
                  key={index}
                  className={`bg-white p-6 md:p-8 rounded-xl hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 group ${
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

      {/* AR3: Why Choose Infosutra Section */}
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
              Why Partner With Us for ARSH
            </h3>
          </div>
          <div className="max-w-3xl mx-auto">
            <div
              className={`bg-[#f5f6f7] p-8 rounded-lg ${
                whyVisible ? ANIMATIONS.fadeInUp : "opacity-0"
              }`}
            >
              <h3 className="text-2xl font-bold text-[#1e3a5f] mb-6">
                Key Points:
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="font-bold text-[#1e3a5f]">Experience:</span>
                  <span className="text-slate-700">
                    Proven expertise in adolescent health and education
                    initiatives nationwide.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-[#1e3a5f]">
                    Collaboration:
                  </span>
                  <span className="text-slate-700">
                    Partnerships with governments, public health institutions,
                    and CSOs.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-[#1e3a5f]">
                    Evidence-Based Approach:
                  </span>
                  <span className="text-slate-700">
                    Data-driven strategies to empower the next generation.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* AR4: Impact Section */}
      <section className="py-20 bg-[#f5f6f7]" ref={impactRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1e3a5f] mb-4">
              Impact Section
            </h2>
            <div className="flex justify-center items-center gap-2">
              <div className="w-8 h-1 bg-[#357a38]"></div>
              <div className="w-12 h-1 bg-[#1e3a5f]"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                metric: "10,000+",
                description: "adolescents educated through ARSH programs.",
              },
              {
                metric: "500+",
                description: "educators and health workers trained.",
              },
              {
                metric: "50+",
                description: "community partnerships established.",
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
            Interested in ARSH Programs?
          </h2>
          <p
            className={`text-xl mb-8 text-white/90 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Let's discuss how we can partner to support adolescent health and
            well-being.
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
