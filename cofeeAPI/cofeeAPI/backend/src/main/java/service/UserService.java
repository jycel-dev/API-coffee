/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.coffeAPI.cofeeAPI.service;

import com.coffeAPI.cofeeAPI.models.User;
import com.coffeAPI.cofeeAPI.repository.UserRepository;
import org.springframework.stereotype.Service;
import jakarta.annotation.PostConstruct;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // 🔥 Crear usuario ADMIN automáticamente si no existe
    @PostConstruct
    public void initAdminUser() {
        if (userRepository.findByUsernameIgnoreCase("admin").isEmpty()) {
            User adminUser = new User(null, "admin", "admin123", "ADMIN");
            userRepository.save(adminUser);
            System.out.println("✅ Usuario ADMIN creado automáticamente.");
        }
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    public Optional<User> getUserByUsername(String username) {
        return userRepository.findByUsernameIgnoreCase(username);
    }

    public User saveUser(User user) {
        if (userRepository.findByUsernameIgnoreCase(user.getUsername()).isPresent()) {
            throw new RuntimeException("⚠️ Error: El usuario ya existe.");
        }
        return userRepository.save(user);
    }

    public boolean deleteUser(Long id) {
        if (userRepository.existsById(id)) {
            userRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
