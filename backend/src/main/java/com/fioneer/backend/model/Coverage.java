package com.fioneer.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "coverages")
public class Coverage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Name is required")
    @Column(nullable = false)
    private String name;

    @NotNull(message = "Sum insured is required")
    @Positive(message = "Sum insured must be positive")
    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal sumInsured;

    @NotNull(message = "Class of business is required")
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ClassOfBusiness classOfBusiness;

    @NotNull(message = "Accumulation is required")
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "accumulation_id", nullable = false)
    @JsonIgnore
    private Accumulation accumulation;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    // Constructors
    public Coverage() {
    }

    public Coverage(String name, BigDecimal sumInsured, ClassOfBusiness classOfBusiness, Accumulation accumulation) {
        this.name = name;
        this.sumInsured = sumInsured;
        this.classOfBusiness = classOfBusiness;
        this.accumulation = accumulation;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public BigDecimal getSumInsured() {
        return sumInsured;
    }

    public void setSumInsured(BigDecimal sumInsured) {
        this.sumInsured = sumInsured;
    }

    public ClassOfBusiness getClassOfBusiness() {
        return classOfBusiness;
    }

    public void setClassOfBusiness(ClassOfBusiness classOfBusiness) {
        this.classOfBusiness = classOfBusiness;
    }

    public Accumulation getAccumulation() {
        return accumulation;
    }

    public void setAccumulation(Accumulation accumulation) {
        this.accumulation = accumulation;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
