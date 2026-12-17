"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";

import { offices } from "@/data/offices";
import { cn } from "@/lib/cn";

const kolkata = offices.find((office) => office.city === "Kolkata");
const london = offices.find((office) => office.city === "London");

/** The header numbers: rotated on desktop, listed in the mobile menu. */
export const headerPhones = [
  { label: "India", tel: kolkata?.phone, display: "+91 33 6625 0000" },
  { label: "UK", tel: london?.phone, display: "+44 207 987 8811" },
].filter((n): n is { label: string; tel: string; display: string } =>
  Boolean(n.tel),
);

const INTERVAL_MS = 4000;

/**
 * Header phone link that swaps between offices every few seconds.
 *
 * Both numbers sit stacked in one grid cell, so the link keeps a fixed width
 * and nothing in the header shifts when it changes. Rotation pauses while
 * the link is hovered or focused, so the number can't change under a click.
 */
export default function RotatingPhone({ className }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || headerPhones.length < 2) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % headerPhones.length),
      INTERVAL_MS,
    );
    return () => clearInterval(timer);
  }, [paused]);

  if (headerPhones.length === 0) return null;
  const current = headerPhones[index];

  return (
    <a
      href={`tel:${current.tel}`}
      aria-label={`Call our ${current.label} office, ${current.display}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={className}
    >
      <Phone size={15} aria-hidden="true" />
      <span className="grid tabular-nums" aria-hidden="true">
        {headerPhones.map((number, i) => (
          <span
            key={number.tel}
            className={cn(
              "col-start-1 row-start-1 transition-all duration-500 motion-reduce:transition-none",
              i === index
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-1 opacity-0",
            )}
          >
            {number.display}
          </span>
        ))}
      </span>
    </a>
  );
}
