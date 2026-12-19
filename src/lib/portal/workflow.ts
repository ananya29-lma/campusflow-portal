// Cross-role request workflow from SOP Section 5 (Principal approval, Dean recommendation).
export type Role = "principal" | "dean";
export type RequestKind =
  | "timetable"
  | "leave"
  | "event"
  | "budget"
  | "purchase"
  | "recruitment"
  | "promotion";
export type Decision = "approve" | "reject" | "revise";
export type Stage = "dean" | "principal" | "requester" | "closed";
export type RequestStatus = "Pending" | "Approved" | "Rejected" | "Sent back";
export type DeanRecommendation = "Recommended approval" | "Recommended rejection";

export interface TrailEntry {
  by: string;
  action: string;
  remarks: string;
}

export interface PortalRequest {
  id: string;
  kind: RequestKind;
  title: string;
  submittedBy: string;
  department: string;
  date: string;
  stage: Stage;
  status: RequestStatus;
  details: [string, string][];
  trail: TrailEntry[];
  deanRecommendation?: DeanRecommendation;
}

export interface WorkflowNotice {
  to: Role | "requester";
  text: string;
}

export type DecisionResult =
  | { ok: true; request: PortalRequest; notices: WorkflowNotice[] }
  | { ok: false; error: string };

export const KIND_LABEL: Record<RequestKind, string> = {
  timetable: "Timetable",
  leave: "Leave",
  event: "Event",
  budget: "Budget",
  purchase: "Purchase",
  recruitment: "Recruitment",
  promotion: "Promotion",
};

export const STAGE_LABEL: Record<Stage, string> = {
  dean: "With Dean for review",
  principal: "With Principal for decision",
  requester: "Returned to requester",
  closed: "Closed",
};

export function applyDecision(
  request: PortalRequest,
  actor: Role,
  decision: Decision,
  remarks: string,
): DecisionResult {
  if (request.stage !== actor) {
    return { ok: false, error: "This request is not waiting on you." };
  }
  const note = remarks.trim();

  if (actor === "dean") {
    if (!note) {
      return { ok: false, error: "Add remarks with your recommendation." };
    }
    if (decision === "revise") {
      return {
        ok: true,
        request: {
          ...request,
          stage: "requester",
          status: "Sent back",
          trail: [...request.trail, { by: "Dean", action: "Sent back for revision", remarks: note }],
        },
        notices: [
          { to: "requester", text: `${request.title} was sent back for revision by the Dean.` },
        ],
      };
    }
    const recommendation: DeanRecommendation =
      decision === "approve" ? "Recommended approval" : "Recommended rejection";
    return {
      ok: true,
      request: {
        ...request,
        stage: "principal",
        status: "Pending",
        deanRecommendation: recommendation,
        trail: [...request.trail, { by: "Dean", action: recommendation, remarks: note }],
      },
      notices: [
        {
          to: "principal",
          text: `Dean ${recommendation.toLowerCase()} for "${request.title}". It awaits your final decision.`,
        },
        { to: "requester", text: `${request.title} was forwarded to the Principal by the Dean.` },
      ],
    };
  }

  const outcome: { status: RequestStatus; stage: Stage; action: string } =
    decision === "approve"
      ? { status: "Approved", stage: "closed", action: "Approved" }
      : decision === "reject"
        ? { status: "Rejected", stage: "closed", action: "Rejected" }
        : { status: "Sent back", stage: "requester", action: "Sent back for revision" };
  const notices: WorkflowNotice[] = [
    { to: "requester", text: `${request.title}: ${outcome.action.toLowerCase()} by the Principal.` },
  ];
  if (request.deanRecommendation) {
    notices.push({
      to: "dean",
      text: `Principal decision on "${request.title}": ${outcome.action.toLowerCase()}.`,
    });
  }
  return {
    ok: true,
    request: {
      ...request,
      stage: outcome.stage,
      status: outcome.status,
      trail: [...request.trail, { by: "Principal", action: outcome.action, remarks: note }],
    },
    notices,
  };
}
