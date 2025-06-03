/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.coffeAPI.cofeeAPI.service;

import com.coffeAPI.cofeeAPI.entity.TipoCafe;
import com.coffeAPI.cofeeAPI.repository.TipoCafeRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class TipoCafeService {
    private final TipoCafeRepository tipoCafeRepository;

    public TipoCafeService(TipoCafeRepository tipoCafeRepository) {
        this.tipoCafeRepository = tipoCafeRepository;
    }

    // Obtener todos los tipos de café
    public List<TipoCafe> findAll() {
        return tipoCafeRepository.findAll();
    }

    // Obtener un tipo de café por ID
    public Optional<TipoCafe> findById(Long id) {
        return tipoCafeRepository.findById(id);
    }

    // Guardar un nuevo tipo de café
    public TipoCafe save(TipoCafe tipoCafe) {
    if (tipoCafeRepository.existsByNombre(tipoCafe.getNombre())) {
        throw new RuntimeException("⚠️ Error: Ya existe un tipo de café con este nombre.");
    }
    return tipoCafeRepository.save(tipoCafe);
}

    // Actualizar un tipo de café existente
    public Optional<TipoCafe> update(Long id, TipoCafe updatedTipo) {
        return tipoCafeRepository.findById(id)
            .map(tipo -> {
                tipo.setNombre(updatedTipo.getNombre());
                tipo.setDescripcion(updatedTipo.getDescripcion());
                return tipoCafeRepository.save(tipo);
            });
    }

    // Eliminar un tipo de café por ID
    public boolean delete(Long id) {
        if (tipoCafeRepository.existsById(id)) {
            tipoCafeRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
