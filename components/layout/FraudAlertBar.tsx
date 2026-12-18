import Link from "next/link";
import { ShieldAlert } from "lucide-react";

import { candidateSecurity as cs } from "@/data/candidate-security";

/** Height of the bar in px. The fixed header sits this far down until the bar scrolls away. */
export const ALERT_BAR_HEIGHT = 40;

/**
 * Site-wide recruitment fraud alert, above the header on every public page.
 * It sits in the normal page flow, so it scrolls away with the page; the
 * header (fixed) moves up to take its place as it goes.
 */
export default function FraudAlertBar() {
  return (
    <div
      data-nosnippet
      role="note"
      aria-label="Recruitment fraud alert"
      className="bg-ink flex items-center justify-center px-4 text-white"
      style={{ height: ALERT_BAR_HEIGHT }}
    >
      <p className="flex min-w-0 items-center gap-2 text-xs sm:text-sm">
        <ShieldAlert
          size={15}
          aria-hidden="true"
          className="text-warn shrink-0"
        />
        <span className="truncate">
          <span className="hidden md:inline">{cs.alertBar.long}</span>
          <span className="md:hidden">{cs.alertBar.short}</span>
        </span>
        <Link
          href={cs.path}
          className="text-warn shrink-0 font-semibold underline-offset-4 hover:underline"
        >
          Learn more →
        </Link>
      </p>
    </div>
  );
}
