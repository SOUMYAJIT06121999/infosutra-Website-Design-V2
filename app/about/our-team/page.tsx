"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import { useScrollAnimation } from "@/lib/hooks/useScrollAnimation";
import { getStaggerDelay, ANIMATIONS } from "@/lib/utils/animations";

const teamMembers = [
  {
    name: "Prashant Prakash",
    role: "Co-Founder",
    image: "/prashant_prakash.jpg",
    bio: "Boasting over 19 years in the development sector, Prashant is a specialist in education, livelihood, disaster risk reduction, gender, and social inclusion. His career features leadership roles at organizations such as Evidence Action - Deworm the World Initiative, CARE India, Transparency International India, and the Centre for Bharatiya Marketing and Development (CBMD). Since 2018, as a freelance consultant, he has supported initiatives for organizations like Malala Fund, OXFAM, IPE Global, Kailash Satyarthi Children's Foundation, and Room to Read. His expertise encompasses program management, stakeholder collaboration, monitoring and evaluation, research, and advocacy. Prashant has provided technical support to education departments, developed training programs for teachers and community stakeholders, and conducted impact assessments for education and child rights initiatives. He has also played a pivotal role in campaigns for the effective implementation of the Right to Education Act in Uttar Pradesh, underscoring his commitment to systemic change and inclusive social development.",
  },
  {
    name: "Gayathri Subramanian Iyer",
    role: "Co-Founder",
    image: "/gayathri_subramanian_iyer.jpg",
    bio: "With two decades of experience in education, Gayathri is a specialist in equity, inclusion, and systemic reforms in public education. She has worked extensively at the grassroots level with schools, communities, and policymakers, focusing on improving learning outcomes for marginalized children. As a former Senior Technical Specialist for CARE India's Girls; Education Program, she led the development and implementation of large-scale education initiatives. Her expertise spans curriculum design, teacher training, education policy advocacy, and systemic capacity building. Gayathri has collaborated with state governments across Uttar Pradesh, Bihar, Jharkhand, Odisha, Tamil Nadu, and Haryana to enhance public education systems. Her key contributions in research and policy formulation—including position papers on foundational literacy, multilingual education, indigenous pedagogies, and girls' leadership—demonstrate her passion for mentoring educators and empowering communities through participatory approaches and transformative education solutions.",
  },
  {
    name: "Dr. Tanmay Mahapatra",
    role: "Thought Leadership",
    image: "/DrTanmayMahapatra.jpg",
    bio: "Dr. Tanmay Mahapatra is an Epidemiologist, Physician, and Research Methodologist with over 25 years of experience in research, monitoring, evaluation, and innovation across health, education, livelihood, and climate change. Holding an MBBS from Burdwan Medical College and a PhD in Epidemiology from UCLA, where he was a Fogarty Fellow, Dr. Mahapatra now leads Data & Learning at Piramal Foundation. His career highlights include serving as Director of Data & Learning at CARE India, Medical Research Director at Mission Arogya, and Research Associate at UCLA;s Fielding School of Public Health. He has also contributed as a Consultant Epidemiologist at ICMR's National Institute of Cholera and Enteric Diseases. His work centers on integrating research and data-driven strategies into policy and large-scale public health and development programs, reflecting a robust commitment to evidence-based leadership.",
  },
  {
    name: "Bijita Devsharma",
    role: "Thought Leadership",
    image: "/BijitaDevsharma.jpg",
    bio: "With over 16 years of experience, Bijita is a Monitoring, Evaluation, and Learning (MEL) expert specializing in Education, Gender, Child Rights, and Water, Sanitation & Hygiene (WASH)—with a special focus on Sexual and Reproductive Health and Rights (SRHR) and Menstrual Health & Hygiene (MHH). She has led MEL for global initiatives such as the RiseUp! Leadership Initiative at World YWCA and has provided consultancy for organizations including Oxfam India, UNICEF, Save the Children, Aga Khan Foundation, and Room to Read. An authority on feminist and learning-oriented evaluations, Bijita has worked extensively in research, policy advocacy, and capacity building. As a Board Member of the Community of Evaluators South Asia (CoE-SA) and a core team member of the Gender & Equity Network South Asia (GENSA), she has designed and implemented participatory evaluation frameworks and contributed to significant research on child rights, gender, and social impact interventions.",
  },
  {
    name: "Rakesh Giri",
    role: "Consultant",
    image: "/RakeshGiri.jpg",
    bio: "Rakesh is a seasoned professional in public health and development with over 13 years of experience, specializing in the monitoring, evaluation, and implementation of large-scale health and nutrition programs. Currently engaged with UNICEF in West Bengal, he focuses on strengthening data systems for child nutrition, early growth monitoring, and complementary feeding interventions. His expertise covers maternal and child health, nutrition, adolescent health, and rural development. Rakesh has led critical evaluations, such as the Annual Household RMNCHN Survey and studies on child nutrition among migrant workers, and has held leadership roles at CARE India where he supported extensive surveys and evidence-based health system strengthening. With proficiency in statistical analysis and data visualization, his contributions to research publications on malnutrition and child health underscore his commitment to integrating data-driven insights into program design and policy implementation for improved health outcomes.",
  },
];

