package com.fioneer.backend.dto;

import com.fioneer.backend.model.AccumulationStatus;
import com.fioneer.backend.model.ClassOfBusiness;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CreateAccumulationRequest {
    @NotBlank(message = "Name is required")
    private String name;

    @NotNull(message = "Class of business is required")
    private ClassOfBusiness classOfBusiness;

    @NotNull(message = "Status is required")
    private AccumulationStatus status;

    private String description;

    // Getters and Setters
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
}
