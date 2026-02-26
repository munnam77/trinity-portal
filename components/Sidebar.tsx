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
    <aside className="w-64 h-screen bg-white border-r border-slate-200 flex flex-col sticky top-0">
      {/* Logo */}
      <div className="p-5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
            <span className="text-white text-sm font-bold">T</span>
          </div>
          <div>
            <h1 className="font-bold text-slate-900 text-sm leading-tight">
              トリニティ
            </h1>
            <p className="text-xs text-slate-400">業務ポータル</p>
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
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] transition ${
                active
                  ? "bg-blue-50 text-blue-700 font-semibold shadow-sm"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User info */}
      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-sm font-bold text-blue-700">
            {user.name?.[0] || "?"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">
              {user.name || "ゲスト"}
            </p>
            <p className="text-xs text-slate-400">{user.position || ""}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-red-600 transition w-full px-2 py-2 rounded-lg hover:bg-red-50 cursor-pointer"
        >
          <LogOut size={16} />
          ログアウト
        </button>
      </div>
    </aside>
  );
}
