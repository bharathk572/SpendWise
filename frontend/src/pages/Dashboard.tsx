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

                <div className="bg-white rounded-xl shadow-lg p-10 text-center">

                    <div className="text-6xl mb-4">
                        ⚠️
                    </div>

                    <h2 className="text-2xl font-semibold">
                        Unable to load dashboard
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Something went wrong while loading your dashboard.
                    </p>

                    <button
                        onClick={loadDashboard}
                        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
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

                <div className="bg-white rounded-xl shadow-lg p-10 text-center">

                    <div className="text-6xl mb-4">
                        📊
                    </div>

                    <h2 className="text-2xl font-semibold">
                        No Dashboard Data
                    </h2>

                    <p className="text-gray-500 mt-3">
                        No expense information is available yet.
                    </p>

                </div>

            </DashboardLayout>

        );

    }

    return (

        <DashboardLayout>

            <div className="mb-8">

                <h1 className="text-3xl font-bold">
                    Dashboard
                </h1>

                <p className="text-gray-500 mt-2">
                    Welcome back
                    {fullName ? `, ${fullName}` : ""}! Here's a quick overview of your expenses.
                </p>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

                <DashboardCard
                    title="Total Expense"
                    value={currencyFormatter.format(
                        dashboard.totalExpense
                    )}
                    icon={Wallet}
                    color="bg-blue-600"
                />

                <DashboardCard
                    title="This Month"
                    value={currencyFormatter.format(
                        dashboard.monthlyExpense
                    )}
                    icon={Calendar}
                    color="bg-green-600"
                />

                <DashboardCard
                    title="Transactions"
                    value={dashboard.totalTransactions}
                    icon={Receipt}
                    color="bg-orange-500"
                />

                <DashboardCard
                    title="Categories"
                    value={dashboard.totalCategories}
                    icon={FolderOpen}
                    color="bg-purple-600"
                />

            </div>

        </DashboardLayout>

    );

}

export default Dashboard;