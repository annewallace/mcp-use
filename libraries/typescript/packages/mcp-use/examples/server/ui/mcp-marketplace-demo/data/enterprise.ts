// B2B Enterprise mock data — HR, Finance, IT Service Desk

export const employees = new Map([
  [
    "EMP-1001",
    {
      id: "EMP-1001",
      name: "Sarah Chen",
      title: "Senior Software Engineer",
      department: "Engineering",
      email: "sarah.chen@acme.com",
      location: "San Francisco, CA",
      manager: "James Wilson",
      startDate: "2022-03-15",
      status: "Active",
    },
  ],
  [
    "EMP-1002",
    {
      id: "EMP-1002",
      name: "Marcus Johnson",
      title: "Finance Director",
      department: "Finance",
      email: "marcus.johnson@acme.com",
      location: "New York, NY",
      manager: "Linda Park",
      startDate: "2019-07-01",
      status: "Active",
    },
  ],
  [
    "EMP-1003",
    {
      id: "EMP-1003",
      name: "Priya Patel",
      title: "HR Business Partner",
      department: "Human Resources",
      email: "priya.patel@acme.com",
      location: "Austin, TX",
      manager: "Tom Rodriguez",
      startDate: "2021-01-10",
      status: "Active",
    },
  ],
]);

export const approvalRequests = [
  {
    id: "APR-5001",
    type: "Purchase Order",
    amount: 45000,
    currency: "USD",
    requestor: "Sarah Chen",
    department: "Engineering",
    description: "Annual cloud infrastructure renewal — AWS Reserved Instances",
    vendor: "Amazon Web Services",
    submitted: "2026-03-28",
    steps: [
      { name: "Submitted", status: "completed", date: "2026-03-28" },
      { name: "Manager Review", status: "completed", date: "2026-03-29" },
      { name: "Finance Review", status: "in-progress", date: null },
      { name: "VP Approval", status: "pending", date: null },
    ],
    currentStep: 2,
  },
  {
    id: "APR-5002",
    type: "Travel Request",
    amount: 3200,
    currency: "USD",
    requestor: "Marcus Johnson",
    department: "Finance",
    description: "Client meeting — Q2 budget review with Acme Partners",
    vendor: "N/A",
    submitted: "2026-03-30",
    steps: [
      { name: "Submitted", status: "completed", date: "2026-03-30" },
      { name: "Manager Review", status: "in-progress", date: null },
      { name: "Finance Review", status: "pending", date: null },
    ],
    currentStep: 1,
  },
];

export const itTickets = [
  {
    id: "INC-8001",
    category: "Access Request",
    priority: "Medium",
    status: "Open",
    assignee: "IT Support Team",
  },
  {
    id: "INC-8002",
    category: "Hardware",
    priority: "Low",
    status: "In Progress",
    assignee: "Desktop Support",
  },
];
