import { Eye, Lock, Star } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { usePortal } from "@/hooks/use-portal";
import type { Block, Cell, ColumnKind } from "@/lib/portal/types";
import { cn } from "@/lib/utils";

import { Glass, ProgressBar, StatusBadge } from "./bits";

type Of<T extends Block["type"]> = Extract<Block, { type: T }>;

function fill(template: string, cells: Cell[]): string {
  return template.replace(/\{(\d+)\}/g, (_, i: string) => String(cells[Number(i)] ?? ""));
}

function CellView({ value, kind }: { value: Cell; kind: ColumnKind | undefined }) {
  if (kind === "status") return <StatusBadge value={String(value)} />;
  if (kind === "progress") {
    const n = Number(value);
    return (
      <div className="flex min-w-28 items-center gap-2">
        <ProgressBar value={n} />
        <span className="w-9 text-right text-xs tabular-nums text-muted-foreground">{n}%</span>
      </div>
    );
  }
  if (kind === "rating") {
    return (
      <span className="inline-flex items-center gap-1 tabular-nums">
        <Star className="size-3.5 fill-primary text-primary" aria-hidden />
        {Number(value).toFixed(1)}
      </span>
    );
  }
  return <>{value}</>;
}

export function BlockTitle({ children }: { children: string }) {
  return <h3 className="px-5 pt-5 text-base font-semibold">{children}</h3>;
}

