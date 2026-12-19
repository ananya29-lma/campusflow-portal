import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { Glass } from "@/components/portal/bits";
import { ACCESS_RULES, WORKFLOWS } from "@/lib/portal/guide";
import { PORTAL_NAME } from "@/lib/portal/roles";

const description =
  "The cross-role workflows and the data confidentiality and access control rules from the portal's Standard Operating Procedure.";

export const Route = createFileRoute("/portal/$role/guide")({
  head: () => ({
    meta: [
      { title: `Workflows & access | ${PORTAL_NAME}` },
      { name: "description", content: description },
      { property: "og:title", content: `Workflows & access | ${PORTAL_NAME}` },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Guide,
});

function Guide() {
  return (
    <div className="space-y-4 lg:space-y-5">
      <Glass className="p-6 lg:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">SOP Sections 5 and 6</p>
        <h1 className="mt-2 text-3xl font-semibold lg:text-4xl">Workflows &amp; access</h1>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          How requests move between roles, and who may see what. Master SOP version 1.0, draft for review, dated 18 Dec
          2026.
        </p>
      </Glass>

      <div className="grid gap-4 lg:gap-5 xl:grid-cols-2">
        {WORKFLOWS.map((flow) => (
          <Glass key={flow.ref} className="p-5 lg:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Section {flow.ref}</p>
            <h2 className="mt-1 text-lg font-semibold">{flow.title}</h2>
            <ul className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              {flow.roles.map((r, i) => (
                <li key={r} className="flex items-center gap-2">
                  <span className="glass-soft rounded-full px-3 py-1 font-medium">{r}</span>
                  {i < flow.roles.length - 1 ? <ArrowRight className="size-3.5 text-muted-foreground" aria-hidden /> : null}
                </li>
              ))}
            </ul>
            <ol className="mt-4 space-y-3">
              {flow.steps.map((step, i) => (
                <li key={i} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm">
                  <span className="glass-soft grid size-7 place-items-center rounded-full text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </Glass>
        ))}
      </div>

      <Glass className="p-5 lg:p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <ShieldCheck className="size-5 text-success" aria-hidden />
          Data confidentiality &amp; access control
        </h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {ACCESS_RULES.map((rule) => (
            <li key={rule} className="glass-soft rounded-xl p-4 text-sm text-muted-foreground">
              {rule}
            </li>
          ))}
        </ul>
      </Glass>
    </div>
  );
}
