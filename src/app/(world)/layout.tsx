import type { ReactNode } from "react";
import WorldShell from "../../components/WorldShell";

export default function WorldLayout({ children }: { children: ReactNode }) {
  return <WorldShell>{children}</WorldShell>;
}
