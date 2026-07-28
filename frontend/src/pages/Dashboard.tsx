import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

import DashboardLayout from "../layouts/DashboardLayout";
import DashboardCard from "../components/DashboardCard";
import LoadingSpinner from "../components/LoadingSpinner";
import dashboardService from "../services/dashboardService";

import type { Dashboard as DashboardType } from "../types/Dashboard";

import {
    Wallet,
    Calendar,
    Receipt,
    FolderOpen,
} from "lucide-react";

function Dashboard() {

    const [dashboard, setDashboard] =
        useState<DashboardType | null>(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState(false);

    const fullName =
        localStorage.getItem("fullName");

    const currencyFormatter =
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
        });

    const loadDashboard = useCallback(async () => {

        try {

            setLoading(true);
            setError(false);

            const data =
                await dashboardService.getDashboard();

            setDashboard(data);

        } catch {

            setError(true);

            toast.error(
                "Failed to load dashboard."
            );

        } finally {

            setLoading(false);

        }

    }, []);

    useEffect(() => {

        loadDashboard();

    }, [loadDashboard]);

    if (loading) {

        return (

            <DashboardLayout>

                <LoadingSpinner />

            </DashboardLayout>

        );

    }

    if (error) {

        return (

            <DashboardLayout>

                <div className="mx-auto max-w-lg rounded-3xl border border-slate-800 bg-slate-900/80 p-10 text-center shadow-2xl">

                    <div className="mb-4 text-6xl">
                        ⚠️
                    </div>

                    <h2 className="text-3xl font-bold text-white">
                        Something went wrong
                    </h2>

                    <p className="mt-3 text-slate-400">
                        We couldn't load your financial overview.
                    </p>

                    <button
                        onClick={loadDashboard}
                        className="mt-8 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 font-semibold text-white transition duration-300 hover:scale-105"
                    >
                        Retry
                    </button>

                </div>

            </DashboardLayout>

        );

    }

    if (!dashboard) {

        return (

            <DashboardLayout>

                <div className="mx-auto max-w-lg rounded-3xl border border-slate-800 bg-slate-900/80 p-10 text-center shadow-2xl">

                    <div className="mb-4 text-6xl">
                        📊
                    </div>

                    <h2 className="text-3xl font-bold text-white">
                        No Data Available
                    </h2>

                    <p className="mt-3 text-slate-400">
                        Start adding expenses to see your financial overview.
                    </p>

                </div>

            </DashboardLayout>

        );

    }

    return (

        <DashboardLayout>

            <section className="mb-10">

                <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-sm font-medium text-blue-300">
                    💰 SpendWise
                </span>

                <h1 className="mt-5 text-4xl font-bold tracking-tight text-white">

                    Welcome back
                    {fullName ? `, ${fullName}` : ""} 👋

                </h1>

                <p className="mt-3 max-w-2xl text-lg text-slate-400">

                    Here's your financial overview for today.

                </p>

            </section>

            <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">

                <DashboardCard
                    title="Total Expenses"
                    value={currencyFormatter.format(
                        dashboard.totalExpense
                    )}
                    icon={Wallet}
                    color="from-blue-600 to-indigo-600"
                />

                <DashboardCard
                    title="This Month"
                    value={currencyFormatter.format(
                        dashboard.monthlyExpense
                    )}
                    icon={Calendar}
                    color="from-emerald-500 to-green-600"
                />

                <DashboardCard
                    title="Transactions"
                    value={dashboard.totalTransactions}
                    icon={Receipt}
                    color="from-orange-500 to-amber-500"
                />

                <DashboardCard
                    title="Categories"
                    value={dashboard.totalCategories}
                    icon={FolderOpen}
                    color="from-violet-500 to-purple-600"
                />

            </section>

        </DashboardLayout>

    );

}

export default Dashboard;