export function TableBlock({ block }: { block: Of<"table"> }) {
  const { notify } = usePortal();
  const [overrides, setOverrides] = useState<Record<number, string>>({});
  const [open, setOpen] = useState<number | null>(null);
  const statusIdx = block.columns.indexOf("Status");
  const visible = block.visible ?? block.columns.length;
  const hasLastCol = Boolean(block.detail || block.actions?.length);

  const rowCells = (r: number): Cell[] =>
    (block.rows[r] ?? []).map((cell, c) => (c === statusIdx ? (overrides[r] ?? cell) : cell));
  const openCells = open === null ? [] : rowCells(open);

  return (
    <Glass className="overflow-hidden">
      {block.title ? <BlockTitle>{block.title}</BlockTitle> : null}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-glass-border text-xs uppercase tracking-wider text-muted-foreground">
              {block.columns.slice(0, visible).map((col) => (
                <th key={col} scope="col" className="px-5 py-3.5 font-semibold">
                  {col}
                </th>
              ))}
              {hasLastCol ? (
                <th scope="col" className="px-5 py-3.5 text-right font-semibold">
                  {block.actions?.length ? "Action" : "Details"}
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((_, r) => {
              const cells = rowCells(r);
              const status = statusIdx >= 0 ? String(cells[statusIdx] ?? "") : "";
              const actions = (block.actions ?? []).filter((a) => a.when.includes(status));
              return (
                <tr
                  key={r}
                  onDoubleClick={block.detail ? () => setOpen(r) : undefined}
                  className={cn(
                    "border-b border-glass-border/60 transition-colors last:border-0 hover:bg-accent/50",
                    block.detail && "cursor-pointer",
                  )}
                >
                  {cells.slice(0, visible).map((cell, c) => (
                    <td key={c} className={cn("px-5 py-3.5 align-middle", c === 0 && "whitespace-nowrap font-semibold text-foreground")}>
                      <CellView value={cell} kind={block.kinds?.[block.columns[c] ?? ""]} />
                    </td>
                  ))}
                  {hasLastCol ? (
                    <td className="px-5 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        {actions.map((action) => (
                          <Button
                            key={action.label}
                            size="sm"
                            variant="secondary"
                            onClick={() => {
                              setOverrides((o) => ({ ...o, [r]: action.setStatus }));
                              const text = fill(action.toast, cells);
                              toast.success(text);
                              if (action.notify) notify(action.notify, text);
                            }}
                          >
                            {action.label}
                          </Button>
                        ))}
                        {block.detail ? (
                          <Button size="sm" variant="ghost" onClick={() => setOpen(r)}>
                            <Eye aria-hidden />
                            View
                          </Button>
                        ) : null}
                      </div>
                    </td>
                  ) : null}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="glass-strong max-h-[85vh] overflow-y-auto rounded-2xl sm:rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              {String(openCells[1] ?? openCells[0] ?? "")}
            </DialogTitle>
            <DialogDescription className="flex items-center gap-1.5">
              <Lock className="size-3.5" aria-hidden />
              View-only record. It cannot be edited or deleted here.
            </DialogDescription>
          </DialogHeader>
          <dl className="grid gap-3 sm:grid-cols-2">
            {block.columns.map((col, c) => (
              <div key={col} className={cn("glass-soft rounded-xl p-3", String(openCells[c] ?? "").length > 40 && "sm:col-span-2")}>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">{col}</dt>
                <dd className="mt-1 text-sm font-medium">
                  <CellView value={openCells[c] ?? "—"} kind={block.kinds?.[col]} />
                </dd>
              </div>
            ))}
          </dl>
        </DialogContent>
      </Dialog>
    </Glass>
  );
}

export function BarsBlock({ block }: { block: Of<"bars"> }) {
  const max = block.max ?? 100;
  return (
    <Glass className="p-5">
      <h3 className="text-base font-semibold">{block.title}</h3>
      <ul className="mt-4 space-y-4">
        {block.items.map((item) => {
          const flagged = block.flagBelow !== undefined && item.value < block.flagBelow;
          return (
            <li key={item.label}>
              <div className="mb-1.5 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 text-sm">
                <span className="min-w-0 truncate font-medium">{item.label}</span>
                <span className="flex items-center gap-2">
                  {item.note || flagged ? (
                    <StatusBadge value={item.note ?? "Behind schedule"} tone={flagged ? "danger" : "warning"} />
                  ) : null}
                  <span className="tabular-nums text-muted-foreground">
                    {item.value}
                    {block.unit ?? ""}
                  </span>
                </span>
              </div>
              <ProgressBar value={item.value} max={max} flagged={flagged} />
            </li>
          );
        })}
      </ul>
    </Glass>
  );
}

export function EventsBlock({ block }: { block: Of<"events"> }) {
  return (
    <Glass className="p-5">
      <h3 className="text-base font-semibold">{block.title}</h3>
      <ul className="mt-4 space-y-2.5">
        {block.items.map((item) => (
          <li
            key={item.date + item.title}
            className="glass-soft grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl p-3 sm:grid-cols-[10rem_minmax(0,1fr)_auto]"
          >
            <span className="col-span-2 text-xs font-semibold uppercase tracking-wider text-primary sm:col-span-1">
              {item.date}
            </span>
            <span className="min-w-0 text-sm">{item.title}</span>
            <StatusBadge value={item.tag} tone={item.tag === "Holiday" || item.tag === "Deviation" ? "warning" : "info"} />
          </li>
        ))}
      </ul>
    </Glass>
  );
}

export function FormBlock({ block }: { block: Of<"form"> }) {
  const { notify } = usePortal();
  const [values, setValues] = useState<Record<string, string>>({});
  const [log, setLog] = useState<string[]>([]);
  const set = (label: string, value: string) => setValues((v) => ({ ...v, [label]: value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const missing = block.fields.find((f) => !(values[f.label] ?? "").trim());
    if (missing) {
      toast.error(`Fill in “${missing.label}” first.`);
      return;
    }
    const first = block.fields[0];
    const text = fill(block.done, [first ? (values[first.label] ?? "") : ""]);
    toast.success(text);
    if (block.notify) notify(block.notify, text);
    setLog((l) => [text, ...l]);
    setValues({});
  };

  return (
    <Glass className="p-5">
      <h3 className="text-base font-semibold">{block.title}</h3>
      <form onSubmit={submit} className="mt-4 grid gap-4 sm:grid-cols-2">
        {block.fields.map((field) => {
          const id = `${block.title}-${field.label}`.replace(/\s+/g, "-").toLowerCase();
          const value = values[field.label] ?? "";
          return (
            <div key={field.label} className={cn("space-y-2", field.kind === "textarea" && "sm:col-span-2")}>
              <Label htmlFor={id}>{field.label}</Label>
              {field.kind === "textarea" ? (
                <Textarea id={id} value={value} onChange={(e) => set(field.label, e.target.value)} rows={3} />
              ) : field.kind === "select" ? (
                <Select value={value} onValueChange={(v) => set(field.label, v)}>
                  <SelectTrigger id={id}>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {(field.options ?? []).map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  id={id}
                  type={field.kind === "date" ? "date" : "text"}
                  value={value}
                  onChange={(e) => set(field.label, e.target.value)}
                />
              )}
            </div>
          );
        })}
        <div className="sm:col-span-2">
          <Button type="submit">{block.submit}</Button>
        </div>
      </form>
      {log.length ? (
        <ul className="mt-4 space-y-2 border-t border-glass-border pt-4 text-sm text-muted-foreground">
          {log.map((entry, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-success" aria-hidden />
              {entry}
            </li>
          ))}
        </ul>
      ) : null}
    </Glass>
  );
}
