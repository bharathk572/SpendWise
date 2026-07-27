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

function ExpenseForm({

    initialData,

    onSubmit,

    onCancel

}: ExpenseFormProps) {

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
            .catch(() =>
                toast.error("Failed to load categories")
            );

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

    const handleSubmit = async (
        e: React.FormEvent
    ) => {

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

                categoryId

            });

        } catch {

            toast.error("Operation failed");

        }

    };

    return (

        <form
            onSubmit={handleSubmit}
            className="space-y-4 bg-white p-6 rounded-lg shadow"
        >

            <input
                className="border p-2 rounded w-full"
                placeholder="Title"
                value={title}
                onChange={(e) =>
                    setTitle(e.target.value)
                }
            />

            <input
                type="number"
                min="0"
                step="0.01"
                className="border p-2 rounded w-full"
                placeholder="Amount"
                value={amount}
                onChange={(e) => {

                    const value = e.target.value;

                    setAmount(
                        value === ""
                            ? ""
                            : Number(value)
                    );

                }}
            />

            <input

            type="date"
            className="border p-2 rounded w-full"
            value={expenseDate}
            max={new Date().toISOString().split("T")[0]}
            onChange={(e) =>
            setExpenseDate(e.target.value)
             }
/>

            <textarea
                className="border p-2 rounded w-full"
                placeholder="Description"
                value={description}
                onChange={(e) =>
                    setDescription(e.target.value)
                }
            />

            <select
                className="border p-2 rounded w-full"
                value={categoryId}
                onChange={(e) =>
                    setCategoryId(Number(e.target.value))
                }
            >

                <option value={0}>
                    Select Category
                </option>

                {categories.map(category => (

                    <option
                        key={category.id}
                        value={category.id}
                    >
                        {category.name}
                    </option>

                ))}

            </select>

            <div className="flex gap-3">

                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
                >
                    {initialData ? "Update" : "Save"}
                </button>

                {onCancel && (

                    <button
                        type="button"
                        onClick={onCancel}
                        className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded"
                    >
                        Cancel
                    </button>

                )}

            </div>

        </form>

    );

}

export default ExpenseForm;