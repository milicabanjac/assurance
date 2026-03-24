package com.fioneer.backend.dto;

import com.fioneer.backend.model.ClassOfBusiness;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;

public class CreateCoverageRequest {
    @NotBlank(message = "Name is required")
    private String name;

    @NotNull(message = "Sum insured is required")
    @Positive(message = "Sum insured must be positive")
    private BigDecimal sumInsured;

    @NotNull(message = "Class of business is required")
    private ClassOfBusiness classOfBusiness;

    @NotNull(message = "Accumulation ID is required")
    private Long accumulationId;

    // Getters and Setters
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
