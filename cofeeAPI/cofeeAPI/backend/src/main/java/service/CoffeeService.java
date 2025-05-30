/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template

# Lógica de negocio y procesamiento de datos
service/ → Encapsula la lógica de negocio. Aquí puedes implementar métodos para procesar datos antes de enviarlos al frontend.
 */

package com.coffeAPI.cofeeAPI.service;

import com.coffeAPI.cofeeAPI.entity.Coffee;
import com.coffeAPI.cofeeAPI.repository.CoffeeRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CoffeeService {
    private final CoffeeRepository coffeeRepository;

    public CoffeeService(CoffeeRepository coffeeRepository) {
        this.coffeeRepository = coffeeRepository;
    }

    public List<Coffee> getAllCoffees() {
        return coffeeRepository.findAll();
    }

    public Coffee saveCoffee(Coffee coffee) {
    if (coffeeRepository.existsByName(coffee.getName())) {
        throw new RuntimeException("Ya existe un café con este nombre.");
    }
    return coffeeRepository.save(coffee);
}

public Coffee updateCoffee(Long id, Coffee updatedCoffee) {
    return coffeeRepository.findById(id)
        .map(coffee -> {
            coffee.setName(updatedCoffee.getName());
            coffee.setDescription(updatedCoffee.getDescription());
            coffee.setPrice(updatedCoffee.getPrice());
            return coffeeRepository.save(coffee);
        })
        .orElseThrow(() -> new RuntimeException("Café no encontrado."));
}

public void deleteCoffee(Long id) {
    coffeeRepository.deleteById(id);
}

}
