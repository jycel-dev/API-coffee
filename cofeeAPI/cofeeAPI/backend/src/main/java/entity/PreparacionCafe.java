/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.coffeAPI.coffeAPI.entity;

import jakarta.persistence.*;

@Entity
public class PreparacionCafe {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private TipoCafe tipoCafe;

    @ManyToOne
    private MetodoPreparacion metodoPreparacion;

    private String nota;
    private String resultado;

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

    public String getNota() {
        return nota;
    }

    public void setNota(String nota) {
        this.nota = nota;
    }

    public String getResultado() {
        return resultado;
    }

    public void setResultado(String resultado) {
        this.resultado = resultado;
    }
}
