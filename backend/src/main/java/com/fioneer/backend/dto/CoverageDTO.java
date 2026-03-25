package com.fioneer.backend.dto;

import com.fioneer.backend.model.ClassOfBusiness;
import com.fioneer.backend.model.Coverage;

import java.math.BigDecimal;

public class CoverageDTO {
    private Long id;
    private String name;
    private BigDecimal sumInsured;
    private ClassOfBusiness classOfBusiness;
    private Long accumulationId;

    // Constructors
    public CoverageDTO() {
    }

    public static CoverageDTO from(Coverage coverage) {
        CoverageDTO dto = new CoverageDTO();
        dto.setId(coverage.getId());
        dto.setName(coverage.getName());
        dto.setSumInsured(coverage.getSumInsured());
        dto.setClassOfBusiness(coverage.getClassOfBusiness());
        dto.setAccumulationId(coverage.getAccumulation().getId());
        return dto;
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
}