export default function OurTeamPage() {
  const { isVisible: teamVisible, ref: teamRef } = useScrollAnimation({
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
            "linear-gradient(135deg, #7BAE4A 0%, #53C2C5 50%, #8BD3DF 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4 animate-fade-in-down">
            Our Team
          </h1>
          <p className="text-xl text-white/90 animate-fade-in-up animation-delay-200">
            Meet the passionate individuals driving change
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <p className="text-sm uppercase tracking-[0.3em] text-[#2f8a61] font-bold mb-4 inline-block px-4 py-2 bg-emerald-50 rounded-full">
              Our People
            </p>
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 bg-gradient-to-r from-slate-900 via-emerald-900 to-slate-900 bg-clip-text text-transparent">
              Dedicated professionals committed to impact
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Our diverse team brings together expertise in education, health,
              environment, research, and community development.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" ref={teamRef}>
            {teamMembers.map((member, index) => (
              <article
                key={member.name}
                className={`group relative bg-white rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-2 ${
                  teamVisible ? ANIMATIONS.fadeInUp : "opacity-0"
                }`}
                style={teamVisible ? getStaggerDelay(index, 150) : undefined}
              >
                {/* Gradient Border Effect */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#357a38] via-[#3ca0c1] to-[#2f8a61] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                  style={{ padding: "2px" }}
                >
                  <div className="absolute inset-[2px] bg-white rounded-3xl"></div>
                </div>

                {/* Content Container */}
                <div className="relative p-8 flex flex-col md:flex-row md:items-start gap-8">
                  {/* Image Section */}
                  <div className="w-full md:w-44 shrink-0">
                    <div className="relative w-40 h-40 mx-auto md:mx-0 group-hover:scale-105 transition-transform duration-500">
                      {/* Gradient Ring */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#357a38] via-[#3ca0c1] to-[#2f8a61] p-1 shadow-lg group-hover:shadow-2xl group-hover:shadow-emerald-500/30 transition-all duration-500">
                        <div className="w-full h-full rounded-full overflow-hidden bg-white p-1">
                          <div className="relative w-full h-full rounded-full overflow-hidden">
                            <Image
                              src={member.image}
                              alt={member.name}
                              width={160}
                              height={160}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                          </div>
                        </div>
                      </div>

                      {/* Decorative Glow */}
                      <div className="absolute -inset-4 bg-gradient-to-r from-[#357a38]/20 to-[#3ca0c1]/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#357a38] group-hover:to-[#3ca0c1] group-hover:bg-clip-text transition-all duration-300">
                        {member.name}
                      </h3>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="h-1 w-12 bg-gradient-to-r from-[#357a38] to-[#3ca0c1] rounded-full group-hover:w-20 transition-all duration-500"></div>
                        <p className="text-[#357a38] font-bold text-lg uppercase tracking-wide">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <p className="text-slate-600 leading-relaxed text-base md:text-lg group-hover:text-slate-700 transition-colors duration-300">
                      {member.bio}
                    </p>
                  </div>
                </div>

                {/* Bottom Accent Line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#357a38] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </article>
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
            Join Our Team
          </h2>
          <p
            className={`text-xl mb-8 text-white/90 ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-200`}
          >
            Are you passionate about creating sustainable impact? We're always
            looking for talented individuals to join our mission.
          </p>
          <Link
            href="/contact"
            className={`btn-secondary hover:scale-105 transition-transform ${
              ctaVisible ? ANIMATIONS.fadeInUp : "opacity-0"
            } animation-delay-300`}
          >
            Get in Touch
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
