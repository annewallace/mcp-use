import { McpUseProvider, useWidget, type WidgetMetadata } from "mcp-use/react";
import React from "react";
import { z } from "zod";

const courseSchema = z.object({
  code: z.string(),
  name: z.string(),
  grade: z.string(),
  credits: z.number(),
  instructor: z.string(),
});

const studentSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  program: z.string(),
  year: z.string(),
  gpa: z.number(),
  advisor: z.string(),
  enrollmentStatus: z.string(),
  enrolled: z.string(),
  courses: z.array(courseSchema),
});

const propSchema = z.object({
  student: studentSchema,
});

export const widgetMetadata: WidgetMetadata = {
  description: "Student dashboard showing profile, courses, and GPA",
  props: propSchema,
  exposeAsTool: false,
  metadata: {
    prefersBorder: true,
    autoResize: true,
    widgetDescription: "Student academic profile with course grades",
  },
};

type Props = z.infer<typeof propSchema>;

const gradeColors: Record<string, string> = {
  "A": "text-emerald-600 dark:text-emerald-400",
  "A-": "text-emerald-500 dark:text-emerald-400",
  "B+": "text-blue-600 dark:text-blue-400",
  "B": "text-blue-500 dark:text-blue-400",
  "B-": "text-blue-400 dark:text-blue-500",
  "C+": "text-yellow-600 dark:text-yellow-400",
  "C": "text-yellow-500 dark:text-yellow-400",
};

function getGpaColor(gpa: number): string {
  if (gpa >= 3.7) return "text-emerald-500";
  if (gpa >= 3.3) return "text-blue-500";
  if (gpa >= 3.0) return "text-yellow-500";
  return "text-red-500";
}

export default function StudentDashboard() {
  const { props, isPending, theme } = useWidget<Props>();
  const isDark = theme === "dark";

  if (isPending) {
    return (
      <McpUseProvider autoSize>
        <div
          className={`rounded-2xl p-8 ${
            isDark
              ? "bg-gradient-to-br from-purple-950/20 to-violet-950/20 border border-purple-800"
              : "bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-200"
          }`}
        >
          <div className="flex items-center justify-center">
            <div
              className={`animate-spin rounded-full h-10 w-10 border-b-2 ${
                isDark ? "border-purple-400" : "border-purple-600"
              }`}
            />
          </div>
        </div>
      </McpUseProvider>
    );
  }

  const { student } = props;
  const totalCredits = student.courses.reduce((sum, c) => sum + c.credits, 0);

  return (
    <McpUseProvider autoSize>
      <div
        className={`rounded-2xl p-6 ${
          isDark
            ? "bg-gradient-to-br from-purple-950/20 to-violet-950/20 border border-purple-800"
            : "bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-200"
        }`}
      >
        {/* Header with GPA */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${isDark ? "bg-purple-900 text-purple-300" : "bg-purple-100 text-purple-700"}`}>EDU</span>
              <h2
                className={`text-xl font-bold ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                {student.name}
              </h2>
            </div>
            <p
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
            >
              {student.program} — {student.year}
            </p>
          </div>
          <div className="text-right">
            <div className={`text-3xl font-bold ${getGpaColor(student.gpa)}`}>
              {student.gpa.toFixed(2)}
            </div>
            <div
              className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              GPA
            </div>
          </div>
        </div>

        {/* Student info */}
        <div
          className={`grid grid-cols-2 gap-3 mb-5 p-4 rounded-xl ${
            isDark ? "bg-black/20" : "bg-white/60"
          }`}
        >
          <div>
            <div
              className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              Student ID
            </div>
            <div
              className={`text-sm font-medium ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {student.id}
            </div>
          </div>
          <div>
            <div
              className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              Advisor
            </div>
            <div
              className={`text-sm font-medium ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {student.advisor}
            </div>
          </div>
          <div>
            <div
              className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              Status
            </div>
            <div
              className={`text-sm font-medium ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {student.enrollmentStatus}
            </div>
          </div>
          <div>
            <div
              className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              Credits This Term
            </div>
            <div
              className={`text-sm font-medium ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {totalCredits}
            </div>
          </div>
        </div>

        {/* Courses */}
        <h3
          className={`text-sm font-semibold mb-3 ${
            isDark ? "text-gray-300" : "text-gray-700"
          }`}
        >
          Current Courses
        </h3>
        <div className="space-y-2">
          {student.courses.map((course) => (
            <div
              key={course.code}
              className={`flex items-center justify-between p-3 rounded-lg ${
                isDark ? "bg-black/20" : "bg-white/60"
              }`}
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-mono font-medium ${
                      isDark ? "text-purple-400" : "text-purple-600"
                    }`}
                  >
                    {course.code}
                  </span>
                  <span
                    className={`text-sm ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {course.name}
                  </span>
                </div>
                <div
                  className={`text-xs mt-0.5 ${
                    isDark ? "text-gray-500" : "text-gray-400"
                  }`}
                >
                  {course.instructor} · {course.credits} credits
                </div>
              </div>
              <div
                className={`text-lg font-bold ${
                  gradeColors[course.grade] || "text-gray-500"
                }`}
              >
                {course.grade}
              </div>
            </div>
          ))}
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
            Routed via Mirror Gateway · Synced Connector · FERPA Compliant ·
            Encrypted
          </p>
        </div>
      </div>
    </McpUseProvider>
  );
}
