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
    color: "bg-[var(--color-info-bg)] text-[var(--color-primary)] border-[var(--color-primary)]",
    icon: Briefcase,
  },
  routine: {
    label: "定常",
    color: "bg-slate-100 text-slate-600 border-slate-200",
    icon: RotateCcw,
  },
  break: {
    label: "休憩",
    color: "bg-[var(--color-success-bg)] text-[var(--color-secondary)] border-[var(--color-secondary)]",
    icon: Coffee,
  },
  training: {
    label: "研修",
    color: "bg-purple-50 text-purple-700 border-purple-200",
    icon: BookOpen,
  },
  meeting: {
    label: "面談",
    color: "bg-[var(--color-warning-bg)] text-[var(--color-warning)] border-[var(--color-warning)]",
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
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>スケジュール</h1>
          <p className="text-[var(--color-text-secondary)]">事業所の日次スケジュール</p>
        </div>

        {/* Date Navigation */}
        <div className="flex items-center justify-between card-neu p-3 mb-6">
          <button
            onClick={() => currentIdx > 0 && setSelectedDate(dates[currentIdx - 1])}
            disabled={currentIdx <= 0}
            className="w-10 h-10 rounded-[var(--radius-lg)] flex items-center justify-center hover:bg-[var(--color-border)] transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={20} className="text-[var(--color-text-secondary)]" />
          </button>
          <div className="text-center">
            <p className="text-lg font-bold text-[var(--color-text-primary)]">{dayLabel}</p>
            <p className="text-sm text-[var(--color-text-tertiary)]">
              {daySchedule.length}件のスケジュール
            </p>
          </div>
          <button
            onClick={() =>
              currentIdx < dates.length - 1 &&
              setSelectedDate(dates[currentIdx + 1])
            }
            disabled={currentIdx >= dates.length - 1}
            className="w-10 h-10 rounded-[var(--radius-lg)] flex items-center justify-center hover:bg-[var(--color-border)] transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight size={20} className="text-[var(--color-text-secondary)]" />
          </button>
        </div>

        {/* Schedule Timeline */}
        {daySchedule.length === 0 ? (
          <div className="card-neu p-8 text-center text-[var(--color-text-tertiary)]">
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
                  className={`bg-[var(--color-surface)] rounded-[var(--radius-lg)] border p-4 flex items-start gap-4 ${
                    s.type === "break"
                      ? "border-[var(--color-secondary)] bg-[var(--color-success-bg)]"
                      : "border-[var(--color-border)]"
                  }`}
                >
                  {/* Time */}
                  <div className="text-center shrink-0 w-20">
                    <p className="text-base font-bold text-[var(--color-text-primary)] font-mono">
                      {s.time}
                    </p>
                    <p className="text-xs text-[var(--color-text-tertiary)] font-mono">
                      〜{s.endTime}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="w-px h-12 bg-[var(--color-border)] shrink-0" />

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
                    <p className="text-base font-medium text-[var(--color-text-primary)]">
                      {s.title}
                    </p>
                    {staff && (
                      <p className="text-sm text-[var(--color-text-secondary)] mt-1">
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
        <div className="mt-6 card-neu p-4">
          <p className="text-sm font-bold text-[var(--color-text-secondary)] mb-3">日付を選択</p>
          <div className="flex flex-wrap gap-2">
            {dates.map((date) => {
              const dd = new Date(date);
              return (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`px-4 py-2 rounded-[var(--radius-lg)] text-sm font-medium transition cursor-pointer ${
                    date === selectedDate
                      ? "bg-[var(--color-primary)] text-white"
                      : "bg-[var(--color-background)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border)]"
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
