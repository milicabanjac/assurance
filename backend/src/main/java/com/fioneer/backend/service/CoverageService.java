package com.fioneer.backend.service;

import com.fioneer.backend.dto.CoverageDTO;
import com.fioneer.backend.dto.CreateCoverageRequest;
import com.fioneer.backend.model.Accumulation;
import com.fioneer.backend.model.Coverage;
import com.fioneer.backend.repository.AccumulationRepository;
import com.fioneer.backend.repository.CoverageRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CoverageService {

    private static final Logger log = LoggerFactory.getLogger(CoverageService.class);

    private final CoverageRepository coverageRepository;
    private final AccumulationRepository accumulationRepository;

    public CoverageService(CoverageRepository coverageRepository, AccumulationRepository accumulationRepository) {
        this.coverageRepository = coverageRepository;
        this.accumulationRepository = accumulationRepository;
    }

    @Transactional
    public CoverageDTO createCoverage(CreateCoverageRequest request) {
        log.info("Creating coverage '{}' for accumulation id: {}", request.getName(), request.getAccumulationId());
        Accumulation accumulation = accumulationRepository.findById(request.getAccumulationId())
                .orElseThrow(() -> new IllegalArgumentException("Accumulation not found with id: " + request.getAccumulationId()));

        if (accumulation.getClassOfBusiness() != request.getClassOfBusiness()) {
            log.warn("Class of business mismatch: coverage={}, accumulation={}",
                    request.getClassOfBusiness(), accumulation.getClassOfBusiness());
            throw new IllegalArgumentException(
                    "Coverage class of business (" + request.getClassOfBusiness() + ") " +
                    "must match accumulation class of business (" + accumulation.getClassOfBusiness() + ")"
            );
        }

        Coverage coverage = new Coverage(
                request.getName(),
                request.getSumInsured(),
                request.getClassOfBusiness(),
                accumulation
        );

        coverage = coverageRepository.save(coverage);
        log.info("Created coverage with id: {}", coverage.getId());
        return CoverageDTO.from(coverage);
    }

    @Transactional(readOnly = true)
    public CoverageDTO getCoverageById(Long id) {
        Coverage coverage = coverageRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Coverage not found with id: " + id));
        return CoverageDTO.from(coverage);
    }

    @Transactional
    public CoverageDTO updateCoverage(Long id, CreateCoverageRequest request) {
        log.info("Updating coverage with id: {}", id);
        Coverage coverage = coverageRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Coverage not found with id: " + id));

        Accumulation newAccumulation = accumulationRepository.findById(request.getAccumulationId())
                .orElseThrow(() -> new IllegalArgumentException("Accumulation not found with id: " + request.getAccumulationId()));

        if (newAccumulation.getClassOfBusiness() != request.getClassOfBusiness()) {
            log.warn("Class of business mismatch on update: coverage={}, accumulation={}",
                    request.getClassOfBusiness(), newAccumulation.getClassOfBusiness());
            throw new IllegalArgumentException(
                    "Coverage class of business (" + request.getClassOfBusiness() + ") " +
                    "must match accumulation class of business (" + newAccumulation.getClassOfBusiness() + ")"
            );
        }

        coverage.setName(request.getName());
        coverage.setSumInsured(request.getSumInsured());
        coverage.setClassOfBusiness(request.getClassOfBusiness());
        coverage.setAccumulation(newAccumulation);

        coverage = coverageRepository.save(coverage);
        log.info("Updated coverage with id: {}", coverage.getId());
        return CoverageDTO.from(coverage);
    }

    @Transactional
    public void deleteCoverage(Long id) {
        log.info("Deleting coverage with id: {}", id);
        if (!coverageRepository.existsById(id)) {
            log.warn("Coverage not found with id: {}", id);
            throw new IllegalArgumentException("Coverage not found with id: " + id);
        }
        coverageRepository.deleteById(id);
        log.info("Deleted coverage with id: {}", id);
    }

}
