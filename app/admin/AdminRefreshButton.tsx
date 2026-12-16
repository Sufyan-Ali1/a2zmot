"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { AdminIcon } from "./AdminIcon";
import styles from "./AdminShell.module.css";

export function AdminRefreshButton({ label = "Refresh" }: { label?: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return <button type="button" className={styles.refreshButton} disabled={pending} onClick={() => startTransition(() => router.refresh())}><AdminIcon name="reload" size={15} />{pending ? "Refreshing…" : label}</button>;
}
