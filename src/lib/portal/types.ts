import type { LucideIcon } from "lucide-react";

import type { RequestKind, Role } from "./workflow";

export type Cell = string | number;
export type ColumnKind = "status" | "progress" | "rating";

export interface RowAction {
  label: string;
  /** Shown only while the row's Status is one of these. */
  when: string[];
  setStatus: string;
  /** {0}, {1}... are replaced with the row's cells. */
  toast: string;
  notify?: Role;
}

export interface Stat {
  label: string;
  value: string;
  hint?: string;
  tone?: "success" | "warning" | "danger" | "info";
}

export interface FormField {
  label: string;
  kind: "text" | "textarea" | "select" | "date";
  options?: string[];
}

export type Block =
  | {
      type: "table";
      title?: string;
      columns: string[];
      rows: Cell[][];
      kinds?: Record<string, ColumnKind>;
      /** Number of leading columns shown in the table; the rest appear in the details view. */
      visible?: number;
      detail?: boolean;
      actions?: RowAction[];
    }
  | {
      type: "bars";
      title: string;
      unit?: string;
      max?: number;
      flagBelow?: number;
      items: { label: string; value: number; note?: string }[];
    }
  | { type: "events"; title: string; items: { date: string; title: string; tag: string }[] }
  | { type: "requests"; title?: string; kinds: RequestKind[]; mode: "act" | "track" }
  | {
      type: "form";
      title: string;
      fields: FormField[];
      submit: string;
      /** {0} is replaced with the first field's value. */
      done: string;
      notify?: Role;
    };

export interface SubModule {
  id: string;
  title: string;
  /** Function text from the SOP. */
  description: string;
  stats?: Stat[];
  blocks: Block[];
  note?: string;
}

export interface PortalModule {
  id: string;
  ref: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  subs: SubModule[];
}

export interface RoleConfig {
  id: Role;
  title: string;
  person: string;
  initials: string;
  /** Picture and colour of the role's button in the top menu bar. */
  icon: LucideIcon;
  tint: string;
  designation: string;
  scope: string;
  modules: PortalModule[];
}
