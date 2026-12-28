import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import DashboardLayout from "../layouts/DashboardLayout";
import ExpenseForm from "../components/ExpenseForm";
import LoadingSpinner from "../components/LoadingSpinner";

import expenseService from "../services/expenseService";
import categoryService from "../services/categoryService";

import type { Expense, ExpenseRequest } from "../types/Expense";

import type { Category } from "../types/Category";

function Expenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const [categories, setCategories] = useState<Category[]>([]);

  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const [showForm, setShowForm] = useState(Boolean(location.state?.add));

  const [editingExpense, setEditingExpense] = useState<ExpenseRequest | null>(
    null,
  );

  const [editingId, setEditingId] = useState<number | null>(null);

  const [currentPage, setCurrentPage] = useState(0);

  const [totalPages, setTotalPages] = useState(0);

  const [keyword, setKeyword] = useState("");

  const [category, setCategory] = useState("");

  const [minAmount, setMinAmount] = useState("");

  const [maxAmount, setMaxAmount] = useState("");

  const [startDate, setStartDate] = useState("");

  const [endDate, setEndDate] = useState("");

  const [sortBy, setSortBy] = useState("expenseDate");

  const [direction, setDirection] = useState("desc");

  const [searchMode, setSearchMode] = useState(false);

  const loadExpenses = async (page = 0) => {
    try {
      setLoading(true);

      const response = await expenseService.getAll(page);

      setExpenses(response.content);

      setCurrentPage(response.number);

      setTotalPages(response.totalPages);

      setSearchMode(false);
    } catch {
      toast.error("Failed to load expenses");
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const data = await categoryService.getAll();

      setCategories(data);
    } catch {
      toast.error("Failed to load categories");
    }
  };
  const searchExpenses = async (page = 0) => {
    try {
      setLoading(true);

      const response = await expenseService.search({
        keyword,

        category,

        minAmount: minAmount ? Number(minAmount) : undefined,

        maxAmount: maxAmount ? Number(maxAmount) : undefined,

        startDate: startDate || undefined,

        endDate: endDate || undefined,

        page,

        sortBy,

        direction,
      });

      setExpenses(response.content);

      setCurrentPage(response.number);

      setTotalPages(response.totalPages);

      setSearchMode(true);
    } catch {
      toast.error("Search Failed");
    } finally {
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

  const addExpense = async (expense: ExpenseRequest) => {
    try {
      await expenseService.create(expense);

      toast.success("Expense Added");

      setShowForm(false);

      setEditingExpense(null);

      setEditingId(null);

      if (searchMode) {
        searchExpenses(currentPage);
      } else {
        loadExpenses(currentPage);
      }
    } catch {
      toast.error("Failed to add expense");
    }
  };

  const updateExpense = async (expense: ExpenseRequest) => {
    if (editingId === null) return;

    try {
      await expenseService.update(editingId, expense);

      toast.success("Expense Updated");

      setEditingExpense(null);

      setEditingId(null);

      setShowForm(false);

      if (searchMode) {
        searchExpenses(currentPage);
      } else {
        loadExpenses(currentPage);
      }
    } catch {
      toast.error("Failed to update expense");
    }
  };
  const editExpense = (expense: Expense) => {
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

  const deleteExpense = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) {
      return;
    }

    try {
      await expenseService.delete(id);

      toast.success("Expense Deleted");

      if (searchMode) {
        searchExpenses(currentPage);
      } else {
        loadExpenses(currentPage);
      }
    } catch {
      toast.error("Delete Failed");
    }
  };

  return (
    <DashboardLayout>
      <section className="mb-6">
        <div className="heading">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">
              Expenses
            </h1>

            <p className="mt-2 text-slate-600">
              Review and manage your transactions.
            </p>
          </div>

          <button
            onClick={() => {
              setEditingExpense(null);
              setEditingId(null);
              setShowForm(true);
            }}
            className="primary"
          >
            + Add Expense
          </button>
        </div>
      </section>

      {showForm && (
        <div>
          <ExpenseForm
            categories={categories}
            initialData={editingExpense ?? undefined}
            onSubmit={editingExpense ? updateExpense : addExpense}
            onCancel={() => {
              setEditingExpense(null);
              setEditingId(null);
              setShowForm(false);
            }}
          />
        </div>
      )}
      <section className="panel mb-5">
        <h2 className="mb-6 text-xl font-semibold text-slate-900">
          Search & Filters
        </h2>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input
            aria-label="Search title"
            type="text"
            placeholder="Search title..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="field"
          />

          <select
            aria-label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="field"
          >
            <option value="">All Categories</option>

            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>

          <input
            aria-label="Minimum amount"
            type="number"
            placeholder="Minimum Amount"
            value={minAmount}
            onChange={(e) => setMinAmount(e.target.value)}
            className="field"
          />

          <input
            aria-label="Maximum amount"
            type="number"
            placeholder="Maximum Amount"
            value={maxAmount}
            onChange={(e) => setMaxAmount(e.target.value)}
            className="field"
          />

          <input
            aria-label="Start date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="field"
          />

          <input
            aria-label="End date"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="field"
          />

          <select
            aria-label="Sort by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="field"
          >
            <option value="expenseDate">Expense Date</option>
            <option value="amount">Amount</option>
            <option value="title">Title</option>
          </select>

          <select
            aria-label="Direction"
            value={direction}
            onChange={(e) => setDirection(e.target.value)}
            className="field"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          <button onClick={() => searchExpenses()} className="primary">
            Search
          </button>

          <button onClick={resetFilters} className="secondary">
            Reset
          </button>
        </div>
      </section>

      {loading ? (
        <LoadingSpinner />
      ) : expenses.length === 0 ? (
        <div className="panel text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            No Expenses Found
          </h2>

          <p className="mt-4 text-slate-600">
            Start tracking your expenses by clicking
            <span className="font-semibold text-teal-800"> Add Expense</span>
          </p>
        </div>
      ) : (
        <div className="panel mb-5">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Title
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Category
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Amount
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Date
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Description
                  </th>

                  <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {expenses.map((expense) => (
                  <tr
                    key={expense.id}
                    className="border-b border-slate-200 transition hover:bg-slate-50"
                  >
                    <td className="px-6 py-5 font-semibold text-slate-900">
                      {expense.title}
                    </td>

                    <td className="px-6 py-5">
                      <span className="rounded-full bg-teal-50 px-3 py-1 text-sm font-medium text-teal-800">
                        {expense.category}
                      </span>
                    </td>

                    <td className="px-6 py-5 font-bold text-teal-800">
                      ₹ {expense.amount.toLocaleString("en-IN")}
                    </td>

                    <td className="px-6 py-5 text-slate-600">
                      {new Date(expense.expenseDate).toLocaleDateString(
                        "en-IN",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        },
                      )}
                    </td>

                    <td className="max-w-xs truncate px-6 py-5 text-slate-600">
                      {expense.description || "-"}
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => editExpense(expense)}
                          className="primary"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => deleteExpense(expense.id)}
                          className="danger"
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
            className="secondary"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              onClick={() =>
                searchMode ? searchExpenses(index) : loadExpenses(index)
              }
              className={`h-11 w-11 rounded-xl font-semibold transition-all ${
                currentPage === index
                  ? "bg-teal-800 text-white"
                  : "border border-slate-200 bg-white hover:bg-teal-50"
              }`}
            >
              {index + 1}
            </button>
          ))}

          <button
            disabled={currentPage + 1 >= totalPages}
            onClick={() =>
              searchMode
                ? searchExpenses(currentPage + 1)
                : loadExpenses(currentPage + 1)
            }
            className="secondary"
          >
            Next
          </button>
        </div>
      )}
    </DashboardLayout>
  );
}

export default Expenses;
