package com.bharath.expensetracker.util;

import com.bharath.expensetracker.entity.User;
import com.bharath.expensetracker.exception.UserNotFoundException;
import com.bharath.expensetracker.security.CustomUserDetails;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

public class SecurityUtils {

    private SecurityUtils() {
    }

    public static User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (authentication != null && authentication.isAuthenticated()
                && authentication.getPrincipal() instanceof CustomUserDetails principal) {
            return principal.getUser();
        }
        throw new UserNotFoundException("User not found");
    }
}