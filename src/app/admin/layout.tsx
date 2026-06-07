"use client";
export const dynamic = "force-dynamic";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Brain, Loader2 } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setChecking(false);
      const isPublicAdminPage = pathname === "/admin/login" || pathname === "/admin/setup";
      if (!user && !isPublicAdminPage) {
        router.replace("/admin/login");
      }
    });
    return () => unsub();
  }, [pathname, router]);

  if (checking) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "var(--navy-900)" }}
      >
        <div className="flex flex-col items-center gap-3">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #FF9933, #ff6b00)" }}
          >
            <Brain size={24} color="#fff" />
          </div>
          <div className="flex items-center gap-2" style={{ color: "var(--gray-300)" }}>
            <Loader2 size={16} className="animate-spin" />
            <span className="text-sm">Verifying admin access...</span>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
