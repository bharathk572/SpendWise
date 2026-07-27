package com.bharath.expensetracker.service;

import com.bharath.expensetracker.dto.AuthResponse;
import com.bharath.expensetracker.dto.LoginRequest;
import com.bharath.expensetracker.dto.RegisterRequest;

public interface AuthService {

    void register(RegisterRequest request);

    AuthResponse login(LoginRequest request);

}