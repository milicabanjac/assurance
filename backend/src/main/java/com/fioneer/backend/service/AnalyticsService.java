package com.fioneer.backend.service;

import com.fioneer.backend.dto.DailyCountDTO;
import com.fioneer.backend.dto.StatusAverageDTO;
import com.fioneer.backend.model.AccumulationStatus;
import com.fioneer.backend.repository.AccumulationRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    private static final Logger log = LoggerFactory.getLogger(AnalyticsService.class);

    private final AccumulationRepository accumulationRepository;

    public AnalyticsService(AccumulationRepository accumulationRepository) {
        this.accumulationRepository = accumulationRepository;
    }

    @Transactional(readOnly = true)
    public List<StatusAverageDTO> getAverageSumInsuredByStatus() {
        log.debug("Fetching average sum insured by status");
        List<Object[]> results = accumulationRepository.getAverageSumInsuredByStatus();
        return results.stream()
                .map(result -> new StatusAverageDTO(
                        (AccumulationStatus) result[0],
                        result[1] != null ? BigDecimal.valueOf(((Number) result[1]).doubleValue()) : BigDecimal.ZERO
                ))
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<DailyCountDTO> getDailyAccumulationCounts() {
        log.debug("Fetching daily accumulation counts");
        List<Object[]> results = accumulationRepository.countAccumulationsByDate();
        return results.stream()
                .filter(result -> result[0] != null)
                .map(result -> {
                    String dateStr = result[0].toString();
                    return new DailyCountDTO(dateStr, ((Number) result[1]).longValue());
                })
                .collect(Collectors.toList());
    }
}
