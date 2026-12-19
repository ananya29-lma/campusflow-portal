import { GraduationCap, Landmark } from "lucide-react";

import { deanModules } from "./dean";
import { principalModules } from "./principal";
import type { PortalModule, RoleConfig } from "./types";
import type { PortalRequest, RequestKind, Role } from "./workflow";

export const PORTAL_NAME = "College Management Portal";

export const ROLES: Record<Role, RoleConfig> = {
  principal: {
    id: "principal",
    title: "Principal",
    person: "Dr. Meera Krishnan",
    initials: "MK",
    icon: Landmark,
    tint: "bg-tile-blue",
    designation: "Principal",
    scope:
      "Monitoring and oversight across the institution. Records are view-only unless they sit under Approvals.",
    modules: principalModules,
  },
  dean: {
    id: "dean",
    title: "Dean",
    person: "Dr. Arvind Rao",
    initials: "AR",
    icon: GraduationCap,
    tint: "bg-tile-violet",
    designation: "Dean (Academics)",
    scope:
      "Monitoring, review and recommendation across departments. Records are read-only unless the module provides a recommendation action.",
    modules: deanModules,
  },
};

export function getRole(id: string): RoleConfig | undefined {
  return id === "principal" || id === "dean" ? ROLES[id] : undefined;
}

export function getModule(roleId: string, moduleId: string): PortalModule | undefined {
  return getRole(roleId)?.modules.find((m) => m.id === moduleId);
}

/** Where a role handles a kind of request, for links from the overview. */
export function requestHome(role: Role, kind: RequestKind): { module: string; tab: string } {
  if (role === "dean") {
    return { module: kind === "promotion" ? "promotions" : "recruitment", tab: "recommendation" };
  }
  return {
    module: "approvals",
    tab: kind === "recruitment" || kind === "promotion" ? "dean-recommendations" : kind,
  };
}

