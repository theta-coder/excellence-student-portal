export const studentData = {
  id: "STD-2024-0892",
  rollNo: "10-A-45",
  admissionNo: "ADM-9921",
  name: "Muhammad Ali",
  fatherName: "Ahmad Raza",
  class: "10th Grade",
  section: "Section A",
  branch: "Main Campus",
  dob: "2008-05-14",
  bloodGroup: "O+",
  contact: "+92 300 1234567",
  address: "123 Iqbal Town, Lahore"
};

export const statsData = [
  { label: "Overall Attendance", value: "92%", change: "+2.5%", isPositive: true, colorStart: "#10b981", colorEnd: "#059669" },
  { label: "Total Assignments", value: "48", change: "4 pending", isPositive: false, colorStart: "#6366f1", colorEnd: "#8b5cf6" },
  { label: "Fee Status", value: "Cleared", change: "Next due: 15 May", isPositive: true, colorStart: "#f59e0b", colorEnd: "#d97706" },
  { label: "Current Rank", value: "5th", change: "Up from 8th", isPositive: true, colorStart: "#3b82f6", colorEnd: "#2563eb" }
];

export const feeData = {
  totalFee: 50000,
  concessionApplied: true,
  concessionType: "Merit Scholarship",
  concessionAmount: 10000,
  netPayable: 40000,
  paidAmount: 20000,
  remainingAmount: 20000,
  installments: [
    { id: 1, kist_number: 1, amount: 10000, dueDate: "2024-01-10", status: "Paid", paidDate: "2024-01-08" },
    { id: 2, kist_number: 2, amount: 10000, dueDate: "2024-02-10", status: "Paid", paidDate: "2024-02-09" },
    { id: 3, kist_number: 3, amount: 10000, dueDate: "2024-03-10", status: "Pending", paidDate: null },
    { id: 4, kist_number: 4, amount: 10000, dueDate: "2024-04-10", status: "Pending", paidDate: null }
  ]
};

export const assignmentsData = [
  { id: 1, subject: "Mathematics", title: "Algebra Worksheet", dueDate: "Tomorrow, 10:00 AM", status: "Pending" },
  { id: 2, subject: "Physics", title: "Chapter 4 Notes", dueDate: "Friday, 02:00 PM", status: "Pending" },
  { id: 3, subject: "Chemistry", title: "Lab Report", dueDate: "Next Monday", status: "Submitted" }
];

export const timetableData = [
  { day: "Mon", periods: ["Math", "Physics", "English", "Break", "Chemistry", "Computer", "Sports"] },
  { day: "Tue", periods: ["Math", "Physics", "Urdu", "Break", "Chemistry", "Biology", "Library"] },
  { day: "Wed", periods: ["Physics", "Math", "English", "Break", "Urdu", "Computer", "Lab"] },
  { day: "Thu", periods: ["Chemistry", "Physics", "Math", "Break", "Islamiat", "English", "Arts"] },
  { day: "Fri", periods: ["Math", "English", "Urdu", "Break", "Jumma", "-", "-"] }
];
