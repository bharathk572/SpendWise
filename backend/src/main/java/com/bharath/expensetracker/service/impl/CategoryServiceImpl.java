package com.bharath.expensetracker.service.impl;

import com.bharath.expensetracker.entity.Category;
import com.bharath.expensetracker.entity.User;
import com.bharath.expensetracker.exception.CategoryNotFoundException;
import com.bharath.expensetracker.repository.CategoryRepository;
import com.bharath.expensetracker.repository.UserRepository;
import com.bharath.expensetracker.service.CategoryService;
import com.bharath.expensetracker.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;

    @Override
    public Category addCategory(Category category) {

        User user = SecurityUtils.getCurrentUser(userRepository);

        categoryRepository
                .findByNameAndUser(category.getName(), user)
                .ifPresent(c -> {
                    throw new IllegalArgumentException(
                            "Category already exists."
                    );
                });

        category.setUser(user);

        return categoryRepository.save(category);
    }

    @Override
    public List<Category> getAllCategories() {

        User user = SecurityUtils.getCurrentUser(userRepository);

        return categoryRepository.findByUser(user);
    }

    @Override
    public Category updateCategory(Long id, Category category) {

        User user = SecurityUtils.getCurrentUser(userRepository);

        Category existingCategory =
                categoryRepository
                        .findByIdAndUser(id, user)
                        .orElseThrow(() ->
                                new CategoryNotFoundException(
                                        "Category not found"
                                ));

        existingCategory.setName(category.getName());

        return categoryRepository.save(existingCategory);
    }

    @Override
    public void deleteCategory(Long id) {

        User user = SecurityUtils.getCurrentUser(userRepository);

        Category category =
                categoryRepository
                        .findByIdAndUser(id, user)
                        .orElseThrow(() ->
                                new CategoryNotFoundException(
                                        "Category not found"
                                ));

        try {

            categoryRepository.delete(category);

        } catch (DataIntegrityViolationException ex) {

            throw new IllegalStateException(
                    "Cannot delete category because it is used by one or more expenses."
            );

        }

    }

}