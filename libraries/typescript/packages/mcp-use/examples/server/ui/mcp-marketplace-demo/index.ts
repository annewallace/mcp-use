import { MCPServer, object, text, widget } from "mcp-use/server";
import { z } from "zod";
import { employees, approvalRequests, itTickets } from "./data/enterprise.js";
import { cases, compliancePolicies } from "./data/government.js";
import { students, courseCatalog } from "./data/education.js";

const server = new MCPServer({
  name: "mcp-marketplace-demo",
  version: "1.0.0",
  description:
    "AI App Marketplace — B2B Enterprise, B2G Government, and Education apps powered by MCP connectors through the Mirror Gateway",
});

// ─── Marketplace catalog ─────────────────────────────────────────────────────

const marketplaceApps = [
  // B2B Enterprise
  {
    id: "hr-lookup",
    name: "HR Employee Lookup",
    segment: "B2B Enterprise",
    connector: "Chat",
    description: "Real-time employee lookup from ServiceNow HR module",
    status: "Live",
    icon: "HR",
  },
  {
    id: "finance-approval",
    name: "Finance Approvals",
    segment: "B2B Enterprise",
    connector: "Custom MCP",
    description:
      "Submit and track purchase orders, travel requests, and expense approvals",
    status: "Live",
    icon: "FIN",
  },
  {
    id: "it-service-desk",
    name: "IT Service Desk",
    segment: "B2B Enterprise",
    connector: "Chat",
    description: "Create and manage IT support tickets via ServiceNow",
    status: "Live",
    icon: "IT",
  },
  // B2G Government
  {
    id: "case-management",
    name: "Case Management",
    segment: "B2G Government",
    connector: "Synced",
    description:
      "Look up and track citizen cases across agencies with full audit trail",
    status: "Live",
    icon: "CASE",
  },
  {
    id: "compliance-check",
    name: "Compliance Check",
    segment: "B2G Government",
    connector: "Chat",
    description: "Run real-time compliance checks against policy database",
    status: "Live",
    icon: "COMP",
  },
  {
    id: "audit-reporting",
    name: "Audit & Reporting",
    segment: "B2G Government",
    connector: "Synced",
    description: "Generate audit reports from indexed compliance data",
    status: "Coming Soon",
    icon: "AUDIT",
  },
  // Education
  {
    id: "student-services",
    name: "Student Services",
    segment: "Education",
    connector: "Synced",
    description:
      "Access student profiles, enrollment status, grades, and academic records",
    status: "Live",
    icon: "STU",
  },
  {
    id: "course-catalog",
    name: "Course Catalog",
    segment: "Education",
    connector: "Chat",
    description: "Search courses, check availability, and view schedules",
    status: "Live",
    icon: "CRS",
  },
  {
    id: "lms-integration",
    name: "LMS Integration",
    segment: "Education",
    connector: "Custom MCP",
    description: "Deep integration with Canvas/Blackboard for assignments and grading",
    status: "Coming Soon",
    icon: "LMS",
  },
];

// Helper: simulate Mirror Gateway audit log
function auditLog(action: string, connector: string, resource: string) {
  const entry = {
    timestamp: new Date().toISOString(),
    action,
    connector,
    resource,
    gateway: "Mirror",
    encrypted: true,
    policyEnforced: true,
  };
  console.log(`[Mirror Gateway] ${JSON.stringify(entry)}`);
  return entry;
}

// ─── Marketplace Discovery ───────────────────────────────────────────────────

server.tool(
  {
    name: "browse-marketplace",
    description:
      "Browse the AI App Marketplace. Filter by segment (B2B Enterprise, B2G Government, Education) or view all available apps.",
    schema: z.object({
      segment: z
        .enum(["all", "B2B Enterprise", "B2G Government", "Education"])
        .default("all")
        .describe("Filter apps by marketplace segment"),
    }),
    widget: {
      name: "marketplace-dashboard",
      invoking: "Loading marketplace...",
      invoked: "Marketplace loaded",
    },
  },
  async ({ segment }) => {
    const apps =
      segment === "all"
        ? marketplaceApps
        : marketplaceApps.filter((a) => a.segment === segment);

    auditLog("browse-marketplace", "Platform", `segment:${segment}`);

    return widget({
      props: { apps, segment },
      message: `Found ${apps.length} apps${segment !== "all" ? ` in ${segment}` : " across all segments"}`,
    });
  }
);

server.tool(
  {
    name: "get-app-details",
    description:
      "Get detailed information about a specific marketplace app, including its connector type, status, and capabilities.",
    schema: z.object({
      appId: z
        .string()
        .describe(
          "App identifier (e.g. hr-lookup, finance-approval, case-management)"
        ),
    }),
  },
  async ({ appId }) => {
    const app = marketplaceApps.find((a) => a.id === appId);
    if (!app) {
      return text(`App "${appId}" not found. Use browse-marketplace to see available apps.`);
    }

    auditLog("get-app-details", "Platform", `app:${appId}`);

    return object({
      ...app,
      connectorDetails: {
        type: app.connector,
        description:
          app.connector === "Chat"
            ? "Live retrieval — real-time query at invocation"
            : app.connector === "Synced"
              ? "Indexed data — scheduled sync with semantic search"
              : "Deep workflows — bespoke tool integrations",
      },
      mirrorGateway: {
        encrypted: true,
        policyEnforced: true,
        auditLogged: true,
      },
    });
  }
);

