/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template

# Manejo de endpoints y solicitudes HTTP
controller/ → Define los endpoints REST de la API. Usa @RestController para manejar las solicitudes.
 */

package com.coffeAPI.cofeeAPI.controller;

import com.coffeAPI.cofeeAPI.entity.Coffee;
import com.coffeAPI.cofeeAPI.service.CoffeeService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:5173") // Permite peticiones desde React
@RestController
@RequestMapping("/api/coffees")
public class CoffeeController {
    private final CoffeeService coffeeService;

    public CoffeeController(CoffeeService coffeeService) {
        this.coffeeService = coffeeService;
    }

    @GetMapping
    public List<Coffee> getAllCoffees() {
        return coffeeService.getAllCoffees();
    }

    @PostMapping
    public Coffee createCoffee(@RequestBody Coffee coffee) {
        return coffeeService.saveCoffee(coffee);
    }
    
    @PutMapping("/{id}")
public Coffee updateCoffee(@PathVariable Long id, @RequestBody Coffee updatedCoffee) {
    return coffeeRepository.findById(id)
        .map(coffee -> {
            coffee.setName(updatedCoffee.getName());
            coffee.setDescription(updatedCoffee.getDescription());
            coffee.setPrice(updatedCoffee.getPrice());
            return coffeeRepository.save(coffee);
        })
        .orElseThrow(() -> new RuntimeException("Café no encontrado."));
}
@DeleteMapping("/{id}")
public void deleteCoffee(@PathVariable Long id) {
    coffeeRepository.deleteById(id);
}
}
