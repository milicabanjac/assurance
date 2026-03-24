package com.fioneer.backend.service;

import com.fioneer.backend.dto.AccumulationDTO;
import com.fioneer.backend.dto.CoverageDTO;
import com.fioneer.backend.dto.CreateAccumulationRequest;
import com.fioneer.backend.model.Accumulation;
import com.fioneer.backend.model.AccumulationStatus;
import com.fioneer.backend.model.ClassOfBusiness;
import com.fioneer.backend.repository.AccumulationRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.stream.Collectors;

@Service
public class AccumulationService {

    private final AccumulationRepository accumulationRepository;

    public AccumulationService(AccumulationRepository accumulationRepository) {
        this.accumulationRepository = accumulationRepository;
    }

    @Transactional
    public AccumulationDTO createAccumulation(CreateAccumulationRequest request) {
        if (accumulationRepository.existsByName(request.getName())) {
            throw new IllegalArgumentException("Accumulation with name '" + request.getName() + "' already exists");
        }

        Accumulation accumulation = new Accumulation(
                request.getName(),
                request.getClassOfBusiness(),
                request.getStatus(),
                request.getDescription()
        );

        accumulation = accumulationRepository.save(accumulation);
        return convertToDTO(accumulation);
    }

    @Transactional(readOnly = true)
    public Page<AccumulationDTO> searchAccumulations(String name, ClassOfBusiness classOfBusiness,
                                                      AccumulationStatus status, Pageable pageable) {
        Page<Accumulation> accumulationsPage = accumulationRepository.searchAccumulations(
                name, classOfBusiness, status, pageable);
        
        // Initialize coverages collection within the transaction
        accumulationsPage.getContent().forEach(acc -> acc.getCoverages().size());
        
        return accumulationsPage.map(this::convertToDTOWithSummary);
    }

    @Transactional(readOnly = true)
    public AccumulationDTO getAccumulationById(Long id) {
        Accumulation accumulation = accumulationRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Accumulation not found with id: " + id));
        return convertToDTOWithCoverages(accumulation);
    }

    @Transactional
    public void deleteAccumulation(Long id) {
        if (!accumulationRepository.existsById(id)) {
            throw new IllegalArgumentException("Accumulation not found with id: " + id);
        }
        accumulationRepository.deleteById(id);
    }

    @Transactional
    public AccumulationDTO updateAccumulation(Long id, CreateAccumulationRequest request) {
        Accumulation accumulation = accumulationRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Accumulation not found with id: " + id));

        if (!accumulation.getName().equals(request.getName()) &&
            accumulationRepository.existsByName(request.getName())) {
            throw new IllegalArgumentException("Accumulation with name '" + request.getName() + "' already exists");
        }

        accumulation.setName(request.getName());
        accumulation.setClassOfBusiness(request.getClassOfBusiness());
        accumulation.setStatus(request.getStatus());
        accumulation.setDescription(request.getDescription());

        accumulation = accumulationRepository.save(accumulation);
        return convertToDTO(accumulation);
    }

    private AccumulationDTO convertToDTO(Accumulation accumulation) {
        AccumulationDTO dto = new AccumulationDTO();
        dto.setId(accumulation.getId());
        dto.setName(accumulation.getName());
        dto.setClassOfBusiness(accumulation.getClassOfBusiness());
        dto.setStatus(accumulation.getStatus());
        dto.setDescription(accumulation.getDescription());
        return dto;
    }

    private AccumulationDTO convertToDTOWithSummary(Accumulation accumulation) {
        AccumulationDTO dto = convertToDTO(accumulation);
        dto.setCoverageCount(accumulation.getCoverages().size());
        
        BigDecimal minSumInsured = accumulation.getCoverages().stream()
                .map(c -> c.getSumInsured())
                .min(BigDecimal::compareTo)
                .orElse(null);
        dto.setMinSumInsured(minSumInsured);
        
        return dto;
    }

    private AccumulationDTO convertToDTOWithCoverages(Accumulation accumulation) {
        AccumulationDTO dto = convertToDTOWithSummary(accumulation);
        dto.setCoverages(accumulation.getCoverages().stream()
                .map(this::convertCoverageToDTO)
                .collect(Collectors.toList()));
        return dto;
    }

    private CoverageDTO convertCoverageToDTO(com.fioneer.backend.model.Coverage coverage) {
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
