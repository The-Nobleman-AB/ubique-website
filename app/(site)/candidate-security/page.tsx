import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  Building2,
  CircleCheck,
  CircleX,
  Mail,
} from "lucide-react";

import SenderCheck from "@/components/candidate-security/SenderCheck";
import { candidateSecurity as cs } from "@/data/candidate-security";
import { absoluteUrl } from "@/lib/site";

/* Indexed on purpose, as other firms do with their recruitment fraud pages:
   candidates who search for the look-alike domain or a suspicious message
   should land here. It is in the sitemap. */
export const metadata: Metadata = {
  title: "Recruitment fraud alert",
  description:
    "Ubique Systems never asks candidates for money and only emails from @ubique-systems.com. How to spot fake job offers, interview invites and look-alike domains, and how to check a message with us.",
  alternates: { canonical: absoluteUrl(cs.path) },
};

const verifyHref = `mailto:${cs.verifyEmail}?subject=${encodeURIComponent("Please verify this message")}`;

export default function CandidateSecurityPage() {
  return (
    <div>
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
              <li className="text-white/80">Recruitment fraud alert</li>
            </ol>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="eyebrow text-accent">Recruitment fraud alert</p>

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

          {/* ------------------------------------------- spot the difference */}

          <div>
            <p className="eyebrow text-brand">Spot the difference</p>
            <h2 className="display-4 text-navy mt-3 font-bold">
              One character can make a fake address look real
            </h2>
            <p className="text-muted mt-3 max-w-3xl leading-relaxed">
              Look-alike domains are designed to be read quickly. Check the
              complete address before you click, reply or enter any details.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {cs.spotTheDifference.lookalikes.map((item) => (
                <div
                  key={item.fake}
                  className="rounded-card border-line border p-6"
                >
                  <p className="text-xs font-semibold tracking-wide text-[#b42318] uppercase">
                    Look-alike, not us
                  </p>
                  <p className="text-navy mt-2 font-mono text-lg break-all">
                    {item.fake}
                  </p>
                  <p className="text-muted mt-2 text-sm leading-relaxed">
                    {item.why}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-card border-line mt-4 border p-6">
              <p className="text-xs font-semibold tracking-wide text-[#b42318] uppercase">
                Deceptive web address
              </p>
              <p className="text-navy mt-2 font-mono text-base break-all md:text-lg">
                ubique-systems.com.jobs-verification.
                <span className="bg-warn/20 rounded px-1 font-bold">
                  example.com
                </span>
              </p>
              <ol className="text-muted mt-4 grid gap-3 text-sm leading-relaxed md:grid-cols-3">
                {cs.spotTheDifference.deceptiveUrlPoints.map((point, i) => (
                  <li key={point} className="flex gap-3">
                    <span className="bg-navy flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white">
                      {i + 1}
                    </span>
                    {point}
                  </li>
                ))}
              </ol>
            </div>
            <p className="text-muted/80 mt-3 text-xs">
              These addresses are illustrative examples of common tricks.
            </p>
          </div>

          {/* ------------------------------------------- common scams */}

          <div>
            <p className="eyebrow text-brand">Common scams</p>
            <h2 className="display-4 text-navy mt-3 font-bold">
              What these scams usually look like
            </h2>
            <p className="text-muted mt-3 max-w-3xl leading-relaxed">
              Fraud often looks ordinary at first. The giveaway is usually a
              payment request, an unusual channel, a web address, urgency or a
              request for sensitive information.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cs.scenarios.map((item) => (
                <li
                  key={item.label}
                  className="rounded-card border-line flex flex-col border p-6"
                >
                  <p className="text-warn flex items-center gap-2 text-xs font-semibold tracking-wide uppercase">
                    <AlertTriangle size={14} aria-hidden="true" />
                    {item.label}
                  </p>
                  <p className="text-navy mt-3 font-semibold">{item.title}</p>
                  <p className="text-muted mt-2 text-sm leading-relaxed">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* ------------------------------------------- anatomy of a scam */}

          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow text-brand">Anatomy of a scam</p>
              <h2 className="display-4 text-navy mt-3 font-bold">
                How the warning signs show up together
              </h2>
              <p className="text-muted mt-3 leading-relaxed">
                A fictional example, built from the kind of messages candidates
                have reported to us.
              </p>

              <figure className="rounded-card border-danger/30 mt-6 border bg-[#fef3f2] p-6">
                <figcaption className="flex flex-wrap items-baseline gap-x-2 text-sm">
                  <span className="text-navy font-semibold">
                    {cs.anatomy.sender}
                  </span>
                  <span className="font-mono text-[#b42318]">
                    &lt;{cs.anatomy.address}&gt;
                  </span>
                  <span className="text-muted mt-1 flex w-full flex-wrap gap-x-2 font-mono text-xs">
                    <span>Cc:</span>
                    {cs.anatomy.cc.map((address) => (
                      <span key={address}>{address}</span>
                    ))}
                  </span>
                </figcaption>
                <blockquote className="text-ink mt-3 leading-relaxed">
                  {cs.anatomy.message}
                </blockquote>
                <p className="text-muted/80 mt-4 text-xs">
                  Illustrative message. Not a real communication.
                </p>
              </figure>
            </div>

            <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:pt-24">
              {cs.anatomy.flags.map((flag, i) => (
                <li
                  key={flag.title}
                  className="rounded-card bg-surface p-6 sm:last:col-span-2"
                >
                  <span className="text-danger font-mono text-sm font-semibold">
                    0{i + 1}
                  </span>
                  <p className="text-navy mt-2 font-semibold">{flag.title}</p>
                  <p className="text-muted mt-1 text-sm leading-relaxed">
                    {flag.text}
                  </p>
                </li>
              ))}
            </ol>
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

          {/* ------------------------------------------- beyond recruitment */}

          <div className="rounded-panel border-line grid gap-8 border p-8 md:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-brand flex items-center gap-2">
                <Building2 size={14} aria-hidden="true" />
                Clients, vendors and partners
              </p>
              <h2 className="display-4 text-navy mt-3 font-bold">
                Impersonation isn&rsquo;t only aimed at candidates
              </h2>
              <p className="text-muted mt-3 leading-relaxed">
                The same tricks can be used in business communication,
                especially to redirect payments or collect fees. If anything
                like this reaches you, check with your usual Ubique Systems
                contact or write to{" "}
                <a
                  href={verifyHref}
                  className="text-brand font-medium underline-offset-4 hover:underline"
                >
                  {cs.verifyEmail}
                </a>{" "}
                before you act.
              </p>
            </div>
            <ul className="flex flex-col gap-3 lg:col-span-7">
              {cs.beyondRecruitment.map((item) => (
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
