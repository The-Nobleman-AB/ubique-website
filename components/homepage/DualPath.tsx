import Link from "next/link";

import SectionHeader from "@/components/ui/SectionHeader";

import { ArrowRight, ShieldCheck } from "lucide-react";

import { candidateSecurity } from "@/data/candidate-security";

export default function DualPath() {
  return (
    <section className="section-y-lg bg-surface">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Who we help"
          title="Built for both sides of the talent equation"
        />

        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          {/* Employers */}

          <div className="bg-navy rounded-card relative overflow-hidden p-12">
            <div className="bg-brand/20 absolute top-0 right-0 h-60 w-60 blur-[100px]" />

            <div className="relative z-10">
              <p className="text-accent font-semibold">For employers</p>

              <h3 className="display-2 mt-6 font-bold text-white">
                Build
                <br />
                World-Class
                <br />
                Teams
              </h3>

              <p className="mt-8 max-w-md text-lg text-white/70">
                Access highly skilled professionals across technology,
                engineering, consulting and business functions.
              </p>

              <Link
                href="/contact"
                className="group text-accent mt-10 inline-flex items-center gap-2 font-semibold transition-all duration-200 hover:gap-3"
              >
                Hire Talent
                <ArrowRight
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* Candidates */}

          <div className="rounded-card border-line relative overflow-hidden border bg-white p-12">
            <div className="bg-accent/10 absolute top-0 right-0 h-60 w-60 blur-[100px]" />

            <div className="relative z-10">
              <p className="text-brand font-semibold">For candidates</p>

              <h3 className="display-2 mt-6 font-bold">
                Build
                <br />
                Global
                <br />
                Careers
              </h3>

              <p className="text-muted mt-8 max-w-md text-lg">
                Discover international opportunities, career guidance and access
                to leading employers worldwide.
              </p>

              <Link
                href="/careers"
                className="group text-brand mt-10 inline-flex items-center gap-2 font-semibold transition-all duration-200 hover:gap-3"
              >
                Explore Opportunities
                <ArrowRight
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              {/* Candidate safety, on the candidate side only. data-nosnippet
                  keeps it out of search result snippets. */}
              <p
                data-nosnippet
                className="border-line text-muted mt-10 flex max-w-md items-start gap-3 border-t pt-6 text-sm leading-relaxed"
              >
                <ShieldCheck
                  size={18}
                  aria-hidden="true"
                  className="text-accent mt-0.5 shrink-0"
                />
                <span>
                  <span className="text-navy font-semibold">
                    Your safety matters:
                  </span>{" "}
                  we only contact candidates from{" "}
                  <span className="text-navy font-semibold whitespace-nowrap">
                    @{candidateSecurity.officialDomain}
                  </span>{" "}
                  and never charge any fee.{" "}
                  <Link
                    href={candidateSecurity.path}
                    className="text-brand font-semibold whitespace-nowrap underline-offset-4 hover:underline"
                  >
                    How to verify a recruiter →
                  </Link>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
