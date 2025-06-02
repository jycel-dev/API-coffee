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
import java.util.Optional;

@Service
public class CoffeeService {
    private final CoffeeRepository coffeeRepository;

    public CoffeeService(CoffeeRepository coffeeRepository) {
        this.coffeeRepository = coffeeRepository;
    }

    // Obtener todos los cafés
    public List<Coffee> getAllCoffees() {
        return coffeeRepository.findAll();
    }

    // Obtener un café por ID
    public Optional<Coffee> getCoffeeById(Long id) {
        return coffeeRepository.findById(id);
    }

    // Guardar un nuevo café
    public Coffee saveCoffee(Coffee coffee) {
        return coffeeRepository.save(coffee);
    }

    // Actualizar un café existente
    public Optional<Coffee> updateCoffee(Long id, Coffee updatedCoffee) {
        return coffeeRepository.findById(id)
            .map(coffee -> {
                coffee.setName(updatedCoffee.getName());
                coffee.setDescription(updatedCoffee.getDescription());
                coffee.setPrice(updatedCoffee.getPrice());
                return coffeeRepository.save(coffee);
            });
    }

    // Eliminar un café por ID
    public boolean deleteCoffee(Long id) {
        if (coffeeRepository.existsById(id)) {
            coffeeRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
