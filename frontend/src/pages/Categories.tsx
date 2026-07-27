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

            <div className="flex justify-between items-center mb-8">

                <h1 className="text-3xl font-bold">

                    Categories

                </h1>

            </div>

            <div className="bg-blue-600 text-white rounded-xl shadow-lg p-6 mb-8">

                <p className="text-sm opacity-90">

                    Total Categories

                </p>

                <h2 className="text-4xl font-bold mt-2">

                    {categories.length}

                </h2>

            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

                <h2 className="text-xl font-semibold mb-5">

                    {editingId === null

                        ? "Add Category"

                        : "Update Category"}

                </h2>

                <div className="flex flex-col md:flex-row gap-4">

                    <input

                        type="text"

                        placeholder="Category Name"

                        value={name}

                        onChange={(e) =>

                            setName(e.target.value)

                        }

                        className="border rounded-lg p-3 flex-1 focus:ring-2 focus:ring-blue-500 outline-none"

                    />

                    <button

                        onClick={saveCategory}

                        disabled={saving}

                        className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-lg transition"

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

                            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg"

                        >

                            Cancel

                        </button>

                    )}

                </div>

            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

                <div className="flex flex-col md:flex-row gap-4">

                    <input

                        placeholder="Search Category"

                        value={search}

                        onChange={(e) =>

                            setSearch(e.target.value)

                        }

                        className="border rounded-lg p-3 flex-1 focus:ring-2 focus:ring-blue-500 outline-none"

                    />

                    <select

                        value={sortOrder}

                        onChange={(e) =>

                            setSortOrder(e.target.value)

                        }

                        className="border rounded-lg p-3"

                    >

                        <option value="asc">

                            A → Z

                        </option>

                        <option value="desc">

                            Z → A

                        </option>

                    </select>

                </div>

            </div>
                        {loading ? (

                <LoadingSpinner />

            ) : filteredCategories.length === 0 ? (

                <div className="bg-white rounded-xl shadow-lg p-12 text-center">

                    <div className="text-7xl mb-5">

                        📂

                    </div>

                    <h2 className="text-2xl font-semibold text-gray-700">

                        No Categories Found

                    </h2>

                    <p className="text-gray-500 mt-3">

                        {search
                            ? "No categories match your search."
                            : "Add your first category to organize your expenses."}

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

                            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"

                        >

                            Add Category

                        </button>

                    )}

                </div>

            ) : (

                <div className="space-y-4">

                    {filteredCategories.map((category) => (

                        <div

                            key={category.id}

                            className="bg-white shadow-lg rounded-xl p-5 flex flex-col md:flex-row justify-between items-center hover:bg-blue-50 transition-colors duration-200"

                        >

                            <div>

                                <h3 className="text-lg font-semibold">

                                    {category.name}

                                </h3>

                            </div>

                            <div className="flex gap-3 mt-4 md:mt-0">

                                <button

                                    onClick={() =>
                                        editCategory(category)
                                    }

                                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg transition"

                                >

                                    Edit

                                </button>

                                <button

                                    onClick={() =>
                                        deleteCategory(category.id)
                                    }

                                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"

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