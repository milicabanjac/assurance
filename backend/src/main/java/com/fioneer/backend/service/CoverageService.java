package com.fioneer.backend.service;

import com.fioneer.backend.dto.CoverageDTO;
import com.fioneer.backend.dto.CreateCoverageRequest;
import com.fioneer.backend.model.Accumulation;
import com.fioneer.backend.model.Coverage;
import com.fioneer.backend.repository.AccumulationRepository;
import com.fioneer.backend.repository.CoverageRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CoverageService {

    private final CoverageRepository coverageRepository;
    private final AccumulationRepository accumulationRepository;

    public CoverageService(CoverageRepository coverageRepository, AccumulationRepository accumulationRepository) {
        this.coverageRepository = coverageRepository;
        this.accumulationRepository = accumulationRepository;
    }

    @Transactional
    public CoverageDTO createCoverage(CreateCoverageRequest request) {
        Accumulation accumulation = accumulationRepository.findById(request.getAccumulationId())
                .orElseThrow(() -> new IllegalArgumentException("Accumulation not found with id: " + request.getAccumulationId()));

        if (accumulation.getClassOfBusiness() != request.getClassOfBusiness()) {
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
        return convertToDTO(coverage);
    }

    @Transactional(readOnly = true)
    public CoverageDTO getCoverageById(Long id) {
        Coverage coverage = coverageRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Coverage not found with id: " + id));
        return convertToDTO(coverage);
    }

    @Transactional(readOnly = true)
    public List<CoverageDTO> getCoveragesByAccumulationId(Long accumulationId) {
        List<Coverage> coverages = coverageRepository.findByAccumulationId(accumulationId);
        return coverages.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public CoverageDTO updateCoverage(Long id, CreateCoverageRequest request) {
        Coverage coverage = coverageRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Coverage not found with id: " + id));

        Accumulation newAccumulation = accumulationRepository.findById(request.getAccumulationId())
                .orElseThrow(() -> new IllegalArgumentException("Accumulation not found with id: " + request.getAccumulationId()));

        if (newAccumulation.getClassOfBusiness() != request.getClassOfBusiness()) {
            throw new IllegalArgumentException(
                    "Coverage class of business (" + request.getClassOfBusiness() + ") " +
                    "must match accumulation class of business (" + newAccumulation.getClassOfBusiness() + ")"
            );
        }

        coverage.setName(request.getName());
        coverage.setSumInsured(request.getSumInsured());
        coverage.setAccumulation(newAccumulation);

        coverage = coverageRepository.save(coverage);
        return convertToDTO(coverage);
    }

    @Transactional
    public void deleteCoverage(Long id) {
        if (!coverageRepository.existsById(id)) {
            throw new IllegalArgumentException("Coverage not found with id: " + id);
        }
        coverageRepository.deleteById(id);
    }

    private CoverageDTO convertToDTO(Coverage coverage) {
        CoverageDTO dto = new CoverageDTO();
        dto.setId(coverage.getId());
        dto.setName(coverage.getName());
        dto.setSumInsured(coverage.getSumInsured());
        dto.setClassOfBusiness(coverage.getClassOfBusiness());
        dto.setAccumulationId(coverage.getAccumulation().getId());
        dto.setAccumulationName(coverage.getAccumulation().getName());
        return dto;
    }
}
