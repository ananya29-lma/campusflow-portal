// SOP Sections 5 and 6, shown on the SOP guide page.
export const WORKFLOWS: { ref: string; title: string; roles: string[]; steps: string[] }[] = [
  {
    ref: "5.1",
    title: "Principal Approval Workflow",
    roles: ["HOD / Admin / Faculty / Accounts", "Principal"],
    steps: [
      "The user (HOD, Admin, Faculty, or Accounts) submits a request through the relevant module.",
      "The request appears in the Principal's Pending Approvals queue.",
      "The Principal opens the request and reviews the details provided.",
      "The Principal takes one of the following actions: Approve, Reject, or Send Back for Revision.",
      "The requester is notified of the decision.",
    ],
  },
  {
    ref: "5.2",
    title: "Dean Recommendation Workflow (Recruitment & Promotion)",
    roles: ["HOD", "Dean", "Principal"],
    steps: [
      "The HOD submits a recruitment or promotion request through the relevant module.",
      "The request appears in the Dean's Pending Review queue.",
      "The Dean opens the request and reviews candidate/faculty details, eligibility, and supporting documents.",
      "The Dean records a recommendation — Approve, Reject, or Send Back for Revision — along with remarks.",
      "The recommendation is forwarded to the Principal for final decision, and the HOD is notified of the outcome.",
    ],
  },
  {
    ref: "5.3",
    title: "Timetable Approval Workflow",
    roles: ["HOD", "Dean"],
    steps: [
      "The HOD creates or edits the department timetable, and the system checks for scheduling conflicts.",
      "The timetable is submitted to the Dean for approval.",
      "The Dean reviews the timetable and approves it or returns it for revision.",
      "If returned, the HOD revises and resubmits the timetable.",
      "Once approved, the HOD publishes the timetable and affected users are notified.",
    ],
  },
  {
    ref: "5.4",
    title: "Student Grievance Workflow (HOD Level)",
    roles: ["HOD", "Faculty"],
    steps: [
      "A grievance is received and logged under Student Grievances.",
      "The HOD reviews the grievance and assigns it to the relevant faculty member.",
      "The assigned faculty responds and records the outcome.",
      "The HOD reviews the resolution and closes the grievance, which is retained in the grievance history.",
    ],
  },
];

export const ACCESS_RULES: string[] = [
  "Dashboard content is rendered dynamically based on the logged-in user's role, department, and assigned subjects/classes; no user can view another user's records outside their scope of access.",
  "Student data visible to teaching staff is limited to subjects currently taught, in line with institutional data-privacy requirements.",
  "PhD guidance, research supervision, committee, recruitment, and promotion records are visible only to the assigned/supervising individual and to authorised reviewers (HOD, Dean, Principal, IQAC) as required for evaluation and audit.",
  "Access to staff attendance and personal records is restricted to authorised clerical administration personnel.",
  "Confidential departmental files and equipment/inventory records require elevated or assigned access permissions and are logged for audit purposes.",
  "All access events are logged for audit purposes and are subject to periodic review by IT/Admin in coordination with IQAC.",
];
