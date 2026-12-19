import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowRightLeft, ShieldCheck } from "lucide-react";

import { Brand } from "@/components/portal/shell";
import { PORTAL_NAME, ROLES } from "@/lib/portal/roles";

const description =
  "Sign in as Principal or Dean to monitor academics, faculty, budgets and quality, and to act on the approvals and recommendations that connect both roles.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${PORTAL_NAME} | Choose your role` },
      { name: "description", content: description },
      { property: "og:title", content: `${PORTAL_NAME} | Choose your role` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CHAIN = ["HOD, Admin, Faculty, Accounts", "Dean", "Principal"];
const LATER = ["HOD", "Teaching Staff", "Non-Teaching Staff"];

function Index() {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 sm:px-6 lg:py-10">
      <header className="flex items-center justify-between">
        <Brand />
        <span className="glass-soft hidden items-center gap-2 rounded-full px-3 py-1.5 text-xs text-muted-foreground sm:flex">
          <ShieldCheck className="size-3.5 text-success" aria-hidden />
          Internal · Institutional use
        </span>
      </header>

      <main className="flex flex-1 flex-col justify-center py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Consolidated dashboard system</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">
          One portal for every role, <span className="text-brand">connected by duty.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
          Each role sees its own responsibilities. Requests move between roles for review, recommendation and final
          decision, exactly as the SOP lays out.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {Object.values(ROLES).map((role) => (
            <Link
              key={role.id}
              to="/portal/$role"
              params={{ role: role.id }}
              className="glass group flex flex-col rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <div className="flex items-center gap-4">
                <span className="bg-brand grid size-14 place-items-center rounded-2xl font-display text-lg font-bold text-primary-foreground">
                  {role.initials}
                </span>
                <div className="min-w-0">
                  <h2 className="text-2xl font-semibold">{role.title}</h2>
                  <p className="truncate text-sm text-muted-foreground">
                    {role.person} · {role.designation}
                  </p>
                </div>
              </div>
              <p className="mt-5 text-sm text-muted-foreground">{role.scope}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {role.modules.map((m) => (
                  <li key={m.id} className="glass-soft flex items-center gap-1.5 rounded-full px-3 py-1 text-xs">
                    <m.icon className="size-3.5 text-primary" aria-hidden />
                    {m.title}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Enter as {role.title}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          ))}
        </div>

        <div className="glass mt-5 grid gap-5 rounded-3xl p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <ArrowRightLeft className="size-4 text-primary" aria-hidden />
              How the roles connect
            </h2>
            <ol className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              {CHAIN.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="glass-soft rounded-full px-3 py-1.5 font-medium">{step}</span>
                  {i < CHAIN.length - 1 ? <ArrowRight className="size-4 text-muted-foreground" aria-hidden /> : null}
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-muted-foreground">
              Requests are submitted, the Dean reviews and recommends, and the Principal takes the final decision.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Dashboards to follow from their SOPs</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {LATER.map((name) => (
                <li key={name} className="rounded-full border border-dashed border-glass-border px-3 py-1 text-xs text-muted-foreground">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
