package com.fioneer.backend.dto;

import com.fioneer.backend.model.AccumulationStatus;
import com.fioneer.backend.model.ClassOfBusiness;

import java.math.BigDecimal;
import java.util.List;

public class AccumulationDTO {
    private Long id;
    private String name;
    private ClassOfBusiness classOfBusiness;
    private AccumulationStatus status;
    private String description;
    private Integer coverageCount;
    private BigDecimal minSumInsured;
    private List<CoverageDTO> coverages;

    // Constructors
    public AccumulationDTO() {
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

    public ClassOfBusiness getClassOfBusiness() {
        return classOfBusiness;
    }

    public void setClassOfBusiness(ClassOfBusiness classOfBusiness) {
        this.classOfBusiness = classOfBusiness;
    }

    public AccumulationStatus getStatus() {
        return status;
    }

    public void setStatus(AccumulationStatus status) {
        this.status = status;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Integer getCoverageCount() {
        return coverageCount;
    }

    public void setCoverageCount(Integer coverageCount) {
        this.coverageCount = coverageCount;
    }

    public BigDecimal getMinSumInsured() {
        return minSumInsured;
    }

    public void setMinSumInsured(BigDecimal minSumInsured) {
        this.minSumInsured = minSumInsured;
    }

    public List<CoverageDTO> getCoverages() {
        return coverages;
    }

    public void setCoverages(List<CoverageDTO> coverages) {
        this.coverages = coverages;
    }
}
