import type { ReactNode } from "react";
import Navbar from "../components/Navbar";
export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="workspace">{children}</main>
    </>
  );
}
