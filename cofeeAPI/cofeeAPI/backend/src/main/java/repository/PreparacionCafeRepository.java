/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.coffeAPI.cofeeAPI.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.coffeAPI.cofeeAPI.entity.PreparacionCafe;

public interface PreparacionCafeRepository extends JpaRepository<PreparacionCafe, Long> {
    boolean existsByNombre(String nombre);
}
