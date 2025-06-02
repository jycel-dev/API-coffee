/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.coffeAPI.cofeeAPI.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "preparacion_cafe")
public class PreparacionCafe {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "tipo_cafe_id", nullable = false) // Clave foránea
    private TipoCafe tipoCafe;

    @ManyToOne
    @JoinColumn(name = "metodo_preparacion_id", nullable = false) // Clave foránea
    private MetodoPreparacion metodoPreparacion;

    private String nombre;      // 🔄 Cambio de `nota` a `nombre`
    private String instrucciones; // 🔄 Cambio de `resultado` a `instrucciones`

    // Constructor vacío requerido por JPA
    public PreparacionCafe() {}

    // Getters y Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public TipoCafe getTipoCafe() {
        return tipoCafe;
    }

    public void setTipoCafe(TipoCafe tipoCafe) {
        this.tipoCafe = tipoCafe;
    }

    public MetodoPreparacion getMetodoPreparacion() {
        return metodoPreparacion;
    }

    public void setMetodoPreparacion(MetodoPreparacion metodoPreparacion) {
        this.metodoPreparacion = metodoPreparacion;
    }

    public String getNombre() {   // ✅ Ahora coincide con el controlador y servicio
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getInstrucciones() {   // ✅ Ahora coincide con el controlador y servicio
        return instrucciones;
    }

    public void setInstrucciones(String instrucciones) {
        this.instrucciones = instrucciones;
    }
}
