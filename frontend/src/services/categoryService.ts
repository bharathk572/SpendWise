import api from "../api/axios";
import type { Category } from "../types/Category";

const categoryService = {

    async getAll(): Promise<Category[]> {
        const response = await api.get<Category[]>("/categories");
        return response.data;
    },

    async create(name: string): Promise<Category> {
        const response = await api.post<Category>("/categories", {
            name,
        });

        return response.data;
    },

    async update(id: number, name: string): Promise<Category> {
        const response = await api.put<Category>(
            `/categories/${id}`,
            {
                name,
            }
        );

        return response.data;
    },

    async delete(id: number): Promise<void> {
        await api.delete(`/categories/${id}`);
    },
};

export default categoryService;