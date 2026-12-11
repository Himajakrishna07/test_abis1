import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import LifeGallery from "@/components/LifeGallery";
import {
  Award,
  Users,
  GraduationCap,
  Shuffle,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import {
  rewardsGallery,
  teamBondingGallery,
  wellnessGallery,
  learningGallery,
  careerGrowthGallery,
  companyEventsGallery,
} from "@/data/lifeAtAbis";

export const metadata: Metadata = {
  title: "Life at ABIS",
  description:
    "Explore the Akshaya Group employee culture, recognition programmes, team engagement, wellness, learning and internal growth opportunities.",
  robots: { index: false, follow: false },
};

const connectionPoints = [
  "A collaborative and welcoming workplace",
  "Recognition of employee contributions",
  "Continuous learning and skill development",
  "Cross-functional teamwork",
  "Opportunities to explore interests and grow",
];

const recognitionPoints = [
  "The annual performance consideration period runs from January through December.",
  "Contributions and overall performance are evaluated throughout the year.",
  "Recognition is guided by defined and applicable evaluation criteria.",
  "Individual performance, consistency, ownership, collaboration and organisational contributions are relevant considerations.",
];

const bondingPoints = [
  "Fun Fridays with interactive games and recreational activities",
  "Cross-functional activities involving employees from different teams",
  "Regular weekly, monthly or quarterly engagement activities",
  "Informal gatherings and group celebrations",
];

const learningPoints = [
  "Certifications aligned with an employee's role or department",
  "Technical and functional upskilling",
  "Strengthening domain knowledge",
  "Learning that supports changing industry requirements",
];

const coreValues = [
  {
    title: "We value each other",
    text: "We recognize our varied backgrounds and beliefs. We embrace one another, respect differences and work together to achieve shared objectives.",
  },
  {
    title: "We get stuff done",
    text: "We are direct, truthful, action-oriented and goal-driven. We take ownership and deliver a great experience for customers, our community and partners.",
  },
  {
    title: "Humility drives learning",
    text: "We approach our work, customers and community with respect, candor and humility. We remain open to new ideas and continuous improvement.",
  },
  {
    title: "We embrace failure",
    text: "We try things, take risks and believe failure is key to innovation. We bounce back, learn quickly and keep moving forward.",
  },
];

export default function LifeAtAbisPage() {
  return (
    <>
      <PageHeader
        title="Life at ABIS"
        subtitle="People, learning, recognition and opportunities across the Akshaya Group."
        breadcrumbs={[{ label: "Life at ABIS" }]}
      />

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-abis-light shadow-card-hover">
              <Image
                src="/images/life-at-abis/ppt-slide-1-team.jpg"
                alt="Colleagues collaborating in a bright workplace"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-5">
              <span className="accent-line" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-fg">
                Welcome to Life at ABIS
              </h2>
              <p className="text-base text-fg-muted leading-relaxed">
                At Akshaya, we believe that our people are at the heart of everything we accomplish. We believe people are the most important asset in an organization and that this belief begins with identifying, attracting and retaining the best talent for ourselves.
              </p>
              <p className="text-base text-fg-muted leading-relaxed">
                Across the Akshaya Group, we aim to support every employee in building meaningful professional experiences while contributing to our shared growth.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {connectionPoints.map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-sm text-fg">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-abis-blue" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-abis-blue hover:text-abis-deep"
              >
                Explore Careers <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-bg-pale py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <span className="accent-line" />
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-abis-blue">
              Recognising Contributions. Celebrating Achievements.
            </p>
            <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-fg">
              Rewards &amp; Recognition
            </h2>
            <p className="text-base text-fg-muted leading-relaxed">
              At Akshaya, we believe that dedication, ownership and meaningful contributions deserve recognition. Our Annual Rewards and Recognition programme celebrates employees for their performance, achievements and contributions throughout the year.
            </p>
          </div>
          <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {recognitionPoints.map((point) => (
              <div key={point} className="flex items-start gap-3 rounded-xl border border-abis-light bg-white p-4">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-abis-blue" />
                <p className="text-sm text-fg-muted leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
          <LifeGallery images={rewardsGallery} />
        </div>
      </section>

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-8">
            <span className="accent-line" />
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-abis-blue">
              Stronger Connections. Better Collaboration.
            </p>
            <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-fg">
              Team Bonding &amp; Employee Engagement
            </h2>
            <p className="text-base text-fg-muted leading-relaxed">
              We believe meaningful workplace relationships extend beyond everyday responsibilities. Through Fun @ Work, festival and birthday celebrations, and regular employee engagement activities, we encourage people from different departments to connect, collaborate and enjoy experiences together.
            </p>
          </div>
          <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {bondingPoints.map((point) => (
              <div key={point} className="flex items-start gap-3 rounded-xl border border-abis-light bg-abis-offwhite p-4">
                <Users className="mt-0.5 h-5 w-5 shrink-0 text-abis-blue" />
                <p className="text-sm text-fg">{point}</p>
              </div>
            ))}
          </div>
          <LifeGallery images={teamBondingGallery} />
        </div>
      </section>

      <section className="section-bg-pale py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] gap-10 items-start">
            <div>
              <span className="accent-line" />
              <p className="mb-2 mt-4 text-sm font-semibold uppercase tracking-wider text-abis-blue">
                Caring for Our People. Supporting Their Well-being.
              </p>
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-fg">
                Employee Wellness &amp; Annual Medical Checkups
              </h2>
              <p className="text-base text-fg-muted leading-relaxed">
                The well-being of our employees is an important part of our workplace culture. Each year, Akshaya organises an annual medical checkup for employees associated with ABIS, AST and the wider Akshaya Group.
              </p>
              <div className="mt-5 space-y-3">
                {[
                  "One annual medical checkup initiative every year",
                  "Coverage for employees across the wider Akshaya Group",
                  "A focus on preventive health awareness and wellness",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-sm text-fg">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-abis-blue" />
                    {point}
                  </div>
                ))}
              </div>
            </div>
            <LifeGallery images={wellnessGallery} columns="two" />
          </div>
        </div>
      </section>

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <span className="accent-line" />
              <p className="mb-2 mt-4 text-sm font-semibold uppercase tracking-wider text-abis-blue">
                Learn Continuously. Grow Professionally.
              </p>
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-fg">
                Continuous Learning &amp; Annual Certifications
              </h2>
              <p className="text-base text-fg-muted leading-relaxed">
                At Akshaya, learning never stops. We strongly encourage employees to continually develop, improve and update their knowledge and skills to maintain a competitive edge across new technologies and domains. Training calendars are designed around team and market needs and help foster management skills.
              </p>
              <div className="mt-5 space-y-3">
                {learningPoints.map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-sm text-fg">
                    <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-abis-blue" />
                    {point}
                  </div>
                ))}
              </div>
            </div>
            <LifeGallery images={learningGallery} columns="two" />
          </div>
        </div>
      </section>

      <section className="section-bg-pale py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <span className="accent-line" />
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-abis-blue">
              Explore. Learn. Transition. Grow.
            </p>
            <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-fg">
              Internal Mobility &amp; Cross-Domain Career Opportunities
            </h2>
            <p className="text-base text-fg-muted leading-relaxed">
              An employee&apos;s potential is not limited to the role they initially join for. People develop new interests, discover different strengths and identify opportunities to contribute in ways they may not have originally considered. We encourage employees to explore these interests and support suitable internal domain transitions wherever opportunities align.
            </p>
            <p className="mt-4 text-lg font-bold text-abis-blue">
              Your starting role does not have to define your entire career journey.
            </p>
          </div>
          <div className="mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: "Discover New Interests", text: "Communicate your interests, strengths and long-term career aspirations." },
              { title: "Explore Different Functions", text: "Explore opportunities across departments, business functions and technology domains." },
              { title: "Encourage Internal Transitions", text: "Transitions depend on suitability, development and available organisational opportunities." },
              { title: "Develop Cross-Functional Skills", text: "Expand your knowledge beyond initial responsibilities and gain broader organisational exposure." },
            ].map((item) => (
              <article key={item.title} className="rounded-2xl border border-abis-light bg-white p-6 card-top-accent">
                <Shuffle className="mb-4 h-6 w-6 text-abis-blue" />
                <h3 className="mb-2 text-base font-bold text-fg">{item.title}</h3>
                <p className="text-sm text-fg-muted leading-relaxed">{item.text}</p>
              </article>
            ))}
          </div>
          <div className="mb-8 rounded-2xl border border-abis-light bg-white p-6">
            <p className="text-sm text-fg-muted leading-relaxed">
              For example, an employee who begins their journey as a recruiter may discover an interest in client coordination, corporate communications, employer branding, digital presence, brand strategy or marketing. By recognising communication abilities, coordination skills and developing interests, the organisation can encourage them to explore suitable opportunities in these areas.
            </p>
          </div>
          <LifeGallery images={careerGrowthGallery} columns="two" />
        </div>
      </section>

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <span className="accent-line" />
              <p className="mb-2 mt-4 text-sm font-semibold uppercase tracking-wider text-abis-blue">
                Ownership &amp; Problem Solving
              </p>
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-fg">
                Think Like an Entrepreneur
              </h2>
              <p className="text-base text-fg-muted leading-relaxed">
                At Akshaya, each team member learns to think like an entrepreneur. Employees are encouraged to identify pressing problems and work within their area of expertise to develop practical solutions.
              </p>
            </div>
            <LifeGallery images={[{
              src: "/images/life-at-abis/ppt-slide-3-entrepreneurial-growth.jpg",
              alt: "Team members participating in a collaborative strategy exercise",
              caption: "Turning insights into practical solutions",
              eventLabel: "Entrepreneurial Mindset",
            }]} columns="two" />
          </div>
        </div>
      </section>

      <section className="section-bg-pale py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <span className="accent-line" />
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-abis-blue">
              How We Work Together
            </p>
            <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-fg">
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {coreValues.map((value) => (
              <article key={value.title} className="rounded-2xl border border-abis-light bg-white p-6 card-top-accent">
                <CheckCircle2 className="mb-4 h-6 w-6 text-abis-blue" />
                <h3 className="mb-2 text-lg font-bold text-fg">{value.title}</h3>
                <p className="text-sm text-fg-muted leading-relaxed">{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <span className="accent-line" />
              <p className="mb-2 mt-4 text-sm font-semibold uppercase tracking-wider text-abis-blue">
                Development Begins with Assessment
              </p>
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-fg">
                Feedback &amp; Continuous Improvement
              </h2>
              <p className="text-base text-fg-muted leading-relaxed">
                Development is a continuous process. Employees receive feedback from superiors and managers to identify strengths and areas for improvement, so immediate corrective measures can support better performance.
              </p>
              <p className="mt-4 text-base text-fg-muted leading-relaxed">
                Our team is our greatest asset. We remain committed to shaping the world of work and to delivering our best for clients and team members.
              </p>
            </div>
            <LifeGallery images={[
              {
                src: "/images/life-at-abis/ppt-slide-7-development-assessment.jpg",
                alt: "Colourful notes arranged on a glass planning board",
                caption: "Feedback and development planning",
                eventLabel: "Development Assessment",
              },
              {
                src: "/images/life-at-abis/ppt-slide-6-team-commitment.jpg",
                alt: "Paper aircraft arranged over a dark background",
                caption: "Shared direction and commitment",
                eventLabel: "Our Commitment",
              },
            ]} columns="two" />
          </div>
        </div>
      </section>

      <section className="section-bg-pale py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <span className="accent-line" />
            <h2 className="mb-3 text-2xl sm:text-3xl font-extrabold text-fg">
              Life at Akshaya – Moments That Matter
            </h2>
            <p className="text-base text-fg-muted leading-relaxed">
              Every interaction, achievement and shared experience contributes to the culture we build together. Explore moments from our workplace, employee activities, celebrations and learning experiences across the Akshaya Group.
            </p>
          </div>
          <LifeGallery images={companyEventsGallery} />
        </div>
      </section>

      <section className="section-bg-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="accent-line mx-auto" />
          <h2 className="mt-4 text-3xl font-extrabold text-fg">Grow With Us</h2>
          <p className="mt-5 text-base text-fg-muted leading-relaxed">
            Your journey at Akshaya is more than the role you join us for. It is an opportunity to contribute, learn, discover new interests and grow with a team that values your potential. Together, we celebrate achievements, build connections and create opportunities for everyone to move forward.
          </p>
          <Link
            href="/careers"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-abis-blue px-6 py-3 text-sm font-semibold text-white shadow-btn transition-colors hover:bg-abis-deep"
          >
            Explore Careers <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <CtaBanner
        title="Build Your Future With ABIS"
        subtitle="Explore opportunities with ABIS. Share your profile with our recruitment team."
        primaryButtonText="View Careers"
        primaryButtonHref="/careers"
        secondaryButtonText="Contact Us"
        secondaryButtonHref="/contact"
      />
    </>
  );
}
