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
  ChevronRight,
  ClipboardList,
  Smile,
  Meh,
  Frown,
} from "lucide-react";

const moodIcon = (m: string) =>
  m === "good" ? (
    <Smile size={16} className="text-[var(--color-secondary)]" />
  ) : m === "fair" ? (
    <Meh size={16} className="text-[var(--color-warning)]" />
  ) : (
    <Frown size={16} className="text-[var(--color-error)]" />
  );

const moodLabel = (m: string) =>
  m === "good" ? "良好" : m === "fair" ? "普通" : "不調";

export default function DashboardPage() {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("tp-user") || "{}");
    setUserName(u.name || "");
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
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
            おはようございます、{userName.split(" ")[0]}さん
          </h1>
          <p className="text-[var(--color-text-secondary)]">{today.replace(/-/g, "/")}（水）の業務状況</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "本日の利用者", value: `${todayClients.length}名`, icon: Users, iconColor: "text-[var(--color-primary)]", iconBg: "bg-[var(--color-info-bg)]" },
            { label: "日報作成済", value: `${todayReports.length}件`, icon: FileText, iconColor: "text-[var(--color-secondary)]", iconBg: "bg-[var(--color-success-bg)]" },
            { label: "本日の予定", value: `${todaySchedule.length}件`, icon: ClipboardList, iconColor: "text-purple-600", iconBg: "bg-purple-50" },
            { label: "今後の面談", value: `${upcomingMeetings.length}件`, icon: Calendar, iconColor: "text-[var(--color-warning)]", iconBg: "bg-[var(--color-warning-bg)]" },
          ].map((s) => (
            <div key={s.label} className="stat-card">
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-9 h-9 rounded-[var(--radius-sm)] ${s.iconBg} flex items-center justify-center`}>
                  <s.icon size={18} className={s.iconColor} />
                </div>
                <span className="text-sm text-[var(--color-text-secondary)]">{s.label}</span>
              </div>
              <p className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>{s.value}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Today's Reports */}
          <div className="card-neu p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg text-[var(--color-text-primary)] flex items-center gap-2" style={{ fontFamily: "var(--font-heading)" }}>
                <FileText size={18} className="text-[var(--color-primary)]" />
                本日の日報
              </h2>
              <Link href="/daily-reports" className="text-sm text-[var(--color-primary)] hover:underline flex items-center gap-1">
                すべて見る<ChevronRight size={14} />
              </Link>
            </div>
            {todayReports.length === 0 ? (
              <div className="text-center py-8 text-[var(--color-text-tertiary)]">
                <FileText size={32} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">本日の日報はまだありません</p>
                <Link href="/daily-reports/new" className="text-sm text-[var(--color-primary)] hover:underline mt-2 inline-block">日報を作成する</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {todayReports.map((r) => {
                  const client = db.clients.find((c) => c.id === r.clientId);
                  const staff = db.staff.find((s) => s.id === r.staffId);
                  return (
                    <div key={r.id} className="flex items-center gap-3 p-3 bg-[var(--color-background)] rounded-[var(--radius-md)] border border-[var(--color-border)]">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-secondary-light)] flex items-center justify-center text-sm font-bold text-white shrink-0">{client?.name[0]}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[var(--color-text-primary)]">{client?.name}</p>
                        <p className="text-xs text-[var(--color-text-secondary)] truncate">{r.activity} — {staff?.name}</p>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs">{moodIcon(r.mood)}<span className="text-[var(--color-text-secondary)]">{moodLabel(r.mood)}</span></div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Today's Schedule */}
          <div className="card-neu p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg text-[var(--color-text-primary)] flex items-center gap-2" style={{ fontFamily: "var(--font-heading)" }}>
                <Clock size={18} className="text-purple-600" />
                本日のスケジュール
              </h2>
              <Link href="/schedule" className="text-sm text-[var(--color-primary)] hover:underline flex items-center gap-1">
                すべて見る<ChevronRight size={14} />
              </Link>
            </div>
            <div className="space-y-2">
              {todaySchedule.map((s) => {
                const typeColor = s.type === "work" ? "bg-[var(--color-info-bg)] text-[var(--color-primary)]" : s.type === "routine" ? "bg-slate-100 text-slate-600" : s.type === "break" ? "bg-[var(--color-success-bg)] text-[var(--color-secondary)]" : s.type === "training" ? "bg-purple-50 text-purple-700" : "bg-[var(--color-warning-bg)] text-[var(--color-warning)]";
                return (
                  <div key={s.id} className="flex items-center gap-3 p-3 rounded-[var(--radius-md)] hover:bg-[var(--color-background)] transition-all duration-200">
                    <div className="text-sm font-mono text-[var(--color-text-secondary)] w-24 shrink-0">{s.time}〜{s.endTime}</div>
                    <div className="flex-1"><p className="text-sm font-medium text-[var(--color-text-primary)]">{s.title}</p></div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${typeColor}`}>
                      {s.type === "work" ? "作業" : s.type === "routine" ? "定常" : s.type === "break" ? "休憩" : s.type === "training" ? "研修" : "面談"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming Meetings */}
          <div className="card-neu p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg text-[var(--color-text-primary)] flex items-center gap-2" style={{ fontFamily: "var(--font-heading)" }}>
                <Calendar size={18} className="text-[var(--color-warning)]" />
                今後の予定
              </h2>
              <Link href="/calendar" className="text-sm text-[var(--color-primary)] hover:underline flex items-center gap-1">
                カレンダーを見る<ChevronRight size={14} />
              </Link>
            </div>
            <div className="space-y-3">
              {upcomingMeetings.map((m) => {
                const typeColor = m.type === "guardian" ? "bg-[var(--color-warning-bg)] text-[var(--color-warning)]" : m.type === "staff" ? "bg-[var(--color-info-bg)] text-[var(--color-primary)]" : m.type === "planning" ? "bg-purple-50 text-purple-700" : "bg-[var(--color-success-bg)] text-[var(--color-secondary)]";
                const typeLabel = m.type === "guardian" ? "保護者面談" : m.type === "staff" ? "職員会議" : m.type === "planning" ? "支援計画" : "外部";
                return (
                  <div key={m.id} className="flex items-center gap-3 p-3 bg-[var(--color-background)] rounded-[var(--radius-md)] border border-[var(--color-border)]">
                    <div className="text-center shrink-0 w-12">
                      <p className="text-xs text-[var(--color-text-tertiary)]">{m.date.split("-")[1]}/{m.date.split("-")[2]}</p>
                      <p className="text-sm font-bold text-[var(--color-text-primary)]">{m.time}</p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">{m.title}</p>
                      <p className="text-xs text-[var(--color-text-secondary)]">{m.location}</p>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium shrink-0 ${typeColor}`}>{typeLabel}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card-neu p-5">
            <h2 className="font-bold text-lg text-[var(--color-text-primary)] mb-4 flex items-center gap-2" style={{ fontFamily: "var(--font-heading)" }}>
              <TrendingUp size={18} className="text-[var(--color-secondary)]" />
              クイック操作
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { href: "/daily-reports/new", label: "日報を作成する", icon: FileText, gradient: "from-[var(--color-primary)] to-[var(--color-secondary)]" },
                { href: "/clients", label: "利用者一覧を見る", icon: Users, gradient: "from-[var(--color-secondary)] to-[var(--color-secondary-light)]" },
                { href: "/schedule", label: "スケジュール確認", icon: ClipboardList, gradient: "from-purple-500 to-indigo-500" },
                { href: "/calendar", label: "カレンダーを見る", icon: Calendar, gradient: "from-[var(--color-warning)] to-orange-500" },
              ].map((a) => (
                <Link key={a.href} href={a.href} className="flex flex-col items-center gap-2 p-4 rounded-[var(--radius-md)] bg-[var(--color-background)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-card)] transition-all duration-200 text-center">
                  <div className={`w-11 h-11 rounded-[var(--radius-md)] bg-gradient-to-br ${a.gradient} flex items-center justify-center shadow-md`}>
                    <a.icon size={20} className="text-white" />
                  </div>
                  <span className="text-sm font-medium text-[var(--color-text-primary)]">{a.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
