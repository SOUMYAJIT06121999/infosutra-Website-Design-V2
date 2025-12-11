"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Mail, Phone, MapPin, Linkedin, Twitter } from "lucide-react";
import { useState } from "react";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { getStaggerDelay, ANIMATIONS } from "@/lib/utils/animations";

export default function ContactPage() {
  const { isVisible: cardsVisible, ref: cardsRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: formVisible, ref: formRef } = useScrollAnimation({
    threshold: 0.1,
  });
  const { isVisible: mapVisible, ref: mapRef } = useScrollAnimation({
    threshold: 0.2,
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    message: "",
    subject: "general",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(false);
    setError(null);

    try {
      const body = new URLSearchParams({
        name: formData.name,
        email: formData.email,
        organization: formData.organization,
        message: formData.message,
      });

      const response = await fetch("/contact-smtp.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          organization: "",
          message: "",
          subject: "general",
        });
      } else {
        const text = await response.text();
        setError(text || "Something went wrong. Please try again later.");
      }
    } catch (err) {
      setError(
        "Unable to send message. Please check your internet connection and try again."
      );
    }
  };

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section
        className="text-white py-20"
        style={{
          background:
            "linear-gradient(135deg, #7BAE4A 0%, #C9D86A 50%, #53C2C5 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4 animate-fade-in-down">
            Get in Touch
          </h1>
          <p className="text-xl text-white/90 animate-fade-in-up animation-delay-200">
            Ready to partner for sustainable development? We'd love to hear from
            you. Let's explore how we can work together to create meaningful
            impact.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-[#f5f6f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
            ref={cardsRef}
          >
            {/* Contact Info Cards */}
            {[
              {
                icon: Mail,
                title: "Email",
                content: (
                  <a
                    href="mailto:contact@infosutra.co.in"
                    className="text-[#3ca0c1] hover:text-[#357a38]"
                  >
                    contact@infosutra.co.in
                  </a>
                ),
              },
              {
                icon: Phone,
                title: "Phone",
                content: (
                  <a
                    href="tel:+919876543210"
                    className="text-[#3ca0c1] hover:text-[#357a38]"
                  >
                    +91 9721663322
                    <br />
                    +91 8527697795
                  </a>
                ),
              },
              {
                icon: MapPin,
                title: "Address",
                content: (
                  <p className="text-slate-700">
                    REGISTERED OFFICE: 36D, SAMAR GARDEN, ISMAIL GANJ, FAIZABAD
                    ROAD,
                    <br />
                    LUCKNOW, UTTAR PRADESH PIN-226010 (INDIA)
                  </p>
                ),
              },
            ].map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={index}
                  className={`bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                    cardsVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                  }`}
                  style={cardsVisible ? getStaggerDelay(index) : undefined}
                >
                  <Icon className="w-8 h-8 text-[#357a38] mb-4" />
                  <h3 className="font-bold text-lg mb-2">{card.title}</h3>
                  {card.content}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12" ref={formRef}>
            {/* Contact Form */}
            <div
              className={`bg-white p-8 rounded-lg shadow-md ${
                formVisible ? ANIMATIONS.fadeInLeft : "opacity-0"
              }`}
            >
              <h2 className="text-2xl font-bold text-[#357a38] mb-6">
                Send us a Message
              </h2>

              {submitted && (
                <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                  ✓ Thank you! We'll get back to you soon.
                </div>
              )}

              {error && (
                <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#357a38]"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#357a38]"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Organization
                  </label>
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#357a38]"
                    placeholder="Your organization"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#357a38]"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="project">Project Proposal</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#357a38]"
                    placeholder="Tell us about your inquiry..."
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary w-full">
                  Send Message
                </button>
              </form>
            </div>

            {/* Info Section */}
            <div
              className={formVisible ? ANIMATIONS.fadeInLeft : "opacity-0"}
              style={formVisible ? { animationDelay: "200ms" } : undefined}
            >
              <div
                className="text-white p-8 rounded-lg mb-8"
                style={{
                  background: "linear-gradient(135deg, #53C2C5, #7BAE4A)",
                }}
              >
                <h2 className="text-2xl font-bold mb-4">
                  Why Partner with Us?
                </h2>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-[#f4e3ce] font-bold">✓</span>
                    <span>
                      25+ years of experience in sustainable development
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#f4e3ce] font-bold">✓</span>
                    <span>Evidence-based, collaborative approach</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#f4e3ce] font-bold">✓</span>
                    <span>
                      Presence across 12 states and 150+ partner organizations
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#f4e3ce] font-bold">✓</span>
                    <span>
                      Proven track record of sustainable, scalable impact
                    </span>
                  </li>
                </ul>
              </div>

              {/* Social Links */}
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="font-bold text-lg text-[#357a38] mb-4">
                  Connect With Us
                </h3>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-12 h-12 bg-[#357a38] text-white rounded-full flex items-center justify-center hover:bg-[#2d6930] transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-[#3ca0c1] text-white rounded-full flex items-center justify-center hover:bg-[#2d8ba8] transition-colors"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href="mailto:contact@infosutra.co.in"
                    className="w-12 h-12 bg-[#e48330] text-white rounded-full flex items-center justify-center hover:bg-[#cc6f1f] transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-white py-16" ref={mapRef}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className={`text-3xl font-bold text-[#357a38] text-center mb-6 ${
              mapVisible ? ANIMATIONS.fadeIn : "opacity-0"
            }`}
          >
            Visit Us
          </h2>
          <p
            className={`text-center text-2xl font-bold mb-4 gradient-text ${
              mapVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            REGISTERED OFFICE: 36D, SAMAR GARDEN, ISMAIL GANJ, FAIZABAD ROAD,
            LUCKNOW, UTTAR PRADESH PIN-226010 (INDIA)
          </p>
          <div className="w-full h-[450px] rounded-xl overflow-hidden shadow-xl border border-slate-100">
            <iframe
              title="Infosutra Registered Office Location"
              src="https://www.google.com/maps?q=36D%2C%20SAMAR%20GARDEN%2C%20ISMAIL%20GANJ%2C%20FAIZABAD%20ROAD%2C%20LUCKNOW%2C%20UTTAR%20PRADESH%20226010&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen={true}
            ></iframe>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
