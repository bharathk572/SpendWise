package com.bharath.expensetracker.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ReadyController {

    @GetMapping("/ready")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void ready() {
        // Wake the web process without opening a database transaction.
    }
}
