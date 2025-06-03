/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.coffeAPI.cofeeAPI.controller;

import com.coffeAPI.cofeeAPI.entity.TipoCafe;
import com.coffeAPI.cofeeAPI.service.TipoCafeService;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:5173") // Permite peticiones desde React
@RestController
@RequestMapping("/api/tipos")
public class TipoCafeController {

    private final TipoCafeService service;

    public TipoCafeController(TipoCafeService service) {
        this.service = service;
    }

    // GET: Obtener todos los tipos de café
    @GetMapping
    public ResponseEntity<List<TipoCafe>> getAll() {
        List<TipoCafe> tipos = service.findAll();
        tipos.forEach(t -> System.out.println("Tipo en respuesta: " + t.getId() + " - " + t.getNombre())); // 👀 Debugging en backend
        return ResponseEntity.ok(tipos);
    }

    // GET: Obtener un tipo de café por ID
    @GetMapping("/{id}")
    public ResponseEntity<TipoCafe> getById(@PathVariable Long id) {
        Optional<TipoCafe> tipo = service.findById(id);
        return tipo.map(ResponseEntity::ok)
                   .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    // POST: Crear un nuevo tipo de café
    @PostMapping
public ResponseEntity<?> create(@RequestBody TipoCafe tipoCafe) {
    if (tipoCafe.getNombre() == null || tipoCafe.getNombre().trim().isEmpty()) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("⚠️ Error: El nombre del tipo de café es obligatorio.");
    }
    TipoCafe savedTipo = service.save(tipoCafe);
    return ResponseEntity.status(HttpStatus.CREATED).body(savedTipo);
}

      // PUT: Actualizar un tipo de café existente
    @PutMapping("/{id}")
    public ResponseEntity<TipoCafe> update(@PathVariable Long id, @RequestBody TipoCafe updatedTipo) {
        Optional<TipoCafe> existingTipo = service.findById(id);
        if (existingTipo.isPresent()) {
            TipoCafe tipo = existingTipo.get();
            tipo.setNombre(updatedTipo.getNombre());
            tipo.setOrigen(updatedTipo.getOrigen()); // ✅ Se incluye origen
            tipo.setDescripcion(updatedTipo.getDescripcion());
            return ResponseEntity.ok(service.save(tipo));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
    }

    // DELETE: Eliminar un tipo de café por ID
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        if (!service.findById(id).isPresent()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Tipo de café no encontrado");
        }
        service.delete(id);
        return ResponseEntity.ok("Tipo de café eliminado correctamente");
    }
}
