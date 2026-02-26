"use client";
import AppShell from "@/components/AppShell";
import db from "@/data/db.json";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Users,
  Calendar,
  Clock,
  TrendingUp,
  AlertCircle,
  ChevronRight,
  ClipboardList,
  Smile,
  Meh,
  Frown,
} from "lucide-react";

const moodIcon = (m: string) =>
  m === "good" ? (
    <Smile size={16} className="text-emerald-500" />
  ) : m === "fair" ? (
    <Meh size={16} className="text-amber-500" />
  ) : (
    <Frown size={16} className="text-red-500" />
  );

const moodLabel = (m: string) =>
  m === "good" ? "良好" : m === "fair" ? "普通" : "不調";

export default function DashboardPage() {
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("tp-user") || "{}");
    setUserName(u.name || "");
    setUserRole(u.role || "");
  }, []);

  const today = "2026-02-26";
  const todayReports = db.dailyReports.filter((r) => r.date === today);
  const todaySchedule = db.schedule.filter((s) => s.date === today);
  const upcomingMeetings = db.meetings.filter((m) => m.date >= today).slice(0, 3);
  const presentClients = todayReports.map((r) => r.clientId);
  const todayClients = db.clients.filter((c) => presentClients.includes(c.id));

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto animate-fadeIn">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">
            おはようございます、{userName.split(" ")[0]}さん
          </h1>
          <p className="text-slate-500">
            {today.replace(/-/g, "/")}（水）の業務状況
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            {
              label: "本日の利用者",
              value: `${todayClients.length}名`,
              icon: Users,
              color: "text-blue-600",
              bg: "bg-blue-50",
            },
            {
              label: "日報作成済",
              value: `${todayReports.length}件`,
              icon: FileText,
              color: "text-emerald-600",
              bg: "bg-emerald-50",
            },
            {
              label: "本日の予定",
              value: `${todaySchedule.length}件`,
              icon: ClipboardList,
              color: "text-purple-600",
              bg: "bg-purple-50",
            },
            {
              label: "今後の面談",
              value: `${upcomingMeetings.length}件`,
              icon: Calendar,
              color: "text-amber-600",
              bg: "bg-amber-50",
            },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-white rounded-xl border border-slate-200 p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className={`w-8 h-8 rounded-lg ${s.bg} flex items-center justify-center`}
                >
                  <s.icon size={16} className={s.color} />
                </div>
                <span className="text-sm text-slate-500">{s.label}</span>
              </div>
              <p className="text-2xl font-bold text-slate-900">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Today's Reports */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                <FileText size={18} className="text-blue-600" />
                本日の日報
              </h2>
              <Link
                href="/daily-reports"
                className="text-sm text-blue-600 hover:underline flex items-center gap-1"
              >
                すべて見る
                <ChevronRight size={14} />
              </Link>
            </div>

            {todayReports.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <FileText size={32} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">本日の日報はまだありません</p>
                <Link
                  href="/daily-reports/new"
                  className="text-sm text-blue-600 hover:underline mt-2 inline-block"
                >
                  日報を作成する
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {todayReports.map((r) => {
                  const client = db.clients.find((c) => c.id === r.clientId);
                  const staff = db.staff.find((s) => s.id === r.staffId);
                  return (
                    <div
                      key={r.id}
                      className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl"
                    >
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-sm font-bold text-blue-700 shrink-0">
                        {client?.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900">
                          {client?.name}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {r.activity} — {staff?.name}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs">
                        {moodIcon(r.mood)}
                        <span className="text-slate-500">
                          {moodLabel(r.mood)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Today's Schedule */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                <Clock size={18} className="text-purple-600" />
                本日のスケジュール
              </h2>
              <Link
                href="/schedule"
                className="text-sm text-blue-600 hover:underline flex items-center gap-1"
              >
                すべて見る
                <ChevronRight size={14} />
              </Link>
            </div>
            <div className="space-y-2">
              {todaySchedule.map((s) => {
                const typeColor =
                  s.type === "work"
                    ? "bg-blue-100 text-blue-700"
                    : s.type === "routine"
                      ? "bg-slate-100 text-slate-600"
                      : s.type === "break"
                        ? "bg-emerald-100 text-emerald-700"
                        : s.type === "training"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-amber-100 text-amber-700";
                return (
                  <div
                    key={s.id}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition"
                  >
                    <div className="text-sm font-mono text-slate-500 w-24 shrink-0">
                      {s.time}〜{s.endTime}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900">
                        {s.title}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColor}`}
                    >
                      {s.type === "work"
                        ? "作業"
                        : s.type === "routine"
                          ? "定常"
                          : s.type === "break"
                            ? "休憩"
                            : s.type === "training"
                              ? "研修"
                              : "面談"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming Meetings */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                <Calendar size={18} className="text-amber-600" />
                今後の予定
              </h2>
              <Link
                href="/calendar"
                className="text-sm text-blue-600 hover:underline flex items-center gap-1"
              >
                カレンダーを見る
                <ChevronRight size={14} />
              </Link>
            </div>
            <div className="space-y-3">
              {upcomingMeetings.map((m) => {
                const typeColor =
                  m.type === "guardian"
                    ? "bg-amber-100 text-amber-700"
                    : m.type === "staff"
                      ? "bg-blue-100 text-blue-700"
                      : m.type === "planning"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-emerald-100 text-emerald-700";
                const typeLabel =
                  m.type === "guardian"
                    ? "保護者面談"
                    : m.type === "staff"
                      ? "職員会議"
                      : m.type === "planning"
                        ? "支援計画"
                        : "外部";
                return (
                  <div
                    key={m.id}
                    className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl"
                  >
                    <div className="text-center shrink-0 w-12">
                      <p className="text-xs text-slate-400">
                        {m.date.split("-")[1]}/{m.date.split("-")[2]}
                      </p>
                      <p className="text-sm font-bold text-slate-700">
                        {m.time}
                      </p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {m.title}
                      </p>
                      <p className="text-xs text-slate-500">{m.location}</p>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${typeColor}`}
                    >
                      {typeLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
              <TrendingUp size={18} className="text-emerald-600" />
              クイック操作
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  href: "/daily-reports/new",
                  label: "日報を作成する",
                  icon: FileText,
                  color: "from-blue-600 to-cyan-500",
                },
                {
                  href: "/clients",
                  label: "利用者一覧を見る",
                  icon: Users,
                  color: "from-emerald-500 to-teal-500",
                },
                {
                  href: "/schedule",
                  label: "スケジュール確認",
                  icon: ClipboardList,
                  color: "from-purple-500 to-indigo-500",
                },
                {
                  href: "/calendar",
                  label: "カレンダーを見る",
                  icon: Calendar,
                  color: "from-amber-500 to-orange-500",
                },
              ].map((a) => (
                <Link
                  key={a.href}
                  href={a.href}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition text-center"
                >
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${a.color} flex items-center justify-center`}
                  >
                    <a.icon size={20} className="text-white" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">
                    {a.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
