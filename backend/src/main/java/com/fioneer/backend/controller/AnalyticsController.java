package com.fioneer.backend.controller;

import com.fioneer.backend.dto.DailyCountDTO;
import com.fioneer.backend.dto.StatusAverageDTO;
import com.fioneer.backend.model.Accumulation;
import com.fioneer.backend.repository.AccumulationRepository;
import com.fioneer.backend.service.AnalyticsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@Tag(name = "Analytics", description = "API for analytics and dashboard data")
public class AnalyticsController {

    private final AnalyticsService analyticsService;
    private final AccumulationRepository accumulationRepository;

    public AnalyticsController(AnalyticsService analyticsService, AccumulationRepository accumulationRepository) {
        this.analyticsService = analyticsService;
        this.accumulationRepository = accumulationRepository;
    }

    @GetMapping("/debug")
    @Operation(summary = "Debug endpoint to check database contents")
    public ResponseEntity<Map<String, Object>> debug() {
        Map<String, Object> debugInfo = new HashMap<>();
        
        // Get all accumulations
        List<Accumulation> allAccumulations = accumulationRepository.findAll();
        debugInfo.put("totalAccumulations", allAccumulations.size());
        debugInfo.put("accumulations", allAccumulations);
        
        // Get raw query results
        List<Object[]> rawResults = accumulationRepository.countAccumulationsByDate();
        debugInfo.put("rawQueryResults", rawResults);
        debugInfo.put("rawQuerySize", rawResults.size());
        
        return ResponseEntity.ok(debugInfo);
    }

    @GetMapping("/average-sum-by-status")
    @Operation(summary = "Get average sum insured grouped by accumulation status")
    public ResponseEntity<List<StatusAverageDTO>> getAverageSumInsuredByStatus() {
        List<StatusAverageDTO> data = analyticsService.getAverageSumInsuredByStatus();
        return ResponseEntity.ok(data);
    }

    @GetMapping("/daily-accumulation-counts")
    @Operation(summary = "Get count of accumulations created per day")
    public ResponseEntity<List<DailyCountDTO>> getDailyAccumulationCounts() {
        List<DailyCountDTO> data = analyticsService.getDailyAccumulationCounts();
        return ResponseEntity.ok(data);
    }
}
