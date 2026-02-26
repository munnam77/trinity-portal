"use client";
import AppShell from "@/components/AppShell";
import db from "@/data/db.json";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  Shield,
  Mail,
  FileText,
  Lock,
} from "lucide-react";

export default function StaffPage() {
  const router = useRouter();
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("tp-user") || "{}");
    setUserRole(u.role || "");
    if (u.role === "職員") {
      router.push("/dashboard");
    }
  }, [router]);

  if (userRole !== "管理者") {
    return null;
  }

  const getReportCount = (staffId: string) =>
    db.dailyReports.filter((r) => r.staffId === staffId).length;

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Shield size={24} className="text-blue-600" />
              職員管理
            </h1>
            <p className="text-slate-500">
              登録職員: {db.staff.length}名
            </p>
          </div>
        </div>

        {/* Admin Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <Lock size={18} className="text-blue-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-medium text-blue-800">
              管理者専用ページ
            </p>
            <p className="text-xs text-blue-600">
              このページはサービス管理責任者のみアクセス可能です
            </p>
          </div>
        </div>

        {/* Staff Cards */}
        <div className="space-y-4">
          {db.staff.map((s) => {
            const reportCount = getReportCount(s.id);
            const isAdmin = s.role === "管理者";

            return (
              <div
                key={s.id}
                className={`bg-white rounded-xl border p-5 ${
                  isAdmin ? "border-blue-200" : "border-slate-200"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold shrink-0 ${
                      isAdmin
                        ? "bg-blue-100 text-blue-700"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {s.name[0]}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-lg font-bold text-slate-900">
                        {s.name}
                      </p>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          isAdmin
                            ? "bg-blue-100 text-blue-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {s.role}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500">{s.position}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <Mail size={14} className="text-slate-400" />
                    <span className="text-sm text-slate-600">{s.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText size={14} className="text-slate-400" />
                    <span className="text-sm text-slate-600">
                      日報作成: {reportCount}件
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
