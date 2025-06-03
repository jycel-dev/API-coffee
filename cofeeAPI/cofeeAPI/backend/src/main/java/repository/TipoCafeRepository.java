/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.coffeAPI.cofeeAPI.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.coffeAPI.cofeeAPI.entity.TipoCafe;

public interface TipoCafeRepository extends JpaRepository<TipoCafe, Long> {
    // ❌ Eliminar este método porque `nombre` ya no está en la entidad
    // boolean existsByNombre(String nombre);
}
