"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { JOB_CATEGORIES, type JobCategory, type JobListing } from "@/data/jobs";
import { Search, MapPin, Briefcase, Clock, Calendar, Mail, ArrowRight } from "lucide-react";

interface JobBoardProps {
  jobs: JobListing[];
}

export default function JobBoard({ jobs }: JobBoardProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | JobCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All");

  const locations = useMemo(() => {
    const unique = Array.from(new Set(jobs.map((job) => job.location).filter(Boolean)));
    return unique.sort((a, b) => a.localeCompare(b));
  }, [jobs]);

  const categoryCounts = useMemo(() => {
    const counts: Record<"All" | JobCategory, number> = {
      All: jobs.length,
      IT: 0,
      VLSI: 0,
      Embedded: 0,
      Semicon: 0,
      AI: 0,
    };
    for (const job of jobs) {
      if (job.category in counts) {
        counts[job.category] += 1;
      }
    }
    return counts;
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return jobs.filter((job) => {
      if (selectedCategory !== "All" && job.category !== selectedCategory) {
        return false;
      }
      if (selectedLocation !== "All" && job.location !== selectedLocation) {
        return false;
      }
      if (q) {
        const haystack = [
          job.title,
          job.category,
          job.location,
          job.type,
          job.summary,
          ...job.skills,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [jobs, selectedCategory, selectedLocation, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setSelectedLocation("All");
  };

  return (
    <div className="space-y-8">
      {/* Category tabs */}
      <div
        role="tablist"
        aria-label="Job categories"
        className="flex flex-wrap gap-2"
      >
        {(["All", ...JOB_CATEGORIES] as const).map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(cat)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-blue focus-visible:ring-offset-2 ${
                isSelected
                  ? "bg-abis-blue text-white border-abis-blue shadow-btn"
                  : "bg-white text-fg-muted border-abis-light hover:bg-abis-pale hover:text-abis-blue"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                  isSelected
                    ? "bg-white/20 text-white"
                    : "bg-abis-pale text-abis-blue"
                }`}
              >
                {categoryCounts[cat]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search & Location Filter */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 relative">
          <label htmlFor="job-keyword-search" className="sr-only">
            Search open roles by title, skill, or keyword
          </label>
          <Search
            className="w-4 h-4 text-fg-subtle absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="job-keyword-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by job title, skill, or keyword..."
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-abis-light bg-white text-sm text-fg placeholder:text-fg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-blue"
          />
        </div>

        <div>
          <label htmlFor="job-location-filter" className="sr-only">
            Filter by location
          </label>
          <select
            id="job-location-filter"
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-abis-light bg-white text-sm text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-blue"
          >
            <option value="All">All Locations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Job cards or Empty state */}
      {filteredJobs.length === 0 ? (
        <div className="card p-10 bg-abis-offwhite text-center space-y-5">
          <div className="w-12 h-12 rounded-2xl bg-abis-pale border border-abis-light flex items-center justify-center mx-auto">
            <Briefcase className="w-6 h-6 text-abis-blue" />
          </div>
          <div className="space-y-2 max-w-lg mx-auto">
            <h3 className="text-lg font-bold text-fg">
              No openings posted right now. Send your profile to career@akshayaitsolutions.com
            </h3>
            <p className="text-sm text-fg-muted">
              Share your updated resume and domain interests directly with our recruitment team.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:career@akshayaitsolutions.com?subject=Candidate%20Profile%20Submission"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-abis-blue hover:bg-abis-deep transition-colors shadow-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-blue focus-visible:ring-offset-2"
            >
              <Mail className="w-4 h-4" />
              Email Your Profile
            </a>
            {jobs.length > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-abis-blue bg-white border border-abis-light hover:bg-abis-pale transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-blue focus-visible:ring-offset-2"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <article key={job.id} className="card p-6 card-top-accent flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-abis-pale text-abis-blue border border-abis-light">
                    {job.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-fg-subtle">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    Posted {job.postedOn}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-fg">
                  <Link
                    href={`/careers/${job.id}`}
                    className="hover:text-abis-blue transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    {job.title}
                  </Link>
                </h3>

                <p className="text-sm text-fg-muted leading-relaxed line-clamp-2">
                  {job.summary}
                </p>

                <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-fg-muted pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-abis-blue" aria-hidden="true" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-abis-blue" aria-hidden="true" />
                    {job.type}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-abis-blue" aria-hidden="true" />
                    {job.experience}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-abis-pale flex items-center justify-between">
                <Link
                  href={`/careers/${job.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-abis-blue hover:text-abis-deep transition-colors group"
                >
                  View Role &amp; Apply
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
