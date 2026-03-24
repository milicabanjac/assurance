package com.fioneer.backend.dto;

import com.fioneer.backend.model.ClassOfBusiness;

import java.math.BigDecimal;

public class CoverageDTO {
    private Long id;
    private String name;
    private BigDecimal sumInsured;
    private ClassOfBusiness classOfBusiness;
    private Long accumulationId;
    private String accumulationName;

    // Constructors
    public CoverageDTO() {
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

    public Long getAccumulationId() {
        return accumulationId;
    }

    public void setAccumulationId(Long accumulationId) {
        this.accumulationId = accumulationId;
    }

    public String getAccumulationName() {
        return accumulationName;
    }

    public void setAccumulationName(String accumulationName) {
        this.accumulationName = accumulationName;
    }
}