// ─── B2B Enterprise: HR ──────────────────────────────────────────────────────

server.tool(
  {
    name: "hr-lookup-employee",
    description:
      "[B2B Enterprise · Chat Connector] Look up an employee by ID. Real-time retrieval from HR system via ServiceNow connector.",
    schema: z.object({
      employeeId: z
        .string()
        .describe("Employee ID (e.g. EMP-1001, EMP-1002, EMP-1003)"),
    }),
  },
  async ({ employeeId }) => {
    auditLog("hr-lookup-employee", "Chat", `employee:${employeeId}`);

    const employee = employees.get(employeeId);
    if (!employee) {
      return text(
        `Employee "${employeeId}" not found. Try EMP-1001, EMP-1002, or EMP-1003.`
      );
    }

    return object({
      ...employee,
      _connector: { type: "Chat", source: "ServiceNow HR", latency: "142ms" },
      _mirror: { encrypted: true, auditId: `AUD-${Date.now()}` },
    });
  }
);

// ─── B2B Enterprise: Finance ─────────────────────────────────────────────────

server.tool(
  {
    name: "finance-submit-approval",
    description:
      "[B2B Enterprise · Custom MCP Connector] Submit or view a finance approval request. Returns an interactive approval workflow.",
    schema: z.object({
      action: z
        .enum(["view", "submit"])
        .default("view")
        .describe("View existing or submit new approval"),
      requestId: z
        .string()
        .optional()
        .describe("Approval request ID to view (e.g. APR-5001)"),
      description: z
        .string()
        .optional()
        .describe("Description for new request"),
      amount: z.number().optional().describe("Amount for new request"),
    }),
    widget: {
      name: "approval-flow",
      invoking: "Processing approval request...",
      invoked: "Approval workflow loaded",
    },
  },
  async ({ action, requestId, description, amount }) => {
    auditLog(
      "finance-submit-approval",
      "Custom MCP",
      `action:${action},id:${requestId || "new"}`
    );

    if (action === "submit") {
      const newRequest = {
        id: `APR-${5000 + approvalRequests.length + 1}`,
        type: "Purchase Order",
        amount: amount || 0,
        currency: "USD",
        requestor: "Current User",
        department: "Requesting Department",
        description: description || "New approval request",
        vendor: "TBD",
        submitted: new Date().toISOString().split("T")[0],
        steps: [
          {
            name: "Submitted",
            status: "completed" as const,
            date: new Date().toISOString().split("T")[0],
          },
          { name: "Manager Review", status: "pending" as const, date: null },
          { name: "Finance Review", status: "pending" as const, date: null },
        ],
        currentStep: 0,
      };

      return widget({
        props: { request: newRequest },
        message: `New approval request ${newRequest.id} submitted for $${newRequest.amount}`,
      });
    }

    const request =
      approvalRequests.find((r) => r.id === requestId) || approvalRequests[0];

    return widget({
      props: { request },
      message: `Approval ${request.id}: ${request.description} — $${request.amount} (${request.steps[request.currentStep].name})`,
    });
  }
);

// ─── B2B Enterprise: IT Service Desk ─────────────────────────────────────────

server.tool(
  {
    name: "it-create-ticket",
    description:
      "[B2B Enterprise · Chat Connector] Create an IT service desk ticket via ServiceNow connector.",
    schema: z.object({
      category: z
        .enum([
          "Access Request",
          "Hardware",
          "Software",
          "Network",
          "Account Issue",
        ])
        .describe("Ticket category"),
      priority: z
        .enum(["Low", "Medium", "High", "Critical"])
        .default("Medium")
        .describe("Ticket priority"),
      summary: z.string().describe("Brief description of the issue"),
    }),
  },
  async ({ category, priority, summary }) => {
    auditLog("it-create-ticket", "Chat", `category:${category}`);

    const ticketId = `INC-${8000 + itTickets.length + 1}`;

    return object({
      ticketId,
      category,
      priority,
      summary,
      status: "Open",
      assignee: "IT Support Team",
      created: new Date().toISOString(),
      sla:
        priority === "Critical"
          ? "1 hour"
          : priority === "High"
            ? "4 hours"
            : priority === "Medium"
              ? "8 hours"
              : "24 hours",
      _connector: { type: "Chat", source: "ServiceNow ITSM", latency: "98ms" },
      _mirror: { encrypted: true, auditId: `AUD-${Date.now()}` },
    });
  }
);

// ─── B2G Government: Case Management ─────────────────────────────────────────

