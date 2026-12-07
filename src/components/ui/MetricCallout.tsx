import type { Metric } from "@/lib/types";

export function MetricCallout({ metric }: { metric: Metric }) {
  return (
    <div className="flex h-full flex-col border-t pt-5">
      <p className="text-signal-text font-display text-[clamp(2.2rem,4vw,3.1rem)] leading-none">
        {metric.value}
      </p>
      <p className="mt-3 text-base leading-snug font-medium">{metric.label}</p>
      {metric.note && (
        <p className="text-muted mt-2 text-sm leading-relaxed">{metric.note}</p>
      )}
    </div>
  );
}
