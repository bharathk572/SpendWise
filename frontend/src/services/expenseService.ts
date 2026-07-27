import api from "../api/axios";

import type {
    Expense,
    ExpenseRequest,
    PageResponse
} from "../types/Expense";

interface SearchParams {

    keyword?: string;

    category?: string;

    minAmount?: number;

    maxAmount?: number;

    startDate?: string;

    endDate?: string;

    page?: number;

    size?: number;

    sortBy?: string;

    direction?: string;

}

const expenseService = {

    async getAll(page = 0) {

        const response = await api.get<PageResponse<Expense>>(
            `/expenses?page=${page}`
        );

        return response.data;

    },

    async search(params: SearchParams) {

        const response =
            await api.get<PageResponse<Expense>>(
                "/expenses/search",
                {
                    params
                }
            );

        return response.data;

    },

    async create(expense: ExpenseRequest) {

        const response =
            await api.post<Expense>(
                "/expenses",
                expense
            );

        return response.data;

    },

    async update(
        id: number,
        expense: ExpenseRequest
    ) {

        const response =
            await api.put<Expense>(
                `/expenses/${id}`,
                expense
            );

        return response.data;

    },

    async delete(id: number) {

        await api.delete(
            `/expenses/${id}`
        );

    }

};

export default expenseService;