package com.fioneer.backend.controller;

import com.fioneer.backend.dto.AccumulationDTO;
import com.fioneer.backend.dto.CreateAccumulationRequest;
import com.fioneer.backend.model.AccumulationStatus;
import com.fioneer.backend.model.ClassOfBusiness;
import com.fioneer.backend.service.AccumulationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/accumulations")
@Tag(name = "Accumulations", description = "API for managing accumulations")
public class AccumulationController {

    private final AccumulationService accumulationService;

    public AccumulationController(AccumulationService accumulationService) {
        this.accumulationService = accumulationService;
    }

    @PostMapping
    @Operation(summary = "Create a new accumulation")
    public ResponseEntity<AccumulationDTO> createAccumulation(@Valid @RequestBody CreateAccumulationRequest request) {
        AccumulationDTO created = accumulationService.createAccumulation(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping
    @Operation(summary = "Search and filter accumulations with pagination and sorting")
    public ResponseEntity<Page<AccumulationDTO>> searchAccumulations(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) ClassOfBusiness classOfBusiness,
            @RequestParam(required = false) AccumulationStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "ASC") String sortDirection
    ) {
        Sort.Direction direction = Sort.Direction.fromString(sortDirection);
        Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
        Page<AccumulationDTO> result = accumulationService.searchAccumulations(name, classOfBusiness, status, pageable);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get accumulation by ID with all coverages")
    public ResponseEntity<AccumulationDTO> getAccumulationById(@PathVariable Long id) {
        AccumulationDTO accumulation = accumulationService.getAccumulationById(id);
        return ResponseEntity.ok(accumulation);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an accumulation")
    public ResponseEntity<AccumulationDTO> updateAccumulation(
            @PathVariable Long id,
            @Valid @RequestBody CreateAccumulationRequest request
    ) {
        AccumulationDTO updated = accumulationService.updateAccumulation(id, request);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete an accumulation and all its coverages")
    public ResponseEntity<Void> deleteAccumulation(@PathVariable Long id) {
        accumulationService.deleteAccumulation(id);
        return ResponseEntity.noContent().build();
    }
}
