package com.tu.paquete.controllers;

import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173") 
public class LoginController {

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> loginData) {
        String username = loginData.get("username");
        String password = loginData.get("password");

        Map<String, String> response = new HashMap<>();

        // Simulación básica: cambiar por lógica real más adelante
        if ("admin".equals(username) && "admin123".equals(password)) {
            response.put("rol", "ADMIN");
            response.put("token", "admin-token");
        } else if ("user".equals(username) && "user123".equals(password)) {
            response.put("rol", "USER");
            response.put("token", "user-token");
        } else {
            // Devuelve error 401 si las credenciales no coinciden
            throw new RuntimeException("Credenciales inválidas");
        }

        return response;
    }
}
