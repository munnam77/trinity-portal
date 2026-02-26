"use client";
import AppShell from "@/components/AppShell";
import db from "@/data/db.json";
import { useState } from "react";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Users,
  ClipboardList,
  Globe,
  UserCheck,
} from "lucide-react";

const typeConfig: Record<
  string,
  { label: string; color: string; bg: string; icon: typeof Users }
> = {
  guardian: {
    label: "保護者面談",
    color: "text-[var(--color-warning)]",
    bg: "bg-[var(--color-warning-bg)] border-[var(--color-warning)]",
    icon: UserCheck,
  },
  staff: {
    label: "職員会議",
    color: "text-[var(--color-primary)]",
    bg: "bg-[var(--color-info-bg)] border-[var(--color-primary)]",
    icon: Users,
  },
  planning: {
    label: "支援計画",
    color: "text-purple-700",
    bg: "bg-purple-50 border-purple-200",
    icon: ClipboardList,
  },
  external: {
    label: "外部",
    color: "text-[var(--color-secondary)]",
    bg: "bg-[var(--color-success-bg)] border-[var(--color-secondary)]",
    icon: Globe,
  },
};

export default function CalendarPage() {
  const [filter, setFilter] = useState<string>("all");

  const meetings = db.meetings
    .filter((m) => filter === "all" || m.type === filter)
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));

  const grouped = meetings.reduce(
    (acc, m) => {
      if (!acc[m.date]) acc[m.date] = [];
      acc[m.date].push(m);
      return acc;
    },
    {} as Record<string, typeof meetings>
  );

  const dayOfWeek = ["日", "月", "火", "水", "木", "金", "土"];

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto animate-fadeIn">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>カレンダー</h1>
          <p className="text-[var(--color-text-secondary)]">面談・会議・予定の管理</p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { value: "all", label: "すべて" },
            { value: "guardian", label: "保護者面談" },
            { value: "staff", label: "職員会議" },
            { value: "planning", label: "支援計画" },
            { value: "external", label: "外部" },
          ].map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-2 rounded-[var(--radius-lg)] text-sm font-medium transition cursor-pointer ${
                filter === f.value
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-background)]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Meetings by Date */}
        {Object.keys(grouped).length === 0 ? (
          <div className="card-neu p-8 text-center text-[var(--color-text-tertiary)]">
            <CalendarIcon size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">該当する予定はありません</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(grouped).map(([date, items]) => {
              const d = new Date(date);
              return (
                <div key={date}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-10 h-10 rounded-[var(--radius-lg)] bg-[var(--color-primary)] flex items-center justify-center text-white font-bold text-sm">
                      {d.getDate()}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[var(--color-text-primary)]">
                        {d.getFullYear()}/{d.getMonth() + 1}/{d.getDate()}（
                        {dayOfWeek[d.getDay()]}）
                      </p>
                      <p className="text-xs text-[var(--color-text-tertiary)]">
                        {items.length}件の予定
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 ml-12">
                    {items.map((m) => {
                      const config = typeConfig[m.type] || typeConfig.external;
                      const Icon = config.icon;
                      const client = m.clientId
                        ? db.clients.find((c) => c.id === m.clientId)
                        : null;
                      const staff = m.staffId
                        ? db.staff.find((s) => s.id === m.staffId)
                        : null;

                      return (
                        <div
                          key={m.id}
                          className={`rounded-[var(--radius-lg)] border p-4 ${config.bg}`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Icon size={16} className={config.color} />
                              <span
                                className={`text-xs font-medium ${config.color}`}
                              >
                                {config.label}
                              </span>
                            </div>
                            <span className="text-sm font-mono text-[var(--color-text-secondary)]">
                              {m.time}〜{m.endTime}
                            </span>
                          </div>
                          <p className="text-base font-medium text-[var(--color-text-primary)] mb-2">
                            {m.title}
                          </p>
                          <div className="flex flex-wrap gap-3 text-xs text-[var(--color-text-secondary)]">
                            {m.location && (
                              <span className="flex items-center gap-1">
                                <MapPin size={12} />
                                {m.location}
                              </span>
                            )}
                            {staff && (
                              <span className="flex items-center gap-1">
                                <Users size={12} />
                                {staff.name}
                              </span>
                            )}
                            {client && (
                              <span className="flex items-center gap-1">
                                <UserCheck size={12} />
                                {client.name}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
