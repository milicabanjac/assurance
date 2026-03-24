package com.fioneer.backend.controller;

import com.fioneer.backend.dto.CoverageDTO;
import com.fioneer.backend.dto.CreateCoverageRequest;
import com.fioneer.backend.service.CoverageService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/coverages")
@Tag(name = "Coverages", description = "API for managing coverages")
public class CoverageController {

    private final CoverageService coverageService;

    public CoverageController(CoverageService coverageService) {
        this.coverageService = coverageService;
    }

    @PostMapping
    @Operation(summary = "Create a new coverage")
    public ResponseEntity<CoverageDTO> createCoverage(@Valid @RequestBody CreateCoverageRequest request) {
        CoverageDTO created = coverageService.createCoverage(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get coverage by ID")
    public ResponseEntity<CoverageDTO> getCoverageById(@PathVariable Long id) {
        CoverageDTO coverage = coverageService.getCoverageById(id);
        return ResponseEntity.ok(coverage);
    }

    @GetMapping
    @Operation(summary = "Get coverages by accumulation ID")
    public ResponseEntity<List<CoverageDTO>> getCoveragesByAccumulationId(
            @RequestParam Long accumulationId
    ) {
        List<CoverageDTO> coverages = coverageService.getCoveragesByAccumulationId(accumulationId);
        return ResponseEntity.ok(coverages);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a coverage")
    public ResponseEntity<CoverageDTO> updateCoverage(
            @PathVariable Long id,
            @Valid @RequestBody CreateCoverageRequest request
    ) {
        CoverageDTO updated = coverageService.updateCoverage(id, request);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a coverage")
    public ResponseEntity<Void> deleteCoverage(@PathVariable Long id) {
        coverageService.deleteCoverage(id);
        return ResponseEntity.noContent().build();
    }
}
