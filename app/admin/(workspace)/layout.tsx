import type { ReactNode } from "react";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/admin/auth";
import { AdminShell } from "../AdminShell";
import styles from "../AdminShell.module.css";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return <Suspense fallback={<div className={styles.loading} role="status">Loading admin workspace…</div>}><AuthenticatedWorkspace>{children}</AuthenticatedWorkspace></Suspense>;
}

async function AuthenticatedWorkspace({ children }: { children: ReactNode }) {
  const user = await requireAdmin();
  return <AdminShell username={user.username}>{children}</AdminShell>;
}
