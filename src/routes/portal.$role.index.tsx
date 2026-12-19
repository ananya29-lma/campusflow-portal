import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowRightLeft, Inbox } from "lucide-react";
import { useState } from "react";

import { Glass, StatCard, StatusBadge } from "@/components/portal/bits";
import { RequestDialog, RequestRow } from "@/components/portal/requests";
import { usePortal } from "@/hooks/use-portal";
import { getRole, PORTAL_NAME, requestHome } from "@/lib/portal/roles";
import type { Stat } from "@/lib/portal/types";
import { STAGE_LABEL } from "@/lib/portal/workflow";

export const Route = createFileRoute("/portal/$role/")({
  head: ({ params }) => {
    const title = `${getRole(params.role)?.title ?? "Role"} overview | ${PORTAL_NAME}`;
    const description = getRole(params.role)?.scope ?? "Role dashboard overview.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Overview,
});

function Overview() {
  const { role } = Route.useParams();
  const config = getRole(role);
  const { requests } = usePortal();
  const [openId, setOpenId] = useState<string | null>(null);
  if (!config) return null;

  const isDean = config.id === "dean";
  const waiting = requests.filter((r) => r.stage === config.id);
  const deanTrack = requests.filter((r) => r.kind === "recruitment" || r.kind === "promotion");
  const across = isDean ? deanTrack.filter((r) => r.stage !== "dean") : deanTrack.filter((r) => r.stage === "dean");

  const stats: Stat[] = isDean
    ? [
        { label: "Pending your review", value: String(waiting.length), tone: "warning" },
        { label: "Forwarded to Principal", value: String(deanTrack.filter((r) => r.stage === "principal").length), tone: "info" },
        { label: "Decided by Principal", value: String(deanTrack.filter((r) => r.stage === "closed").length), tone: "success" },
        { label: "Sent back to HOD", value: String(deanTrack.filter((r) => r.stage === "requester").length) },
      ]
    : [
        { label: "Pending your approval", value: String(waiting.length), tone: "warning" },
        { label: "With Dean recommendation", value: String(waiting.filter((r) => r.deanRecommendation).length), tone: "info" },
        { label: "Still with the Dean", value: String(across.length) },
        { label: "Decided", value: String(requests.filter((r) => r.stage === "closed").length), tone: "success" },
      ];

  return (
    <div className="space-y-4 lg:space-y-5">
      <Glass className="p-6 lg:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">{config.designation}</p>
        <h1 className="mt-2 text-3xl font-semibold lg:text-4xl">Welcome, {config.person}</h1>
        <p className="mt-3 max-w-3xl text-muted-foreground">{config.scope}</p>
      </Glass>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} stat={s} />
        ))}
      </div>

      <div className="grid gap-4 lg:gap-5 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Glass className="p-5">
          <h2 className="text-lg font-semibold">
            {isDean ? "Pending review" : "Pending approvals"} ({waiting.length})
          </h2>
          {waiting.length ? (
            <ul className="mt-4 space-y-2.5">
              {waiting.map((r) => (
                <RequestRow key={r.id} request={r} cta="Review" onOpen={() => setOpenId(r.id)} />
              ))}
            </ul>
          ) : (
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-dashed border-glass-border p-5 text-sm text-muted-foreground">
              <Inbox className="size-5 shrink-0" aria-hidden />
              You are all caught up.
            </div>
          )}
        </Glass>

        <Glass className="p-5">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <ArrowRightLeft className="size-4 text-primary" aria-hidden />
            {isDean ? "Your recommendations with the Principal" : "Under review with the Dean"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {isDean
              ? "Recruitment and promotion requests you have reviewed, and what happened next."
              : "Recruitment and promotion requests that will reach you once the Dean has recommended."}
          </p>
          {across.length ? (
            <ul className="mt-4 space-y-2.5">
              {across.map((r) => {
                const home = requestHome(config.id, r.kind);
                return (
                  <li key={r.id} className="glass-soft rounded-xl p-3.5">
                    <p className="truncate text-sm font-semibold">{r.title}</p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {r.id} · {r.submittedBy}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <StatusBadge value={r.status} />
                      <StatusBadge value={STAGE_LABEL[r.stage]} tone="info" />
                      {isDean ? (
                        <Link
                          to="/portal/$role/$module"
                          params={{ role: config.id, module: home.module }}
                          search={{ tab: home.tab }}
                          className="ml-auto text-xs font-semibold text-primary hover:underline"
                        >
                          Track
                        </Link>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-4 rounded-xl border border-dashed border-glass-border p-5 text-sm text-muted-foreground">
              Nothing here right now.
            </p>
          )}
        </Glass>
      </div>

      <div>
        <h2 className="mb-3 px-1 text-lg font-semibold">Your modules</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {config.modules.map((m) => (
            <Link
              key={m.id}
              to="/portal/$role/$module"
              params={{ role: config.id, module: m.id }}
              className="glass group flex flex-col rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-3">
                <span className="glass-soft grid size-10 shrink-0 place-items-center rounded-xl text-primary">
                  <m.icon className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Section {m.ref}</p>
                  <h3 className="truncate font-semibold">{m.title}</h3>
                </div>
              </div>
              <p className="mt-3 flex-1 text-sm text-muted-foreground">{m.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                {m.subs.length} sub-modules
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </div>

      <RequestDialog request={requests.find((r) => r.id === openId)} role={config.id} onClose={() => setOpenId(null)} />
    </div>
  );
}
