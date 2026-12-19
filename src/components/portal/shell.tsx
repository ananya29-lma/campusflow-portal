import { Link } from "@tanstack/react-router";
import { Bell, BookMarked, ChevronsUpDown, GraduationCap, LayoutDashboard, LogOut, Menu, Repeat } from "lucide-react";
import { useState, type ReactNode } from "react";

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
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { usePortal } from "@/hooks/use-portal";
import { PORTAL_NAME, ROLES } from "@/lib/portal/roles";
import type { RoleConfig } from "@/lib/portal/types";
import { cn } from "@/lib/utils";

const navItem =
  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground";
const navActive = { className: "bg-accent text-foreground shadow-[inset_3px_0_0_0_var(--primary)]" };

export function Brand() {
  return (
    <div className="flex items-center gap-3">
      <span className="bg-gold grid size-10 shrink-0 place-items-center rounded-xl text-primary-foreground">
        <GraduationCap className="size-5" aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block truncate font-display text-sm font-semibold leading-tight">{PORTAL_NAME}</span>
        <span className="block text-xs text-muted-foreground">Dashboard Menu System</span>
      </span>
    </div>
  );
}

function Nav({ role, onNavigate }: { role: RoleConfig; onNavigate?: () => void }) {
  const { requests } = usePortal();
  const waiting = requests.filter((r) => r.stage === role.id).length;
  const click = onNavigate ? { onClick: onNavigate } : {};
  return (
    <nav className="flex flex-1 flex-col gap-1 overflow-y-auto" aria-label={`${role.title} menu`}>
      <Link to="/portal/$role" params={{ role: role.id }} activeOptions={{ exact: true }} activeProps={navActive} className={navItem} {...click}>
        <LayoutDashboard className="size-4 shrink-0" aria-hidden />
        <span className="flex-1">Overview</span>
        {waiting ? (
          <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">{waiting}</span>
        ) : null}
      </Link>
      <p className="px-3 pb-1 pt-4 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">
        {role.title} dashboard
      </p>
      {role.modules.map((m) => (
        <Link
          key={m.id}
          to="/portal/$role/$module"
          params={{ role: role.id, module: m.id }}
          activeOptions={{ includeSearch: false }}
          activeProps={navActive}
          className={navItem}
          {...click}
        >
          <m.icon className="size-4 shrink-0" aria-hidden />
          <span className="min-w-0 flex-1 truncate">{m.title}</span>
        </Link>
      ))}
      <p className="px-3 pb-1 pt-4 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">
        Reference
      </p>
      <Link to="/portal/$role/guide" params={{ role: role.id }} activeProps={navActive} className={navItem} {...click}>
        <BookMarked className="size-4 shrink-0" aria-hidden />
        Workflows &amp; access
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
        <Button variant="ghost" size="icon" className="relative rounded-xl" aria-label={`Notifications, ${unread} unread`}>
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
  const other = role.id === "principal" ? ROLES.dean : ROLES.principal;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="glass-soft flex items-center gap-2.5 rounded-xl py-1.5 pl-1.5 pr-2.5 text-left transition-colors hover:bg-accent">
          <span className="bg-gold grid size-8 place-items-center rounded-lg text-xs font-bold text-primary-foreground">
            {role.initials}
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-semibold leading-tight">{role.person}</span>
            <span className="block text-xs text-muted-foreground">{role.designation}</span>
          </span>
          <ChevronsUpDown className="size-4 text-muted-foreground" aria-hidden />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60 rounded-xl backdrop-blur-xl">
        <DropdownMenuLabel>Signed in as {role.title}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/portal/$role" params={{ role: other.id }}>
            <Repeat aria-hidden />
            Switch to {other.title} view
          </Link>
        </DropdownMenuItem>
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
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="mx-auto min-h-screen max-w-[1600px] gap-4 p-3 lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:p-4">
      <aside className="glass sticky top-4 hidden h-[calc(100vh-2rem)] flex-col gap-5 rounded-3xl p-4 lg:flex">
        <Brand />
        <Nav role={role} />
      </aside>

      <div className="min-w-0">
        <header className="glass sticky top-3 z-30 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl px-3 py-2.5 lg:top-4 lg:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="shrink-0 rounded-xl lg:hidden" aria-label="Open menu">
                  <Menu aria-hidden />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="glass-strong flex w-[18.5rem] flex-col gap-5 border-glass-border p-4">
                <SheetTitle className="sr-only">{role.title} menu</SheetTitle>
                <SheetDescription className="sr-only">Navigate the {role.title} dashboard</SheetDescription>
                <Brand />
                <Nav role={role} onNavigate={() => setMenuOpen(false)} />
              </SheetContent>
            </Sheet>
            <div className="min-w-0">
              <p className="truncate font-display text-base font-semibold">{role.title} Dashboard</p>
              <p className="hidden truncate text-xs text-muted-foreground md:block">{role.scope}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <Notifications role={role} />
            <UserMenu role={role} />
          </div>
        </header>
        <main className="py-4 lg:py-5">{children}</main>
      </div>
    </div>
  );
}
