"use client";
import AppShell from "@/components/AppShell";
import db from "@/data/db.json";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Search,
  Users,
  Phone,
  Calendar,
  FileText,
  ChevronRight,
  Smile,
  Meh,
  Frown,
} from "lucide-react";

const moodIcon = (m: string) =>
  m === "good" ? (
    <Smile size={14} className="text-[var(--color-secondary)]" />
  ) : m === "fair" ? (
    <Meh size={14} className="text-amber-500" />
  ) : (
    <Frown size={14} className="text-[var(--color-error)]" />
  );

export default function ClientsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = db.clients.filter(
    (c) =>
      c.name.includes(search) ||
      c.disability.includes(search) ||
      c.notes.includes(search)
  );

  const selected = selectedId
    ? db.clients.find((c) => c.id === selectedId)
    : null;

  const clientReports = selectedId
    ? db.dailyReports
        .filter((r) => r.clientId === selectedId)
        .sort((a, b) => b.date.localeCompare(a.date))
    : [];

  if (selected) {
    return (
      <AppShell>
        <div className="max-w-3xl mx-auto animate-fadeIn">
          {/* Back + Header */}
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => setSelectedId(null)}
              aria-label="利用者一覧に戻る"
              className="w-10 h-10 rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center hover:bg-[var(--color-background)] transition cursor-pointer shrink-0"
            >
              <ArrowLeft size={18} className="text-[var(--color-text-secondary)]" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>
                {selected.name}
              </h1>
              <p className="text-[var(--color-text-secondary)]">
                {selected.disability}・{selected.supportLevel}
              </p>
            </div>
          </div>

          {/* Profile Card */}
          <div className="card-neu p-5 mb-6">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-secondary-light)] text-white flex items-center justify-center text-xl font-bold shrink-0">
                {selected.name[0]}
              </div>
              <div>
                <p className="text-lg font-bold text-[var(--color-text-primary)]">
                  {selected.name}
                </p>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {selected.age}歳・{selected.gender}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  label: "障害区分",
                  value: `${selected.disability}（${selected.supportLevel}）`,
                },
                {
                  label: "利用開始日",
                  value: selected.startDate.replace(/-/g, "/"),
                },
                {
                  label: "保護者",
                  value: selected.guardian || "登録なし",
                },
                {
                  label: "緊急連絡先",
                  value: selected.guardianPhone || "登録なし",
                },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs text-[var(--color-text-tertiary)] mb-1">{item.label}</p>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {selected.notes && (
              <div className="mt-4 pt-4 border-t border-[var(--color-border)]">
                <p className="text-xs text-[var(--color-text-tertiary)] mb-1">支援メモ</p>
                <p className="text-sm text-[var(--color-text-secondary)]">{selected.notes}</p>
              </div>
            )}
          </div>

          {/* Report History */}
          <div className="card-neu p-5">
            <h2 className="font-bold text-lg text-[var(--color-text-primary)] mb-4 flex items-center gap-2" style={{ fontFamily: "var(--font-heading)" }}>
              <FileText size={18} className="text-[var(--color-primary)]" />
              支援記録
              <span className="text-sm font-normal text-[var(--color-text-tertiary)]">
                （{clientReports.length}件）
              </span>
            </h2>

            {clientReports.length === 0 ? (
              <div className="text-center py-8 text-[var(--color-text-tertiary)]">
                <FileText size={32} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">支援記録はまだありません</p>
              </div>
            ) : (
              <div className="space-y-3">
                {clientReports.map((r) => {
                  const staff = db.staff.find((s) => s.id === r.staffId);
                  return (
                    <div
                      key={r.id}
                      className="p-4 bg-[var(--color-background)] rounded-[var(--radius-lg)]"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-[var(--color-text-tertiary)]" />
                          <span className="text-sm font-medium text-[var(--color-text-secondary)]">
                            {r.date.replace(/-/g, "/")}
                          </span>
                          <span className="flex items-center gap-1 text-xs">
                            {moodIcon(r.mood)}
                          </span>
                        </div>
                        <span className="text-xs text-[var(--color-text-tertiary)]">
                          {r.arrival}〜{r.departure}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-[var(--color-text-primary)] mb-1">
                        {r.activity}
                      </p>
                      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                        {r.content}
                      </p>
                      {r.notes && (
                        <p className="text-xs text-[var(--color-text-tertiary)] mt-2">
                          備考: {r.notes}
                        </p>
                      )}
                      <p className="text-xs text-[var(--color-text-tertiary)] mt-1">
                        記録者: {staff?.name}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>利用者管理</h1>
            <p className="text-[var(--color-text-secondary)]">
              登録利用者: {db.clients.length}名
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-tertiary)]"
          />
          <input
            type="text"
            placeholder="名前・障害種別・メモで検索"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-neu w-full pl-11 pr-4 py-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] text-base"
          />
        </div>

        {/* Client List */}
        <div className="space-y-3">
          {filtered.map((c) => {
            const recentReport = db.dailyReports
              .filter((r) => r.clientId === c.id)
              .sort((a, b) => b.date.localeCompare(a.date))[0];

            return (
              <button
                key={c.id}
                onClick={() => setSelectedId(c.id)}
                className="w-full card-neu p-4 flex items-center gap-4 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-info-bg)] transition text-left cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-secondary-light)] text-white flex items-center justify-center text-base font-bold shrink-0">
                  {c.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-base font-bold text-[var(--color-text-primary)]">
                      {c.name}
                    </p>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--color-background)] text-[var(--color-text-secondary)]">
                      {c.disability}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--color-info-bg)] text-[var(--color-primary)]">
                      {c.supportLevel}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--color-text-secondary)] truncate">{c.notes}</p>
                  {recentReport && (
                    <p className="text-xs text-[var(--color-text-tertiary)] mt-1">
                      最終記録: {recentReport.date.replace(/-/g, "/")} —{" "}
                      {recentReport.activity}
                    </p>
                  )}
                </div>
                <ChevronRight size={18} className="text-[var(--color-text-tertiary)] shrink-0" />
              </button>
            );
          })}

          {filtered.length === 0 && (
            <div className="text-center py-12 text-[var(--color-text-tertiary)]">
              <Users size={32} className="mx-auto mb-2 opacity-50" />
              <p className="text-sm">該当する利用者が見つかりません</p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
