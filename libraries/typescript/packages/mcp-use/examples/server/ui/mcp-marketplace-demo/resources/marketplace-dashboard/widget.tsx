import { McpUseProvider, useWidget, type WidgetMetadata } from "mcp-use/react";
import React from "react";
import { z } from "zod";

const appSchema = z.object({
  id: z.string(),
  name: z.string(),
  segment: z.string(),
  connector: z.string(),
  description: z.string(),
  status: z.string(),
  icon: z.string(),
});

const propSchema = z.object({
  apps: z.array(appSchema),
  segment: z.string(),
});

export const widgetMetadata: WidgetMetadata = {
  description: "Marketplace dashboard showing available apps across segments",
  props: propSchema,
  exposeAsTool: false,
  metadata: {
    prefersBorder: true,
    autoResize: true,
    widgetDescription: "AI App Marketplace grid with segment filtering",
  },
};

type Props = z.infer<typeof propSchema>;
type App = z.infer<typeof appSchema>;

const segmentColors: Record<string, { bg: string; border: string; badge: string }> = {
  "B2B Enterprise": {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    border: "border-blue-200 dark:border-blue-800",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  },
  "B2G Government": {
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-200 dark:border-emerald-800",
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300",
  },
  Education: {
    bg: "bg-purple-50 dark:bg-purple-950/30",
    border: "border-purple-200 dark:border-purple-800",
    badge: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
  },
};

const connectorColors: Record<string, string> = {
  Chat: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
  Synced: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900 dark:text-cyan-300",
  "Custom MCP": "bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-300",
};

function AppCard({ app }: { app: App }) {
  const colors = segmentColors[app.segment] || segmentColors["B2B Enterprise"];

  return (
    <div
      className={`rounded-xl border p-4 ${colors.bg} ${colors.border} transition-shadow hover:shadow-md`}
    >
      <div className="flex items-start justify-between mb-2">
        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${colors.badge}`}>{app.icon}</span>
        <span
          className={`text-xs font-medium px-2 py-0.5 rounded-full ${
            app.status === "Live"
              ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
              : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
          }`}
        >
          {app.status}
        </span>
      </div>
      <h3 className="font-semibold text-sm text-gray-900 dark:text-white mb-1">
        {app.name}
      </h3>
      <p className="text-xs text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
        {app.description}
      </p>
      <div className="flex gap-1.5 flex-wrap">
        <span
          className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${colors.badge}`}
        >
          {app.segment}
        </span>
        <span
          className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${connectorColors[app.connector] || ""}`}
        >
          {app.connector}
        </span>
      </div>
    </div>
  );
}

export default function MarketplaceDashboard() {
  const { props, isPending, theme } = useWidget<Props>();
  const isDark = theme === "dark";

  if (isPending) {
    return (
      <McpUseProvider autoSize>
        <div className={`rounded-2xl p-8 ${isDark ? "bg-gray-900" : "bg-gray-50"}`}>
          <div className="flex items-center justify-center">
            <div
              className={`animate-spin rounded-full h-10 w-10 border-b-2 ${
                isDark ? "border-blue-400" : "border-blue-600"
              }`}
            />
          </div>
        </div>
      </McpUseProvider>
    );
  }

  // Group by segment
  const grouped: Record<string, App[]> = {};
  for (const app of props.apps) {
    if (!grouped[app.segment]) grouped[app.segment] = [];
    grouped[app.segment].push(app);
  }

  const segmentOrder = ["B2B Enterprise", "B2G Government", "Education"];

  return (
    <McpUseProvider autoSize>
      <div className={`rounded-2xl p-6 ${isDark ? "bg-gray-900" : "bg-white"}`}>
        {/* Header */}
        <div className="mb-6">
          <h1
            className={`text-2xl font-bold mb-1 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            AI App Marketplace
          </h1>
          <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
            {props.segment === "all"
              ? "All segments"
              : props.segment}{" "}
            — {props.apps.length} apps available
          </p>
        </div>

        {/* Connector legend */}
        <div className="flex gap-3 mb-5 flex-wrap">
          {["Chat", "Synced", "Custom MCP"].map((c) => (
            <div key={c} className="flex items-center gap-1.5">
              <span
                className={`w-2 h-2 rounded-full ${
                  c === "Chat"
                    ? "bg-amber-400"
                    : c === "Synced"
                      ? "bg-cyan-400"
                      : "bg-rose-400"
                }`}
              />
              <span
                className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}
              >
                {c}
              </span>
            </div>
          ))}
        </div>

        {/* App grid by segment */}
        {segmentOrder.map((seg) =>
          grouped[seg] ? (
            <div key={seg} className="mb-5 last:mb-0">
              <h2
                className={`text-sm font-semibold mb-3 ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}
              >
                {seg}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {grouped[seg].map((app) => (
                  <AppCard key={app.id} app={app} />
                ))}
              </div>
            </div>
          ) : null
        )}

        {/* Mirror Gateway badge */}
        <div
          className={`mt-5 p-3 rounded-xl text-center ${
            isDark ? "bg-teal-950/30 border border-teal-800" : "bg-teal-50 border border-teal-200"
          }`}
        >
          <p
            className={`text-xs ${isDark ? "text-teal-400" : "text-teal-700"}`}
          >
            All traffic routed through <strong>Mirror Gateway</strong> —
            encrypted · policy enforced · audit logged
          </p>
        </div>
      </div>
    </McpUseProvider>
  );
}
