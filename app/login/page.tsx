"use client";
import { useRouter } from "next/navigation";
import db from "@/data/db.json";
import { Shield, UserCheck, Heart } from "lucide-react";

const roles = [
  {
    staff: db.staff[0],
    icon: Shield,
    label: "管理者としてログイン",
    desc: "全機能にアクセス可能",
    gradient: "from-[var(--color-primary)] to-[var(--color-primary-dark)]",
  },
  {
    staff: db.staff[1],
    icon: UserCheck,
    label: "職員としてログイン",
    desc: "日報入力・スケジュール確認",
    gradient: "from-[var(--color-secondary)] to-[var(--color-secondary-light)]",
  },
];

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (staff: (typeof db.staff)[0]) => {
    localStorage.setItem("tp-user", JSON.stringify(staff));
    router.push("/dashboard");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: "linear-gradient(135deg, var(--color-background) 0%, var(--color-info-bg) 50%, var(--color-success-bg) 100%)",
      }}
    >
      <div className="w-full max-w-md animate-fadeIn">
        {/* Logo — neumorphic */}
        <div className="text-center mb-10">
          <div
            className="w-20 h-20 rounded-[var(--radius-xl)] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center mx-auto mb-5"
            style={{ boxShadow: "0 12px 32px rgba(8, 145, 178, 0.3)" }}
          >
            <Heart size={36} className="text-white" fill="white" />
          </div>
          <h1
            className="text-3xl font-bold text-[var(--color-text-primary)]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            トリニティ業務ポータル
          </h1>
          <p className="text-[var(--color-text-secondary)] mt-2 text-base">
            福祉事業所向け業務管理システム
          </p>
        </div>

        {/* Role selection — neumorphic cards */}
        <div className="space-y-4">
          {roles.map((r) => (
            <button
              key={r.staff.id}
              onClick={() => handleLogin(r.staff)}
              className="card-neu w-full flex items-center gap-4 p-5 text-left cursor-pointer group"
            >
              <div
                className={`w-14 h-14 rounded-[var(--radius-md)] bg-gradient-to-br ${r.gradient} flex items-center justify-center shrink-0 shadow-md group-hover:shadow-lg transition-shadow duration-200`}
              >
                <r.icon size={26} className="text-white" />
              </div>
              <div className="flex-1">
                <p
                  className="font-bold text-[var(--color-text-primary)] text-base"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {r.label}
                </p>
                <p className="text-sm text-[var(--color-text-secondary)]">{r.desc}</p>
                <p className="text-sm font-medium text-[var(--color-primary)] mt-1">
                  {r.staff.name}（{r.staff.position}）
                </p>
              </div>
            </button>
          ))}
        </div>

        <p className="text-center text-xs text-[var(--color-text-tertiary)] mt-8">
          デモ版 — ワンクリックでログインできます
        </p>
      </div>
    </div>
  );
}
