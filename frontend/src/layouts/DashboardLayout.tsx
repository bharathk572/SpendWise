import type { ReactNode } from "react";
import Navbar from "../components/Navbar";

type Props = {
    children: ReactNode;
};

function DashboardLayout({ children }: Props) {

    return (

        <div className="min-h-screen bg-gray-100">

            <Navbar />

            <main className="max-w-7xl mx-auto px-6 py-8">

                {children}

            </main>

        </div>

    );

}

export default DashboardLayout;