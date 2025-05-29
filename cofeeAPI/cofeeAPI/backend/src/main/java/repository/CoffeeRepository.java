/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template

# Interfaces de acceso a datos (JPA repositories)
repository/ → Interfaces que permiten la comunicación con la base de datos mediante Spring Data JPA.
 */

package com.coffeAPI.cofeeAPI.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.coffeAPI.cofeeAPI.entity.Coffee;

public interface CoffeeRepository extends JpaRepository<Coffee, Long> {
    boolean existsByName(String name);
}
