package com.bharath.expensetracker.service.impl;

import com.bharath.expensetracker.dto.ExpenseRequest;
import com.bharath.expensetracker.dto.ExpenseResponse;
import com.bharath.expensetracker.entity.Category;
import com.bharath.expensetracker.entity.Expense;
import com.bharath.expensetracker.entity.User;
import com.bharath.expensetracker.exception.CategoryNotFoundException;
import com.bharath.expensetracker.exception.ExpenseNotFoundException;
import com.bharath.expensetracker.exception.UserNotFoundException;
import com.bharath.expensetracker.repository.CategoryRepository;
import com.bharath.expensetracker.repository.ExpenseRepository;
import com.bharath.expensetracker.repository.UserRepository;
import com.bharath.expensetracker.service.ExpenseService;
import com.bharath.expensetracker.specification.ExpenseSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ExpenseServiceImpl implements ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;

    @Override
    public ExpenseResponse addExpense(ExpenseRequest request) {

        User user = getCurrentUser();
        Category category = getCategory(request.getCategoryId());

        Expense expense = new Expense();
        expense.setTitle(request.getTitle());
        expense.setAmount(request.getAmount());
        expense.setExpenseDate(request.getExpenseDate());
        expense.setDescription(request.getDescription());
        expense.setCategory(category);
        expense.setUser(user);

        Expense savedExpense = expenseRepository.save(expense);

        return mapToResponse(savedExpense);
    }

    @Override
    public Page<ExpenseResponse> getAllExpenses(Pageable pageable) {

        User user = getCurrentUser();

        return expenseRepository
                .findByUser(user, pageable)
                .map(this::mapToResponse);
    }

    @Override
    public ExpenseResponse getExpenseById(Long id) {

        User user = getCurrentUser();

        Expense expense = getExpenseByIdAndUser(id, user);

        return mapToResponse(expense);
    }

    @Override
    public ExpenseResponse updateExpense(Long id, ExpenseRequest request) {

        User user = getCurrentUser();

        Expense expense = getExpenseByIdAndUser(id, user);
        Category category = getCategory(request.getCategoryId());

        expense.setTitle(request.getTitle());
        expense.setAmount(request.getAmount());
        expense.setExpenseDate(request.getExpenseDate());
        expense.setDescription(request.getDescription());
        expense.setCategory(category);

        Expense updatedExpense = expenseRepository.save(expense);

        return mapToResponse(updatedExpense);
    }

    @Override
    public void deleteExpense(Long id) {

        User user = getCurrentUser();

        Expense expense = getExpenseByIdAndUser(id, user);

        expenseRepository.delete(expense);
    }

    @Override
    public List<ExpenseResponse> getExpensesBetweenDates(
            LocalDate startDate,
            LocalDate endDate) {

        User user = getCurrentUser();

        return expenseRepository
                .findByUserAndExpenseDateBetween(user, startDate, endDate)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public Page<ExpenseResponse> searchExpenses(
            String keyword,
            String category,
            BigDecimal minAmount,
            BigDecimal maxAmount,
            LocalDate startDate,
            LocalDate endDate,
            Pageable pageable) {

        User user = getCurrentUser();

        Specification<Expense> specification =
                ExpenseSpecification.searchExpenses(
                        user,
                        keyword,
                        category,
                        minAmount,
                        maxAmount,
                        startDate,
                        endDate
                );

        return expenseRepository
                .findAll(specification, pageable)
                .map(this::mapToResponse);
    }

    /**
     * Returns the currently authenticated user.
     */
    private User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found"));
    }

    /**
     * Returns a category by ID.
     */
    private Category getCategory(Long categoryId) {

        return categoryRepository.findById(categoryId)
                .orElseThrow(() ->
                        new CategoryNotFoundException("Category not found"));
    }

    /**
     * Returns an expense only if it belongs to the logged-in user.
     */
    private Expense getExpenseByIdAndUser(Long id, User user) {

        return expenseRepository
                .findByIdAndUser(id, user)
                .orElseThrow(() ->
                        new ExpenseNotFoundException("Expense not found"));
    }

    /**
     * Converts Expense entity to ExpenseResponse DTO.
     */
    private ExpenseResponse mapToResponse(Expense expense) {

        return ExpenseResponse.builder()
                .id(expense.getId())
                .title(expense.getTitle())
                .amount(expense.getAmount())
                .expenseDate(expense.getExpenseDate())
                .description(expense.getDescription())
                .category(expense.getCategory().getName())
                .categoryId(expense.getCategory().getId())
                .build();
    }
}