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
    color: "text-amber-700",
    bg: "bg-amber-50 border-amber-200",
    icon: UserCheck,
  },
  staff: {
    label: "職員会議",
    color: "text-blue-700",
    bg: "bg-blue-50 border-blue-200",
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
    color: "text-emerald-700",
    bg: "bg-emerald-50 border-emerald-200",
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
          <h1 className="text-2xl font-bold text-slate-900">カレンダー</h1>
          <p className="text-slate-500">面談・会議・予定の管理</p>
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
              className={`px-4 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
                filter === f.value
                  ? "bg-blue-600 text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Meetings by Date */}
        {Object.keys(grouped).length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-400">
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
                    <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                      {d.getDate()}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {d.getFullYear()}/{d.getMonth() + 1}/{d.getDate()}（
                        {dayOfWeek[d.getDay()]}）
                      </p>
                      <p className="text-xs text-slate-400">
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
                          className={`rounded-xl border p-4 ${config.bg}`}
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
                            <span className="text-sm font-mono text-slate-500">
                              {m.time}〜{m.endTime}
                            </span>
                          </div>
                          <p className="text-base font-medium text-slate-900 mb-2">
                            {m.title}
                          </p>
                          <div className="flex flex-wrap gap-3 text-xs text-slate-500">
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
