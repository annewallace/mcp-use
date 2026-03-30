import { McpUseProvider, useWidget, type WidgetMetadata } from "mcp-use/react";
import React from "react";
import { z } from "zod";

const timelineEntrySchema = z.object({
  event: z.string(),
  date: z.string().nullable(),
  status: z.enum(["completed", "in-progress", "pending"]),
});

const caseSchema = z.object({
  id: z.string(),
  type: z.string(),
  citizen: z.string(),
  priority: z.string(),
  assignee: z.string(),
  agency: z.string(),
  status: z.string(),
  opened: z.string(),
  timeline: z.array(timelineEntrySchema),
});

const propSchema = z.object({
  caseData: caseSchema,
});

export const widgetMetadata: WidgetMetadata = {
  description:
    "Government case tracker with status timeline and case details",
  props: propSchema,
  exposeAsTool: false,
  metadata: {
    prefersBorder: true,
    autoResize: true,
    widgetDescription: "Citizen case tracking with timeline visualization",
  },
};

type Props = z.infer<typeof propSchema>;

const priorityColors: Record<string, string> = {
  High: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
  Medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
  Low: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
};

export default function CaseTracker() {
  const { props, isPending, theme } = useWidget<Props>();
  const isDark = theme === "dark";

  if (isPending) {
    return (
      <McpUseProvider autoSize>
        <div
          className={`rounded-2xl p-8 ${
            isDark
              ? "bg-gradient-to-br from-emerald-950/20 to-green-950/20 border border-emerald-800"
              : "bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-200"
          }`}
        >
          <div className="flex items-center justify-center">
            <div
              className={`animate-spin rounded-full h-10 w-10 border-b-2 ${
                isDark ? "border-emerald-400" : "border-emerald-600"
              }`}
            />
          </div>
        </div>
      </McpUseProvider>
    );
  }

  const { caseData } = props;

  return (
    <McpUseProvider autoSize>
      <div
        className={`rounded-2xl p-6 ${
          isDark
            ? "bg-gradient-to-br from-emerald-950/20 to-green-950/20 border border-emerald-800"
            : "bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-200"
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${isDark ? "bg-emerald-900 text-emerald-300" : "bg-emerald-100 text-emerald-700"}`}>CASE</span>
              <h2
                className={`text-xl font-bold ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                {caseData.id}
              </h2>
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  priorityColors[caseData.priority] || ""
                }`}
              >
                {caseData.priority}
              </span>
            </div>
            <p
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
            >
              {caseData.type}
            </p>
          </div>
          <div
            className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
              isDark
                ? "bg-emerald-900/50 text-emerald-300"
                : "bg-emerald-100 text-emerald-700"
            }`}
          >
            {caseData.status}
          </div>
        </div>

        {/* Case details */}
        <div
          className={`grid grid-cols-2 gap-4 mb-5 p-4 rounded-xl ${
            isDark ? "bg-black/20" : "bg-white/60"
          }`}
        >
          <div>
            <div
              className={`text-xs mb-0.5 ${
                isDark ? "text-gray-500" : "text-gray-400"
              }`}
            >
              Citizen / Applicant
            </div>
            <div
              className={`text-sm font-medium ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {caseData.citizen}
            </div>
          </div>
          <div>
            <div
              className={`text-xs mb-0.5 ${
                isDark ? "text-gray-500" : "text-gray-400"
              }`}
            >
              Assigned To
            </div>
            <div
              className={`text-sm font-medium ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {caseData.assignee}
            </div>
          </div>
          <div>
            <div
              className={`text-xs mb-0.5 ${
                isDark ? "text-gray-500" : "text-gray-400"
              }`}
            >
              Agency
            </div>
            <div
              className={`text-sm font-medium ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {caseData.agency}
            </div>
          </div>
          <div>
            <div
              className={`text-xs mb-0.5 ${
                isDark ? "text-gray-500" : "text-gray-400"
              }`}
            >
              Opened
            </div>
            <div
              className={`text-sm font-medium ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {caseData.opened}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <h3
          className={`text-sm font-semibold mb-3 ${
            isDark ? "text-gray-300" : "text-gray-700"
          }`}
        >
          Case Timeline
        </h3>
        <div className="space-y-0">
          {caseData.timeline.map((entry, i) => {
            const isLast = i === caseData.timeline.length - 1;
            const dotColor =
              entry.status === "completed"
                ? "bg-emerald-500"
                : entry.status === "in-progress"
                  ? "bg-blue-500 animate-pulse"
                  : "bg-gray-300 dark:bg-gray-600";
            const lineColor =
              entry.status === "completed"
                ? "bg-emerald-300 dark:bg-emerald-700"
                : "bg-gray-200 dark:bg-gray-700";
            const textColor =
              entry.status === "completed"
                ? "text-emerald-600 dark:text-emerald-400"
                : entry.status === "in-progress"
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-gray-400 dark:text-gray-500";

            return (
              <div key={i} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-3 h-3 rounded-full mt-0.5 ${dotColor}`}
                  />
                  {!isLast && <div className={`w-0.5 h-6 ${lineColor}`} />}
                </div>
                <div className="pb-2">
                  <div className={`text-sm font-medium ${textColor}`}>
                    {entry.event}
                  </div>
                  <div
                    className={`text-xs ${
                      isDark ? "text-gray-500" : "text-gray-400"
                    }`}
                  >
                    {entry.date || "Pending"}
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
          <p
            className={`text-[10px] ${isDark ? "text-teal-400" : "text-teal-600"}`}
          >
            Routed via Mirror Gateway · Synced Connector · Encrypted · Audit
            Logged
          </p>
        </div>
      </div>
    </McpUseProvider>
  );
}
