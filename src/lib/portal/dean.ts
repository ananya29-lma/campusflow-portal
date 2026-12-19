import { Award, ClipboardCheck, FileBarChart, FlaskConical, LineChart, UserPlus } from "lucide-react";

import type { PortalModule } from "./types";

// Sample records only: the SOP defines the menus and functions, not the data.
export const deanModules: PortalModule[] = [
  {
    id: "curriculum",
    ref: "4.1",
    title: "Curriculum Oversight",
    summary:
      "Monitor implementation and progress of the academic curriculum across departments, semesters and faculty.",
    icon: LineChart,
    subs: [
      {
        id: "syllabus-progress",
        title: "Syllabus Progress",
        description:
          "View percentage of syllabus completed by department, semester, and program; identify departments requiring attention.",
        blocks: [
          {
            type: "bars",
            title: "Syllabus completed by department",
            unit: "%",
            flagBelow: 65,
            items: [
              { label: "Computer Science & Engineering", value: 74 },
              { label: "Electronics & Communication", value: 69 },
              { label: "Mechanical", value: 58, note: "Requires attention" },
              { label: "Civil", value: 63, note: "Requires attention" },
              { label: "Management Studies", value: 81 },
            ],
          },
          {
            type: "table",
            title: "By programme and semester",
            columns: ["Department", "Programme", "Semester", "Completed", "Status"],
            kinds: { Completed: "progress", Status: "status" },
            rows: [
              ["CSE", "B.E.", "III", 78, "On track"],
              ["CSE", "B.E.", "V", 72, "On track"],
              ["CSE", "M.Tech", "I", 66, "On track"],
              ["ECE", "B.E.", "III", 70, "On track"],
              ["ME", "B.E.", "IV", 55, "Behind schedule"],
              ["CE", "B.E.", "III", 61, "Needs attention"],
              ["Management", "MBA", "II", 81, "On track"],
            ],
          },
        ],
      },
      {
        id: "subject-tracking",
        title: "Subject-wise Tracking",
        description:
          "View completion status of every subject, including topics/units covered, remaining portions, and faculty assigned.",
        blocks: [
          {
            type: "table",
            detail: true,
            columns: ["Subject", "Department", "Units covered", "Remaining portions", "Faculty assigned", "Completion"],
            kinds: { Completion: "progress" },
            rows: [
              ["Database Management Systems", "CSE", "4 of 5", "Unit 5: Transactions", "Dr. Priya Menon", 82],
              ["Operating Systems", "CSE", "3 of 5", "Units 4–5", "Prof. Karthik Nair", 64],
              ["Computer Networks", "CSE", "3 of 5", "Units 4–5", "Dr. Anil Deshpande", 58],
              ["Signals and Systems", "ECE", "4 of 5", "Unit 5: Z-transform", "Dr. Lakshmi Iyer", 77],
              ["Thermodynamics", "ME", "2 of 5", "Units 3–5", "Dr. Vikram Shetty", 46],
              ["Structural Analysis", "CE", "3 of 5", "Units 4–5", "Dr. Farah Khan", 61],
            ],
          },
        ],
      },
      {
        id: "faculty-progress",
        title: "Faculty Teaching Progress",
        description:
          "Monitor each faculty member's teaching progress and syllabus completion percentage to identify those needing support.",
        blocks: [
          {
            type: "table",
            columns: ["Faculty", "Department", "Subjects", "Syllabus completed", "Status"],
            kinds: { "Syllabus completed": "progress", Status: "status" },
            rows: [
              ["Dr. Priya Menon", "CSE", 2, 84, "On track"],
              ["Prof. Karthik Nair", "CSE", 1, 64, "On track"],
              ["Dr. Anil Deshpande", "CSE", 1, 58, "Needs support"],
              ["Prof. Rohan Kulkarni", "ECE", 2, 71, "On track"],
              ["Dr. Vikram Shetty", "ME", 1, 46, "Needs support"],
              ["Dr. Farah Khan", "CE", 1, 61, "On track"],
            ],
          },
        ],
      },
      {
        id: "delay-comparison",
        title: "Delay & Department Comparison",
        description:
          "Automatic highlighting of subjects/departments behind schedule; comparative charts across departments.",
        blocks: [
          {
            type: "bars",
            title: "Completion against the expected 70% for this week",
            unit: "%",
            flagBelow: 70,
            items: [
              { label: "Management Studies", value: 81 },
              { label: "Computer Science & Engineering", value: 74 },
              { label: "Electronics & Communication", value: 69, note: "1% behind" },
              { label: "Civil", value: 63, note: "7% behind" },
              { label: "Mechanical", value: 58, note: "12% behind" },
            ],
          },
          {
            type: "table",
            title: "Subjects behind schedule",
            columns: ["Subject", "Department", "Expected", "Actual", "Status"],
            kinds: { Status: "status" },
            rows: [
              ["Thermodynamics", "ME", "70%", "46%", "Behind schedule"],
              ["Computer Networks", "CSE", "70%", "58%", "Behind schedule"],
              ["Structural Analysis", "CE", "70%", "61%", "Behind schedule"],
            ],
          },
        ],
      },
      {
        id: "calendar-compliance",
        title: "Academic Calendar Compliance",
        description:
          "Compare syllabus progress against scheduled academic milestones; receive notification of deviations.",
        blocks: [
          {
            type: "table",
            columns: ["Milestone", "Scheduled", "Expected progress", "Actual progress", "Status"],
            kinds: { Status: "status" },
            rows: [
              ["First internal assessment", "5 Sep 2026", "30%", "32%", "On track"],
              ["Second internal assessment", "17 Oct 2026", "60%", "57%", "Minor deviation"],
              ["Syllabus completion", "21 Nov 2026", "100%", "68%", "Deviation"],
              ["Last working day", "28 Nov 2026", "Revision complete", "Not started", "Deviation"],
            ],
          },
          {
            type: "events",
            title: "Deviation notifications",
            items: [
              { date: "16 Dec 2026", title: "ME, Semester IV is 12% behind the syllabus completion milestone", tag: "Deviation" },
              { date: "14 Dec 2026", title: "CE, Semester III is 7% behind the syllabus completion milestone", tag: "Deviation" },
            ],
          },
        ],
      },
      {
        id: "remarks-reports",
        title: "Remarks & Progress Reports",
        description:
          "Record observations and instructions for HODs; generate department-wise, semester-wise, and faculty-wise reports exportable as PDF or Excel.",
        blocks: [
          {
            type: "form",
            title: "Record remarks for an HOD",
            fields: [
              { label: "HOD", kind: "select", options: ["HOD, CSE", "HOD, ECE", "HOD, ME", "HOD, CE", "HOD, Management"] },
              { label: "Observations and instructions", kind: "textarea" },
            ],
            submit: "Record remarks",
            done: "Remarks recorded and sent to {0}.",
          },
          {
            type: "form",
            title: "Generate a progress report",
            fields: [
              { label: "Report type", kind: "select", options: ["Department-wise", "Semester-wise", "Faculty-wise"] },
              { label: "Format", kind: "select", options: ["PDF", "Excel"] },
            ],
            submit: "Generate report",
            done: "{0} progress report generated.",
          },
        ],
      },
    ],
  },
  {
    id: "recruitment",
    ref: "4.2",
    title: "Faculty Recruitment",
    summary:
      "Review faculty recruitment requests submitted by HODs and provide a recommendation prior to the Principal's final approval.",
    icon: UserPlus,
    subs: [
      {
        id: "requests",
        title: "Recruitment Requests",
        description:
          "View faculty recruitment requests submitted by HODs, including department, designation, vacancies, and status.",
        blocks: [{ type: "requests", kinds: ["recruitment"], mode: "track" }],
      },
      {
        id: "vacancy-workload",
        title: "Vacancy & Workload Review",
        description:
          "View existing faculty strength, vacant positions, student-to-faculty ratio, and workload.",
        blocks: [
          {
            type: "table",
            columns: ["Department", "Sanctioned", "Existing strength", "Vacant", "Student : faculty", "Avg. workload", "Status"],
            kinds: { Status: "status" },
            rows: [
              ["CSE", 36, 32, 4, "22 : 1", "18 h / week", "Above norm"],
              ["ECE", 28, 26, 2, "18 : 1", "16 h / week", "Within norm"],
              ["ME", 26, 24, 2, "17 : 1", "15 h / week", "Within norm"],
              ["CE", 24, 23, 1, "16 : 1", "14 h / week", "Within norm"],
              ["Management", 14, 14, 0, "15 : 1", "14 h / week", "Within norm"],
            ],
          },
        ],
      },
      {
        id: "candidates",
        title: "Candidate Review",
        description:
          "View shortlisted candidate profiles, qualifications, experience, interview results, and supporting documents.",
        blocks: [
          {
            type: "table",
            detail: true,
            visible: 6,
            columns: ["Candidate", "Position", "Qualification", "Experience", "Interview result", "Status", "Supporting documents", "Panel remarks"],
            kinds: { Status: "status" },
            rows: [
              ["Candidate A", "Assistant Professor, CSE", "Ph.D. (Machine Learning)", "5 years", "86 / 100", "Shortlisted", "CV, degree certificates, 2 publications, experience letters", "Strong teaching demonstration; research aligned with the M.Tech programme."],
              ["Candidate B", "Assistant Professor, CSE", "M.Tech, Ph.D. pursuing", "3 years", "78 / 100", "Shortlisted", "CV, degree certificates, experience letter", "Good subject knowledge; limited research output so far."],
              ["Candidate C", "Associate Professor, ECE", "Ph.D. (VLSI Design)", "11 years", "82 / 100", "Shortlisted", "CV, degree certificates, 9 publications, 1 patent", "Industry experience of 4 years; suited to lead the VLSI lab."],
              ["Candidate D", "Assistant Professor, ME", "M.E. (Thermal)", "2 years", "64 / 100", "Waitlisted", "CV, degree certificates", "Needs more classroom experience."],
            ],
          },
        ],
      },
      {
        id: "recommendation",
        title: "Recommendation & Status Tracking",
        description:
          "Recommend approval or rejection with remarks, forwarded to the Principal for final decision; track status.",
        blocks: [{ type: "requests", kinds: ["recruitment"], mode: "act" }],
      },
      {
        id: "reports",
        title: "Recruitment Reports",
        description:
          "View department-wise vacancies, requests, approved positions, and completed hiring processes.",
        blocks: [
          {
            type: "table",
            columns: ["Department", "Vacancies", "Requests raised", "Approved positions", "Hiring completed"],
            rows: [
              ["CSE", 4, 3, 1, 1],
              ["ECE", 2, 1, 1, 0],
              ["ME", 2, 1, 0, 0],
              ["CE", 1, 0, 0, 0],
              ["Management", 0, 0, 0, 0],
            ],
          },
        ],
      },
    ],
  },
  {
    id: "quality",
    ref: "4.3",
    title: "Quality Assurance",
    summary:
      "Monitor and improve teaching quality, student outcomes and accreditation readiness across departments.",
    icon: ClipboardCheck,
    subs: [
      {
        id: "teaching-quality",
        title: "Teaching Quality",
        description:
          "View faculty performance, syllabus completion, and teaching-effectiveness data.",
        blocks: [
          {
            type: "table",
            columns: ["Faculty", "Department", "Performance", "Syllabus completion", "Teaching effectiveness"],
            kinds: { Performance: "status", "Syllabus completion": "progress", "Teaching effectiveness": "rating" },
            rows: [
              ["Dr. Priya Menon", "CSE", "Excellent", 84, 4.7],
              ["Prof. Karthik Nair", "CSE", "Good", 64, 4.2],
              ["Dr. Anil Deshpande", "CSE", "Needs attention", 58, 3.6],
              ["Prof. Rohan Kulkarni", "ECE", "Good", 71, 4.4],
              ["Dr. Vikram Shetty", "ME", "Good", 46, 4.1],
            ],
          },
        ],
      },
      {
        id: "student-feedback",
        title: "Student Feedback",
        description:
          "View feedback, ratings, and comments submitted by students for each faculty member and subject.",
        blocks: [
          {
            type: "table",
            detail: true,
            columns: ["Faculty", "Subject", "Responses", "Rating", "Comment"],
            kinds: { Rating: "rating" },
            rows: [
              ["Dr. Priya Menon", "Database Management Systems", 112, 4.7, "Explains concepts with clear real-world examples."],
              ["Prof. Karthik Nair", "Operating Systems", 108, 4.2, "Lab sessions are well organised; lectures move fast."],
              ["Dr. Anil Deshpande", "Computer Networks", 96, 3.6, "More problem-solving sessions would help."],
              ["Prof. Rohan Kulkarni", "Analog Circuits", 88, 4.4, "Very approachable for doubts after class."],
            ],
          },
        ],
      },
      {
        id: "results",
        title: "Result Analysis",
        description:
          "View department-wise, semester-wise, and subject-wise results including pass percentages and performance trends.",
        blocks: [
          {
            type: "bars",
            title: "Pass percentage by department (last semester)",
            unit: "%",
            flagBelow: 75,
            items: [
              { label: "Management Studies", value: 94 },
              { label: "Computer Science & Engineering", value: 91 },
              { label: "Electronics & Communication", value: 86 },
              { label: "Civil", value: 79 },
              { label: "Mechanical", value: 72, note: "Down 4% from last year" },
            ],
          },
          {
            type: "table",
            title: "Subject-wise results",
            columns: ["Subject", "Department", "Semester", "Appeared", "Pass %", "Trend"],
            kinds: { Trend: "status" },
            rows: [
              ["Data Structures", "CSE", "IV", 176, "93%", "Improving"],
              ["Digital Electronics", "ECE", "IV", 114, "88%", "Stable"],
              ["Fluid Mechanics", "ME", "IV", 98, "68%", "Declining"],
              ["Surveying", "CE", "IV", 92, "81%", "Stable"],
            ],
          },
        ],
      },
      {
        id: "accreditation",
        title: "Accreditation Readiness (NAAC/NBA)",
        description:
          "Track accreditation documents, compliance status, quality metrics, and readiness for audits.",
        stats: [
          { label: "Documents ready", value: "142 / 180" },
          { label: "Overall readiness", value: "76%", tone: "info" },
          { label: "Open compliance gaps", value: "9", tone: "warning" },
        ],
        blocks: [
          {
            type: "table",
            columns: ["Department", "Programme", "Documents", "Readiness", "Compliance"],
            kinds: { Readiness: "progress", Compliance: "status" },
            rows: [
              ["CSE", "NBA, B.E.", "38 of 42", 90, "Compliant"],
              ["ECE", "NBA, B.E.", "33 of 42", 79, "Minor gaps"],
              ["ME", "NBA, B.E.", "27 of 42", 64, "Gaps open"],
              ["Institution", "NAAC", "44 of 54", 81, "Minor gaps"],
            ],
          },
        ],
      },
    ],
  },
  {
    id: "promotions",
    ref: "4.4",
    title: "Promotion Recommendations",
    summary:
      "Review faculty promotion requests submitted by HODs and record a recommendation prior to the Principal's final decision.",
    icon: Award,
    subs: [
      {
        id: "requests",
        title: "Promotion Requests",
        description:
          "View promotion requests submitted by HODs, including faculty name, current/requested designation, and status.",
        blocks: [{ type: "requests", kinds: ["promotion"], mode: "track" }],
      },
      {
        id: "performance-review",
        title: "Faculty Performance Review",
        description:
          "View teaching performance, student feedback, research publications, and appraisal scores.",
        blocks: [
          {
            type: "table",
            columns: ["Faculty", "Teaching performance", "Student feedback", "Publications", "Appraisal score"],
            kinds: { "Teaching performance": "status", "Student feedback": "rating" },
            rows: [
              ["Prof. Karthik Nair", "Good", 4.2, 14, "82 / 100"],
              ["Prof. Rohan Kulkarni", "Good", 4.4, 6, "76 / 100"],
              ["Dr. Anil Deshpande", "Needs attention", 3.6, 9, "68 / 100"],
            ],
          },
        ],
      },
      {
        id: "eligibility",
        title: "Eligibility Verification",
        description:
          "Check years of service, qualifications, certifications, research contributions, and appraisal records.",
        blocks: [
          {
            type: "table",
            detail: true,
            columns: ["Faculty", "Years of service", "Qualification", "Certifications", "Research contributions", "Appraisal records", "Eligibility"],
            kinds: { Eligibility: "status" },
            rows: [
              ["Prof. Karthik Nair", "9 years", "Ph.D.", "2 FDPs, NPTEL mentor", "14 papers, 1 funded project", "Last 3 years: Good", "Eligible"],
              ["Prof. Rohan Kulkarni", "5 years", "Ph.D. submitted", "3 FDPs", "6 papers", "Last 3 years: Good", "Pending verification"],
              ["Dr. Anil Deshpande", "4 years", "Ph.D.", "1 FDP", "9 papers", "Last year: Needs attention", "Not eligible"],
            ],
          },
        ],
      },
      {
        id: "recommendation",
        title: "Recommendation",
        description:
          "Record approval, rejection, or further review with remarks; forwarded to the Principal for final decision.",
        blocks: [{ type: "requests", kinds: ["promotion"], mode: "act" }],
      },
    ],
  },
  {
    id: "research",
    ref: "4.5",
    title: "Research Management",
    summary:
      "Monitor faculty research publications and funded research project activity across departments.",
    icon: FlaskConical,
    subs: [
      {
        id: "publications",
        title: "Publications",
        description:
          "View faculty publications — journal papers, conference papers, and book chapters — with department-wise statistics.",
        stats: [
          { label: "Journal papers", value: "86" },
          { label: "Conference papers", value: "124" },
          { label: "Book chapters", value: "19" },
        ],
        blocks: [
          {
            type: "bars",
            title: "Publications by department (2026)",
            max: 90,
            items: [
              { label: "Computer Science & Engineering", value: 84 },
              { label: "Electronics & Communication", value: 61 },
              { label: "Mechanical", value: 38 },
              { label: "Civil", value: 27 },
              { label: "Management Studies", value: 19 },
            ],
          },
          {
            type: "table",
            detail: true,
            columns: ["Title", "Faculty", "Department", "Type", "Published in", "Year"],
            rows: [
              ["Graph neural networks for timetable optimisation", "Dr. Priya Menon", "CSE", "Journal paper", "Peer-reviewed journal", 2026],
              ["Low-power VLSI adders for edge devices", "Prof. Rohan Kulkarni", "ECE", "Conference paper", "International conference", 2026],
              ["Heat transfer in nano-fluid exchangers", "Dr. Vikram Shetty", "ME", "Journal paper", "Peer-reviewed journal", 2026],
              ["Sustainable concrete with fly ash", "Dr. Farah Khan", "CE", "Book chapter", "Edited volume", 2025],
            ],
          },
        ],
      },
      {
        id: "funded-projects",
        title: "Funded Research Projects",
        description:
          "View ongoing and completed funded projects, including title, investigator, funding agency, and status.",
        blocks: [
          {
            type: "table",
            detail: true,
            columns: ["Title", "Principal investigator", "Funding agency", "Amount", "Status"],
            kinds: { Status: "status" },
            rows: [
              ["AI-assisted crop disease detection", "Dr. Priya Menon", "DST", "₹ 38,00,000", "Ongoing"],
              ["Indigenous RISC-V teaching kit", "Dr. Lakshmi Iyer", "AICTE", "₹ 22,50,000", "Ongoing"],
              ["Solar-assisted cold storage", "Dr. Vikram Shetty", "State Council for Science & Technology", "₹ 14,00,000", "Completed"],
              ["Rainwater harvesting models for campuses", "Dr. Farah Khan", "UGC", "₹ 9,60,000", "Completed"],
            ],
          },
        ],
      },
    ],
  },
  {
    id: "reports",
    ref: "4.6",
    title: "Reports",
    summary: "Provide consolidated reporting and maintain direct-report visibility over HODs.",
    icon: FileBarChart,
    subs: [
      {
        id: "department-reports",
        title: "Department Reports & Analytics",
        description:
          "Consolidated reports covering curriculum, recruitment, quality, promotions, and research, submitted to the Principal.",
        blocks: [
          {
            type: "table",
            columns: ["Report", "Covers", "Period", "Status"],
            kinds: { Status: "status" },
            actions: [
              { label: "Submit to Principal", when: ["Draft"], setStatus: "Submitted", toast: "{0} submitted to the Principal.", notify: "principal" },
            ],
            rows: [
              ["Curriculum progress report", "Curriculum", "December 2026", "Draft"],
              ["Recruitment status report", "Recruitment", "Q3 2026–27", "Draft"],
              ["Quality assurance report", "Quality", "Odd semester 2026", "Submitted"],
              ["Promotion recommendations summary", "Promotions", "2026", "Draft"],
              ["Research activity report", "Research", "2026", "Submitted"],
            ],
          },
        ],
      },
      {
        id: "hod-management",
        title: "HOD Management",
        description:
          "View the list of HODs as direct reports; issue remarks and instructions directly to the concerned HOD.",
        blocks: [
          {
            type: "table",
            title: "Direct reports",
            columns: ["HOD", "Department", "Faculty", "Syllabus completed", "Open requests"],
            kinds: { "Syllabus completed": "progress" },
            rows: [
              ["Dr. S. Raghavan", "CSE", 32, 74, 3],
              ["Dr. Lakshmi Iyer", "ECE", 26, 69, 2],
              ["Dr. Vikram Shetty", "ME", 24, 58, 1],
              ["Dr. Farah Khan", "CE", 23, 63, 0],
              ["Dr. Nandini Joshi", "Management", 14, 81, 0],
            ],
          },
          {
            type: "form",
            title: "Issue remarks or instructions",
            fields: [
              { label: "HOD", kind: "select", options: ["Dr. S. Raghavan (CSE)", "Dr. Lakshmi Iyer (ECE)", "Dr. Vikram Shetty (ME)", "Dr. Farah Khan (CE)", "Dr. Nandini Joshi (Management)"] },
              { label: "Remarks or instructions", kind: "textarea" },
            ],
            submit: "Send to HOD",
            done: "Instructions sent to {0}.",
          },
        ],
      },
    ],
  },
];
