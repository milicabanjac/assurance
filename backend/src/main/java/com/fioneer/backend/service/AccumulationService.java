package com.fioneer.backend.service;

import com.fioneer.backend.dto.AccumulationDTO;
import com.fioneer.backend.dto.CoverageDTO;
import com.fioneer.backend.dto.CreateAccumulationRequest;
import com.fioneer.backend.model.Accumulation;
import com.fioneer.backend.model.AccumulationStatus;
import com.fioneer.backend.model.ClassOfBusiness;
import com.fioneer.backend.repository.AccumulationRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.stream.Collectors;

@Service
public class AccumulationService {

    private static final Logger log = LoggerFactory.getLogger(AccumulationService.class);

    private final AccumulationRepository accumulationRepository;

    public AccumulationService(AccumulationRepository accumulationRepository) {
        this.accumulationRepository = accumulationRepository;
    }

    @Transactional
    public AccumulationDTO createAccumulation(CreateAccumulationRequest request) {
        log.info("Creating accumulation with name: {}", request.getName());
        if (accumulationRepository.existsByName(request.getName())) {
            log.warn("Accumulation with name '{}' already exists", request.getName());
            throw new IllegalArgumentException("Accumulation with name '" + request.getName() + "' already exists");
        }

        Accumulation accumulation = new Accumulation(
                request.getName(),
                request.getClassOfBusiness(),
                request.getStatus(),
                request.getDescription()
        );

        accumulation = accumulationRepository.save(accumulation);
        log.info("Created accumulation with id: {}", accumulation.getId());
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
        log.debug("Fetching accumulation with id: {}", id);
        Accumulation accumulation = accumulationRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Accumulation not found with id: " + id));
        return convertToDTOWithCoverages(accumulation);
    }

    @Transactional
    public void deleteAccumulation(Long id) {
        log.info("Deleting accumulation with id: {}", id);
        if (!accumulationRepository.existsById(id)) {
            log.warn("Accumulation not found with id: {}", id);
            throw new IllegalArgumentException("Accumulation not found with id: " + id);
        }
        accumulationRepository.deleteById(id);
        log.info("Deleted accumulation with id: {}", id);
    }

    @Transactional
    public AccumulationDTO updateAccumulation(Long id, CreateAccumulationRequest request) {
        log.info("Updating accumulation with id: {}", id);
        Accumulation accumulation = accumulationRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Accumulation not found with id: " + id));

        if (!accumulation.getName().equals(request.getName()) &&
            accumulationRepository.existsByName(request.getName())) {
            log.warn("Cannot rename accumulation {}: name '{}' already in use", id, request.getName());
            throw new IllegalArgumentException("Accumulation with name '" + request.getName() + "' already exists");
        }

        if (request.getClassOfBusiness() != null &&
            request.getClassOfBusiness() != accumulation.getClassOfBusiness()) {
            log.warn("Cannot change class of business for accumulation {}: CoB is immutable after creation", id);
            throw new IllegalArgumentException(
                "Class of business cannot be changed after creation. Current value: " + accumulation.getClassOfBusiness()
            );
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
                .map(CoverageDTO::from)
                .collect(Collectors.toList()));
        return dto;
    }
}
