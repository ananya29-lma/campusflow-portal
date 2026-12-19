import { describe, expect, it } from "vitest";

import { applyDecision, type PortalRequest } from "@/lib/portal/workflow";

const base: PortalRequest = {
  id: "REC-1",
  kind: "recruitment",
  title: "Assistant Professor, CSE",
  submittedBy: "HOD CSE",
  department: "CSE",
  date: "12 Dec 2026",
  stage: "dean",
  status: "Pending",
  details: [],
  trail: [],
};

describe("SOP 5.2 Dean recommendation workflow", () => {
  it("forwards the Dean's recommendation to the Principal for the final decision", () => {
    const result = applyDecision(base, "dean", "approve", "Vacancy justified");
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.request.stage).toBe("principal");
    expect(result.request.status).toBe("Pending");
    expect(result.request.deanRecommendation).toBe("Recommended approval");
    expect(result.notices.map((n) => n.to)).toEqual(["principal", "requester"]);
  });

  it("requires remarks with the Dean's recommendation", () => {
    expect(applyDecision(base, "dean", "reject", "  ")).toEqual({
      ok: false,
      error: "Add remarks with your recommendation.",
    });
  });

  it("returns the request to the requester when the Dean sends it back", () => {
    const result = applyDecision(base, "dean", "revise", "Attach workload sheet");
    expect(result.ok && result.request.stage).toBe("requester");
    expect(result.ok && result.request.status).toBe("Sent back");
  });

  it("does not let the Principal decide before the Dean has reviewed", () => {
    expect(applyDecision(base, "principal", "approve", "").ok).toBe(false);
  });
});

describe("SOP 5.1 Principal approval workflow", () => {
  const atPrincipal: PortalRequest = {
    ...base,
    stage: "principal",
    deanRecommendation: "Recommended approval",
  };

  it("closes the request as approved and tells the requester and the Dean", () => {
    const result = applyDecision(atPrincipal, "principal", "approve", "");
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.request.stage).toBe("closed");
    expect(result.request.status).toBe("Approved");
    expect(result.notices.map((n) => n.to)).toEqual(["requester", "dean"]);
  });

  it("closes the request as rejected", () => {
    const result = applyDecision(atPrincipal, "principal", "reject", "Budget freeze");
    expect(result.ok && result.request.status).toBe("Rejected");
    expect(result.ok && result.request.stage).toBe("closed");
  });

  it("sends the request back to the requester for revision", () => {
    const result = applyDecision(atPrincipal, "principal", "revise", "Revise numbers");
    expect(result.ok && result.request.status).toBe("Sent back");
    expect(result.ok && result.request.stage).toBe("requester");
  });
});
