package com.fioneer.backend.repository;

import com.fioneer.backend.model.Coverage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface CoverageRepository extends JpaRepository<Coverage, Long> {
}
