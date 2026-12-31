export const DEPARTMENTS = {
  Exams: { officer: "Dr. Rajesh Verma (Exam Cell)", email: "exams@uni.edu" },
  Fees: { officer: "Ms. Priya Nair (Accounts)", email: "fees@uni.edu" },
  Hostel: { officer: "Mr. Amit Sharma (Hostel Warden)", email: "hostel@uni.edu" },
  Mess: { officer: "Mr. Vikram Singh (Mess Committee)", email: "mess@uni.edu" },
  Academics: { officer: "Dr. Meera Joshi (Dean Office)", email: "dean@uni.edu" },
  IT: { officer: "Mr. Karan Patel (IT Support)", email: "it@uni.edu" },
};

const SEED_TICKETS = [
  {
    id: "GRV-8942",
    student: "Sarthak",
    category: "Exams",
    title: "Admit card subject code mismatch",
    description: "My BCA 4th semester admit card shows an incorrect elective code for DBMS.",
    status: "In Progress",
    priority: "High",
    assignedTo: DEPARTMENTS.Exams.officer,
    summary: "Urgent admit card correction needed for DBMS elective code.",
    createdAt: "2026-12-30 10:15 AM",
    remarks: [
      { by: "System", text: "Auto-routed to Exam Cell.", time: "10:15 AM" },
      { by: "Dr. Rajesh Verma", text: "Verified enrollment sheet; issuing updated PDF shortly.", time: "11:02 AM" },
    ],
  },
  {
    id: "GRV-8941",
    student: "Ashish Kumar",
    category: "Fees",
    title: "Duplicate semester fee transaction refund",
    description: "UPI deducted my semester fee twice due to a network timeout. Need refund status.",
    status: "Under Review",
    priority: "Medium",
    assignedTo: DEPARTMENTS.Fees.officer,
    summary: "Double UPI fee payment refund request awaiting bank reconciliation.",
    createdAt: "2026-12-29 03:40 PM",
    remarks: [
      { by: "System", text: "Auto-routed to Accounts.", time: "03:40 PM" },
    ],
  },
  {
    id: "GRV-8940",
    student: "Sarthak",
    category: "Hostel",
    title: "Wi-Fi router down on 2nd floor",
    description: "Block B 2nd floor Wi-Fi has no internet access since last night.",
    status: "Resolved",
    priority: "Low",
    assignedTo: DEPARTMENTS.Hostel.officer,
    summary: "Hostel Block B 2nd floor internet outage.",
    createdAt: "2026-12-28 09:10 AM",
    remarks: [
      { by: "Mr. Amit Sharma", text: "Router replaced and tested. Connection restored.", time: "10:25 AM" },
    ],
  },
];

const KEY = "unisupport_tickets_v1";
const ROLE_KEY = "unisupport_role_v1";

export function getUserRole() {
  if (typeof window === "undefined") return "student";
  return localStorage.getItem(ROLE_KEY) || "student";
}

export function setUserRole(role) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ROLE_KEY, role === "admin" ? "admin" : "student");
}

export function clearUserRole() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ROLE_KEY);
}

export function getTickets() {
  if (typeof window === "undefined") return SEED_TICKETS;
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify(SEED_TICKETS));
    return SEED_TICKETS;
  }
  return JSON.parse(raw);
}

export function saveTickets(tickets) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(tickets));
}

export function deleteTicketPermanent(id) {
  const updated = getTickets().filter((t) => t.id !== id);
  saveTickets(updated);
  return updated;
}

export function archiveTicket(id, by = "Admin Staff") {
  const updated = getTickets().map((t) =>
    t.id === id
      ? {
          ...t,
          status: "Archived",
          archivedAt: new Date().toLocaleString(),
          remarks: [
            ...t.remarks,
            { by, text: "Ticket archived from active queue.", time: "Just now" },
          ],
        }
      : t
  );
  saveTickets(updated);
  return updated;
}

export function analyzeGrievanceAI(title, description) {
  const text = `${title} ${description}`.toLowerCase();
  let priority = "Low";
  if (/urgent|admit card|exam tomorrow|refund|double|missing|locked|broken|emergency/.test(text)) {
    priority = "High";
  } else if (/delay|issue|not working|slow|error|wrong|food|wifi/.test(text)) {
    priority = "Medium";
  }
  const cleanTitle = title.trim() || "Student grievance";
  return {
    priority,
    summary: `[AI Summary] ${priority} priority — ${cleanTitle}. Auto-flagged for department review.`,
  };
}