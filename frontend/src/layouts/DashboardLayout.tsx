import type { ReactNode } from "react";
import Navbar from "../components/Navbar";

type Props = {
    children: ReactNode;
};

function DashboardLayout({ children }: Props) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black">

            <div className="origin-top scale-[0.95]">

                <Navbar />

                <main className="max-w-[1600px] mx-auto px-6 py-10">
                    {children}
                </main>

            </div>

        </div>
    );
}

export default DashboardLayout;