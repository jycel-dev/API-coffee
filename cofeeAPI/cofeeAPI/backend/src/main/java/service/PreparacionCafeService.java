/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.coffeAPI.cofeeAPI.service;

import com.coffeAPI.cofeeAPI.entity.PreparacionCafe;
import com.coffeAPI.cofeeAPI.repository.PreparacionCafeRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class PreparacionCafeService {
    private final PreparacionCafeRepository preparacionCafeRepository;

    public PreparacionCafeService(PreparacionCafeRepository preparacionCafeRepository) {
        this.preparacionCafeRepository = preparacionCafeRepository;
    }

    // Obtener todas las preparaciones de café
    public List<PreparacionCafe> findAll() {
        return preparacionCafeRepository.findAll();
    }

    // Obtener una preparación de café por ID
    public Optional<PreparacionCafe> findById(Long id) {
        return preparacionCafeRepository.findById(id);
    }

    // Guardar una nueva preparación de café
    public PreparacionCafe save(PreparacionCafe preparacionCafe) {
    if (preparacionCafeRepository.existsByNombre(preparacionCafe.getNombre())) {
        throw new RuntimeException("⚠️ Error: Ya existe una preparación con este nombre.");
    }
    return preparacionCafeRepository.save(preparacionCafe);
}

    // Actualizar una preparación existente
    public Optional<PreparacionCafe> update(Long id, PreparacionCafe updatedPreparacion) {
    return preparacionCafeRepository.findById(id)
        .map(preparacion -> {
            preparacion.setNombre(updatedPreparacion.getNombre());
            preparacion.setInstrucciones(updatedPreparacion.getInstrucciones());
            preparacion.setTemperatura(updatedPreparacion.getTemperatura());
            preparacion.setTiempo(updatedPreparacion.getTiempo());
            return preparacionCafeRepository.save(preparacion);
        });
}

    // Eliminar una preparación de café por ID
    public boolean delete(Long id) {
        if (preparacionCafeRepository.existsById(id)) {
            preparacionCafeRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
