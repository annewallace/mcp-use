import { McpUseProvider, useWidget, type WidgetMetadata } from "mcp-use/react";
import React from "react";
import { z } from "zod";

const stepSchema = z.object({
  name: z.string(),
  status: z.enum(["completed", "in-progress", "pending"]),
  date: z.string().nullable(),
});

const requestSchema = z.object({
  id: z.string(),
  type: z.string(),
  amount: z.number(),
  currency: z.string(),
  requestor: z.string(),
  department: z.string(),
  description: z.string(),
  vendor: z.string(),
  submitted: z.string(),
  steps: z.array(stepSchema),
  currentStep: z.number(),
});

const propSchema = z.object({
  request: requestSchema,
});

export const widgetMetadata: WidgetMetadata = {
  description: "Finance approval workflow with step-by-step progress tracking",
  props: propSchema,
  exposeAsTool: false,
  metadata: {
    prefersBorder: true,
    autoResize: true,
    widgetDescription: "Interactive approval workflow tracker",
  },
};

type Props = z.infer<typeof propSchema>;

const statusIcon: Record<string, string> = {
  completed: "✓",
  "in-progress": "●",
  pending: "○",
};

const statusColor: Record<string, { dot: string; line: string; text: string }> = {
  completed: {
    dot: "bg-green-500",
    line: "bg-green-300 dark:bg-green-700",
    text: "text-green-600 dark:text-green-400",
  },
  "in-progress": {
    dot: "bg-blue-500 animate-pulse",
    line: "bg-gray-200 dark:bg-gray-700",
    text: "text-blue-600 dark:text-blue-400",
  },
  pending: {
    dot: "bg-gray-300 dark:bg-gray-600",
    line: "bg-gray-200 dark:bg-gray-700",
    text: "text-gray-400 dark:text-gray-500",
  },
};

export default function ApprovalFlow() {
  const { props, isPending, theme } = useWidget<Props>();
  const isDark = theme === "dark";

  if (isPending) {
    return (
      <McpUseProvider autoSize>
        <div
          className={`rounded-2xl p-8 ${
            isDark
              ? "bg-gradient-to-br from-indigo-950/30 to-blue-950/30 border border-indigo-800"
              : "bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-200"
          }`}
        >
          <div className="flex items-center justify-center">
            <div
              className={`animate-spin rounded-full h-10 w-10 border-b-2 ${
                isDark ? "border-indigo-400" : "border-indigo-600"
              }`}
            />
          </div>
        </div>
      </McpUseProvider>
    );
  }

  const { request } = props;
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: request.currency,
  });

  return (
    <McpUseProvider autoSize>
      <div
        className={`rounded-2xl p-6 ${
          isDark
            ? "bg-gradient-to-br from-indigo-950/20 to-blue-950/20 border border-indigo-800"
            : "bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-200"
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${isDark ? "bg-indigo-900 text-indigo-300" : "bg-indigo-100 text-indigo-700"}`}>FIN</span>
              <h2
                className={`text-xl font-bold ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                {request.id}
              </h2>
            </div>
            <p
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
            >
              {request.type} — {request.description}
            </p>
          </div>
          <div className="text-right">
            <div
              className={`text-2xl font-bold ${
                isDark ? "text-indigo-400" : "text-indigo-600"
              }`}
            >
              {formatter.format(request.amount)}
            </div>
            <div
              className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              {request.vendor}
            </div>
          </div>
        </div>

        {/* Details row */}
        <div
          className={`grid grid-cols-3 gap-4 mb-5 p-3 rounded-xl ${
            isDark ? "bg-black/20" : "bg-white/60"
          }`}
        >
          <div>
            <div
              className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              Requestor
            </div>
            <div
              className={`text-sm font-medium ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {request.requestor}
            </div>
          </div>
          <div>
            <div
              className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              Department
            </div>
            <div
              className={`text-sm font-medium ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {request.department}
            </div>
          </div>
          <div>
            <div
              className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              Submitted
            </div>
            <div
              className={`text-sm font-medium ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {request.submitted}
            </div>
          </div>
        </div>

        {/* Approval steps */}
        <div className="space-y-0">
          {request.steps.map((step, i) => {
            const colors = statusColor[step.status];
            const isLast = i === request.steps.length - 1;

            return (
              <div key={i} className="flex items-start gap-3">
                {/* Timeline */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${colors.dot}`}
                  >
                    {statusIcon[step.status]}
                  </div>
                  {!isLast && (
                    <div className={`w-0.5 h-8 ${colors.line}`} />
                  )}
                </div>

                {/* Step content */}
                <div className="pb-4">
                  <div
                    className={`text-sm font-semibold ${colors.text}`}
                  >
                    {step.name}
                  </div>
                  <div
                    className={`text-xs ${
                      isDark ? "text-gray-500" : "text-gray-400"
                    }`}
                  >
                    {step.date || (step.status === "in-progress" ? "In progress..." : "Pending")}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mirror badge */}
        <div
          className={`mt-4 p-2.5 rounded-lg text-center ${
            isDark ? "bg-teal-950/30" : "bg-teal-50"
          }`}
        >
          <p className={`text-[10px] ${isDark ? "text-teal-400" : "text-teal-600"}`}>
            Routed via Mirror Gateway · Custom MCP Connector · Encrypted
          </p>
        </div>
      </div>
    </McpUseProvider>
  );
}
