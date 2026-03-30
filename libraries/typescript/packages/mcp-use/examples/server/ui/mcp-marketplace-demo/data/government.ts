// B2G Government mock data — Case Management, Compliance

export const cases = new Map([
  [
    "CASE-2024-0712",
    {
      id: "CASE-2024-0712",
      type: "Benefits Application",
      citizen: "John Rivera",
      priority: "High",
      assignee: "Case Worker — Maria Santos",
      agency: "Department of Social Services",
      status: "Under Review",
      opened: "2026-02-15",
      timeline: [
        {
          event: "Application Received",
          date: "2026-02-15",
          status: "completed",
        },
        {
          event: "Document Verification",
          date: "2026-02-20",
          status: "completed",
        },
        {
          event: "Eligibility Review",
          date: "2026-03-01",
          status: "in-progress",
        },
        { event: "Final Decision", date: null, status: "pending" },
        { event: "Benefits Issued", date: null, status: "pending" },
      ],
    },
  ],
  [
    "CASE-2024-0985",
    {
      id: "CASE-2024-0985",
      type: "Permit Application",
      citizen: "Greenfield Construction LLC",
      priority: "Medium",
      assignee: "Inspector — David Kim",
      agency: "Building & Safety Department",
      status: "Inspection Scheduled",
      opened: "2026-03-05",
      timeline: [
        {
          event: "Application Filed",
          date: "2026-03-05",
          status: "completed",
        },
        { event: "Plan Review", date: "2026-03-12", status: "completed" },
        {
          event: "Site Inspection",
          date: "2026-04-02",
          status: "in-progress",
        },
        { event: "Permit Issued", date: null, status: "pending" },
      ],
    },
  ],
]);

export const compliancePolicies = [
  {
    id: "POL-001",
    name: "Data Retention Policy",
    category: "Data Governance",
    status: "Active",
    lastReviewed: "2026-01-15",
    nextReview: "2026-07-15",
    requirements: [
      "PII must be encrypted at rest and in transit",
      "Records retained for minimum 7 years",
      "Quarterly access audits required",
    ],
  },
  {
    id: "POL-002",
    name: "Citizen Data Access Policy",
    category: "Privacy",
    status: "Active",
    lastReviewed: "2026-02-01",
    nextReview: "2026-08-01",
    requirements: [
      "Citizens may request data exports within 30 days",
      "Access logs must be maintained for 5 years",
      "Third-party sharing requires written consent",
    ],
  },
  {
    id: "POL-003",
    name: "System Security Baseline",
    category: "Security",
    status: "Under Review",
    lastReviewed: "2025-12-01",
    nextReview: "2026-06-01",
    requirements: [
      "Multi-factor authentication for all systems",
      "Vulnerability scans monthly",
      "Incident response within 4 hours",
    ],
  },
];
