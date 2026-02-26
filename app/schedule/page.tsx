"use client";
import AppShell from "@/components/AppShell";
import db from "@/data/db.json";
import { useState } from "react";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Briefcase,
  BookOpen,
  Users,
  RotateCcw,
} from "lucide-react";

const typeConfig: Record<
  string,
  { label: string; color: string; icon: typeof Clock }
> = {
  work: {
    label: "作業",
    color: "bg-blue-100 text-blue-700 border-blue-200",
    icon: Briefcase,
  },
  routine: {
    label: "定常",
    color: "bg-slate-100 text-slate-600 border-slate-200",
    icon: RotateCcw,
  },
  break: {
    label: "休憩",
    color: "bg-emerald-100 text-emerald-700 border-emerald-200",
    icon: Coffee,
  },
  training: {
    label: "研修",
    color: "bg-purple-100 text-purple-700 border-purple-200",
    icon: BookOpen,
  },
  meeting: {
    label: "面談",
    color: "bg-amber-100 text-amber-700 border-amber-200",
    icon: Users,
  },
};

export default function SchedulePage() {
  const [selectedDate, setSelectedDate] = useState("2026-02-26");

  const dates = [...new Set(db.schedule.map((s) => s.date))].sort();
  const currentIdx = dates.indexOf(selectedDate);

  const daySchedule = db.schedule
    .filter((s) => s.date === selectedDate)
    .sort((a, b) => a.time.localeCompare(b.time));

  const dayOfWeek = ["日", "月", "火", "水", "木", "金", "土"];
  const d = new Date(selectedDate);
  const dayLabel = `${selectedDate.replace(/-/g, "/")}（${dayOfWeek[d.getDay()]}）`;

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto animate-fadeIn">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">スケジュール</h1>
          <p className="text-slate-500">事業所の日次スケジュール</p>
        </div>

        {/* Date Navigation */}
        <div className="flex items-center justify-between bg-white rounded-xl border border-slate-200 p-3 mb-6">
          <button
            onClick={() => currentIdx > 0 && setSelectedDate(dates[currentIdx - 1])}
            disabled={currentIdx <= 0}
            className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-slate-100 transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={20} className="text-slate-600" />
          </button>
          <div className="text-center">
            <p className="text-lg font-bold text-slate-900">{dayLabel}</p>
            <p className="text-sm text-slate-400">
              {daySchedule.length}件のスケジュール
            </p>
          </div>
          <button
            onClick={() =>
              currentIdx < dates.length - 1 &&
              setSelectedDate(dates[currentIdx + 1])
            }
            disabled={currentIdx >= dates.length - 1}
            className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-slate-100 transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight size={20} className="text-slate-600" />
          </button>
        </div>

        {/* Schedule Timeline */}
        {daySchedule.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-400">
            <Clock size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">この日のスケジュールはありません</p>
          </div>
        ) : (
          <div className="space-y-3">
            {daySchedule.map((s) => {
              const config = typeConfig[s.type] || typeConfig.routine;
              const Icon = config.icon;
              const staff = s.staffId
                ? db.staff.find((st) => st.id === s.staffId)
                : null;

              return (
                <div
                  key={s.id}
                  className={`bg-white rounded-xl border p-4 flex items-start gap-4 ${
                    s.type === "break"
                      ? "border-emerald-100 bg-emerald-50/30"
                      : "border-slate-200"
                  }`}
                >
                  {/* Time */}
                  <div className="text-center shrink-0 w-20">
                    <p className="text-base font-bold text-slate-900 font-mono">
                      {s.time}
                    </p>
                    <p className="text-xs text-slate-400 font-mono">
                      〜{s.endTime}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="w-px h-12 bg-slate-200 shrink-0" />

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${config.color}`}
                      >
                        <Icon size={12} />
                        {config.label}
                      </span>
                    </div>
                    <p className="text-base font-medium text-slate-900">
                      {s.title}
                    </p>
                    {staff && (
                      <p className="text-sm text-slate-500 mt-1">
                        担当: {staff.name}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Date Quick Select */}
        <div className="mt-6 bg-white rounded-xl border border-slate-200 p-4">
          <p className="text-sm font-bold text-slate-700 mb-3">日付を選択</p>
          <div className="flex flex-wrap gap-2">
            {dates.map((date) => {
              const dd = new Date(date);
              return (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
                    date === selectedDate
                      ? "bg-blue-600 text-white"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {dd.getMonth() + 1}/{dd.getDate()}（
                  {dayOfWeek[dd.getDay()]}）
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
