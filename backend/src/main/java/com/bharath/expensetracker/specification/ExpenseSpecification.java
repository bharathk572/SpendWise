package com.bharath.expensetracker.specification;

import com.bharath.expensetracker.entity.Expense;
import com.bharath.expensetracker.entity.User;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

public class ExpenseSpecification {

    public static Specification<Expense> searchExpenses(
            User user,
            String keyword,
            String category,
            BigDecimal minAmount,
            BigDecimal maxAmount,
            LocalDate startDate,
            LocalDate endDate
    ) {

        return (root, query, cb) -> {

            List<Predicate> predicates = new ArrayList<>();

            // Logged-in user's expenses only
            predicates.add(cb.equal(root.get("user"), user));

            // Search by title
            if (keyword != null && !keyword.isBlank()) {

                predicates.add(
                        cb.like(
                                cb.lower(root.get("title")),
                                "%" + keyword.toLowerCase() + "%"
                        )
                );
            }

            // Search by category
            if (category != null && !category.isBlank()) {

                predicates.add(
                        cb.equal(
                                cb.lower(root.get("category").get("name")),
                                category.toLowerCase()
                        )
                );
            }

            // Minimum amount
            if (minAmount != null) {

                predicates.add(
                        cb.greaterThanOrEqualTo(
                                root.get("amount"),
                                minAmount
                        )
                );
            }

            // Maximum amount
            if (maxAmount != null) {

                predicates.add(
                        cb.lessThanOrEqualTo(
                                root.get("amount"),
                                maxAmount
                        )
                );
            }

            // Start date
            if (startDate != null) {

                predicates.add(
                        cb.greaterThanOrEqualTo(
                                root.get("expenseDate"),
                                startDate
                        )
                );
            }

            // End date
            if (endDate != null) {

                predicates.add(
                        cb.lessThanOrEqualTo(
                                root.get("expenseDate"),
                                endDate
                        )
                );
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}