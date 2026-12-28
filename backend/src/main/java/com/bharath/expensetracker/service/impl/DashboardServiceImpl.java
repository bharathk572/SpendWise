package com.bharath.expensetracker.service.impl;

import com.bharath.expensetracker.dto.DashboardResponse;
import com.bharath.expensetracker.dto.ExpenseResponse;
import com.bharath.expensetracker.service.DashboardService;
import com.bharath.expensetracker.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final JdbcClient jdbc;

    // One round trip to remote MySQL. Aggregate before joining so the five
    // recent rows can't multiply totals. LEFT JOIN keeps empty accounts visible.
    private static final String OVERVIEW = """
            SELECT totals.*, recent.*
            FROM (
                SELECT COALESCE(SUM(amount), 0) AS total,
                       COALESCE(SUM(CASE WHEN EXTRACT(YEAR_MONTH FROM expense_date)
                           = EXTRACT(YEAR_MONTH FROM CURRENT_DATE) THEN amount ELSE 0 END), 0) AS monthly,
                       COUNT(*) AS transactions,
                       (SELECT COUNT(*) FROM categories WHERE user_id = :userId) AS category_count
                FROM expenses WHERE user_id = :userId
            ) totals
            LEFT JOIN (
                SELECT e.id, e.title, e.amount, e.expense_date, e.description, e.category_id, c.name
                FROM expenses e
                JOIN categories c ON c.id = e.category_id AND c.user_id = e.user_id
                WHERE e.user_id = :userId
                ORDER BY e.expense_date DESC, e.id DESC LIMIT 5
            ) recent ON TRUE
            ORDER BY recent.expense_date DESC, recent.id DESC
            """;

    @Override
    public DashboardResponse getDashboard() {
        return jdbc.sql(OVERVIEW).param("userId", SecurityUtils.getCurrentUser().getId())
                .query(rows -> {
                    if (!rows.next()) {
                        throw new IllegalStateException("Missing expense totals");
                    }
                    var recent = new ArrayList<ExpenseResponse>(5);
                    var summary = DashboardResponse.builder()
                            .totalExpense(rows.getBigDecimal("total"))
                            .monthlyExpense(rows.getBigDecimal("monthly"))
                            .totalTransactions(rows.getLong("transactions"))
                            .totalCategories(rows.getLong("category_count"));
                    do {
                        if (rows.getObject("id") != null) {
                            recent.add(ExpenseResponse.builder()
                                    .id(rows.getLong("id"))
                                    .title(rows.getString("title"))
                                    .amount(rows.getBigDecimal("amount"))
                                    .expenseDate(rows.getObject("expense_date", LocalDate.class))
                                    .description(rows.getString("description"))
                                    .categoryId(rows.getLong("category_id"))
                                    .category(rows.getString("name"))
                                    .build());
                        }
                    } while (rows.next());
                    return summary.recentExpenses(recent).build();
                });
    }
}
