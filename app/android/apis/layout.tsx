import type { ReactNode } from "react";
import { EnquiriesProvider } from "./EnquiriesProvider";

export default function TeamEnquiriesLayout({ children }: { children: ReactNode }) {
  return <EnquiriesProvider>{children}</EnquiriesProvider>;
}
