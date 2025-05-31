/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.coffeAPI.cofeeAPI.service;

import com.coffeAPI.cofeeAPI.entity.MetodoPreparacion;
import com.coffeAPI.cofeeAPI.repository.MetodoPreparacionRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class MetodoPreparacionService {
    private final MetodoPreparacionRepository metodoPreparacionRepository;

    public MetodoPreparacionService(MetodoPreparacionRepository metodoPreparacionRepository) {
        this.metodoPreparacionRepository = metodoPreparacionRepository;
    }

    // Obtener todos los métodos de preparación
    public List<MetodoPreparacion> findAll() {
        return metodoPreparacionRepository.findAll();
    }

    // Obtener un método de preparación por ID
    public Optional<MetodoPreparacion> findById(Long id) {
        return metodoPreparacionRepository.findById(id);
    }

    // Guardar un nuevo método de preparación
    public MetodoPreparacion save(MetodoPreparacion metodoPreparacion) {
        return metodoPreparacionRepository.save(metodoPreparacion);
    }

    // Actualizar un método de preparación existente
    public Optional<MetodoPreparacion> update(Long id, MetodoPreparacion updatedMetodo) {
        return metodoPreparacionRepository.findById(id)
            .map(metodo -> {
                metodo.setNombre(updatedMetodo.getNombre());
                metodo.setDescripcion(updatedMetodo.getDescripcion());
                return metodoPreparacionRepository.save(metodo);
            });
    }

    // Eliminar un método de preparación por ID
    public boolean delete(Long id) {
        if (metodoPreparacionRepository.existsById(id)) {
            metodoPreparacionRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
