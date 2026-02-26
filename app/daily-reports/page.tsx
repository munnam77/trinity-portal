"use client";
import AppShell from "@/components/AppShell";
import db from "@/data/db.json";
import Link from "next/link";
import { useState } from "react";
import { FileText, Plus, Smile, Meh, Frown, Search, Filter } from "lucide-react";

const moodIcon = (m: string) =>
  m === "good" ? <Smile size={16} className="text-emerald-500" /> : m === "fair" ? <Meh size={16} className="text-amber-500" /> : <Frown size={16} className="text-red-500" />;

export default function DailyReportsPage() {
  const [dateFilter, setDateFilter] = useState("2026-02-26");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = db.dailyReports
    .filter((r) => !dateFilter || r.date === dateFilter)
    .filter((r) => {
      if (!searchQuery) return true;
      const client = db.clients.find((c) => c.id === r.clientId);
      return client?.name.includes(searchQuery) || r.activity.includes(searchQuery) || r.content.includes(searchQuery);
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto animate-fadeIn">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">日報管理</h1>
            <p className="text-slate-500">利用者の日々の支援記録</p>
          </div>
          <Link
            href="/daily-reports/new"
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-blue-200 transition active:scale-[0.98] text-base"
          >
            <Plus size={20} />
            日報を作成する
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="利用者名・活動内容で検索"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-base focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-4 py-3 rounded-xl border border-slate-200 bg-white text-base"
          />
        </div>

        {/* Reports list */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-slate-200">
            <FileText size={48} className="mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500">該当する日報がありません</p>
            <Link href="/daily-reports/new" className="text-blue-600 hover:underline mt-2 inline-block text-sm">
              新しい日報を作成する
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((r) => {
              const client = db.clients.find((c) => c.id === r.clientId);
              const staff = db.staff.find((s) => s.id === r.staffId);
              return (
                <div key={r.id} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-sm transition">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-lg font-bold text-blue-700 shrink-0">
                      {client?.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1 flex-wrap">
                        <h3 className="font-bold text-slate-900">{client?.name}</h3>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">{r.date.replace(/-/g, "/")}</span>
                        <div className="flex items-center gap-1">
                          {moodIcon(r.mood)}
                          <span className="text-xs text-slate-500">{r.mood === "good" ? "良好" : r.mood === "fair" ? "普通" : "不調"}</span>
                        </div>
                      </div>
                      <p className="text-sm text-blue-600 font-medium mb-1">{r.activity}</p>
                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">{r.content}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                        <span>出勤 {r.arrival}〜{r.departure}</span>
                        <span>健康: {r.health}</span>
                        <span>昼食: {r.lunch ? "あり" : "なし"}</span>
                        <span>記録者: {staff?.name}</span>
                      </div>
                      {r.notes && (
                        <p className="text-xs text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg mt-2 inline-block">
                          備考: {r.notes}
                        </p>
                      )}
                    </div>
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
