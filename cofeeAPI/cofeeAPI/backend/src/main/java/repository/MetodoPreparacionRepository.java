/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.coffeAPI.cofeeAPI.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.coffeAPI.cofeeAPI.entity.MetodoPreparacion;

public interface MetodoPreparacionRepository extends JpaRepository<MetodoPreparacion, Long> {
    boolean existsByNombre(String nombre);
}
