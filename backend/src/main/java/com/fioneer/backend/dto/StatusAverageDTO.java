package com.fioneer.backend.dto;

import com.fioneer.backend.model.AccumulationStatus;

import java.math.BigDecimal;

public class StatusAverageDTO {
    private AccumulationStatus status;
    private BigDecimal averageSumInsured;

    public StatusAverageDTO(AccumulationStatus status, BigDecimal averageSumInsured) {
        this.status = status;
        this.averageSumInsured = averageSumInsured;
    }

    public AccumulationStatus getStatus() {
        return status;
    }

    public void setStatus(AccumulationStatus status) {
        this.status = status;
    }

    public BigDecimal getAverageSumInsured() {
        return averageSumInsured;
    }

    public void setAverageSumInsured(BigDecimal averageSumInsured) {
        this.averageSumInsured = averageSumInsured;
    }
}
