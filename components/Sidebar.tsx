"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  FileText,
  Users,
  Calendar,
  CalendarDays,
  UserCog,
  LogOut,
  ClipboardList,
  Heart,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "ダッシュボード", icon: LayoutDashboard },
  { href: "/daily-reports", label: "日報", icon: FileText },
  { href: "/clients", label: "利用者管理", icon: Users },
  { href: "/schedule", label: "スケジュール", icon: ClipboardList },
  { href: "/calendar", label: "カレンダー", icon: CalendarDays },
  { href: "/staff", label: "職員管理", icon: UserCog },
];

export default function Sidebar() {
  const pathname = usePathname();
  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("tp-user") || "{}")
      : {};

  const handleLogout = () => {
    localStorage.removeItem("tp-user");
    window.location.href = "/login";
  };

  const filteredNav =
    user.role === "管理者"
      ? navItems
      : navItems.filter((n) => n.href !== "/staff");

  return (
    <aside className="w-64 h-screen bg-white/80 backdrop-blur-xl border-r border-[var(--color-border)] flex flex-col sticky top-0">
      {/* Logo — neumorphic brand */}
      <div className="p-5 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-[var(--radius-md)] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center shadow-[0_4px_12px_rgba(8,145,178,0.3)]">
            <Heart size={20} className="text-white" fill="white" />
          </div>
          <div>
            <h1 className="font-bold text-[var(--color-text-primary)] text-sm leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
              トリニティ
            </h1>
            <p className="text-xs text-[var(--color-text-tertiary)]">業務ポータル</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1">
        {filteredNav.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-[var(--radius-md)] text-[15px] transition-all duration-200 ${
                active
                  ? "bg-[var(--color-info-bg)] text-[var(--color-primary-dark)] font-semibold shadow-[var(--shadow-card)] border border-[var(--color-border-strong)]"
                  : "text-[var(--color-text-secondary)] hover:bg-[var(--color-info-bg)] hover:text-[var(--color-primary)]"
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User info */}
      <div className="p-4 border-t border-[var(--color-border)]">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-secondary-light)] flex items-center justify-center text-sm font-bold text-white shadow-sm">
            {user.name?.[0] || "?"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[var(--color-text-primary)] truncate">
              {user.name || "ゲスト"}
            </p>
            <p className="text-xs text-[var(--color-text-tertiary)]">{user.position || ""}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm text-[var(--color-text-tertiary)] hover:text-[var(--color-error)] transition-all duration-200 w-full px-2 py-2 rounded-[var(--radius-sm)] hover:bg-[var(--color-error-bg)] cursor-pointer"
        >
          <LogOut size={16} />
          ログアウト
        </button>
      </div>
    </aside>
  );
}
