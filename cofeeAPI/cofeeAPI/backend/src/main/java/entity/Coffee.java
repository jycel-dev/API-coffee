/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template

# Definición de entidades (modelos de la base de datos)
entity/ → Contiene las clases que representan las tablas de la base de datos. Cada entidad se define con @Entity.
 */

package com.coffeAPI.cofeeAPI.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "coffee")
public class Coffee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String description;
    private Double price;

    // Constructor, Getters y Setters
    public String getName() { return name; }
public String getDescription() { return description; }
public Double getPrice() { return price; }

public void setName(String name) {
    this.name = name;
}

public void setDescription(String description) {
    this.description = description;
}

public void setPrice(Double price) {
    this.price = price;
}
}