export const SEED_REQUESTS: PortalRequest[] = [
  {
    id: "TT-2031",
    kind: "timetable",
    title: "CSE even-semester timetable (Sem IV, VI)",
    submittedBy: "Dr. S. Raghavan, HOD CSE",
    department: "CSE",
    date: "16 Dec 2026",
    stage: "principal",
    status: "Pending",
    details: [
      ["Semesters", "IV and VI, sections A and B"],
      ["Working days", "Monday to Saturday, 9:00 – 16:30"],
      ["Conflict check", "No faculty or room clashes found"],
      ["Lab slots", "12 per week across 4 labs"],
    ],
    trail: [{ by: "HOD CSE", action: "Submitted for approval", remarks: "Lab slots balanced across both sections." }],
  },
  {
    id: "TT-2032",
    kind: "timetable",
    title: "ECE even-semester timetable (Sem IV)",
    submittedBy: "Dr. Lakshmi Iyer, HOD ECE",
    department: "ECE",
    date: "17 Dec 2026",
    stage: "principal",
    status: "Pending",
    details: [
      ["Semesters", "IV, sections A and B"],
      ["Working days", "Monday to Friday, 9:00 – 16:30"],
      ["Conflict check", "1 room clash resolved before submission"],
    ],
    trail: [{ by: "HOD ECE", action: "Submitted for approval", remarks: "" }],
  },
  {
    id: "LV-4410",
    kind: "leave",
    title: "Earned leave: Dr. Anil Deshpande",
    submittedBy: "Dr. Anil Deshpande, Faculty",
    department: "CSE",
    date: "15 Dec 2026",
    stage: "principal",
    status: "Pending",
    details: [
      ["Leave type", "Earned leave"],
      ["Dates", "21 Dec – 31 Dec 2026 (9 working days)"],
      ["Reason", "Family function out of station"],
      ["Leave balance", "Earned 18 days, casual 4 days"],
      ["Class arrangement", "Prof. Karthik Nair to cover Computer Networks"],
    ],
    trail: [{ by: "HOD CSE", action: "Forwarded", remarks: "Alternate arrangement confirmed." }],
  },
  {
    id: "LV-4413",
    kind: "leave",
    title: "Duty leave: Prof. Rohan Kulkarni",
    submittedBy: "Prof. Rohan Kulkarni, Faculty",
    department: "ECE",
    date: "17 Dec 2026",
    stage: "principal",
    status: "Pending",
    details: [
      ["Leave type", "On-duty leave"],
      ["Dates", "7 Jan – 9 Jan 2027 (3 days)"],
      ["Reason", "Presenting a paper at an international conference"],
      ["Leave balance", "On-duty 10 days, casual 6 days"],
    ],
    trail: [{ by: "HOD ECE", action: "Forwarded", remarks: "" }],
  },
  {
    id: "EV-0320",
    kind: "event",
    title: "Annual technical festival",
    submittedBy: "Student Activities, Admin",
    department: "Administration",
    date: "14 Dec 2026",
    stage: "principal",
    status: "Pending",
    details: [
      ["Proposal", "Two-day inter-college technical festival with 14 events"],
      ["Date", "12 – 13 Feb 2027"],
      ["Venue", "Main auditorium and Academic Block A"],
      ["Budget", "₹ 4,80,000 (sponsorship expected: ₹ 2,00,000)"],
    ],
    trail: [{ by: "Admin", action: "Submitted for approval", remarks: "" }],
  },
  {
    id: "BG-0915",
    kind: "budget",
    title: "Additional lab consumables, ME",
    submittedBy: "Ramesh Hegde, Accounts",
    department: "ME",
    date: "13 Dec 2026",
    stage: "principal",
    status: "Pending",
    details: [
      ["Amount", "₹ 3,25,000"],
      ["Purpose", "Consumables for Fluid Mechanics and Thermal labs, even semester"],
      ["Budget head", "Laboratory equipment (85% utilized)"],
      ["Requested by", "HOD ME through Accounts"],
    ],
    trail: [{ by: "Accounts", action: "Verified and submitted", remarks: "Within revised allocation if approved." }],
  },
  {
    id: "PR-0672",
    kind: "purchase",
    title: "30 desktop computers for CSE Lab 3",
    submittedBy: "CSE Department / Stores",
    department: "CSE",
    date: "12 Dec 2026",
    stage: "principal",
    status: "Pending",
    details: [
      ["Items", "30 desktop computers, 16 GB RAM, 512 GB SSD"],
      ["Estimated cost", "₹ 8,42,000 (lowest of 3 quotations)"],
      ["Justification", "Replacing systems purchased in 2018"],
    ],
    trail: [{ by: "Stores", action: "Quotations attached and submitted", remarks: "" }],
  },
  {
    id: "PR-0669",
    kind: "purchase",
    title: "Library reading-room furniture",
    submittedBy: "Central Library / Stores",
    department: "Library",
    date: "9 Dec 2026",
    stage: "principal",
    status: "Pending",
    details: [
      ["Items", "20 study tables, 80 chairs"],
      ["Estimated cost", "₹ 1,86,400"],
      ["Justification", "Reading-room extension on the second floor"],
    ],
    trail: [{ by: "Stores", action: "Submitted", remarks: "" }],
  },
  {
    id: "REC-118",
    kind: "recruitment",
    title: "2 Assistant Professors, CSE",
    submittedBy: "Dr. S. Raghavan, HOD CSE",
    department: "CSE",
    date: "10 Dec 2026",
    stage: "dean",
    status: "Pending",
    details: [
      ["Designation", "Assistant Professor"],
      ["Vacancies", "2"],
      ["Justification", "Student-to-faculty ratio is 22 : 1; M.Tech intake increased"],
      ["Shortlisted candidates", "Candidate A, Candidate B"],
      ["Supporting documents", "Workload statement, interview score sheets"],
    ],
    trail: [{ by: "HOD CSE", action: "Submitted to the Dean", remarks: "Both positions are sanctioned and vacant." }],
  },
  {
    id: "REC-119",
    kind: "recruitment",
    title: "1 Associate Professor, ECE",
    submittedBy: "Dr. Lakshmi Iyer, HOD ECE",
    department: "ECE",
    date: "12 Dec 2026",
    stage: "dean",
    status: "Pending",
    details: [
      ["Designation", "Associate Professor"],
      ["Vacancies", "1"],
      ["Justification", "Senior faculty needed to lead the VLSI lab"],
      ["Shortlisted candidates", "Candidate C"],
      ["Supporting documents", "Interview score sheet, publications list"],
    ],
    trail: [{ by: "HOD ECE", action: "Submitted to the Dean", remarks: "" }],
  },
  {
    id: "REC-115",
    kind: "recruitment",
    title: "1 Assistant Professor, ME",
    submittedBy: "Dr. Vikram Shetty, HOD ME",
    department: "ME",
    date: "2 Dec 2026",
    stage: "principal",
    status: "Pending",
    deanRecommendation: "Recommended approval",
    details: [
      ["Designation", "Assistant Professor"],
      ["Vacancies", "1"],
      ["Justification", "Retirement vacancy in Thermal Engineering"],
      ["Supporting documents", "Workload statement"],
    ],
    trail: [
      { by: "HOD ME", action: "Submitted to the Dean", remarks: "" },
      { by: "Dean", action: "Recommended approval", remarks: "Vacancy is sanctioned; workload supports the hire." },
    ],
  },
  {
    id: "PRM-052",
    kind: "promotion",
    title: "Prof. Karthik Nair: Associate Professor to Professor",
    submittedBy: "Dr. S. Raghavan, HOD CSE",
    department: "CSE",
    date: "11 Dec 2026",
    stage: "dean",
    status: "Pending",
    details: [
      ["Current designation", "Associate Professor"],
      ["Requested designation", "Professor"],
      ["Years of service", "9 years"],
      ["Appraisal score", "82 / 100"],
      ["Research", "14 papers, 1 funded project"],
      ["Supporting documents", "Service record, appraisal forms, publication list"],
    ],
    trail: [{ by: "HOD CSE", action: "Submitted to the Dean", remarks: "Meets service and research norms." }],
  },
  {
    id: "PRM-053",
    kind: "promotion",
    title: "Prof. Rohan Kulkarni: Assistant to Associate Professor",
    submittedBy: "Dr. Lakshmi Iyer, HOD ECE",
    department: "ECE",
    date: "14 Dec 2026",
    stage: "dean",
    status: "Pending",
    details: [
      ["Current designation", "Assistant Professor"],
      ["Requested designation", "Associate Professor"],
      ["Years of service", "5 years"],
      ["Appraisal score", "76 / 100"],
      ["Research", "6 papers; Ph.D. thesis submitted"],
      ["Supporting documents", "Service record, appraisal forms"],
    ],
    trail: [{ by: "HOD ECE", action: "Submitted to the Dean", remarks: "" }],
  },
];
