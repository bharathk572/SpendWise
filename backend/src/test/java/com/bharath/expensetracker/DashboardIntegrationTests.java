package com.bharath.expensetracker;

import com.bharath.expensetracker.entity.Category;
import com.bharath.expensetracker.entity.Expense;
import com.bharath.expensetracker.entity.User;
import com.bharath.expensetracker.security.CustomUserDetails;
import com.bharath.expensetracker.service.DashboardService;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest
@Transactional
class DashboardIntegrationTests {

    @Autowired EntityManager em;
    @Autowired DashboardService dashboard;

    @AfterEach
    void clearAuthentication() {
        SecurityContextHolder.clearContext();
    }

    private User user() {
        User user = new User();
        user.setEmail(UUID.randomUUID() + "@example.invalid");
        user.setFullName("Test");
        user.setPassword("unused");
        em.persist(user);
        return user;
    }

    private void addExpenses(User owner, int count, LocalDate today) {
        Category category = new Category();
        category.setUser(owner);
        category.setName("Test");
        em.persist(category);
        for (int i = 1; i <= count; i++) {
            Expense expense = new Expense();
            expense.setUser(owner);
            expense.setCategory(category);
            expense.setAmount(BigDecimal.valueOf(i));
            expense.setTitle("Item " + i);
            expense.setExpenseDate(i == 1 ? today.minusMonths(1) : today);
            em.persist(expense);
        }
        em.flush();
    }

    @Test
    void isolatesAccountsAndTotalsAllRowsBeforeLimitingRecentExpenses() {
        LocalDate today = em.createQuery("select local date", LocalDate.class).getSingleResult();
        User owner = user();
        var details = new CustomUserDetails(owner);
        SecurityContextHolder.getContext().setAuthentication(
                new UsernamePasswordAuthenticationToken(details, null, details.getAuthorities()));
        addExpenses(user(), 7, today);
        var empty = dashboard.getDashboard();
        assertTrue(empty.getRecentExpenses().isEmpty());
        assertEquals(0L, empty.getTotalTransactions());
        assertEquals(0L, empty.getTotalCategories());
        addExpenses(owner, 6, today);
        var summary = dashboard.getDashboard();
        assertEquals(6L, summary.getTotalTransactions());
        assertEquals(1L, summary.getTotalCategories());
        assertEquals(21, summary.getTotalExpense().intValueExact());
        assertEquals(20, summary.getMonthlyExpense().intValueExact());
        assertEquals(5, summary.getRecentExpenses().size());
        assertEquals("Item 6", summary.getRecentExpenses().getFirst().getTitle());
        assertEquals("Item 2", summary.getRecentExpenses().getLast().getTitle());
    }
}
