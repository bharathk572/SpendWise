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
    onCancel,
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

                categoryId,

            });

        } catch {

            toast.error("Operation failed");

        }

    };

    return (

        <form
            onSubmit={handleSubmit}
            className="
                rounded-3xl
                border
                border-slate-800
                bg-slate-900/70
                backdrop-blur-xl
                p-8
                shadow-2xl
                space-y-6
            "
        >

            <div>

                <label className="block mb-2 text-sm font-medium text-slate-300">
                    Title
                </label>

                <input
                    type="text"
                    placeholder="Enter expense title"
                    value={title}
                    onChange={(e) =>
                        setTitle(e.target.value)
                    }
                    className="
                        w-full
                        rounded-xl
                        border
                        border-slate-700
                        bg-slate-800
                        px-4
                        py-3
                        text-white
                        placeholder-slate-400
                        outline-none
                        transition
                        focus:border-blue-500
                        focus:ring-2
                        focus:ring-blue-500/20
                    "
                />

            </div>

            <div className="grid md:grid-cols-2 gap-6">

                <div>

                    <label className="block mb-2 text-sm font-medium text-slate-300">
                        Amount
                    </label>

                    <input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => {

                            const value = e.target.value;

                            setAmount(
                                value === ""
                                    ? ""
                                    : Number(value)
                            );

                        }}
                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-700
                            bg-slate-800
                            px-4
                            py-3
                            text-white
                            placeholder-slate-400
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-500/20
                        "
                    />

                </div>

                <div>

                    <label className="block mb-2 text-sm font-medium text-slate-300">
                        Expense Date
                    </label>

                    <input
                        type="date"
                        value={expenseDate}
                        max={new Date().toISOString().split("T")[0]}
                        onChange={(e) =>
                            setExpenseDate(e.target.value)
                        }
                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-700
                            bg-slate-800
                            px-4
                            py-3
                            text-white
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-500/20
                        "
                    />

                </div>

            </div>

            <div>

                <label className="block mb-2 text-sm font-medium text-slate-300">
                    Category
                </label>

                <select
                    value={categoryId}
                    onChange={(e) =>
                        setCategoryId(Number(e.target.value))
                    }
                    className="
                        w-full
                        rounded-xl
                        border
                        border-slate-700
                        bg-slate-800
                        px-4
                        py-3
                        text-white
                        outline-none
                        transition
                        focus:border-blue-500
                        focus:ring-2
                        focus:ring-blue-500/20
                    "
                >

                    <option value={0}>
                        Select Category
                    </option>

                    {categories.map((category) => (

                        <option
                            key={category.id}
                            value={category.id}
                        >
                            {category.name}
                        </option>

                    ))}

                </select>

            </div>

            <div>

                <label className="block mb-2 text-sm font-medium text-slate-300">
                    Description
                </label>

                <textarea
                    rows={4}
                    placeholder="Write a short description..."
                    value={description}
                    onChange={(e) =>
                        setDescription(e.target.value)
                    }
                    className="
                        w-full
                        rounded-xl
                        border
                        border-slate-700
                        bg-slate-800
                        px-4
                        py-3
                        text-white
                        placeholder-slate-400
                        outline-none
                        resize-none
                        transition
                        focus:border-blue-500
                        focus:ring-2
                        focus:ring-blue-500/20
                    "
                />

            </div>

            <div className="flex flex-wrap gap-4 pt-2">

                <button
                    type="submit"
                    className="
                        rounded-xl
                        bg-gradient-to-r
                        from-blue-600
                        to-indigo-600
                        px-8
                        py-3
                        font-semibold
                        text-white
                        transition-all
                        duration-300
                        hover:scale-105
                    "
                >
                    {initialData
                        ? "Update Expense"
                        : "Save Expense"}
                </button>

                {onCancel && (

                    <button
                        type="button"
                        onClick={onCancel}
                        className="
                            rounded-xl
                            border
                            border-slate-700
                            bg-slate-800
                            px-8
                            py-3
                            font-semibold
                            text-white
                            transition-all
                            duration-300
                            hover:bg-slate-700
                        "
                    >
                        Cancel
                    </button>

                )}

            </div>

        </form>

    );

}

export default ExpenseForm;