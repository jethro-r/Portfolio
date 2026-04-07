"use client";

import { SectionHeading } from "@/components/ui";
import type { PersonalInfo, Education, Recommendation } from "@/types";

interface AboutProps {
  personal: PersonalInfo;
  education: Education[];
  recommendation: Recommendation | null;
}

const FALLBACK_EDUCATION: Education = {
  id: 0,
  degree: "Degree of Applied Information Technology",
  institution: "Whitecliffe College of Technology",
  period: "2022 - 2025",
  description: "Design, develop and maintain software applications, web and mobile solutions. Critically evaluate and implement solutions for software and web-related environments.",
  displayOrder: 0,
};

const FALLBACK_RECOMMENDATION: Recommendation = {
  id: 0,
  authorName: "Michelle Sykes",
  authorTitle: "Senior Project Manager",
  authorCompany: "Porirua City Council",
  quote: "Jethro consistently demonstrated a strong work ethic, a quick grasp of concepts, and a genuine enthusiasm for learning. His ability to adapt to new tasks and his eagerness to take on challenges showcased his dedication and commitment to personal and professional growth.",
  featured: true,
  displayOrder: 0,
};

export default function About({ personal, education, recommendation }: AboutProps) {
  const eduItems = education.length > 0 ? education : [FALLBACK_EDUCATION];
  const rec = recommendation ?? FALLBACK_RECOMMENDATION;

  return (
    <section id="about" className="bg-slate-900/50 py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="About Me"
          subtitle="Get to know me and my journey"
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Bio */}
          <div className="space-y-6">
            {personal.bio.split("\n\n").map((paragraph, index) => (
              <p key={index} className="text-lg leading-relaxed text-slate-300">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Info Cards */}
          <div className="space-y-6">
            {/* Education Cards */}
            {eduItems.map((edu) => (
              <div key={edu.id} className="card-solid rounded-xl p-6">
                <h3 className="mb-4 flex items-center gap-3 text-xl font-semibold text-slate-50">
                  <svg
                    className="h-6 w-6 text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 14l9-5-9-5-9 5 9 5z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                    />
                  </svg>
                  Education
                </h3>
                <div className="space-y-2">
                  <p className="font-medium text-slate-200">{edu.degree}</p>
                  <p className="text-slate-400">{edu.institution}</p>
                  <p className="text-sm text-slate-500">{edu.period}</p>
                </div>
                {edu.description && (
                  <ul className="mt-4 space-y-2 text-sm text-slate-400">
                    {edu.description.split(". ").filter(Boolean).map((point, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400" />
                        {point.endsWith(".") ? point : `${point}.`}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {/* Location Card */}
            <div className="card-solid rounded-xl p-6">
              <h3 className="mb-4 flex items-center gap-3 text-xl font-semibold text-slate-50">
                <svg
                  className="h-6 w-6 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Location
              </h3>
              <p className="text-slate-300">{personal.location}</p>
            </div>

            {/* Recommendation Highlight */}
            <div className="card-solid rounded-xl p-6">
              <h3 className="mb-4 flex items-center gap-3 text-xl font-semibold text-slate-50">
                <svg
                  className="h-6 w-6 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                Recommendation
              </h3>
              <blockquote className="border-l-2 border-blue-400 pl-4 italic text-slate-400">
                &quot;{rec.quote}&quot;
              </blockquote>
              <p className="mt-3 text-sm text-slate-500">
                — {rec.authorName}, {rec.authorTitle}, {rec.authorCompany}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
