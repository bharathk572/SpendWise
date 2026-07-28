import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import DashboardLayout from "../layouts/DashboardLayout";
import ExpenseForm from "../components/ExpenseForm";
import LoadingSpinner from "../components/LoadingSpinner";

import expenseService from "../services/expenseService";
import categoryService from "../services/categoryService";

import type {
    Expense,
    ExpenseRequest,
} from "../types/Expense";

import type {
    Category,
} from "../types/Category";

function Expenses() {

    const [expenses, setExpenses] =
        useState<Expense[]>([]);

    const [categories, setCategories] =
        useState<Category[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [showForm, setShowForm] =
        useState(false);

    const [editingExpense, setEditingExpense] =
        useState<ExpenseRequest | null>(null);

    const [editingId, setEditingId] =
        useState<number | null>(null);

    const [currentPage, setCurrentPage] =
        useState(0);

    const [totalPages, setTotalPages] =
        useState(0);

    const [keyword, setKeyword] =
        useState("");

    const [category, setCategory] =
        useState("");

    const [minAmount, setMinAmount] =
        useState("");

    const [maxAmount, setMaxAmount] =
        useState("");

    const [startDate, setStartDate] =
        useState("");

    const [endDate, setEndDate] =
        useState("");

    const [sortBy, setSortBy] =
        useState("expenseDate");

    const [direction, setDirection] =
        useState("desc");

    const [searchMode, setSearchMode] =
        useState(false);

    const loadExpenses = async (
        page = 0
    ) => {

        try {

            setLoading(true);

            const response =
                await expenseService.getAll(page);

            setExpenses(response.content);

            setCurrentPage(response.number);

            setTotalPages(response.totalPages);

            setSearchMode(false);

        }

        catch {

            toast.error(
                "Failed to load expenses"
            );

        }

        finally {

            setLoading(false);

        }

    };

    const loadCategories = async () => {

        try {

            const data =
                await categoryService.getAll();

            setCategories(data);

        }

        catch {

            toast.error(
                "Failed to load categories"
            );

        }

    };
        const searchExpenses = async (
        page = 0
    ) => {

        try {

            setLoading(true);

            const response =
                await expenseService.search({

                    keyword,

                    category,

                    minAmount:
                        minAmount
                            ? Number(minAmount)
                            : undefined,

                    maxAmount:
                        maxAmount
                            ? Number(maxAmount)
                            : undefined,

                    startDate:
                        startDate || undefined,

                    endDate:
                        endDate || undefined,

                    page,

                    sortBy,

                    direction,

                });

            setExpenses(response.content);

            setCurrentPage(response.number);

            setTotalPages(response.totalPages);

            setSearchMode(true);

        }

        catch {

            toast.error(
                "Search Failed"
            );

        }

        finally {

            setLoading(false);

        }

    };

    const resetFilters = () => {

        setKeyword("");

        setCategory("");

        setMinAmount("");

        setMaxAmount("");

        setStartDate("");

        setEndDate("");

        setSortBy("expenseDate");

        setDirection("desc");

        loadExpenses();

    };

    useEffect(() => {

        loadExpenses();

        loadCategories();

    }, []);

    const addExpense = async (
        expense: ExpenseRequest
    ) => {

        try {

            await expenseService.create(
                expense
            );

            toast.success(
                "Expense Added"
            );

            setShowForm(false);

            setEditingExpense(null);

            setEditingId(null);

            if (searchMode) {

                searchExpenses(currentPage);

            }

            else {

                loadExpenses(currentPage);

            }

        }

        catch {

            toast.error(
                "Failed to add expense"
            );

        }

    };

    const updateExpense = async (
        expense: ExpenseRequest
    ) => {

        if (editingId === null)
            return;

        try {

            await expenseService.update(
                editingId,
                expense
            );

            toast.success(
                "Expense Updated"
            );

            setEditingExpense(null);

            setEditingId(null);

            setShowForm(false);

            if (searchMode) {

                searchExpenses(currentPage);

            }

            else {

                loadExpenses(currentPage);

            }

        }

        catch {

            toast.error(
                "Failed to update expense"
            );

        }

    };
        const editExpense = (
        expense: Expense
    ) => {

        setEditingId(expense.id);

        setEditingExpense({

            title: expense.title,

            amount: expense.amount,

            expenseDate: expense.expenseDate,

            description: expense.description,

            categoryId: expense.categoryId,

        });

        setShowForm(true);

    };

    const deleteExpense = async (
        id: number
    ) => {

        if (
            !window.confirm(
                "Are you sure you want to delete this expense?"
            )
        ) {
            return;
        }

        try {

            await expenseService.delete(id);

            toast.success(
                "Expense Deleted"
            );

            if (searchMode) {

                searchExpenses(currentPage);

            }

            else {

                loadExpenses(currentPage);

            }

        }

        catch {

            toast.error(
                "Delete Failed"
            );

        }

    };

    return (

        <DashboardLayout>

            <section className="mb-10">

                <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-sm font-medium text-blue-300">
                    💳 Expense Manager
                </span>

                <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                        <h1 className="text-4xl font-bold tracking-tight text-white">
                            Track Your Spending
                        </h1>

                        <p className="mt-2 text-slate-400">
                            Organize, search and manage all your expenses in one place.
                        </p>

                    </div>

                    <button
                        onClick={() => {

                            setEditingExpense(null);
                            setEditingId(null);
                            setShowForm(true);

                        }}
                        className="
                            rounded-xl
                            bg-gradient-to-r
                            from-blue-600
                            to-indigo-600
                            px-6
                            py-3
                            font-semibold
                            text-white
                            transition
                            duration-300
                            hover:scale-105
                        "
                    >
                        + Add Expense
                    </button>

                </div>

            </section>

            <section className="mb-10 rounded-3xl border border-slate-800 bg-slate-900/80 p-10 shadow-xl backdrop-blur-xl">

                <h2 className="mb-6 text-xl font-semibold text-white">
                    Search & Filters
                </h2>

                <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">

                    <input
                        type="text"
                        placeholder="Search title..."
                        value={keyword}
                        onChange={(e) =>
                            setKeyword(e.target.value)
                        }
                        className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-400 outline-none focus:border-blue-500"
                    />

                    <select
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value)
                        }
                        className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
                    >

                        <option value="">
                            All Categories
                        </option>

                        {categories.map((category) => (

                            <option
                                key={category.id}
                                value={category.name}
                            >
                                {category.name}
                            </option>

                        ))}

                    </select>

                    <input
                        type="number"
                        placeholder="Minimum Amount"
                        value={minAmount}
                        onChange={(e) =>
                            setMinAmount(e.target.value)
                        }
                        className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-400 outline-none focus:border-blue-500"
                    />

                    <input
                        type="number"
                        placeholder="Maximum Amount"
                        value={maxAmount}
                        onChange={(e) =>
                            setMaxAmount(e.target.value)
                        }
                        className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-400 outline-none focus:border-blue-500"
                    />

                    <input
                        type="date"
                        value={startDate}
                        onChange={(e) =>
                            setStartDate(e.target.value)
                        }
                        className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
                    />

                    <input
                        type="date"
                        value={endDate}
                        onChange={(e) =>
                            setEndDate(e.target.value)
                        }
                        className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
                    />

                    <select
                        value={sortBy}
                        onChange={(e) =>
                            setSortBy(e.target.value)
                        }
                        className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
                    >
                        <option value="expenseDate">Expense Date</option>
                        <option value="amount">Amount</option>
                        <option value="title">Title</option>
                    </select>

                    <select
                        value={direction}
                        onChange={(e) =>
                            setDirection(e.target.value)
                        }
                        className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
                    >
                        <option value="asc">Ascending</option>
                        <option value="desc">Descending</option>
                    </select>

                </div>

                <div className="mt-6 flex flex-wrap gap-4">

                    <button
                        onClick={() => searchExpenses()}
                        className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 font-semibold text-white transition hover:scale-105"
                    >
                        Search
                    </button>

                    <button
                        onClick={resetFilters}
                        className="rounded-xl border border-slate-700 bg-slate-800 px-6 py-3 font-semibold text-white transition hover:bg-slate-700"
                    >
                        Reset
                    </button>

                </div>

            </section>
                        {showForm && (

                <div className="mb-8 rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl backdrop-blur-xl">

                    <ExpenseForm
                        initialData={
                            editingExpense ?? undefined
                        }
                        onSubmit={
                            editingExpense
                                ? updateExpense
                                : addExpense
                        }
                        onCancel={() => {

                            setEditingExpense(null);
                            setEditingId(null);
                            setShowForm(false);

                        }}
                    />

                </div>

            )}

            {loading ? (

                <LoadingSpinner />

            ) : expenses.length === 0 ? (

                <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-16 text-center shadow-xl">

                    <div className="mb-6 text-7xl">
                        💸
                    </div>

                    <h2 className="text-3xl font-bold text-white">
                        No Expenses Found
                    </h2>

                    <p className="mt-4 text-slate-400">
                        Start tracking your expenses by clicking
                        <span className="font-semibold text-blue-400">
                            {" "}Add Expense
                        </span>
                    </p>

                </div>

            ) : (

                <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 shadow-xl backdrop-blur-xl">

                    <div className="overflow-x-auto">

                        <table className="min-w-full">

                            <thead className="border-b border-slate-800 bg-slate-950">

                                <tr>

                                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        Title
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        Category
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        Amount
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        Date
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        Description
                                    </th>

                                    <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        Actions
                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {expenses.map((expense) => (

                                    <tr
                                        key={expense.id}
                                        className="border-b border-slate-800 transition hover:bg-slate-800/50"
                                    >

                                        <td className="px-6 py-5 font-semibold text-white">
                                            {expense.title}
                                        </td>

                                        <td className="px-6 py-5">

                                            <span className="rounded-full bg-blue-500/20 px-3 py-1 text-sm font-medium text-blue-300">
                                                {expense.category}
                                            </span>

                                        </td>

                                        <td className="px-6 py-5 font-bold text-emerald-400">
                                            ₹ {expense.amount.toLocaleString("en-IN")}
                                        </td>

                                        <td className="px-6 py-5 text-slate-300">

                                            {new Date(
                                                expense.expenseDate
                                            ).toLocaleDateString(
                                                "en-IN",
                                                {
                                                    day: "2-digit",
                                                    month: "short",
                                                    year: "numeric",
                                                }
                                            )}

                                        </td>

                                        <td className="max-w-xs truncate px-6 py-5 text-slate-400">
                                            {expense.description || "-"}
                                        </td>

                                        <td className="px-6 py-5">
                                            <div className="flex justify-center gap-3">
                                                                                                <button
                                                    onClick={() =>
                                                        editExpense(
                                                            expense
                                                        )
                                                    }
                                                    className="
                                                        rounded-xl
                                                        bg-gradient-to-r
                                                        from-amber-500
                                                        to-orange-500
                                                        px-4
                                                        py-2
                                                        font-semibold
                                                        text-white
                                                        transition-all
                                                        duration-300
                                                        hover:scale-105
                                                    "
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        deleteExpense(
                                                            expense.id
                                                        )
                                                    }
                                                    className="
                                                        rounded-xl
                                                        bg-gradient-to-r
                                                        from-red-500
                                                        to-rose-600
                                                        px-4
                                                        py-2
                                                        font-semibold
                                                        text-white
                                                        transition-all
                                                        duration-300
                                                        hover:scale-105
                                                    "
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>

            )}

            {totalPages > 1 && (

                <div className="mt-10 flex flex-wrap items-center justify-center gap-3">

                    <button
                        disabled={currentPage === 0}
                        onClick={() =>

                            searchMode
                                ? searchExpenses(currentPage - 1)
                                : loadExpenses(currentPage - 1)

                        }
                        className="
                            rounded-xl
                            border
                            border-slate-700
                            bg-slate-900
                            px-5
                            py-3
                            font-medium
                            text-white
                            transition
                            hover:bg-slate-800
                            disabled:cursor-not-allowed
                            disabled:opacity-50
                        "
                    >
                        Previous
                    </button>

                    {Array.from(
                        { length: totalPages },
                        (_, index) => (

                            <button
                                key={index}
                                onClick={() =>

                                    searchMode
                                        ? searchExpenses(index)
                                        : loadExpenses(index)

                                }
                                className={`h-11 w-11 rounded-xl font-semibold transition-all ${
                                    currentPage === index
                                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                                        : "border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800"
                                }`}
                            >
                                {index + 1}
                            </button>

                        )
                    )}

                    <button
                        disabled={
                            currentPage + 1 >= totalPages
                        }
                        onClick={() =>

                            searchMode
                                ? searchExpenses(currentPage + 1)
                                : loadExpenses(currentPage + 1)

                        }
                        className="
                            rounded-xl
                            border
                            border-slate-700
                            bg-slate-900
                            px-5
                            py-3
                            font-medium
                            text-white
                            transition
                            hover:bg-slate-800
                            disabled:cursor-not-allowed
                            disabled:opacity-50
                        "
                    >
                        Next
                    </button>

                </div>

            )}

        </DashboardLayout>

    );

}

export default Expenses;