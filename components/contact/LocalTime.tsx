"use client";

import { useSyncExternalStore } from "react";
import { Clock } from "lucide-react";

/* Re-check the clock every 15 seconds; React only re-renders when the
   minute actually changes, because the snapshot is the minute number. */
function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 15_000);
  return () => clearInterval(timer);
}

const currentMinute = () => Math.floor(Date.now() / 60_000);

/** No time on the server: it would be stale by the time anyone saw it. */
const serverMinute = () => null;

/** An office's live local time, e.g. "14:05 local". */
export default function LocalTime({
  timezone,
  className = "text-muted",
}: {
  timezone: string;
  className?: string;
}) {
  const minute = useSyncExternalStore(subscribe, currentMinute, serverMinute);

  if (minute === null) return null;

  let time = "";
  try {
    time = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: timezone,
    }).format(new Date(minute * 60_000));
  } catch {
    return null;
  }

  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <Clock size={15} aria-hidden="true" className="shrink-0" />
      {time} local
    </span>
  );
}
