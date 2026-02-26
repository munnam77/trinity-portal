"use client";
import { useRouter } from "next/navigation";
import db from "@/data/db.json";
import { Shield, UserCheck } from "lucide-react";

const roles = [
  {
    staff: db.staff[0],
    icon: Shield,
    label: "管理者としてログイン",
    desc: "全機能にアクセス可能",
    color: "from-blue-600 to-cyan-500",
    border: "border-blue-200",
    bg: "bg-blue-50",
    text: "text-blue-700",
  },
  {
    staff: db.staff[1],
    icon: UserCheck,
    label: "職員としてログイン",
    desc: "日報入力・スケジュール確認",
    color: "from-emerald-500 to-teal-500",
    border: "border-emerald-200",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
  },
];

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (staff: (typeof db.staff)[0]) => {
    localStorage.setItem("tp-user", JSON.stringify(staff));
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fadeIn">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200">
            <span className="text-white text-3xl font-bold">T</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">
            トリニティ業務ポータル
          </h1>
          <p className="text-slate-500 mt-2">
            福祉事業所向け業務管理システム
          </p>
        </div>

        {/* Role selection */}
        <div className="space-y-4">
          {roles.map((r) => (
            <button
              key={r.staff.id}
              onClick={() => handleLogin(r.staff)}
              className={`w-full flex items-center gap-4 p-5 bg-white rounded-2xl border-2 ${r.border} hover:shadow-md transition active:scale-[0.98] cursor-pointer text-left`}
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${r.color} flex items-center justify-center shrink-0`}
              >
                <r.icon size={26} className="text-white" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-900 text-base">
                  {r.label}
                </p>
                <p className="text-sm text-slate-500">{r.desc}</p>
                <p className={`text-sm font-medium ${r.text} mt-1`}>
                  {r.staff.name}（{r.staff.position}）
                </p>
              </div>
            </button>
          ))}
        </div>

        <p className="text-center text-xs text-slate-400 mt-8">
          デモ版 — ワンクリックでログインできます
        </p>
      </div>
    </div>
  );
}
