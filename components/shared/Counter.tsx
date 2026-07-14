"use client";

import { useCounter } from "@/hooks/useCounter";

export default function Counter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const { ref, value: current } = useCounter(value);
  return (
    <div ref={ref} className="font-display text-4xl font-bold text-white md:text-5xl">
      {current}
      {suffix}
    </div>
  );
}
