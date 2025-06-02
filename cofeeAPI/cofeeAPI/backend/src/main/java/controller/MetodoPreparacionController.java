/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.coffeAPI.cofeeAPI.controller;

import com.coffeAPI.cofeeAPI.entity.MetodoPreparacion;
import com.coffeAPI.cofeeAPI.service.MetodoPreparacionService;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:5173") // Permite peticiones desde React
@RestController
@RequestMapping("/api/metodos")
public class MetodoPreparacionController {

    private final MetodoPreparacionService service;

    public MetodoPreparacionController(MetodoPreparacionService service) {
        this.service = service;
    }

    // GET: Obtener todos los métodos de preparación
    @GetMapping
    public ResponseEntity<List<MetodoPreparacion>> getAll() {
        List<MetodoPreparacion> metodos = service.findAll();
        metodos.forEach(m -> System.out.println("Método en respuesta: " + m.getId() + " - " + m.getNombre())); // 👀 Debugging en backend
        return ResponseEntity.ok(metodos);
    }

    // GET: Obtener un método por ID
    @GetMapping("/{id}")
    public ResponseEntity<MetodoPreparacion> getById(@PathVariable Long id) {
        Optional<MetodoPreparacion> metodo = service.findById(id);
        return metodo.map(ResponseEntity::ok)
                     .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    // POST: Crear un nuevo método de preparación
    @PostMapping
    public ResponseEntity<MetodoPreparacion> create(@RequestBody MetodoPreparacion metodo) {
        MetodoPreparacion savedMetodo = service.save(metodo);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedMetodo);
    }

    // PUT: Actualizar un método existente
    @PutMapping("/{id}")
    public ResponseEntity<MetodoPreparacion> update(@PathVariable Long id, @RequestBody MetodoPreparacion updatedMetodo) {
        Optional<MetodoPreparacion> existingMetodo = service.findById(id);
        if (existingMetodo.isPresent()) {
            MetodoPreparacion metodo = existingMetodo.get();
            metodo.setNombre(updatedMetodo.getNombre());
            metodo.setDescripcion(updatedMetodo.getDescripcion());
            return ResponseEntity.ok(service.save(metodo));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    // DELETE: Eliminar un método por ID
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        if (!service.findById(id).isPresent()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Método de preparación no encontrado");
        }
        service.delete(id);
        return ResponseEntity.ok("Método eliminado correctamente");
    }
}
