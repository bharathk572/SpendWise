import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import categoryService from "../services/categoryService";

import type { Category } from "../types/Category";
import type { ExpenseRequest } from "../types/Expense";

interface ExpenseFormProps {
  initialData?: ExpenseRequest;
  onSubmit: (expense: ExpenseRequest) => Promise<void>;
  onCancel?: () => void;
}

function ExpenseForm({ initialData, onSubmit, onCancel }: ExpenseFormProps) {
  const [categories, setCategories] = useState<Category[]>([]);

  const [title, setTitle] = useState("");

  const [amount, setAmount] = useState<number | "">("");

  const [expenseDate, setExpenseDate] = useState("");

  const [description, setDescription] = useState("");

  const [categoryId, setCategoryId] = useState(0);

  useEffect(() => {
    categoryService
      .getAll()
      .then(setCategories)
      .catch(() => toast.error("Failed to load categories"));
  }, []);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setAmount(initialData.amount);
      setExpenseDate(initialData.expenseDate);
      setDescription(initialData.description);
      setCategoryId(initialData.categoryId);
    } else {
      setTitle("");
      setAmount("");
      setExpenseDate("");
      setDescription("");
      setCategoryId(0);
    }
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }

    if (amount === "" || amount <= 0) {
      toast.error("Amount must be greater than zero");
      return;
    }

    if (!expenseDate) {
      toast.error("Expense date is required");
      return;
    }

    if (categoryId === 0) {
      toast.error("Please select a category");
      return;
    }

    try {
      await onSubmit({
        title,

        amount: Number(amount),

        expenseDate,

        description,

        categoryId,
      });
    } catch {
      toast.error("Operation failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="panel space-y-5 mb-6">
      <div>
        <label
          htmlFor="expense-1"
          className="block mb-2 text-sm font-medium text-slate-600"
        >
          Title
        </label>

        <input
          id="expense-1"
          type="text"
          placeholder="Enter expense title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="field"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="expense-2"
            className="block mb-2 text-sm font-medium text-slate-600"
          >
            Amount
          </label>

          <input
            id="expense-2"
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(e) => {
              const value = e.target.value;

              setAmount(value === "" ? "" : Number(value));
            }}
            className="field"
          />
        </div>

        <div>
          <label
            htmlFor="expense-3"
            className="block mb-2 text-sm font-medium text-slate-600"
          >
            Expense Date
          </label>

          <input
            id="expense-3"
            type="date"
            value={expenseDate}
            max={new Date().toISOString().split("T")[0]}
            onChange={(e) => setExpenseDate(e.target.value)}
            className="field"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="expense-4"
          className="block mb-2 text-sm font-medium text-slate-600"
        >
          Category
        </label>

        <select
          id="expense-4"
          value={categoryId}
          onChange={(e) => setCategoryId(Number(e.target.value))}
          className="field"
        >
          <option value={0}>Select Category</option>

          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="expense-5"
          className="block mb-2 text-sm font-medium text-slate-600"
        >
          Description
        </label>

        <textarea
          id="expense-5"
          rows={4}
          placeholder="Write a short description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="field"
        />
      </div>

      <div className="flex flex-wrap gap-4 pt-2">
        <button type="submit" className="primary">
          {initialData ? "Update Expense" : "Save Expense"}
        </button>

        {onCancel && (
          <button type="button" onClick={onCancel} className="secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ExpenseForm;
