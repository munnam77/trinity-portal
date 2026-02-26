"use client";
import AppShell from "@/components/AppShell";
import db from "@/data/db.json";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Smile, Meh, Frown } from "lucide-react";

export default function NewDailyReportPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    clientId: "",
    date: "2026-02-26",
    arrival: "09:00",
    departure: "16:00",
    mood: "good",
    activity: "",
    content: "",
    health: "良好",
    lunch: true,
    notes: "",
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => router.push("/daily-reports"), 1500);
  };

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto animate-fadeIn">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => router.push("/daily-reports")}
            aria-label="日報一覧に戻る"
            className="w-10 h-10 rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center hover:bg-[var(--color-background)] transition cursor-pointer shrink-0"
          >
            <ArrowLeft size={18} className="text-[var(--color-text-secondary)]" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-heading)" }}>日報を作成する</h1>
            <p className="text-[var(--color-text-secondary)]">利用者の支援記録を入力してください</p>
          </div>
        </div>

        {saved ? (
          <div className="bg-[var(--color-success-bg)] border border-[var(--color-secondary)] rounded-[var(--radius-lg)] p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-[var(--color-success-bg)] flex items-center justify-center mx-auto mb-4">
              <Save size={28} className="text-[var(--color-secondary)]" />
            </div>
            <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-2" style={{ fontFamily: "var(--font-heading)" }}>保存しました</h2>
            <p className="text-[var(--color-secondary)]">日報一覧に戻ります...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card-neu p-6 space-y-6">
            {/* Client selection */}
            <div>
              <label className="block text-sm font-bold text-[var(--color-text-primary)] mb-2">
                利用者 <span className="text-[var(--color-error)] text-xs ml-1">必須</span>
              </label>
              <select
                required
                value={form.clientId}
                onChange={(e) => setForm({ ...form, clientId: e.target.value })}
                className="input-neu w-full px-4 py-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] text-base"
              >
                <option value="">選択してください</option>
                {db.clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}（{c.disability}）
                  </option>
                ))}
              </select>
            </div>

            {/* Date + Time */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-bold text-[var(--color-text-primary)] mb-2">
                  日付 <span className="text-[var(--color-error)] text-xs ml-1">必須</span>
                </label>
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="input-neu w-full px-4 py-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[var(--color-text-primary)] mb-2">出勤時間</label>
                <input
                  type="time"
                  value={form.arrival}
                  onChange={(e) => setForm({ ...form, arrival: e.target.value })}
                  className="input-neu w-full px-4 py-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[var(--color-text-primary)] mb-2">退勤時間</label>
                <input
                  type="time"
                  value={form.departure}
                  onChange={(e) => setForm({ ...form, departure: e.target.value })}
                  className="input-neu w-full px-4 py-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] text-base"
                />
              </div>
            </div>

            {/* Mood */}
            <div>
              <label className="block text-sm font-bold text-[var(--color-text-primary)] mb-2">本日の様子</label>
              <div className="flex gap-3">
                {[
                  { value: "good", label: "良好", icon: Smile, color: "border-[var(--color-secondary)] bg-[var(--color-success-bg)] text-[var(--color-secondary)]" },
                  { value: "fair", label: "普通", icon: Meh, color: "border-[var(--color-warning)] bg-[var(--color-warning-bg)] text-[var(--color-warning)]" },
                  { value: "poor", label: "不調", icon: Frown, color: "border-[var(--color-error)] bg-[var(--color-error-bg)] text-[var(--color-error)]" },
                ].map((m) => (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => setForm({ ...form, mood: m.value })}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-[var(--radius-lg)] border-2 transition cursor-pointer font-medium ${
                      form.mood === m.value ? m.color : "border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-background)]"
                    }`}
                  >
                    <m.icon size={20} />
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Activity */}
            <div>
              <label className="block text-sm font-bold text-[var(--color-text-primary)] mb-2">
                活動内容 <span className="text-[var(--color-error)] text-xs ml-1">必須</span>
              </label>
              <input
                type="text"
                required
                placeholder="例: 軽作業（封入作業）、PC作業（データ入力）"
                value={form.activity}
                onChange={(e) => setForm({ ...form, activity: e.target.value })}
                className="input-neu w-full px-4 py-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] text-base"
              />
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-bold text-[var(--color-text-primary)] mb-2">
                支援記録・観察内容 <span className="text-[var(--color-error)] text-xs ml-1">必須</span>
              </label>
              <textarea
                required
                rows={5}
                placeholder="利用者の様子、作業の進捗、特記事項などを記録してください"
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="input-neu w-full px-4 py-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] text-base resize-none"
              />
            </div>

            {/* Health + Lunch */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-[var(--color-text-primary)] mb-2">健康状態</label>
                <select
                  value={form.health}
                  onChange={(e) => setForm({ ...form, health: e.target.value })}
                  className="input-neu w-full px-4 py-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] text-base"
                >
                  <option>良好</option>
                  <option>やや不調</option>
                  <option>不調</option>
                  <option>体調不良で早退</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-[var(--color-text-primary)] mb-2">昼食</label>
                <div className="flex gap-3">
                  {[true, false].map((v) => (
                    <button
                      key={String(v)}
                      type="button"
                      onClick={() => setForm({ ...form, lunch: v })}
                      className={`flex-1 py-3 rounded-[var(--radius-lg)] border-2 transition cursor-pointer font-medium ${
                        form.lunch === v
                          ? "border-[var(--color-primary)] bg-[var(--color-info-bg)] text-[var(--color-primary-dark)]"
                          : "border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-background)]"
                      }`}
                    >
                      {v ? "あり" : "なし"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-bold text-[var(--color-text-primary)] mb-2">備考</label>
              <textarea
                rows={2}
                placeholder="引き継ぎ事項や次回の予定など"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="input-neu w-full px-4 py-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] text-base resize-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn-primary w-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-white py-4 rounded-[var(--radius-lg)] font-bold text-base hover:shadow-lg hover:shadow-[rgba(8,145,178,0.25)] transition active:scale-[0.98] cursor-pointer"
            >
              <Save size={18} className="inline mr-2" />
              日報を保存する
            </button>
          </form>
        )}
      </div>
    </AppShell>
  );
}
