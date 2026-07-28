import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import DashboardLayout from "../layouts/DashboardLayout";
import LoadingSpinner from "../components/LoadingSpinner";

import categoryService from "../services/categoryService";

import type { Category } from "../types/Category";

function Categories() {

    const [categories, setCategories] =
        useState<Category[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);

    const [name, setName] =
        useState("");

    const [search, setSearch] =
        useState("");

    const [sortOrder, setSortOrder] =
        useState("asc");

    const [editingId, setEditingId] =
        useState<number | null>(null);

    const loadCategories = async () => {

        try {

            setLoading(true);

            const data =
                await categoryService.getAll();

            setCategories(data);

        }

        catch {

            toast.error(
                "Failed to load categories"
            );

        }

        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadCategories();

    }, []);

    const saveCategory = async () => {

        const categoryName =
            name.trim();

        if (!categoryName) {

            toast.error(
                "Category name is required."
            );

            return;

        }

        const duplicate =
            categories.some(category =>

                category.name
                    .toLowerCase() ===
                categoryName
                    .toLowerCase()

                &&

                category.id !== editingId

            );

        if (duplicate) {

            toast.error(
                "Category already exists."
            );

            return;

        }

        try {

            setSaving(true);

            if (editingId === null) {

                await categoryService.create(
                    categoryName
                );

                toast.success(
                    "Category Added"
                );

            }

            else {

                await categoryService.update(

                    editingId,

                    categoryName

                );

                toast.success(
                    "Category Updated"
                );

                setEditingId(null);

            }

            setName("");

            loadCategories();

        }

        catch {

            toast.error(
                "Operation Failed"
            );

        }

        finally {

            setSaving(false);

        }

    };

    const editCategory = (
        category: Category
    ) => {

        setEditingId(category.id);

        setName(category.name);

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };

    const deleteCategory = async (
        id: number
    ) => {

        if (

            !window.confirm(

                "Are you sure you want to delete this category?"

            )

        ) {

            return;

        }

        try {

            await categoryService.delete(id);

            toast.success(
                "Category Deleted"
            );

            loadCategories();

        }

        catch (error: any) {

            toast.error(

                error.response?.data ??

                "Unable to delete category."

            );

        }

    };

    const filteredCategories =
        useMemo(() => {

            return [...categories]

                .filter(category =>

                    category.name

                        .toLowerCase()

                        .includes(

                            search.toLowerCase()

                        )

                )

                .sort((a, b) =>

                    sortOrder === "asc"

                        ? a.name.localeCompare(b.name)

                        : b.name.localeCompare(a.name)

                );

        }, [

            categories,

            search,

            sortOrder

        ]);
            return (

        <DashboardLayout>

            <section className="mb-10">

                <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-sm font-medium text-blue-300">
                    🗂 Category Manager
                </span>

                <div className="mt-5">

                    <h1 className="text-4xl font-bold tracking-tight text-white">
                        Organize Your Categories
                    </h1>

                    <p className="mt-2 text-slate-400">
                        Create and manage categories to organize every expense efficiently.
                    </p>

                </div>

            </section>

            <section className="mb-8 rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl backdrop-blur-xl">

                <p className="text-sm font-medium uppercase tracking-wide text-slate-400">
                    Total Categories
                </p>

                <h2 className="mt-3 text-5xl font-bold text-white">
                    {categories.length}
                </h2>

            </section>

            <section className="mb-8 rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl backdrop-blur-xl">

                <h2 className="mb-6 text-2xl font-semibold text-white">

                    {editingId === null
                        ? "Add Category"
                        : "Update Category"}

                </h2>

                <div className="flex flex-col gap-4 lg:flex-row">

                    <input
                        type="text"
                        placeholder="Category Name"
                        value={name}
                        onChange={(e) =>
                            setName(e.target.value)
                        }
                        className="
                            flex-1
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
                        "
                    />

                    <button
                        onClick={saveCategory}
                        disabled={saving}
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
                            disabled:opacity-50
                            disabled:hover:scale-100
                        "
                    >

                        {saving
                            ? "Saving..."
                            : editingId === null
                                ? "Add Category"
                                : "Update Category"}

                    </button>

                    {editingId !== null && (

                        <button
                            onClick={() => {

                                setEditingId(null);
                                setName("");

                            }}
                            className="
                                rounded-xl
                                border
                                border-slate-700
                                bg-slate-800
                                px-8
                                py-3
                                font-semibold
                                text-white
                                transition
                                hover:bg-slate-700
                            "
                        >
                            Cancel
                        </button>

                    )}

                </div>

            </section>

            <section className="mb-8 rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl backdrop-blur-xl">

                <div className="flex flex-col gap-4 lg:flex-row">

                    <input
                        placeholder="Search Category"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        className="
                            flex-1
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
                        "
                    />

                    <select
                        value={sortOrder}
                        onChange={(e) =>
                            setSortOrder(e.target.value)
                        }
                        className="
                            rounded-xl
                            border
                            border-slate-700
                            bg-slate-800
                            px-4
                            py-3
                            text-white
                            outline-none
                            focus:border-blue-500
                        "
                    >
                        <option value="asc">
                            A → Z
                        </option>

                        <option value="desc">
                            Z → A
                        </option>

                    </select>

                </div>

            </section>
                        {loading ? (

                <LoadingSpinner />

            ) : filteredCategories.length === 0 ? (

                <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-16 text-center shadow-xl backdrop-blur-xl">

                    <div className="mb-6 text-7xl">
                        📂
                    </div>

                    <h2 className="text-3xl font-bold text-white">
                        No Categories Found
                    </h2>

                    <p className="mt-4 text-slate-400">

                        {search
                            ? "No categories match your search."
                            : "Create your first category to organize your expenses."}

                    </p>

                    {!search && (

                        <button
                            onClick={() =>
                                document
                                    .querySelector<HTMLInputElement>(
                                        "input[placeholder='Category Name']"
                                    )
                                    ?.focus()
                            }
                            className="
                                mt-8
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
                            Add Category
                        </button>

                    )}

                </div>

            ) : (

                <div className="grid gap-5">

                    {filteredCategories.map((category) => (

                        <div
                            key={category.id}
                            className="
                                flex
                                flex-col
                                justify-between
                                gap-5
                                rounded-3xl
                                border
                                border-slate-800
                                bg-slate-900/80
                                p-6
                                shadow-xl
                                backdrop-blur-xl
                                transition-all
                                duration-300
                                hover:border-blue-500/30
                                hover:-translate-y-1
                            "
                        >

                            <div className="flex items-center justify-between">

                                <div>

                                    <p className="text-xs uppercase tracking-wider text-slate-500">
                                        Category
                                    </p>

                                    <h3 className="mt-2 text-2xl font-bold text-white">
                                        {category.name}
                                    </h3>

                                </div>

                                <div className="rounded-2xl bg-blue-500/10 p-4 text-3xl">
                                    📁
                                </div>

                            </div>

                            <div className="flex flex-wrap gap-3">

                                <button
                                    onClick={() =>
                                        editCategory(category)
                                    }
                                    className="
                                        rounded-xl
                                        bg-gradient-to-r
                                        from-amber-500
                                        to-orange-500
                                        px-6
                                        py-3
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
                                        deleteCategory(category.id)
                                    }
                                    className="
                                        rounded-xl
                                        bg-gradient-to-r
                                        from-red-500
                                        to-rose-600
                                        px-6
                                        py-3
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

                        </div>

                    ))}

                </div>

            )}

        </DashboardLayout>

    );

}

export default Categories;