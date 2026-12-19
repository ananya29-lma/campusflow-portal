import {
  BookOpen,
  Building2,
  CheckCircle2,
  Gavel,
  Globe2,
  Users,
  UsersRound,
} from "lucide-react";

import type { PortalModule } from "./types";

// Sample records only: the SOP defines the menus and functions, not the data.
export const principalModules: PortalModule[] = [
  {
    id: "academics",
    ref: "3.1",
    title: "Academic Management",
    summary: "Monitor implementation and progress of the academic curriculum across departments.",
    icon: BookOpen,
    subs: [
      {
        id: "curriculum-overview",
        title: "Curriculum Overview",
        description:
          "View courses and subjects offered; check curriculum completion percentage; monitor syllabus coverage and pending topics.",
        stats: [
          { label: "Courses offered", value: "14" },
          { label: "Subjects this semester", value: "186" },
          { label: "Curriculum completed", value: "68%", tone: "info" },
          { label: "Pending topics", value: "212", tone: "warning" },
        ],
        blocks: [
          {
            type: "table",
            title: "Courses and syllabus coverage",
            columns: ["Course", "Department", "Subjects", "Completion", "Pending topics", "Status"],
            kinds: { Completion: "progress", Status: "status" },
            rows: [
              ["B.E. Computer Science", "CSE", 42, 74, 31, "On track"],
              ["B.E. Electronics & Communication", "ECE", 40, 69, 38, "On track"],
              ["B.E. Mechanical", "ME", 38, 58, 52, "Behind schedule"],
              ["B.E. Civil", "CE", 36, 63, 44, "Needs attention"],
              ["MBA", "Management", 18, 81, 12, "On track"],
              ["M.Tech Data Science", "CSE", 12, 66, 35, "Needs attention"],
            ],
          },
        ],
      },
      {
        id: "subject-allocation",
        title: "Subject Allocation",
        description: "Review which faculty members are assigned to which subjects.",
        blocks: [
          {
            type: "table",
            columns: ["Code", "Subject", "Semester", "Department", "Faculty assigned", "Hours / week"],
            rows: [
              ["CS501", "Database Management Systems", "V", "CSE", "Dr. Priya Menon", 4],
              ["CS503", "Operating Systems", "V", "CSE", "Prof. Karthik Nair", 4],
              ["CS505", "Computer Networks", "V", "CSE", "Dr. Anil Deshpande", 3],
              ["EC301", "Signals and Systems", "III", "ECE", "Dr. Lakshmi Iyer", 4],
              ["EC305", "Analog Circuits", "III", "ECE", "Prof. Rohan Kulkarni", 4],
              ["ME401", "Thermodynamics", "IV", "ME", "Dr. Vikram Shetty", 4],
              ["CE303", "Structural Analysis", "III", "CE", "Dr. Farah Khan", 4],
              ["MB201", "Financial Management", "II", "Management", "Dr. Nandini Joshi", 3],
            ],
          },
        ],
      },
      {
        id: "academic-calendar",
        title: "Academic Calendar",
        description:
          "Monitor the academic schedule for the year, including semester start/end dates and holidays.",
        stats: [
          { label: "Odd semester", value: "20 Jul – 28 Nov" },
          { label: "Even semester", value: "4 Jan – 15 May" },
          { label: "Holidays this year", value: "23" },
          { label: "Working days left", value: "92", tone: "info" },
        ],
        blocks: [
          {
            type: "events",
            title: "Academic year 2026–27",
            items: [
              { date: "28 Nov 2026", title: "Odd semester last working day", tag: "Semester" },
              { date: "1 – 19 Dec 2026", title: "End-semester examinations", tag: "Exams" },
              { date: "25 Dec 2026", title: "Christmas", tag: "Holiday" },
              { date: "4 Jan 2027", title: "Even semester begins", tag: "Semester" },
              { date: "14 Jan 2027", title: "Makara Sankranti", tag: "Holiday" },
              { date: "26 Jan 2027", title: "Republic Day", tag: "Holiday" },
              { date: "22 – 27 Feb 2027", title: "First internal assessment", tag: "Exams" },
              { date: "15 May 2027", title: "Even semester last working day", tag: "Semester" },
            ],
          },
        ],
      },
      {
        id: "timetable-approval",
        title: "Timetable Approval",
        description: "Review and act on timetables submitted for approval.",
        blocks: [{ type: "requests", kinds: ["timetable"], mode: "act" }],
      },
    ],
  },
  {
    id: "faculty",
    ref: "3.2",
    title: "Faculty Management",
    summary: "Monitor teaching and non-teaching staff, performance and workload distribution.",
    icon: Users,
    subs: [
      {
        id: "teaching-staff",
        title: "Teaching Staff",
        description:
          "View all teaching faculty records: Faculty ID, name, department, designation, subjects, classes, status, and contact details.",
        note: "Double-click a faculty name to see their full details. This is a view-only record: the Principal cannot edit or delete it.",
        stats: [
          { label: "Teaching faculty", value: "148" },
          { label: "Professors", value: "22" },
          { label: "On leave today", value: "6", tone: "warning" },
          { label: "Vacant positions", value: "9", tone: "danger" },
        ],
        blocks: [
          {
            type: "table",
            detail: true,
            visible: 5,
            columns: ["Faculty ID", "Name", "Department", "Designation", "Status", "Subjects", "Classes", "Email", "Phone"],
            kinds: { Status: "status" },
            rows: [
              ["FAC-1021", "Dr. Priya Menon", "CSE", "Professor", "Active", "DBMS, Data Mining", "V-A, V-B, VII-A", "priya.menon@college.example", "00000 00000"],
              ["FAC-1034", "Prof. Karthik Nair", "CSE", "Associate Professor", "Active", "Operating Systems", "V-A, V-B", "karthik.nair@college.example", "00000 00000"],
              ["FAC-1050", "Dr. Anil Deshpande", "CSE", "Assistant Professor", "On leave", "Computer Networks", "V-A", "anil.deshpande@college.example", "00000 00000"],
              ["FAC-2008", "Dr. Lakshmi Iyer", "ECE", "Professor & HOD", "Active", "Signals and Systems", "III-A", "lakshmi.iyer@college.example", "00000 00000"],
              ["FAC-2019", "Prof. Rohan Kulkarni", "ECE", "Assistant Professor", "Active", "Analog Circuits, VLSI Lab", "III-A, III-B", "rohan.kulkarni@college.example", "00000 00000"],
              ["FAC-3004", "Dr. Vikram Shetty", "ME", "Professor & HOD", "Active", "Thermodynamics", "IV-A", "vikram.shetty@college.example", "00000 00000"],
              ["FAC-4011", "Dr. Farah Khan", "CE", "Professor & HOD", "Active", "Structural Analysis", "III-A", "farah.khan@college.example", "00000 00000"],
              ["FAC-5002", "Dr. Nandini Joshi", "Management", "Professor & HOD", "Active", "Financial Management", "MBA II", "nandini.joshi@college.example", "00000 00000"],
            ],
          },
        ],
      },
      {
        id: "non-teaching-staff",
        title: "Non-Teaching Staff",
        description:
          "View office staff, librarians, lab assistants, accountants, and security staff.",
        blocks: [
          {
            type: "table",
            columns: ["Staff ID", "Name", "Category", "Section", "Shift", "Status"],
            kinds: { Status: "status" },
            rows: [
              ["NTS-014", "Suresh Babu", "Office staff", "Office Superintendent", "General", "Active"],
              ["NTS-022", "Kavitha R", "Librarian", "Central Library", "General", "Active"],
              ["NTS-031", "Manoj Pillai", "Lab assistant", "CSE Labs", "General", "Active"],
              ["NTS-038", "Deepa Gowda", "Lab assistant", "ECE Labs", "General", "On leave"],
              ["NTS-045", "Ramesh Hegde", "Accountant", "Accounts Office", "General", "Active"],
              ["NTS-052", "Imran Sheikh", "Security staff", "Main Gate", "Night", "Active"],
            ],
          },
        ],
      },
      {
        id: "faculty-performance",
        title: "Faculty Performance",
        description:
          "Monitor teaching quality via attendance percentage, student feedback score, pending work, and performance rating.",
        blocks: [
          {
            type: "table",
            columns: ["Faculty", "Department", "Attendance", "Feedback score", "Pending work", "Rating"],
            kinds: { Attendance: "progress", "Feedback score": "rating", Rating: "status" },
            rows: [
              ["Dr. Priya Menon", "CSE", 97, 4.7, "None", "Excellent"],
              ["Prof. Karthik Nair", "CSE", 93, 4.2, "1 lab record", "Good"],
              ["Dr. Anil Deshpande", "CSE", 84, 3.6, "2 unit tests to evaluate", "Needs attention"],
              ["Prof. Rohan Kulkarni", "ECE", 95, 4.4, "None", "Good"],
              ["Dr. Vikram Shetty", "ME", 91, 4.1, "Syllabus unit 4", "Good"],
              ["Dr. Farah Khan", "CE", 96, 4.6, "None", "Excellent"],
            ],
          },
        ],
      },
      {
        id: "workload",
        title: "Workload",
        description:
          "Check equitable distribution of work: subjects assigned, classes handled, teaching/lab hours, and additional responsibilities.",
        blocks: [
          {
            type: "bars",
            title: "Weekly teaching + lab hours",
            unit: " h",
            max: 24,
            items: [
              { label: "Dr. Priya Menon", value: 14 },
              { label: "Prof. Karthik Nair", value: 18 },
              { label: "Dr. Anil Deshpande", value: 12 },
              { label: "Prof. Rohan Kulkarni", value: 22, note: "Above norm" },
              { label: "Dr. Vikram Shetty", value: 10 },
              { label: "Dr. Farah Khan", value: 11 },
            ],
          },
          {
            type: "table",
            columns: ["Faculty", "Subjects", "Classes", "Teaching hours", "Lab hours", "Additional responsibilities"],
            rows: [
              ["Dr. Priya Menon", 2, 3, 10, 4, "IQAC coordinator"],
              ["Prof. Karthik Nair", 1, 2, 12, 6, "Placement cell"],
              ["Dr. Anil Deshpande", 1, 1, 8, 4, "NSS officer"],
              ["Prof. Rohan Kulkarni", 2, 2, 12, 10, "Lab in-charge"],
              ["Dr. Vikram Shetty", 1, 1, 6, 4, "HOD, Admission Committee"],
              ["Dr. Farah Khan", 1, 1, 7, 4, "HOD, Grievance Committee"],
            ],
          },
        ],
      },
    ],
  },
  {
    id: "discipline",
    ref: "3.3",
    title: "Discipline & Conduct",
    summary:
      "Maintain discipline, professional conduct and institutional rules among students and staff.",
    icon: Gavel,
    subs: [
      {
        id: "complaints",
        title: "Disciplinary Complaints",
        description: "Receive student and staff disciplinary complaints.",
        stats: [
          { label: "Received this month", value: "11" },
          { label: "From students", value: "7" },
          { label: "From staff", value: "4" },
          { label: "Awaiting review", value: "3", tone: "warning" },
        ],
        blocks: [
          {
            type: "table",
            detail: true,
            columns: ["Complaint", "Received", "Raised by", "Against", "Category", "Status"],
            kinds: { Status: "status" },
            rows: [
              ["DC-0418", "14 Dec 2026", "Student, CSE V-A", "Student, CSE V-B", "Ragging", "Under investigation"],
              ["DC-0417", "12 Dec 2026", "Lab assistant, ECE", "Student, ECE III-A", "Property damage", "Pending"],
              ["DC-0415", "9 Dec 2026", "Faculty, ME", "Staff, Accounts", "Professional conduct", "Pending"],
              ["DC-0411", "2 Dec 2026", "Student, MBA II", "Student, MBA II", "Exam malpractice", "Resolved"],
            ],
          },
        ],
      },
      {
        id: "incidents",
        title: "Incident Reports",
        description: "View misconduct reports, incident details and supporting evidence.",
        blocks: [
          {
            type: "table",
            detail: true,
            visible: 5,
            columns: ["Incident", "Date", "Location", "Type", "Evidence", "Persons involved", "Reported by", "Summary"],
            rows: [
              ["INC-207", "13 Dec 2026", "Boys' Hostel, Block B", "Ragging", "2 statements, CCTV clip", "3 students", "Hostel warden", "Senior students alleged to have forced first-year students to run errands after hours."],
              ["INC-206", "11 Dec 2026", "ECE Lab 2", "Property damage", "Photos, lab register", "1 student", "Lab assistant", "Oscilloscope probe set damaged during an unsupervised session."],
              ["INC-203", "1 Dec 2026", "Exam Hall 4", "Exam malpractice", "Invigilator report, seized notes", "1 student", "Chief invigilator", "Handwritten notes found during the internal assessment."],
            ],
          },
        ],
      },
      {
        id: "investigation",
        title: "Investigation",
        description: "Review findings submitted by the concerned disciplinary committee.",
        blocks: [
          {
            type: "table",
            detail: true,
            columns: ["Case", "Committee", "Submitted on", "Findings", "Status"],
            kinds: { Status: "status" },
            rows: [
              ["DC-0418", "Anti-Ragging Committee", "Awaited", "Statements recorded from 5 students; report due 20 Dec", "In progress"],
              ["DC-0411", "Examination Discipline Committee", "5 Dec 2026", "Malpractice established; recommends cancelling the paper", "Submitted"],
              ["DC-0404", "Staff Conduct Committee", "28 Nov 2026", "Allegation not substantiated; recommends closure with counselling", "Submitted"],
            ],
          },
        ],
      },
      {
        id: "decisions",
        title: "Disciplinary Decisions",
        description: "Approve or issue disciplinary decisions within delegated authority.",
        blocks: [
          {
            type: "table",
            columns: ["Case", "Proposed decision", "Proposed by", "Status"],
            kinds: { Status: "status" },
            actions: [
              { label: "Approve decision", when: ["Pending"], setStatus: "Approved", toast: "Decision for {0} approved and issued." },
              { label: "Return", when: ["Pending"], setStatus: "Returned to committee", toast: "{0} returned to the committee." },
            ],
            rows: [
              ["DC-0411", "Cancel the internal assessment paper; written warning", "Examination Discipline Committee", "Pending"],
              ["DC-0404", "Close the case; counselling session for both parties", "Staff Conduct Committee", "Pending"],
              ["DC-0398", "Fine of ₹2,000 and recovery of repair cost", "Hostel Committee", "Approved"],
            ],
          },
        ],
      },
      {
        id: "action-tracking",
        title: "Action Tracking",
        description: "Monitor implementation of disciplinary decisions.",
        blocks: [
          {
            type: "table",
            columns: ["Case", "Decision", "Responsible", "Due", "Progress", "Status"],
            kinds: { Progress: "progress", Status: "status" },
            rows: [
              ["DC-0398", "Fine and recovery of repair cost", "Accounts Office", "20 Dec 2026", 50, "In progress"],
              ["DC-0391", "Two-week suspension from hostel", "Hostel warden", "10 Dec 2026", 100, "Completed"],
              ["DC-0387", "Written apology and counselling", "Student Counsellor", "5 Dec 2026", 30, "Overdue"],
            ],
          },
        ],
      },
      {
        id: "case-history",
        title: "Case History",
        description: "Maintain records of resolved and pending disciplinary cases.",
        stats: [
          { label: "Cases this year", value: "46" },
          { label: "Resolved", value: "39", tone: "success" },
          { label: "Pending", value: "7", tone: "warning" },
        ],
        blocks: [
          {
            type: "table",
            detail: true,
            columns: ["Case", "Opened", "Category", "Outcome", "Closed", "Status"],
            kinds: { Status: "status" },
            rows: [
              ["DC-0418", "14 Dec 2026", "Ragging", "—", "—", "Pending"],
              ["DC-0411", "2 Dec 2026", "Exam malpractice", "Decision awaited", "—", "Pending"],
              ["DC-0398", "18 Nov 2026", "Property damage", "Fine and recovery", "30 Nov 2026", "Resolved"],
              ["DC-0391", "10 Nov 2026", "Hostel indiscipline", "Suspension from hostel", "24 Nov 2026", "Resolved"],
              ["DC-0380", "29 Oct 2026", "Attendance fraud", "Written warning", "6 Nov 2026", "Resolved"],
            ],
          },
        ],
      },
    ],
  },
  {
    id: "approvals",
    ref: "3.4",
    title: "Approvals",
    summary:
      "Review requests submitted by HODs, Admin, Faculty and Accounts, and approve, reject or send back for revision.",
    icon: CheckCircle2,
    subs: [
      {
        id: "timetable",
        title: "Timetable Approval",
        description: "Submitted by HOD. View timetable, approve/reject, and add remarks.",
        blocks: [{ type: "requests", kinds: ["timetable"], mode: "act" }],
      },
      {
        id: "leave",
        title: "Leave Approval",
        description: "View leave details and leave balance; approve/reject; add comments.",
        blocks: [{ type: "requests", kinds: ["leave"], mode: "act" }],
      },
      {
        id: "event",
        title: "Event Approval",
        description:
          "View event proposal, date, venue, and budget; approve/reject; request changes.",
        blocks: [{ type: "requests", kinds: ["event"], mode: "act" }],
      },
      {
        id: "budget",
        title: "Budget Approval",
        description:
          "Submitted by Accountants/HODs. View budget request, check amount and purpose, approve/reject, add remarks.",
        blocks: [{ type: "requests", kinds: ["budget"], mode: "act" }],
      },
      {
        id: "purchase",
        title: "Purchase Approval",
        description:
          "Submitted by departments/store. View purchase request, check items and cost, approve/reject, add remarks.",
        blocks: [{ type: "requests", kinds: ["purchase"], mode: "act" }],
      },
      {
        id: "dean-recommendations",
        title: "Dean Recommendations",
        description:
          "Recruitment and promotion requests reviewed by the Dean and forwarded with a recommendation for the Principal's final decision (SOP 5.2).",
        blocks: [{ type: "requests", kinds: ["recruitment", "promotion"], mode: "act" }],
      },
    ],
  },
  {
    id: "budget",
    ref: "3.5",
    title: "Budget and Resources",
    summary: "Manage institutional budgets, infrastructure, procurement and resource allocation.",
    icon: Building2,
    subs: [
      {
        id: "overview",
        title: "Budget Overview",
        description: "View total allocated budget, utilized amount and available balance.",
        stats: [
          { label: "Total allocated", value: "₹ 18.40 Cr" },
          { label: "Utilized", value: "₹ 11.96 Cr", hint: "65% of allocation", tone: "info" },
          { label: "Available balance", value: "₹ 6.44 Cr", tone: "success" },
        ],
        blocks: [
          {
            type: "bars",
            title: "Budget utilized by department",
            unit: "%",
            items: [
              { label: "Computer Science & Engineering", value: 72 },
              { label: "Electronics & Communication", value: 64 },
              { label: "Mechanical", value: 81, note: "Nearing limit" },
              { label: "Civil", value: 55 },
              { label: "Management Studies", value: 48 },
              { label: "Administration", value: 69 },
            ],
          },
        ],
      },
      {
        id: "requests",
        title: "Budget Requests",
        description: "Receive budget requirements from Deans and administrative departments.",
        blocks: [
          {
            type: "table",
            detail: true,
            columns: ["Request", "From", "Purpose", "Amount", "Received", "Status"],
            kinds: { Status: "status" },
            rows: [
              ["BR-112", "Dean (Academics)", "Faculty development programmes, even semester", "₹ 6,50,000", "15 Dec 2026", "Under review"],
              ["BR-111", "Dean (Research)", "Seed grants for early-career faculty", "₹ 12,00,000", "11 Dec 2026", "Under review"],
              ["BR-109", "Administration", "Campus Wi-Fi upgrade", "₹ 18,40,000", "4 Dec 2026", "Approved"],
              ["BR-106", "Library", "Journal subscriptions 2027", "₹ 9,75,000", "27 Nov 2026", "Approved"],
            ],
          },
        ],
      },
      {
        id: "expenses",
        title: "Expense Monitoring",
        description: "Monitor institutional expenditure and budget utilization.",
        blocks: [
          {
            type: "table",
            columns: ["Budget head", "Allocated", "Spent", "Utilization", "Status"],
            kinds: { Utilization: "progress", Status: "status" },
            rows: [
              ["Salaries", "₹ 9.20 Cr", "₹ 6.13 Cr", 67, "On track"],
              ["Laboratory equipment", "₹ 2.60 Cr", "₹ 2.21 Cr", 85, "Nearing limit"],
              ["Infrastructure and maintenance", "₹ 3.10 Cr", "₹ 1.74 Cr", 56, "On track"],
              ["Library and e-resources", "₹ 0.85 Cr", "₹ 0.52 Cr", 61, "On track"],
              ["Student activities and events", "₹ 0.65 Cr", "₹ 0.61 Cr", 94, "Over-utilized"],
              ["Research and development", "₹ 2.00 Cr", "₹ 0.75 Cr", 38, "Under-utilized"],
            ],
          },
        ],
      },
      {
        id: "procurement",
        title: "Procurement Approval",
        description: "Review purchase requests, quotations and procurement requirements.",
        blocks: [
          { type: "requests", title: "Purchase requests", kinds: ["purchase"], mode: "act" },
          {
            type: "table",
            title: "Quotations received",
            columns: ["Request", "Vendor", "Quoted amount", "Delivery", "Status"],
            kinds: { Status: "status" },
            rows: [
              ["PR-0672", "Vendor A", "₹ 8,42,000", "3 weeks", "Lowest quote"],
              ["PR-0672", "Vendor B", "₹ 8,95,500", "2 weeks", "Received"],
              ["PR-0672", "Vendor C", "₹ 9,10,000", "4 weeks", "Received"],
              ["PR-0669", "Vendor D", "₹ 1,86,400", "1 week", "Lowest quote"],
            ],
          },
        ],
      },
      {
        id: "infrastructure",
        title: "Infrastructure Management",
        description: "Monitor classrooms, laboratories, buildings and maintenance requirements.",
        stats: [
          { label: "Classrooms", value: "64" },
          { label: "Laboratories", value: "38" },
          { label: "Buildings", value: "9" },
          { label: "Open maintenance requests", value: "14", tone: "warning" },
        ],
        blocks: [
          {
            type: "table",
            columns: ["Facility", "Type", "Block", "Condition", "Maintenance required", "Status"],
            kinds: { Status: "status" },
            rows: [
              ["Room 204", "Classroom", "Academic Block A", "Good", "Projector lamp replacement", "Scheduled"],
              ["CSE Lab 3", "Laboratory", "Academic Block B", "Fair", "12 systems need RAM upgrade", "Pending"],
              ["Fluid Mechanics Lab", "Laboratory", "Workshop Block", "Poor", "Pump test rig overhaul", "Pending"],
              ["Seminar Hall 1", "Hall", "Main Building", "Good", "None", "Completed"],
              ["Girls' Hostel", "Building", "Hostel Zone", "Fair", "Terrace waterproofing", "In progress"],
            ],
          },
        ],
      },
      {
        id: "assets",
        title: "Asset Management",
        description: "View institutional assets, allocation and maintenance records.",
        blocks: [
          {
            type: "table",
            detail: true,
            columns: ["Asset tag", "Asset", "Allocated to", "Purchased", "Last maintenance", "Status"],
            kinds: { Status: "status" },
            rows: [
              ["AST-CS-0142", "Desktop computers (60)", "CSE Lab 1", "Jun 2024", "Aug 2026", "Active"],
              ["AST-EC-0061", "Digital storage oscilloscopes (12)", "ECE Lab 2", "Jan 2023", "Oct 2026", "Active"],
              ["AST-ME-0033", "CNC lathe", "Workshop", "Mar 2021", "May 2026", "Maintenance due"],
              ["AST-AD-0017", "Diesel generator 250 kVA", "Main Building", "Sep 2019", "Nov 2026", "Active"],
              ["AST-LB-0009", "Library RFID gates", "Central Library", "Jul 2022", "Feb 2026", "Maintenance due"],
            ],
          },
        ],
      },
      {
        id: "reports",
        title: "Financial Reports",
        description: "Review budget utilization and expenditure reports.",
        blocks: [
          {
            type: "table",
            detail: true,
            columns: ["Report", "Period", "Prepared by", "Submitted", "Status"],
            kinds: { Status: "status" },
            actions: [
              { label: "Mark reviewed", when: ["Awaiting review"], setStatus: "Reviewed", toast: "{0} marked as reviewed." },
            ],
            rows: [
              ["Budget utilization report", "Q2 2026–27", "Accounts Office", "10 Dec 2026", "Awaiting review"],
              ["Department-wise expenditure report", "November 2026", "Accounts Office", "5 Dec 2026", "Awaiting review"],
              ["Procurement summary", "Q2 2026–27", "Stores", "2 Dec 2026", "Reviewed"],
              ["Budget utilization report", "Q1 2026–27", "Accounts Office", "8 Sep 2026", "Reviewed"],
            ],
          },
        ],
      },
    ],
  },
  {
    id: "committees",
    ref: "3.6",
    title: "Committees",
    summary: "Oversee institutional committees and their respective governance functions.",
    icon: UsersRound,
    subs: [
      {
        id: "college-council",
        title: "College Council",
        description: "View council members, schedule meetings, view meeting agenda.",
        blocks: [
          {
            type: "table",
            title: "Council members",
            columns: ["Member", "Role on council", "Position"],
            rows: [
              ["Principal", "Chairperson", "Principal"],
              ["Dr. Arvind Rao", "Member", "Dean (Academics)"],
              ["Dr. S. Raghavan", "Member", "HOD, CSE"],
              ["Dr. Lakshmi Iyer", "Member", "HOD, ECE"],
              ["Dr. Vikram Shetty", "Member", "HOD, ME"],
              ["Suresh Babu", "Member Secretary", "Office Superintendent"],
            ],
          },
          {
            type: "events",
            title: "Meetings and agenda",
            items: [
              { date: "22 Dec 2026", title: "Agenda: even-semester readiness, exam result review, NAAC timeline", tag: "Scheduled" },
              { date: "24 Nov 2026", title: "Agenda: budget revision, faculty recruitment plan", tag: "Held" },
            ],
          },
          {
            type: "form",
            title: "Schedule a council meeting",
            fields: [
              { label: "Meeting title", kind: "text" },
              { label: "Date", kind: "date" },
              { label: "Agenda", kind: "textarea" },
            ],
            submit: "Schedule meeting",
            done: "Meeting “{0}” scheduled. Council members will be notified.",
            notify: "dean",
          },
        ],
      },
      {
        id: "admission",
        title: "Admission Committee",
        description:
          "Monitor admission statistics, applications received, seat availability, and admission status.",
        stats: [
          { label: "Applications received", value: "3,482" },
          { label: "Seats sanctioned", value: "720" },
          { label: "Admitted", value: "655", tone: "success" },
          { label: "Seats available", value: "65", tone: "warning" },
        ],
        blocks: [
          {
            type: "table",
            columns: ["Programme", "Seats", "Applications", "Admitted", "Available", "Status"],
            kinds: { Status: "status" },
            rows: [
              ["B.E. Computer Science", 180, 1420, 180, 0, "Closed"],
              ["B.E. Electronics & Communication", 120, 760, 114, 6, "Open"],
              ["B.E. Mechanical", 120, 410, 96, 24, "Open"],
              ["B.E. Civil", 120, 352, 93, 27, "Open"],
              ["MBA", 120, 398, 116, 4, "Open"],
              ["M.Tech Data Science", 60, 142, 56, 4, "Open"],
            ],
          },
        ],
      },
      {
        id: "grievance",
        title: "Grievance Committee",
        description:
          "View complaints, assign to committee members, track investigation status, record resolutions, close cases.",
        blocks: [
          {
            type: "table",
            detail: true,
            columns: ["Grievance", "Raised by", "Subject", "Assigned to", "Status"],
            kinds: { Status: "status" },
            actions: [
              { label: "Assign to member", when: ["New"], setStatus: "Under investigation", toast: "{0} assigned to a committee member." },
              { label: "Record resolution", when: ["Under investigation"], setStatus: "Resolved", toast: "Resolution recorded for {0}." },
              { label: "Close case", when: ["Resolved"], setStatus: "Closed", toast: "{0} closed and kept in the grievance history." },
            ],
            rows: [
              ["GRV-088", "Student, CE III-A", "Re-evaluation delay", "Unassigned", "New"],
              ["GRV-087", "Parent of student, ECE", "Hostel mess quality", "Dr. Farah Khan", "Under investigation"],
              ["GRV-085", "Staff, Library", "Overtime compensation", "Dr. Nandini Joshi", "Resolved"],
              ["GRV-081", "Student, MBA II", "Internship allotment", "Dr. Arvind Rao", "Closed"],
            ],
          },
        ],
      },
      {
        id: "iqac",
        title: "IQAC (Internal Quality Assurance Cell)",
        description:
          "Monitor quality initiatives, feedback, academic audits, NAAC/IQAC activity, and compliance/improvement plans.",
        blocks: [
          {
            type: "table",
            columns: ["Activity", "Type", "Owner", "Due", "Progress", "Status"],
            kinds: { Progress: "progress", Status: "status" },
            rows: [
              ["Academic audit, odd semester", "Academic audit", "IQAC coordinator", "20 Dec 2026", 70, "In progress"],
              ["Student satisfaction survey", "Feedback", "IQAC", "15 Dec 2026", 100, "Completed"],
              ["AQAR 2025–26 submission", "NAAC activity", "IQAC coordinator", "31 Dec 2026", 55, "In progress"],
              ["Outcome-based education training", "Quality initiative", "Dean (Academics)", "18 Jan 2027", 20, "Planned"],
              ["Lab safety improvement plan", "Improvement plan", "HOD, ME", "30 Nov 2026", 60, "Overdue"],
            ],
          },
        ],
      },
    ],
  },
  {
    id: "liaison",
    ref: "3.7",
    title: "Liaison (External Relations)",
    summary:
      "Manage communication and compliance activities between the college and external bodies.",
    icon: Globe2,
    subs: [
      {
        id: "university",
        title: "University Communication",
        description:
          "View, acknowledge, and forward university circulars, exam notifications, and deadlines; upload required reports; track submission status.",
        blocks: [
          {
            type: "table",
            title: "Circulars and notifications",
            detail: true,
            columns: ["Reference", "Subject", "Type", "Deadline", "Status"],
            kinds: { Status: "status" },
            actions: [
              { label: "Acknowledge", when: ["New"], setStatus: "Acknowledged", toast: "{0} acknowledged." },
              { label: "Forward to Dean", when: ["Acknowledged"], setStatus: "Forwarded", toast: "{0} forwarded to the Dean.", notify: "dean" },
            ],
            rows: [
              ["UNI/2026/418", "Even-semester exam registration schedule", "Exam notification", "5 Jan 2027", "New"],
              ["UNI/2026/411", "Revised curriculum for VI semester electives", "Circular", "20 Dec 2026", "New"],
              ["UNI/2026/402", "Submission of internal assessment marks", "Deadline", "22 Dec 2026", "Acknowledged"],
              ["UNI/2026/389", "Affiliation renewal documents", "Circular", "30 Nov 2026", "Forwarded"],
            ],
          },
          {
            type: "table",
            title: "Reports to the university",
            columns: ["Report", "Due", "Status"],
            kinds: { Status: "status" },
            actions: [
              { label: "Upload report", when: ["Pending"], setStatus: "Submitted", toast: "{0} uploaded and marked as submitted." },
            ],
            rows: [
              ["Internal assessment marks, odd semester", "22 Dec 2026", "Pending"],
              ["Faculty workload statement", "31 Dec 2026", "Pending"],
              ["Affiliation renewal application", "30 Nov 2026", "Submitted"],
            ],
          },
        ],
      },
      {
        id: "government",
        title: "Government Compliance",
        description:
          "View government notices and regulations; assign compliance tasks; review and approve department-submitted documents.",
        blocks: [
          {
            type: "table",
            title: "Notices and regulations",
            detail: true,
            columns: ["Notice", "Issued by", "Requirement", "Due", "Status"],
            kinds: { Status: "status" },
            actions: [
              { label: "Assign task", when: ["Unassigned"], setStatus: "Assigned", toast: "Compliance task for {0} assigned." },
            ],
            rows: [
              ["AICTE annual data submission", "AICTE", "Upload institution data for 2026–27", "15 Jan 2027", "Unassigned"],
              ["Fire safety audit", "State Fire Services", "Renew fire NOC for all blocks", "31 Jan 2027", "Assigned"],
              ["Scholarship disbursal report", "State Government", "Submit beneficiary list", "28 Dec 2026", "Unassigned"],
            ],
          },
          {
            type: "table",
            title: "Documents submitted by departments",
            columns: ["Document", "Department", "Submitted", "Status"],
            kinds: { Status: "status" },
            actions: [
              { label: "Approve", when: ["Awaiting review"], setStatus: "Approved", toast: "{0} approved." },
              { label: "Return", when: ["Awaiting review"], setStatus: "Returned", toast: "{0} returned to the department." },
            ],
            rows: [
              ["Lab safety compliance certificate", "ME", "12 Dec 2026", "Awaiting review"],
              ["Faculty qualification statement", "CSE", "10 Dec 2026", "Awaiting review"],
              ["Building stability certificate", "CE", "1 Dec 2026", "Approved"],
            ],
          },
        ],
      },
      {
        id: "accreditation",
        title: "Accreditation (NAAC/NBA)",
        description:
          "Upload evidence documents; track criteria-wise progress (Criterion 1–7); monitor timeline; generate inspection reports.",
        blocks: [
          {
            type: "bars",
            title: "Criteria-wise progress",
            unit: "%",
            flagBelow: 60,
            items: [
              { label: "Criterion 1: Curricular Aspects", value: 88 },
              { label: "Criterion 2: Teaching-Learning and Evaluation", value: 79 },
              { label: "Criterion 3: Research, Innovations and Extension", value: 54 },
              { label: "Criterion 4: Infrastructure and Learning Resources", value: 72 },
              { label: "Criterion 5: Student Support and Progression", value: 81 },
              { label: "Criterion 6: Governance, Leadership and Management", value: 67 },
              { label: "Criterion 7: Institutional Values and Best Practices", value: 58 },
            ],
          },
          {
            type: "table",
            title: "Evidence documents",
            columns: ["Document", "Criterion", "Owner", "Status"],
            kinds: { Status: "status" },
            actions: [
              { label: "Upload evidence", when: ["Pending"], setStatus: "Uploaded", toast: "Evidence uploaded for {0}." },
            ],
            rows: [
              ["Research publication list 2021–26", "Criterion 3", "Dean (Research)", "Pending"],
              ["Green audit report", "Criterion 7", "IQAC", "Pending"],
              ["Student feedback analysis", "Criterion 1", "IQAC", "Uploaded"],
              ["ICT facilities inventory", "Criterion 4", "Administration", "Uploaded"],
            ],
          },
          {
            type: "events",
            title: "Timeline",
            items: [
              { date: "31 Dec 2026", title: "AQAR submission", tag: "Deadline" },
              { date: "15 Feb 2027", title: "Self-Study Report upload", tag: "Deadline" },
              { date: "April 2027", title: "Peer team visit (tentative)", tag: "Inspection" },
            ],
          },
          {
            type: "form",
            title: "Generate inspection report",
            fields: [
              { label: "Report for", kind: "select", options: ["NAAC, all criteria", "NBA, CSE", "NBA, ECE", "NBA, ME"] },
              { label: "Notes for the report", kind: "textarea" },
            ],
            submit: "Generate report",
            done: "Inspection report “{0}” generated.",
          },
        ],
      },
      {
        id: "parents",
        title: "Parent Communication",
        description:
          "Send announcements; schedule Parent-Teacher Meetings; view parent feedback and student-related grievances raised by parents.",
        blocks: [
          {
            type: "form",
            title: "Send an announcement to parents",
            fields: [
              { label: "Subject", kind: "text" },
              { label: "Audience", kind: "select", options: ["All parents", "First-year parents", "Final-year parents", "Hostel students' parents"] },
              { label: "Message", kind: "textarea" },
            ],
            submit: "Send announcement",
            done: "Announcement “{0}” sent.",
          },
          {
            type: "form",
            title: "Schedule a Parent-Teacher Meeting",
            fields: [
              { label: "Class or department", kind: "text" },
              { label: "Date", kind: "date" },
            ],
            submit: "Schedule meeting",
            done: "Parent-Teacher Meeting scheduled for {0}.",
          },
          {
            type: "table",
            title: "Parent feedback and grievances",
            detail: true,
            columns: ["Received", "Parent of", "Type", "Subject", "Status"],
            kinds: { Status: "status" },
            rows: [
              ["14 Dec 2026", "Student, ECE III-A", "Grievance", "Hostel mess quality", "Under investigation"],
              ["11 Dec 2026", "Student, CSE V-B", "Feedback", "Appreciation for placement training", "Acknowledged"],
              ["8 Dec 2026", "Student, ME IV-A", "Grievance", "Attendance shortage notice", "Resolved"],
            ],
          },
        ],
      },
    ],
  },
];
