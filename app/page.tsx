"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Users, MapPin, Building2, AwardIcon } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { getStaggerDelay, ANIMATIONS } from "@/lib/utils/animations";

type Sector = {
  id: string;
  name: string;
  image: string;
  description: string;
  color: string;
  stats: string;
  icon?: ReactNode;
};

type Stat = {
  value: string;
  label: string;
  icon: LucideIcon;
  gradient: string;
};

export default function Home() {
  // Scroll animation hooks for different sections
  const { isVisible: statsVisible, ref: statsRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: sectorsVisible, ref: sectorsRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: testimonialsVisible, ref: testimonialsRef } =
    useScrollAnimation({ threshold: 0.1 });
  const { isVisible: ctaVisible, ref: ctaRef } = useScrollAnimation({
    threshold: 0.2,
  });

  const sectors: Sector[] = [
    {
      id: "education",
      name: "Education & Learning",
      image: "/EDU.jpg",
      description:
        "Transforming learning ecosystems through teacher training, curriculum development, and digital literacy programs.",
      color: "from-[#7BAE4A] to-[#C9D86A]",
      stats: "50,000+ students impacted",
    },
    {
      id: "health",
      name: "Health & Nutrition",
      image: "/HN.jpg",
      description:
        "Building healthier communities through preventive healthcare, nutrition programs, and capacity building.",
      color: "from-[#53C2C5] to-[#8BD3DF]",
      stats: "35% reduction in malnutrition",
    },
    {
      id: "waste",
      name: "Waste Management",
      image: "/WM.jpg",
      description:
        "Creating circular economies through innovative waste solutions, recycling programs, and environmental awareness.",
      color: "from-[#8BD3DF] to-[#53C2C5]",
      stats: "70% waste diversion achieved",
    },
    {
      id: "research",
      name: "Research & Innovation",
      image: "/Reserch.jpg",
      description:
        "Driving evidence-based solutions through rigorous research, data analytics, and collaborative innovation.",
      color: "from-[#C9D86A] to-[#7BAE4A]",
      stats: "150+ research initiatives",
    },
  ];

  const stats: Stat[] = [
    {
      value: "500,000+",
      label: "Lives Impacted",
      icon: Users,
      gradient: "from-[#53C2C5] to-[#7BAE4A]",
    },
    {
      value: "150+",
      label: "Partner Organizations",
      icon: Building2,
      gradient: "from-[#7BAE4A] to-[#C9D86A]",
    },
    {
      value: "12",
      label: "States Covered",
      icon: MapPin,
      gradient: "from-[#C9D86A] to-[#8BD3DF]",
    },
    {
      value: "25+",
      label: "Years of Excellence",
      icon: AwardIcon,
      gradient: "from-[#8BD3DF] to-[#53C2C5]",
    },
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section
        className="relative h-screen text-white overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(83, 194, 197, 0.34) 0%, rgba(123, 174, 74, 0.34) 50%, rgba(139, 211, 223, 0.30) 100%), url('/BG-HERO-SEC.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float animation-delay-500"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#C9D86A]/10 rounded-full blur-3xl animate-pulse-soft"></div>
        </div>

        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <h1 className="font-dreaming text-5xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-down">
                Building Sustainable Futures Through Partnership & Innovation
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-white/90 animate-fade-in-up animation-delay-200">
                Infosutra partners with communities, governments, and
                organizations to drive meaningful change in education, health,
                environment, and research.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-400">
                <Link
                  href="/case-studies"
                  className="btn-primary flex items-center justify-center gap-2 hover:scale-105 transition-transform"
                >
                  Explore Our Work
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/contact"
                  className="btn-secondary flex items-center justify-center gap-2 hover:scale-105 transition-transform"
                >
                  Partner With Us
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Impact Statistics */}
      <section
        className="py-20 bg-gradient-to-br from-[#f5f6f7] to-white"
        ref={statsRef}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className={`font-dreaming text-4xl md:text-5xl font-bold text-center mb-4 gradient-text ${
              statsVisible ? ANIMATIONS.fadeIn : "opacity-0"
            }`}
          >
            Our Impact in Numbers
          </h2>
          <p
            className={`text-center text-slate-600 mb-12 max-w-2xl mx-auto ${
              statsVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Transforming lives and communities through sustainable partnerships
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className={`group relative ${
                    statsVisible ? ANIMATIONS.scaleIn : "opacity-0"
                  }`}
                  style={statsVisible ? getStaggerDelay(index, 100) : undefined}
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#53C2C5]/20 to-[#7BAE4A]/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"></div>
                  <div className="relative h-full text-center p-8 bg-white/80 backdrop-blur-sm rounded-2xl border border-white/50 shadow-lg transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:border-[#53C2C5]/40">
                    <div className="mb-6 flex justify-center">
                      <div
                        className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-xl`}
                      >
                        <Icon className="w-10 h-10" />
                      </div>
                    </div>
                    <p className="text-5xl font-bold bg-gradient-to-br from-[#53C2C5] to-[#7BAE4A] bg-clip-text text-transparent mb-3">
                      {stat.value}
                    </p>
                    <p className="text-slate-700 font-medium">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sector Expertise */}
      <section className="py-20 bg-white" ref={sectorsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className={`font-dreaming text-4xl md:text-5xl font-bold mb-4 gradient-text ${
                sectorsVisible ? ANIMATIONS.fadeInDown : "opacity-0"
              }`}
            >
              Our Sector Expertise
            </h2>
            <p
              className={`text-lg text-slate-600 max-w-2xl mx-auto ${
                sectorsVisible ? ANIMATIONS.fadeInUp : "opacity-0"
              } animation-delay-200`}
            >
              We bring deep domain knowledge and practical experience across key
              sectors, working collaboratively to create sustainable, scalable
              impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sectors.map((sector, index) => (
              <div
                key={sector.id}
                className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-500 flex flex-col md:flex-row ${
                  sectorsVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={sectorsVisible ? getStaggerDelay(index, 150) : undefined}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#53C2C5]/10 to-[#7BAE4A]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                {sector.image ? (
                  <div className="relative w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                    <Image
                      src={sector.image}
                      alt={sector.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                ) : (
                  <div
                    className={`w-full md:w-1/2 h-40 md:h-auto bg-gradient-to-br ${sector.color} p-8 flex items-center justify-center text-6xl`}
                  >
                    {sector.icon}
                  </div>
                )}
                <div className="relative p-8 w-full md:w-1/2 flex flex-col justify-between">
                  <div>
                    <h3 className="font-dreaming text-2xl font-bold bg-gradient-to-r from-[#53C2C5] to-[#7BAE4A] bg-clip-text text-transparent mb-3">
                      {sector.name}
                    </h3>
                    <p className="text-slate-600 mb-4 leading-relaxed">
                      {sector.description}
                    </p>
                    <p className="text-[#C9D86A] font-semibold text-sm mb-4">
                      {sector.stats}
                    </p>
                  </div>
                  <Link
                    href={`/sectors#${sector.id}`}
                    className="inline-flex items-center text-[#53C2C5] font-semibold hover:text-[#7BAE4A] transition-colors group/link"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        className="py-20 bg-gradient-to-br from-[#f5f6f7] to-white"
        ref={testimonialsRef}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className={`font-dreaming text-4xl md:text-5xl font-bold text-center mb-4 gradient-text ${
              testimonialsVisible ? ANIMATIONS.fadeIn : "opacity-0"
            }`}
          >
            Voices from the Field
          </h2>
          <p
            className={`text-center text-slate-600 mb-12 max-w-2xl mx-auto ${
              testimonialsVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Real stories from our partners and communities
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "Infosutra's approach to community-centered education has transformed our district's learning outcomes. Their commitment to working alongside teachers and students, not just for them, makes all the difference.",
                author: "Dr. Priya Sharma",
                title: "District Education Officer, Maharashtra",
              },
              {
                quote:
                  "The waste management solutions implemented by Infosutra have not only cleaned our streets but created sustainable livelihoods for our community. It's a model of true partnership.",
                author: "Rajesh Kumar",
                title: "Municipal Commissioner, Karnataka",
              },
              {
                quote:
                  "Their research-backed approach to nutrition programs helped us reach over 10,000 mothers and children. The impact is visible in healthier families and stronger communities.",
                author: "Anita Desai",
                title: "NGO Director, Rajasthan",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className={`group relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-white/50 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                  testimonialsVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={
                  testimonialsVisible ? getStaggerDelay(index, 150) : undefined
                }
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#53C2C5]/10 to-[#8BD3DF]/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative">
                  <div className="text-6xl text-[#53C2C5] mb-4 leading-none">
                    "
                  </div>
                  <p className="text-slate-700 mb-6 italic leading-relaxed">
                    {testimonial.quote}
                  </p>
                  <div className="border-t border-[#53C2C5]/20 pt-4">
                    <p className="font-semibold text-[#53C2C5] mb-1">
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-slate-600">
                      {testimonial.title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="relative py-24 text-white overflow-hidden"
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

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className={`font-dreaming text-4xl md:text-5xl font-bold mb-6 ${
              ctaVisible ? ANIMATIONS.fadeInDown : "opacity-0"
            }`}
          >
            Ready to Create Impact Together?
          </h2>
          <p
            className={`text-xl mb-10 text-white/95 max-w-2xl mx-auto leading-relaxed ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Whether you're a government agency, NGO, corporate partner, or
            community organization, let's collaborate to drive meaningful
            change.
          </p>
          <Link
            href="/contact"
            className={`btn-secondary hover:scale-105 transition-all duration-300 inline-flex items-center gap-2 ${
              ctaVisible ? ANIMATIONS.scaleIn : "opacity-0"
            } animation-delay-400`}
          >
            Start a Conversation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
