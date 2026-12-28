package com.bharath.expensetracker.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
public class DashboardResponse {

    private BigDecimal totalExpense;

    private BigDecimal monthlyExpense;

    private Long totalTransactions;

    private Long totalCategories;
    private List<ExpenseResponse> recentExpenses;
}