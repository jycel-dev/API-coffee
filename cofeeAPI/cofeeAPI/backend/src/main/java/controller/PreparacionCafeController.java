/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.coffeAPI.cofeeAPI.controller;

import com.coffeAPI.cofeeAPI.entity.PreparacionCafe;
import com.coffeAPI.cofeeAPI.service.PreparacionCafeService;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:5173") // Permite peticiones desde React
@RestController
@RequestMapping("/api/preparaciones")
public class PreparacionCafeController {

    private final PreparacionCafeService service;

    public PreparacionCafeController(PreparacionCafeService service) {
        this.service = service;
    }

    // GET: Obtener todas las preparaciones de café
    @GetMapping
    public ResponseEntity<List<PreparacionCafe>> getAll() {
        List<PreparacionCafe> preparaciones = service.findAll();
        preparaciones.forEach(p -> System.out.println("Preparación en respuesta: " + p.getId() + " - " + p.getNombre())); // 👀 Debugging en backend
        return ResponseEntity.ok(preparaciones);
    }

    // GET: Obtener una preparación por ID
    @GetMapping("/{id}")
    public ResponseEntity<PreparacionCafe> getById(@PathVariable Long id) {
        Optional<PreparacionCafe> preparacion = service.findById(id);
        return preparacion.map(ResponseEntity::ok)
                          .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    // POST: Crear una nueva preparación de café
    @PostMapping
public ResponseEntity<?> create(@RequestBody PreparacionCafe preparacion) {
    if (preparacion.getTipoCafe() == null || preparacion.getTipoCafe().getId() == null) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("⚠️ Error: Tipo de café es requerido.");
    }
    PreparacionCafe savedPreparacion = service.save(preparacion);
    return ResponseEntity.status(HttpStatus.CREATED).body(savedPreparacion);
}

    // PUT: Actualizar una preparación existente
    @PutMapping("/{id}")
    public ResponseEntity<PreparacionCafe> update(@PathVariable Long id, @RequestBody PreparacionCafe updatedPreparacion) {
        Optional<PreparacionCafe> existingPreparacion = service.findById(id);
        if (existingPreparacion.isPresent()) {
            PreparacionCafe preparacion = existingPreparacion.get();
            preparacion.setNombre(updatedPreparacion.getNombre());
            preparacion.setInstrucciones(updatedPreparacion.getInstrucciones());
            return ResponseEntity.ok(service.save(preparacion));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    // DELETE: Eliminar una preparación por ID
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        if (!service.findById(id).isPresent()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Preparación de café no encontrada");
        }
        service.delete(id);
        return ResponseEntity.ok("Preparación eliminada correctamente");
    }
}
