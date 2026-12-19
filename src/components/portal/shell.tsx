import { Link } from "@tanstack/react-router";
import { Bell, BookMarked, ChevronsUpDown, LayoutDashboard, LogOut, School } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { usePortal } from "@/hooks/use-portal";
import { PORTAL_NAME, ROLES } from "@/lib/portal/roles";
import type { RoleConfig } from "@/lib/portal/types";
import { cn } from "@/lib/utils";

const roleTab =
  "relative grid size-11 place-items-center rounded-xl text-primary-foreground opacity-60 shadow-[inset_0_1px_0_0_oklch(1_0_0/30%)] transition hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
/* The chosen role is full strength with a dot under it, as in the reference design. */
const roleTabActive = {
  className:
    "opacity-100 after:absolute after:-bottom-2 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-foreground",
};

const sectionTab =
  "flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground";
const sectionTabActive = { className: "bg-accent text-foreground shadow-[inset_0_-2px_0_0_var(--primary)]" };

export function Brand() {
  return (
    <div className="flex items-center gap-3">
      <span className="bg-brand grid size-10 shrink-0 place-items-center rounded-xl text-primary-foreground">
        <School className="size-5" aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block truncate font-display text-sm font-semibold leading-tight">{PORTAL_NAME}</span>
        <span className="block text-xs text-muted-foreground">Dashboard Menu System</span>
      </span>
    </div>
  );
}

/** Top menu bar: the roles, as icon-only square buttons; the name shows on hover. */
function RoleTabs() {
  const { requests } = usePortal();
  return (
    <TooltipProvider delayDuration={150}>
      <nav className="flex items-center gap-3" aria-label="Roles">
        {Object.values(ROLES).map((r) => {
          const waiting = requests.filter((q) => q.stage === r.id).length;
          return (
            <Tooltip key={r.id}>
              <TooltipTrigger asChild>
                <Link
                  to="/portal/$role"
                  params={{ role: r.id }}
                  aria-label={waiting ? `${r.title}, ${waiting} waiting` : r.title}
                  activeProps={roleTabActive}
                  className={cn(roleTab, r.tint)}
                >
                  <r.icon className="size-5" aria-hidden />
                  {waiting ? (
                    <span className="absolute -right-1.5 -top-1.5 grid min-w-4.5 place-items-center rounded-full border border-glass-border bg-background px-1 text-[0.65rem] font-bold leading-4 text-foreground">
                      {waiting}
                    </span>
                  ) : null}
                </Link>
              </TooltipTrigger>
              <TooltipContent side="bottom" sideOffset={12} className="glass-strong rounded-lg bg-popover text-popover-foreground">
                {r.title}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </nav>
    </TooltipProvider>
  );
}

/** Below the top bar: the chosen role's sections as tabs. */
function SectionTabs({ role }: { role: RoleConfig }) {
  return (
    <nav
      className="glass mt-3 flex gap-1 overflow-x-auto rounded-2xl p-1.5 lg:flex-wrap lg:overflow-visible"
      aria-label={`${role.title} sections`}
    >
      <Link
        to="/portal/$role"
        params={{ role: role.id }}
        activeOptions={{ exact: true }}
        activeProps={sectionTabActive}
        className={sectionTab}
      >
        <LayoutDashboard className="size-4 shrink-0" aria-hidden />
        Overview
      </Link>
      {role.modules.map((m) => (
        <Link
          key={m.id}
          to="/portal/$role/$module"
          params={{ role: role.id, module: m.id }}
          activeOptions={{ includeSearch: false }}
          activeProps={sectionTabActive}
          className={sectionTab}
        >
          <m.icon className="size-4 shrink-0" aria-hidden />
          <span className="whitespace-nowrap">{m.title}</span>
        </Link>
      ))}
      <Link to="/portal/$role/guide" params={{ role: role.id }} activeProps={sectionTabActive} className={sectionTab}>
        <BookMarked className="size-4 shrink-0" aria-hidden />
        <span className="whitespace-nowrap">Workflows &amp; access</span>
      </Link>
    </nav>
  );
}

function Notifications({ role }: { role: RoleConfig }) {
  const { notifications, markRead } = usePortal();
  const mine = notifications.filter((n) => n.to === role.id);
  const unread = mine.filter((n) => !n.read).length;
  return (
    <Popover onOpenChange={(open) => !open && markRead(role.id)}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative rounded-full" aria-label={`Notifications, ${unread} unread`}>
          <Bell aria-hidden />
          {unread ? (
            <span className="absolute -right-0.5 -top-0.5 grid size-4.5 place-items-center rounded-full bg-primary text-[0.65rem] font-bold text-primary-foreground">
              {unread}
            </span>
          ) : null}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="glass-strong w-80 rounded-2xl p-0">
        <p className="border-b border-glass-border px-4 py-3 text-sm font-semibold">Notifications</p>
        <ul className="max-h-80 overflow-y-auto p-2">
          {mine.length ? (
            mine.map((n) => (
              <li key={n.id} className="flex gap-2.5 rounded-xl px-2.5 py-2.5 text-sm">
                <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", n.read ? "bg-secondary" : "bg-primary")} aria-hidden />
                <span className={n.read ? "text-muted-foreground" : ""}>{n.text}</span>
              </li>
            ))
          ) : (
            <li className="px-3 py-6 text-center text-sm text-muted-foreground">No notifications yet.</li>
          )}
        </ul>
      </PopoverContent>
    </Popover>
  );
}

function UserMenu({ role }: { role: RoleConfig }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="glass-soft flex items-center gap-2.5 rounded-full p-1 text-left sm:pr-2.5 transition-colors hover:bg-accent"
          aria-label={`Account: ${role.person}`}
        >
          <span className="bg-brand grid size-8 place-items-center rounded-full text-xs font-bold text-primary-foreground">
            {role.initials}
          </span>
          <span className="hidden xl:block">
            <span className="block text-sm font-semibold leading-tight">{role.person}</span>
            <span className="block text-xs text-muted-foreground">{role.designation}</span>
          </span>
          <ChevronsUpDown className="hidden size-4 text-muted-foreground sm:block" aria-hidden />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60 rounded-xl backdrop-blur-xl">
        <DropdownMenuLabel>
          {role.person}
          <span className="block text-xs font-normal text-muted-foreground">{role.designation}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/">
            <LogOut aria-hidden />
            Exit to role selection
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function PortalShell({ role, children }: { role: RoleConfig; children: ReactNode }) {
  return (
    <div className="mx-auto min-h-screen max-w-[1600px] p-3 lg:p-4">
      <header className="glass sticky top-3 z-30 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 rounded-full px-2.5 py-2 sm:gap-3 lg:top-4 lg:px-4">
        <Link to="/" className="flex min-w-0 items-center gap-3 rounded-full" aria-label={`${PORTAL_NAME} home`}>
          <span className="bg-brand grid size-10 shrink-0 place-items-center rounded-full text-primary-foreground">
            <School className="size-5" aria-hidden />
          </span>
          <span className="hidden truncate font-display text-base font-semibold lg:block">{PORTAL_NAME}</span>
        </Link>
        <div className="flex min-w-0 justify-center">
          <RoleTabs />
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <Notifications role={role} />
          <UserMenu role={role} />
        </div>
      </header>

      <SectionTabs role={role} />
      <main className="py-4 lg:py-5">{children}</main>
    </div>
  );
}
