package com.bharath.expensetracker.service.impl;

import com.bharath.expensetracker.dto.DashboardResponse;
import com.bharath.expensetracker.entity.User;
import com.bharath.expensetracker.repository.CategoryRepository;
import com.bharath.expensetracker.repository.ExpenseRepository;
import com.bharath.expensetracker.repository.UserRepository;
import com.bharath.expensetracker.service.DashboardService;
import com.bharath.expensetracker.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final ExpenseRepository expenseRepository;

    private final CategoryRepository categoryRepository;

    private final UserRepository userRepository;

    @Override
    public DashboardResponse getDashboard() {

        User user = SecurityUtils.getCurrentUser(userRepository);

        return DashboardResponse.builder()

                .totalExpense(
                        expenseRepository.getTotalExpense(user.getId())
                )

                .monthlyExpense(
                        expenseRepository.getCurrentMonthExpense(user.getId())
                )

                .totalTransactions(
                        expenseRepository.countByUser(user)
                )

                .totalCategories(
                        categoryRepository.countByUser(user)
                )

                .build();

    }

}