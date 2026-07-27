package com.bharath.expensetracker.service;

import com.bharath.expensetracker.dto.ExpenseRequest;
import com.bharath.expensetracker.dto.ExpenseResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public interface ExpenseService {

    ExpenseResponse addExpense(ExpenseRequest request);

    Page<ExpenseResponse> getAllExpenses(Pageable pageable);

    ExpenseResponse getExpenseById(Long id);

    ExpenseResponse updateExpense(Long id, ExpenseRequest request);

    void deleteExpense(Long id);

    List<ExpenseResponse> getExpensesBetweenDates(
            LocalDate startDate,
            LocalDate endDate
    );

    Page<ExpenseResponse> searchExpenses(
            String keyword,
            String category,
            BigDecimal minAmount,
            BigDecimal maxAmount,
            LocalDate startDate,
            LocalDate endDate,
            Pageable pageable
    );
}