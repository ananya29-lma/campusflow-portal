import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Info } from "lucide-react";

import { Glass, StatCard } from "@/components/portal/bits";
import { BarsBlock, EventsBlock, FormBlock, TableBlock } from "@/components/portal/blocks";
import { RequestsBlock } from "@/components/portal/requests";
import { getModule, getRole, PORTAL_NAME } from "@/lib/portal/roles";
import type { Block } from "@/lib/portal/types";
import type { Role } from "@/lib/portal/workflow";

export const Route = createFileRoute("/portal/$role/$module")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } => {
    const tab = search["tab"];
    return typeof tab === "string" && tab ? { tab } : {};
  },
  beforeLoad: ({ params }) => {
    if (!getModule(params.role, params.module)) throw notFound();
  },
  head: ({ params }) => {
    const mod = getModule(params.role, params.module);
    const title = `${mod?.title ?? "Module"} | ${getRole(params.role)?.title ?? "Role"} | ${PORTAL_NAME}`;
    const description = mod?.summary ?? "Dashboard module.";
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
  component: ModulePage,
});

function BlockView({ block, role }: { block: Block; role: Role }) {
  switch (block.type) {
    case "table":
      return <TableBlock block={block} />;
    case "bars":
      return <BarsBlock block={block} />;
    case "events":
      return <EventsBlock block={block} />;
    case "form":
      return <FormBlock block={block} />;
    case "requests":
      return <RequestsBlock kinds={block.kinds} mode={block.mode} role={role} title={block.title} />;
  }
}

function ModulePage() {
  const { role, module } = Route.useParams();
  const { tab } = Route.useSearch();
  const config = getRole(role);
  const mod = getModule(role, module);
  if (!config || !mod) return null;
  const sub = mod.subs.find((s) => s.id === tab) ?? mod.subs[0];
  if (!sub) return null;

  return (
    <div className="space-y-4 lg:space-y-5">
      <Glass className="p-5 lg:p-6">
        <div className="flex items-start gap-4">
          <span className="bg-brand hidden size-12 shrink-0 place-items-center rounded-2xl text-primary-foreground sm:grid">
            <mod.icon className="size-6" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              {config.title} · Section {mod.ref}
            </p>
            <h1 className="mt-1 text-2xl font-semibold lg:text-3xl">{mod.title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{mod.summary}</p>
          </div>
        </div>
        <nav className="-mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-1" aria-label="Sub-modules">
          {mod.subs.map((s) => (
            <Link
              key={s.id}
              to="/portal/$role/$module"
              params={{ role, module }}
              search={{ tab: s.id }}
              aria-current={s.id === sub.id ? "page" : undefined}
              className={
                s.id === sub.id
                  ? "bg-brand shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-primary-foreground"
                  : "glass-soft shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              }
            >
              {s.title}
            </Link>
          ))}
        </nav>
      </Glass>

      <div key={sub.id} className="space-y-4 lg:space-y-5">
        <div className="px-1">
          <h2 className="text-xl font-semibold">{sub.title}</h2>
          <p className="mt-1 max-w-4xl text-sm text-muted-foreground">{sub.description}</p>
        </div>

        {sub.note ? (
          <div className="glass-soft flex items-start gap-3 rounded-xl p-4 text-sm">
            <Info className="mt-0.5 size-4 shrink-0 text-info" aria-hidden />
            <p>{sub.note}</p>
          </div>
        ) : null}

        {sub.stats ? (
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            {sub.stats.map((s) => (
              <StatCard key={s.label} stat={s} />
            ))}
          </div>
        ) : null}

        {sub.blocks.map((block, i) => (
          <BlockView key={i} block={block} role={config.id} />
        ))}
      </div>
    </div>
  );
}
