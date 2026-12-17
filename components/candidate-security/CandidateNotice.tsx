import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";

import { candidateSecurity } from "@/data/candidate-security";
import { cn } from "@/lib/cn";

/**
 * Short candidate safety notice, linking to /candidate-security.
 *
 * `data-nosnippet` keeps the text out of search result snippets, so a search
 * for Ubique Systems never shows "fraud" under our listing. The notice is for
 * people already on the site, not for search.
 */
export default function CandidateNotice({
  tone = "light",
  className,
}: {
  /** dark: inside a navy hero. light: on a white or surface section. */
  tone?: "dark" | "light";
  className?: string;
}) {
  const { officialDomain, lookalikeDomain, path } = candidateSecurity;
  const dark = tone === "dark";

  return (
    <aside
      data-nosnippet
      aria-label="Candidate safety notice"
      className={cn(
        "rounded-control flex items-start gap-3 border px-4 py-3 text-sm leading-relaxed",
        dark
          ? "border-warn/40 bg-warn/10 text-white/85"
          : "border-warn/40 bg-[#fffaeb] text-ink",
        className,
      )}
    >
      <ShieldAlert
        size={18}
        aria-hidden="true"
        className="text-warn mt-0.5 shrink-0"
      />

      <p>
        <span className={cn("font-semibold", dark ? "text-white" : "text-navy")}>
          Candidate safety:
        </span>{" "}
        Ubique Systems only emails from{" "}
        <span className="font-semibold whitespace-nowrap">
          @{officialDomain}
        </span>
        . We never charge candidates any fee. Messages from &ldquo;
        {lookalikeDomain}&rdquo; or any other domain are fraudulent.{" "}
        <Link
          href={path}
          className={cn(
            "inline-flex items-center gap-1 font-semibold whitespace-nowrap underline-offset-4 hover:underline",
            dark ? "text-accent" : "text-brand",
          )}
        >
          Learn more
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </p>
    </aside>
  );
}
