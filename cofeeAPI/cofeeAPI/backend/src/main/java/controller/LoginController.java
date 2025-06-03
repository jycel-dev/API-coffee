/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.coffeAPI.cofeeAPI.controller;

import com.coffeAPI.cofeeAPI.models.User;
import com.coffeAPI.cofeeAPI.service.UserService;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.Map;
import java.util.HashMap;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import java.util.Optional;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173") 
public class LoginController {

    @Autowired
    private UserService userService;

    @PostMapping("/login")
public Map<String, String> login(@RequestBody Map<String, String> loginData) {
    String username = loginData.get("username");
    String password = loginData.get("password");

    Optional<User> userOpt = userService.getUserByUsername(username);

    if (userOpt.isPresent()) {
        User user = userOpt.get();
        if (user.getPassword().equals(password)) {
            Map<String, String> response = new HashMap<>();
            response.put("role", user.getRole()); // ✅ Asegurar que se envía correctamente
            response.put("token", "token-de-ejemplo");
            return response;
        } else {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Contraseña incorrecta");
        }
    } else {
        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Usuario no encontrado");
    }
}
}
