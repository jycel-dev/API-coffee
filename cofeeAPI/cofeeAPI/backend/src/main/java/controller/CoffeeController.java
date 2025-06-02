/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template

# Manejo de endpoints y solicitudes HTTP
controller/ → Define los endpoints REST de la API. Usa @RestController para manejar las solicitudes.
 */

package com.coffeAPI.cofeeAPI.controller;

import com.coffeAPI.cofeeAPI.entity.Coffee;
import com.coffeAPI.cofeeAPI.service.CoffeeService;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:5173") // Permite peticiones desde React
@RestController
@RequestMapping("/api/coffees")
public class CoffeeController {
    private final CoffeeService coffeeService;

    public CoffeeController(CoffeeService coffeeService) {
        this.coffeeService = coffeeService;
    }

    // GET: Obtener todos los cafés
@GetMapping
public ResponseEntity<List<Coffee>> getAllCoffees() {
    List<Coffee> coffees = coffeeService.getAllCoffees();
    coffees.forEach(c -> System.out.println("Café en respuesta: " + c.getId() + " - " + c.getName())); // 👀 Debugging en backend
    return ResponseEntity.ok(coffees);
}

    // GET: Obtener un café por ID
    @GetMapping("/{id}")
    public ResponseEntity<Coffee> getCoffeeById(@PathVariable Long id) {
        Optional<Coffee> coffee = coffeeService.getCoffeeById(id);
        return coffee.map(ResponseEntity::ok)
                     .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    // POST: Crear un nuevo café
    @PostMapping
    public ResponseEntity<Coffee> createCoffee(@RequestBody Coffee coffee) {
        Coffee savedCoffee = coffeeService.saveCoffee(coffee);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedCoffee);
    }

    // PUT: Actualizar un café existente
    @PutMapping("/{id}")
    public ResponseEntity<Coffee> updateCoffee(@PathVariable Long id, @RequestBody Coffee updatedCoffee) {
        Optional<Coffee> existingCoffee = coffeeService.getCoffeeById(id);
        if (existingCoffee.isPresent()) {
            Coffee coffee = existingCoffee.get();
            coffee.setName(updatedCoffee.getName());
            coffee.setDescription(updatedCoffee.getDescription());
            coffee.setPrice(updatedCoffee.getPrice());
            return ResponseEntity.ok(coffeeService.saveCoffee(coffee));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    // DELETE: Eliminar un café por ID
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCoffee(@PathVariable Long id) {
        if (!coffeeService.getCoffeeById(id).isPresent()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Café no encontrado");
        }
        coffeeService.deleteCoffee(id);
        return ResponseEntity.ok("Café eliminado correctamente");
    }
}