server.tool(
  {
    name: "gov-case-lookup",
    description:
      "[B2G Government · Synced Connector] Look up a citizen case by ID. Uses indexed data with semantic search from synced government records.",
    schema: z.object({
      caseId: z
        .string()
        .describe("Case ID (e.g. CASE-2024-0712, CASE-2024-0985)"),
    }),
    widget: {
      name: "case-tracker",
      invoking: "Looking up case...",
      invoked: "Case details loaded",
    },
  },
  async ({ caseId }) => {
    auditLog("gov-case-lookup", "Synced", `case:${caseId}`);

    const caseData = cases.get(caseId);
    if (!caseData) {
      return text(
        `Case "${caseId}" not found. Try CASE-2024-0712 or CASE-2024-0985.`
      );
    }

    return widget({
      props: { caseData },
      message: `Case ${caseData.id} (${caseData.type}): ${caseData.status} — assigned to ${caseData.assignee}`,
    });
  }
);

// ─── B2G Government: Compliance ──────────────────────────────────────────────

server.tool(
  {
    name: "gov-compliance-check",
    description:
      "[B2G Government · Chat Connector] Run a real-time compliance check against the policy database. Returns matching policies and their requirements.",
    schema: z.object({
      query: z
        .string()
        .describe(
          "Compliance query (e.g. 'data retention', 'citizen access', 'security')"
        ),
    }),
  },
  async ({ query }) => {
    auditLog("gov-compliance-check", "Chat", `query:${query}`);

    const queryLower = query.toLowerCase();
    const matches = compliancePolicies.filter(
      (p) =>
        p.name.toLowerCase().includes(queryLower) ||
        p.category.toLowerCase().includes(queryLower) ||
        p.requirements.some((r) => r.toLowerCase().includes(queryLower))
    );

    if (matches.length === 0) {
      return text(
        `No policies found matching "${query}". Try: data retention, privacy, security.`
      );
    }

    return object({
      query,
      matchCount: matches.length,
      policies: matches,
      _connector: {
        type: "Chat",
        source: "Policy Database",
        latency: "67ms",
      },
      _mirror: { encrypted: true, auditId: `AUD-${Date.now()}` },
    });
  }
);

// ─── Education: Student Services ─────────────────────────────────────────────

server.tool(
  {
    name: "edu-student-profile",
    description:
      "[Education · Synced Connector] Access a student profile with enrollment, courses, and grades from the Student Information System.",
    schema: z.object({
      studentId: z
        .string()
        .describe("Student ID (e.g. STU-20240156, STU-20240287)"),
    }),
    widget: {
      name: "student-dashboard",
      invoking: "Loading student profile...",
      invoked: "Student profile loaded",
    },
  },
  async ({ studentId }) => {
    auditLog("edu-student-profile", "Synced", `student:${studentId}`);

    const student = students.get(studentId);
    if (!student) {
      return text(
        `Student "${studentId}" not found. Try STU-20240156 or STU-20240287.`
      );
    }

    return widget({
      props: { student },
      message: `${student.name} — ${student.program}, ${student.year}, GPA: ${student.gpa}`,
    });
  }
);

// ─── Education: Course Catalog ───────────────────────────────────────────────

server.tool(
  {
    name: "edu-course-search",
    description:
      "[Education · Chat Connector] Search the course catalog by name, department, or level. Real-time availability check.",
    schema: z.object({
      query: z
        .string()
        .optional()
        .describe("Search term (course name, department, or code)"),
      level: z
        .enum(["all", "Undergraduate", "Graduate"])
        .default("all")
        .describe("Filter by course level"),
    }),
  },
  async ({ query, level }) => {
    auditLog("edu-course-search", "Chat", `query:${query || "all"},level:${level}`);

    let results = courseCatalog;

    if (query) {
      const q = query.toLowerCase();
      results = results.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.department.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q)
      );
    }

    if (level !== "all") {
      results = results.filter((c) => c.level === level);
    }

    return object({
      query: query || "all courses",
      level,
      resultCount: results.length,
      courses: results.map((c) => ({
        ...c,
        availability:
          c.seats.available === 0
            ? "Full"
            : c.seats.available <= 5
              ? "Almost Full"
              : "Available",
      })),
      _connector: { type: "Chat", source: "SIS / Course Catalog", latency: "53ms" },
      _mirror: { encrypted: true, auditId: `AUD-${Date.now()}` },
    });
  }
);

// ─── Start server ────────────────────────────────────────────────────────────

await server.listen();

console.log(`
MCP App Marketplace Demo Started!

Marketplace Discovery:
  - browse-marketplace    Browse apps by segment
  - get-app-details       Get details about a specific app

B2B Enterprise:
  - hr-lookup-employee    Look up employee (Chat connector)
  - finance-submit-approval  Approval workflow (Custom MCP connector)
  - it-create-ticket      Create IT ticket (Chat connector)

B2G Government:
  - gov-case-lookup       Look up citizen case (Synced connector)
  - gov-compliance-check  Run compliance check (Chat connector)

Education:
  - edu-student-profile   Student profile & grades (Synced connector)
  - edu-course-search     Search course catalog (Chat connector)
`);
