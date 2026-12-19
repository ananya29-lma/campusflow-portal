import { ArrowRight, CheckCircle2, Inbox, Undo2, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { usePortal } from "@/hooks/use-portal";
import {
  KIND_LABEL,
  STAGE_LABEL,
  type Decision,
  type PortalRequest,
  type RequestKind,
  type Role,
} from "@/lib/portal/workflow";

import { Glass, StatusBadge } from "./bits";

const SUCCESS: Record<Role, Record<Decision, string>> = {
  dean: {
    approve: "Recommendation forwarded to the Principal. The HOD has been notified.",
    reject: "Recommendation forwarded to the Principal. The HOD has been notified.",
    revise: "Sent back to the HOD for revision.",
  },
  principal: {
    approve: "Approved. The requester has been notified.",
    reject: "Rejected. The requester has been notified.",
    revise: "Sent back for revision. The requester has been notified.",
  },
};

export function RequestRow({ request, onOpen, cta }: { request: PortalRequest; onOpen: () => void; cta: string }) {
  return (
    <li className="glass-soft grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl p-4">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="font-semibold uppercase tracking-wider text-primary">{KIND_LABEL[request.kind]}</span>
          <span>{request.id}</span>
          {request.deanRecommendation ? <StatusBadge value={`Dean: ${request.deanRecommendation}`} /> : null}
          {request.stage !== "dean" && request.stage !== "principal" ? <StatusBadge value={request.status} /> : null}
        </div>
        <p className="mt-1 truncate font-semibold">{request.title}</p>
        <p className="mt-0.5 truncate text-sm text-muted-foreground">
          {request.submittedBy} · {request.date}
        </p>
      </div>
      <Button size="sm" variant={cta === "Review" ? "default" : "secondary"} className="shrink-0" onClick={onOpen}>
        {cta}
      </Button>
    </li>
  );
}

export function RequestDialog({
  request,
  role,
  onClose,
}: {
  request: PortalRequest | undefined;
  role: Role;
  onClose: () => void;
}) {
  const { decide } = usePortal();
  const [remarks, setRemarks] = useState("");
  const canAct = request?.stage === role;

  const act = (decision: Decision) => {
    if (!request) return;
    const result = decide(request.id, role, decision, remarks);
    if (!result.ok) {
      toast.error(result.error);
      return;
    }
    toast.success(SUCCESS[role][decision]);
    setRemarks("");
    onClose();
  };

  return (
    <Dialog
      open={Boolean(request)}
      onOpenChange={(o) => {
        if (!o) {
          setRemarks("");
          onClose();
        }
      }}
    >
      <DialogContent className="glass-strong max-h-[90vh] max-w-2xl overflow-y-auto rounded-2xl sm:rounded-2xl">
        {request ? (
          <>
            <DialogHeader>
              <DialogTitle className="pr-6 font-display text-xl">{request.title}</DialogTitle>
              <DialogDescription>
                {KIND_LABEL[request.kind]} request {request.id} · {request.submittedBy} · {request.date}
              </DialogDescription>
            </DialogHeader>

            <div className="flex flex-wrap gap-2">
              <StatusBadge value={request.status} />
              <StatusBadge value={STAGE_LABEL[request.stage]} tone="info" />
              {request.deanRecommendation ? <StatusBadge value={`Dean: ${request.deanRecommendation}`} /> : null}
            </div>

            <dl className="grid gap-3 sm:grid-cols-2">
              {request.details.map(([label, value]) => (
                <div key={label} className={value.length > 38 ? "glass-soft rounded-xl p-3 sm:col-span-2" : "glass-soft rounded-xl p-3"}>
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground">{label}</dt>
                  <dd className="mt-1 text-sm font-medium">{value}</dd>
                </div>
              ))}
            </dl>

            <div>
              <h4 className="text-sm font-semibold">Movement so far</h4>
              <ol className="mt-3 space-y-3 border-l border-glass-border pl-4">
                {request.trail.map((entry, i) => (
                  <li key={i} className="relative text-sm">
                    <span className="absolute -left-[1.3rem] top-1.5 size-2 rounded-full bg-primary" aria-hidden />
                    <p>
                      <span className="font-semibold">{entry.by}</span>
                      <span className="text-muted-foreground"> · {entry.action}</span>
                    </p>
                    {entry.remarks ? <p className="mt-0.5 text-muted-foreground">“{entry.remarks}”</p> : null}
                  </li>
                ))}
              </ol>
            </div>

            {canAct ? (
              <div className="space-y-3 border-t border-glass-border pt-4">
                <div className="space-y-2">
                  <Label htmlFor="request-remarks">
                    {role === "dean" ? "Remarks (required with your recommendation)" : "Remarks"}
                  </Label>
                  <Textarea id="request-remarks" rows={3} value={remarks} onChange={(e) => setRemarks(e.target.value)} />
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button onClick={() => act("approve")}>
                    <CheckCircle2 aria-hidden />
                    {role === "dean" ? "Recommend approval" : "Approve"}
                  </Button>
                  <Button variant="destructive" onClick={() => act("reject")}>
                    <XCircle aria-hidden />
                    {role === "dean" ? "Recommend rejection" : "Reject"}
                  </Button>
                  <Button variant="secondary" onClick={() => act("revise")}>
                    <Undo2 aria-hidden />
                    Send back for revision
                  </Button>
                </div>
                {role === "dean" ? (
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <ArrowRight className="size-3.5" aria-hidden />
                    Your recommendation goes to the Principal for the final decision.
                  </p>
                ) : null}
              </div>
            ) : (
              <p className="border-t border-glass-border pt-4 text-sm text-muted-foreground">
                {STAGE_LABEL[request.stage]}. No action is needed from you.
              </p>
            )}
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

export function RequestsBlock({
  kinds,
  mode,
  role,
  title,
}: {
  kinds: RequestKind[];
  mode: "act" | "track";
  role: Role;
  title?: string | undefined;
}) {
  const { requests } = usePortal();
  const [openId, setOpenId] = useState<string | null>(null);
  const mine = requests.filter((r) => kinds.includes(r.kind));
  const waiting = mine.filter((r) => r.stage === role);
  const others = mine.filter((r) => r.stage !== role);
  const open = requests.find((r) => r.id === openId);

  return (
    <>
      {mode === "act" ? (
        <Glass className="p-5">
          <h3 className="text-base font-semibold">
            {title ?? (role === "dean" ? "Pending review" : "Pending approvals")} ({waiting.length})
          </h3>
          {waiting.length ? (
            <ul className="mt-4 space-y-2.5">
              {waiting.map((r) => (
                <RequestRow key={r.id} request={r} cta="Review" onOpen={() => setOpenId(r.id)} />
              ))}
            </ul>
          ) : (
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-dashed border-glass-border p-5 text-sm text-muted-foreground">
              <Inbox className="size-5 shrink-0" aria-hidden />
              Nothing is waiting on you here.
            </div>
          )}
        </Glass>
      ) : null}

      {mode === "track" || others.length ? (
        <Glass className="p-5">
          <h3 className="text-base font-semibold">
            {mode === "track" ? "All requests and their status" : "Status of other requests"}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {(mode === "track" ? mine : others).map((r) => (
              <li key={r.id} className="glass-soft grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl p-4">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{r.title}</p>
                  <p className="mt-0.5 truncate text-sm text-muted-foreground">
                    {r.id} · {r.department} · {r.submittedBy} · {r.date}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <StatusBadge value={r.status} />
                    <StatusBadge value={STAGE_LABEL[r.stage]} tone="info" />
                    {r.deanRecommendation ? <StatusBadge value={`Dean: ${r.deanRecommendation}`} /> : null}
                  </div>
                </div>
                <Button size="sm" variant="secondary" className="shrink-0" onClick={() => setOpenId(r.id)}>
                  View
                </Button>
              </li>
            ))}
          </ul>
        </Glass>
      ) : null}

      <RequestDialog request={open} role={role} onClose={() => setOpenId(null)} />
    </>
  );
}
