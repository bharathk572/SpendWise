export interface Expense {

    id: number;

    title: string;

    amount: number;

    expenseDate: string;

    description: string;

    category: string;

    categoryId: number;

}

export interface ExpenseRequest {

    title: string;

    amount: number;

    expenseDate: string;

    description: string;

    categoryId: number;

}

export interface PageResponse<T> {

    content: T[];

    totalPages: number;

    totalElements: number;

    size: number;

    number: number;

}