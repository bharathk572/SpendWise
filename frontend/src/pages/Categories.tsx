import { Tags } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import DashboardLayout from "../layouts/DashboardLayout";
import LoadingSpinner from "../components/LoadingSpinner";

import categoryService from "../services/categoryService";

import type { Category } from "../types/Category";

function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");

  const [search, setSearch] = useState("");

  const [sortOrder, setSortOrder] = useState("asc");

  const [editingId, setEditingId] = useState<number | null>(null);

  const loadCategories = async () => {
    try {
      setLoading(true);

      const data = await categoryService.getAll();

      setCategories(data);
    } catch {
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const saveCategory = async () => {
    const categoryName = name.trim();

    if (!categoryName) {
      toast.error("Category name is required.");

      return;
    }

    const duplicate = categories.some(
      (category) =>
        category.name.toLowerCase() === categoryName.toLowerCase() &&
        category.id !== editingId,
    );

    if (duplicate) {
      toast.error("Category already exists.");

      return;
    }

    try {
      setSaving(true);

      if (editingId === null) {
        await categoryService.create(categoryName);

        toast.success("Category Added");
      } else {
        await categoryService.update(
          editingId,

          categoryName,
        );

        toast.success("Category Updated");

        setEditingId(null);
      }

      setName("");

      loadCategories();
    } catch {
      toast.error("Operation Failed");
    } finally {
      setSaving(false);
    }
  };

  const editCategory = (category: Category) => {
    setEditingId(category.id);

    setName(category.name);

    window.scrollTo({
      top: 0,

      behavior: "smooth",
    });
  };

  const deleteCategory = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this category?")) {
      return;
    }

    try {
      await categoryService.delete(id);

      toast.success("Category Deleted");

      loadCategories();
    } catch (error: any) {
      toast.error(error.response?.data ?? "Unable to delete category.");
    }
  };

  const filteredCategories = useMemo(() => {
    return [...categories]

      .filter((category) =>
        category.name

          .toLowerCase()

          .includes(search.toLowerCase()),
      )

      .sort((a, b) =>
        sortOrder === "asc"
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name),
      );
  }, [categories, search, sortOrder]);
  return (
    <DashboardLayout>
      <section className="heading">
        <div>
          <h1>Categories</h1>
          <p>{categories.length} total</p>
        </div>
      </section>

      <section className="panel mb-5">
        <h2 className="mb-6 text-lg font-semibold text-slate-900">
          {editingId === null ? "Add Category" : "Update Category"}
        </h2>

        <div className="flex flex-col gap-4 lg:flex-row">
          <input
            aria-label="Category name"
            type="text"
            placeholder="Category Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="field"
          />

          <button onClick={saveCategory} disabled={saving} className="primary">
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
              className="secondary"
            >
              Cancel
            </button>
          )}
        </div>
      </section>

      <section className="panel mb-5">
        <div className="flex flex-col gap-4 lg:flex-row">
          <input
            aria-label="Search categories"
            placeholder="Search Category"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="field"
          />

          <select
            aria-label="Sort categories"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="field"
          >
            <option value="asc">A → Z</option>

            <option value="desc">Z → A</option>
          </select>
        </div>
      </section>
      {loading ? (
        <LoadingSpinner />
      ) : filteredCategories.length === 0 ? (
        <div className="panel text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            No Categories Found
          </h2>

          <p className="mt-4 text-slate-600">
            {search
              ? "No categories match your search."
              : "Create your first category to organize your expenses."}
          </p>

          {!search && (
            <button
              onClick={() =>
                document
                  .querySelector<HTMLInputElement>(
                    "input[placeholder='Category Name']",
                  )
                  ?.focus()
              }
              className="primary mt-6"
            >
              Add Category
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="panel flex flex-col gap-5 justify-between"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    Category
                  </p>

                  <h3 className="mt-2 text-lg font-bold text-slate-900">
                    {category.name}
                  </h3>
                </div>

                <Tags className="text-teal-700" />
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => editCategory(category)}
                  className="primary"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteCategory(category.id)}
                  className="danger"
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
