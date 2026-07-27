package com.bharath.expensetracker.service;

import com.bharath.expensetracker.entity.Category;

import java.util.List;


public interface CategoryService {

    Category addCategory(Category category);

    List<Category> getAllCategories();

    Category updateCategory(Long id, Category category);

    void deleteCategory(Long id);

}