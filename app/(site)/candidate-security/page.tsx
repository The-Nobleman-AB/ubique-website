import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, CircleCheck, CircleX, Mail } from "lucide-react";

import SenderCheck from "@/components/candidate-security/SenderCheck";
import { candidateSecurity as cs } from "@/data/candidate-security";
import { absoluteUrl } from "@/lib/site";

/* Kept out of search on purpose: this page is for candidates we send here
   (site notices, auto-replies, email signatures, LinkedIn), and it should
   never surface for searches that pair our name with "fraud". It is not in
   the sitemap either. */
export const metadata: Metadata = {
  title: "Candidate security",
  description:
    "How to recognise genuine contact from Ubique Systems recruiters and check a message you've received.",
  alternates: { canonical: absoluteUrl(cs.path) },
  robots: { index: false, follow: true },
};

const verifyHref = `mailto:${cs.verifyEmail}?subject=${encodeURIComponent("Please verify this message")}`;

export default function CandidateSecurityPage() {
  return (
    <div data-nosnippet>
      {/* ------------------------------------------------------- hero */}

      <section className="bg-navy pt-20" data-surface="dark">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-white/50">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/careers" className="hover:text-white">
                  Careers
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white/80">Candidate security</li>
            </ol>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="eyebrow text-accent">Make sure it&rsquo;s really us</p>

              <h1 className="display-2 mt-4 font-bold text-white">
                {cs.headline}
              </h1>

              <p className="mt-5 text-lg leading-relaxed text-white/70">
                {cs.intro}
              </p>
            </div>

            {/* Verify box: the one action we want people to take. */}
            <aside className="rounded-card bg-white p-7 lg:col-span-5">
              <h2 className="text-navy text-xl font-bold">
                Not sure a message is genuine?
              </h2>
              <p className="text-muted mt-2 leading-relaxed">
                Forward it to us before you reply, share documents or pay
                anything.
              </p>
              <a
                href={verifyHref}
                className="rounded-control bg-navy hover:bg-brand mt-5 flex items-center justify-center gap-2 px-5 py-3.5 font-semibold text-white transition-colors"
              >
                <Mail size={18} aria-hidden="true" />
                {cs.verifyEmail}
              </a>
              <p className="text-muted mt-3 text-sm">
                Please don&rsquo;t send CVs or job applications here. Use the{" "}
                <Link
                  href="/careers"
                  className="text-brand underline-offset-4 hover:underline"
                >
                  careers page
                </Link>{" "}
                instead.
              </p>
            </aside>
          </div>

          {/* The one-letter difference, side by side. */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <div className="rounded-card border-accent/40 bg-accent/10 border px-5 py-4">
              <p className="text-accent flex items-center gap-2 text-sm font-semibold">
                <CircleCheck size={16} aria-hidden="true" />
                Genuine
              </p>
              <p className="mt-2 font-mono text-lg break-all text-white">
                name@ubique-system
                <span className="text-accent font-bold underline underline-offset-4">
                  s
                </span>
                .com
              </p>
            </div>

            <div className="rounded-card border-danger/50 bg-danger/10 border px-5 py-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#fda29b]">
                <CircleX size={16} aria-hidden="true" />
                Not us
              </p>
              <p className="mt-2 font-mono text-lg break-all text-white/80">
                name@{cs.lookalikeDomain}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- body */}

      <section className="section-y bg-white">
        <div className="mx-auto grid max-w-6xl gap-16 px-6">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="display-4 text-navy font-bold">
                How to recognise genuine Ubique Systems contact
              </h2>
              <ul className="mt-5 flex flex-col gap-3">
                {cs.genuine.map((item) => (
                  <li key={item} className="text-muted flex gap-3 leading-relaxed">
                    <CircleCheck
                      size={18}
                      aria-hidden="true"
                      className="text-accent mt-1 shrink-0"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="display-4 text-navy font-bold">
                What Ubique Systems will never do
              </h2>
              <ul className="mt-5 flex flex-col gap-3">
                {cs.never.map((item) => (
                  <li key={item} className="text-muted flex gap-3 leading-relaxed">
                    <CircleX
                      size={18}
                      aria-hidden="true"
                      className="text-danger mt-1 shrink-0"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="display-4 text-navy font-bold">Warning signs</h2>
            <ul className="mt-5 grid gap-x-10 gap-y-3 md:grid-cols-2">
              {cs.warningSigns.map((item) => (
                <li key={item} className="text-muted flex gap-3 leading-relaxed">
                  <AlertTriangle
                    size={18}
                    aria-hidden="true"
                    className="text-warn mt-1 shrink-0"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-panel bg-surface grid gap-8 p-8 md:grid-cols-2 md:p-10">
            <div>
              <h2 className="display-4 text-navy font-bold">
                If you receive a suspicious message
              </h2>
              <ol className="mt-5 flex flex-col gap-4">
                {cs.steps.map((step, index) => (
                  <li key={step.title} className="text-muted flex gap-4 leading-relaxed">
                    <span className="bg-navy flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <span>
                      <strong className="text-navy">{step.title}</strong>{" "}
                      {step.text}
                      {"showEmail" in step && step.showEmail && (
                        <a
                          href={verifyHref}
                          className="text-brand mt-2 flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
                        >
                          <Mail size={16} aria-hidden="true" />
                          {cs.verifyEmail}
                        </a>
                      )}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="md:pt-14">
              <SenderCheck />
            </div>
          </div>

          <div className="rounded-card border-line border p-7 md:p-8">
            <h2 className="text-navy text-lg font-bold">Legal notice</h2>
            <p className="text-muted mt-3 text-sm leading-relaxed">
              {cs.legalNotice}
            </p>
            <p className="text-muted/80 mt-5 text-sm">
              Last updated{" "}
              <time dateTime={cs.lastUpdated}>
                {new Date(cs.lastUpdated).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
              . Genuine roles are listed on our{" "}
              <Link
                href="/careers"
                className="text-brand underline-offset-4 hover:underline"
              >
                careers page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
