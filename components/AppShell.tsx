"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import { Menu, X, Heart } from "lucide-react";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("tp-user");
    if (!user) {
      router.push("/login");
    } else {
      setReady(true);
    }
  }, [router]);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  if (!ready) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4" style={{ background: "var(--color-background)" }}>
        <div className="w-14 h-14 rounded-[var(--radius-lg)] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center animate-pulse shadow-[0_8px_24px_rgba(8,145,178,0.25)]">
          <Heart size={24} className="text-white" fill="white" />
        </div>
        <p className="text-sm text-[var(--color-text-tertiary)]" style={{ fontFamily: "var(--font-heading)" }}>読み込み中...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen" style={{ background: "var(--color-background)" }}>
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile header — glassmorphic */}
      <div className="fixed top-0 left-0 right-0 z-40 lg:hidden bg-white/80 backdrop-blur-xl border-b border-[var(--color-border)] px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          aria-label="メニューを開く"
          className="w-10 h-10 rounded-[var(--radius-sm)] bg-[var(--color-info-bg)] flex items-center justify-center hover:bg-[var(--color-border-strong)] transition-all duration-200"
        >
          <Menu size={20} className="text-[var(--color-primary)]" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-[var(--radius-sm)] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center shadow-sm">
            <Heart size={14} className="text-white" fill="white" />
          </div>
          <span className="font-bold text-[var(--color-text-primary)] text-sm" style={{ fontFamily: "var(--font-heading)" }}>
            トリニティ業務ポータル
          </span>
        </div>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-[var(--color-text-primary)]/40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-64 h-full animate-slideIn">
            <Sidebar />
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="メニューを閉じる"
              className="absolute top-4 right-[-48px] w-10 h-10 rounded-[var(--radius-sm)] bg-white/90 backdrop-blur flex items-center justify-center shadow-[var(--shadow-elevated)]"
            >
              <X size={20} className="text-[var(--color-text-primary)]" />
            </button>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 p-4 lg:p-8 overflow-auto pt-[72px] lg:pt-8">
        {children}
      </main>
    </div>
  );
}
