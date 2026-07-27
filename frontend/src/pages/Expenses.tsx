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

            <div className="flex justify-between items-center mb-8">

                <h1 className="text-3xl font-bold">
                    Expenses
                </h1>

                <button
                    onClick={() => {

                        setEditingExpense(null);

                        setEditingId(null);

                        setShowForm(true);

                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition-colors"
                >
                    Add Expense
                </button>

            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

                <h2 className="text-xl font-semibold mb-5">
                    Search & Filters
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

                    <input
                        type="text"
                        placeholder="Search Title"
                        value={keyword}
                        onChange={(e) =>
                            setKeyword(e.target.value)
                        }
                        className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    />

                    <select
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value)
                        }
                        className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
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
                        placeholder="Min Amount"
                        value={minAmount}
                        onChange={(e) =>
                            setMinAmount(e.target.value)
                        }
                        className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    />

                    <input
                        type="number"
                        placeholder="Max Amount"
                        value={maxAmount}
                        onChange={(e) =>
                            setMaxAmount(e.target.value)
                        }
                        className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    />

                    <input
                        type="date"
                        value={startDate}
                        onChange={(e) =>
                            setStartDate(e.target.value)
                        }
                        className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    />

                    <input
                        type="date"
                        value={endDate}
                        onChange={(e) =>
                            setEndDate(e.target.value)
                        }
                        className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    />

                    <select
                        value={sortBy}
                        onChange={(e) =>
                            setSortBy(e.target.value)
                        }
                        className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    >

                        <option value="expenseDate">
                            Expense Date
                        </option>

                        <option value="amount">
                            Amount
                        </option>

                        <option value="title">
                            Title
                        </option>

                    </select>

                    <select
                        value={direction}
                        onChange={(e) =>
                            setDirection(e.target.value)
                        }
                        className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    >

                        <option value="asc">
                            Ascending
                        </option>

                        <option value="desc">
                            Descending
                        </option>

                    </select>

                </div>

                <div className="flex gap-3 mt-6">

                    <button
                        onClick={() =>
                            searchExpenses()
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
                    >
                        Search
                    </button>

                    <button
                        onClick={resetFilters}
                        className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2 rounded-lg"
                    >
                        Reset
                    </button>

                </div>
                            </div>

            {showForm && (

                <div className="mb-8">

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

                <div className="bg-white rounded-xl shadow-lg p-12 text-center">

                    <div className="text-7xl mb-5">

                        💸

                    </div>

                    <h2 className="text-2xl font-semibold text-gray-700">

                        No Expenses Found

                    </h2>

                    <p className="text-gray-500 mt-3">

                        Start tracking your expenses by clicking

                        <span className="font-semibold">

                            {" "}Add Expense

                        </span>

                    </p>

                </div>

            ) : (

                <div className="bg-white rounded-xl shadow-lg overflow-hidden">

                    <table className="min-w-full">

                        <thead className="bg-gray-100 text-gray-700 uppercase text-sm">

                            <tr>

                                <th className="px-5 py-4 text-left">
                                    Title
                                </th>

                                <th className="px-5 py-4 text-left">
                                    Category
                                </th>

                                <th className="px-5 py-4 text-left">
                                    Amount
                                </th>

                                <th className="px-5 py-4 text-left">
                                    Date
                                </th>

                                <th className="px-5 py-4 text-left">
                                    Description
                                </th>

                                <th className="px-5 py-4 text-center">
                                    Actions
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {expenses.map((expense) => (

                                <tr
                                    key={expense.id}
                                    className="border-t hover:bg-blue-50 transition-colors"
                                >

                                    <td className="px-5 py-4 font-medium">

                                        {expense.title}

                                    </td>

                                    <td className="px-5 py-4">

                                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">

                                            {expense.category}

                                        </span>

                                    </td>

                                    <td className="px-5 py-4 font-semibold text-green-600">

                                        ₹ {expense.amount.toLocaleString(
                                            "en-IN"
                                        )}

                                    </td>

                                    <td className="px-5 py-4">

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

                                    <td className="px-5 py-4 max-w-xs truncate">

                                        {expense.description || "-"}

                                    </td>

                                    <td className="px-5 py-4">

                                        <div className="flex justify-center gap-2">

                                            <button
                                                onClick={() =>
                                                    editExpense(
                                                        expense
                                                    )
                                                }
                                                className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition"
                                            >

                                                Edit

                                            </button>

                                            <button
                                                onClick={() =>
                                                    deleteExpense(
                                                        expense.id
                                                    )
                                                }
                                                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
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

            )}
                        {totalPages > 1 && (

                <div className="flex justify-center items-center gap-2 mt-8 flex-wrap">

                    <button
                        disabled={currentPage === 0}
                        onClick={() =>

                            searchMode
                                ? searchExpenses(currentPage - 1)
                                : loadExpenses(currentPage - 1)

                        }
                        className="px-4 py-2 rounded-lg border bg-white hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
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
                                className={`w-10 h-10 rounded-lg transition ${
                                    currentPage === index
                                        ? "bg-blue-600 text-white"
                                        : "bg-white border hover:bg-gray-100"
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
                        className="px-4 py-2 rounded-lg border bg-white hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                        Next
                    </button>

                </div>

            )}

        </DashboardLayout>

    );

}

export default Expenses;