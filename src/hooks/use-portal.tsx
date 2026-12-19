import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

import { SEED_REQUESTS } from "@/lib/portal/roles";
import {
  applyDecision,
  type Decision,
  type DecisionResult,
  type PortalRequest,
  type Role,
} from "@/lib/portal/workflow";

export interface PortalNotification {
  id: number;
  to: Role;
  text: string;
  read: boolean;
}

interface PortalState {
  requests: PortalRequest[];
  notifications: PortalNotification[];
  decide: (id: string, actor: Role, decision: Decision, remarks: string) => DecisionResult;
  notify: (to: Role, text: string) => void;
  markRead: (role: Role) => void;
}

const SEED_NOTIFICATIONS: PortalNotification[] = [
  { id: 1, to: "principal", text: 'Dean recommended approval for "1 Assistant Professor, ME". It awaits your final decision.', read: false },
  { id: 2, to: "principal", text: "HOD CSE submitted the even-semester timetable for approval.", read: false },
  { id: 3, to: "dean", text: "HOD ECE submitted a promotion request for Prof. Rohan Kulkarni.", read: false },
  { id: 4, to: "dean", text: "HOD CSE submitted a recruitment request for 2 Assistant Professors.", read: false },
];

const PortalContext = createContext<PortalState | null>(null);

// Shared, in-memory state so that an action taken as one role shows up for the other.
export function PortalProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState<PortalRequest[]>(SEED_REQUESTS);
  const [notifications, setNotifications] = useState<PortalNotification[]>(SEED_NOTIFICATIONS);
  const nextId = useRef(SEED_NOTIFICATIONS.length + 1);

  const notify = useCallback((to: Role, text: string) => {
    const id = nextId.current++;
    setNotifications((list) => [{ id, to, text, read: false }, ...list]);
  }, []);

  const decide = useCallback(
    (id: string, actor: Role, decision: Decision, remarks: string): DecisionResult => {
      const current = requests.find((r) => r.id === id);
      if (!current) return { ok: false, error: "Request not found." };
      const result = applyDecision(current, actor, decision, remarks);
      if (!result.ok) return result;
      setRequests((list) => list.map((r) => (r.id === id ? result.request : r)));
      for (const notice of result.notices) {
        if (notice.to !== "requester") notify(notice.to, notice.text);
      }
      return result;
    },
    [requests, notify],
  );

  const markRead = useCallback((role: Role) => {
    setNotifications((list) =>
      list.some((n) => n.to === role && !n.read)
        ? list.map((n) => (n.to === role ? { ...n, read: true } : n))
        : list,
    );
  }, []);

  const value = useMemo(
    () => ({ requests, notifications, decide, notify, markRead }),
    [requests, notifications, decide, notify, markRead],
  );

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}

export function usePortal(): PortalState {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error("usePortal must be used inside PortalProvider");
  return ctx;
}
