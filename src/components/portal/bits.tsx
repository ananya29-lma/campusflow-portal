import type { ReactNode } from "react";

import type { Stat } from "@/lib/portal/types";
import { cn } from "@/lib/utils";

type Tone = "success" | "warning" | "danger" | "info";

const DANGER = ["reject", "overdue", "behind", "declin", "not eligible", "over-utilized", "poor", "gaps open", "deviation"];
const WARNING = [
  "minor", "pending", "progress", "review", "awaiting", "needs", "nearing", "sent back", "returned",
  "new", "unassigned", "draft", "on leave", "planned", "waitlisted", "due", "above norm",
  "under-utilized", "fair", "investigation", "scheduled",
];
const SUCCESS = [
  "approv", "on track", "active", "completed", "resolved", "closed", "submitted", "acknowledged",
  "forwarded", "uploaded", "excellent", "good", "eligible", "compliant", "within norm", "improving",
  "lowest", "ongoing", "held", "shortlisted", "assigned",
];

export function toneOf(value: string): Tone {
  const v = value.toLowerCase();
  if (v.startsWith("minor")) return "warning";
  if (v.startsWith("reviewed")) return "success";
  if (DANGER.some((k) => v.includes(k))) return "danger";
  if (WARNING.some((k) => v.includes(k))) return "warning";
  if (SUCCESS.some((k) => v.includes(k))) return "success";
  return "info";
}

const TONE_CLASS: Record<Tone, string> = {
  success: "border-success/30 bg-success/12 text-success",
  warning: "border-warning/30 bg-warning/12 text-warning",
  danger: "border-destructive/35 bg-destructive/12 text-destructive",
  info: "border-info/30 bg-info/12 text-info",
};

const TONE_TEXT: Record<Tone, string> = {
  success: "text-success",
  warning: "text-warning",
  danger: "text-destructive",
  info: "text-info",
};

export function StatusBadge({ value, tone }: { value: string; tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        TONE_CLASS[tone ?? toneOf(value)],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {value}
    </span>
  );
}

export function Glass({ className, children }: { className?: string; children: ReactNode }) {
  return <section className={cn("glass rounded-2xl", className)}>{children}</section>;
}

export function StatCard({ stat }: { stat: Stat }) {
  return (
    <div className="glass rounded-2xl p-4">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{stat.label}</p>
      <p className={cn("mt-2 font-display text-2xl font-semibold", stat.tone ? TONE_TEXT[stat.tone] : "text-foreground")}>
        {stat.value}
      </p>
      {stat.hint ? <p className="mt-1 text-xs text-muted-foreground">{stat.hint}</p> : null}
    </div>
  );
}

export function ProgressBar({ value, max = 100, flagged = false }: { value: number; max?: number; flagged?: boolean }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-secondary" role="presentation">
      <div
        className={cn("h-full rounded-full", flagged ? "bg-destructive" : "bg-brand")}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
