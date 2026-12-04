"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loadSession, type SessionUser } from "@/lib/session";

export function RequireAuth({
  children,
}: {
  children: (user: SessionUser) => React.ReactNode;
}) {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const session = loadSession();
    if (!session) {
      router.replace("/auth");
      return;
    }
    setUser(session);
    setReady(true);
  }, [router]);

  if (!ready || !user) {
    return (
      <div className="page">
        <p className="eyebrow">Study Desk</p>
        <h1>Đang mở bàn học…</h1>
        <p style={{ color: "var(--muted)", marginTop: 8 }}>Chỉ một lúc thôi.</p>
      </div>
    );
  }

  return <>{children(user)}</>;
}
