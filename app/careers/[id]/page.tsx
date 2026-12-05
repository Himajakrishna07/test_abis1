import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { jobs } from "@/data/jobs";
import {
  MapPin,
  Briefcase,
  Clock,
  Calendar,
  CheckCircle2,
  Mail,
  ArrowLeft,
} from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
  return jobs.map((job) => ({ id: job.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const job = jobs.find((j) => j.id === params.id);
  if (!job) {
    return {
      title: "Role Not Found | Careers",
      robots: { index: false, follow: false },
    };
  }
  return {
    title: `${job.title} | Careers`,
    description: `${job.title} (${job.category}) — ${job.location}, ${job.type}, ${job.experience} experience. Apply via Akshaya Business IT Solutions (ABIS).`,
    robots: { index: false, follow: false },
  };
}

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const job = jobs.find((j) => j.id === params.id);
  if (!job) {
    notFound();
  }

  const mailtoSubject = encodeURIComponent(`Application: ${job.title} (${job.id})`);
  const applyHref = `mailto:career@akshayaitsolutions.com?subject=${mailtoSubject}`;

  return (
    <>
      <PageHeader
        title={job.title}
        subtitle={`${job.category} • ${job.location} • ${job.type}`}
        breadcrumbs={[
          { label: "Careers", href: "/careers" },
          { label: job.title },
        ]}
      />

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 text-sm font-semibold text-abis-blue hover:text-abis-deep transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all jobs
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            {/* Main details */}
            <div className="lg:col-span-2 space-y-8">
              <div className="space-y-3">
                <span className="accent-line" />
                <h2 className="text-xl font-bold text-fg">Role Summary</h2>
                <p className="text-base text-fg-muted leading-relaxed">{job.summary}</p>
              </div>

              {job.responsibilities.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-xl font-bold text-fg">Responsibilities</h2>
                  <ul className="space-y-2.5">
                    {job.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-fg-muted leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {job.requirements.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-xl font-bold text-fg">Requirements</h2>
                  <ul className="space-y-2.5">
                    {job.requirements.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-fg-muted leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {job.skills.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-xl font-bold text-fg">Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-abis-pale text-abis-blue border border-abis-light"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="card p-6 card-top-accent space-y-4">
                <h3 className="text-base font-bold text-fg">Role Details</h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex items-center justify-between border-b border-abis-pale pb-2">
                    <dt className="text-fg-subtle flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-abis-blue" /> Category
                    </dt>
                    <dd className="font-semibold text-fg">{job.category}</dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-abis-pale pb-2">
                    <dt className="text-fg-subtle flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-abis-blue" /> Location
                    </dt>
                    <dd className="font-semibold text-fg">{job.location}</dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-abis-pale pb-2">
                    <dt className="text-fg-subtle flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-abis-blue" /> Type
                    </dt>
                    <dd className="font-semibold text-fg">{job.type}</dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-abis-pale pb-2">
                    <dt className="text-fg-subtle flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-abis-blue" /> Experience
                    </dt>
                    <dd className="font-semibold text-fg">{job.experience}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-fg-subtle flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-abis-blue" /> Posted On
                    </dt>
                    <dd className="font-semibold text-fg">{job.postedOn}</dd>
                  </div>
                </dl>

                <a
                  href={applyHref}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full text-sm font-semibold text-white bg-abis-blue hover:bg-abis-deep transition-colors shadow-btn"
                >
                  <Mail className="w-4 h-4" />
                  Apply
                </a>

                <p className="text-xs text-fg-subtle text-center">
                  Opens your email client to career@akshayaitsolutions.com
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Explore More Opportunities"
        subtitle="See all active roles or share your profile with career@akshayaitsolutions.com."
        primaryButtonText="Back to Careers"
        primaryButtonHref="/careers"
        secondaryButtonText="Contact Us"
        secondaryButtonHref="/contact"
      />
    </>
  );
}
