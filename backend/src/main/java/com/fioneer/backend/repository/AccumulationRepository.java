package com.fioneer.backend.repository;

import com.fioneer.backend.model.Accumulation;
import com.fioneer.backend.model.AccumulationStatus;
import com.fioneer.backend.model.ClassOfBusiness;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AccumulationRepository extends JpaRepository<Accumulation, Long> {

    boolean existsByName(String name);

    @Query("SELECT a FROM Accumulation a WHERE " +
           "(:name IS NULL OR LOWER(a.name) LIKE LOWER(CONCAT('%', :name, '%'))) AND " +
           "(:classOfBusiness IS NULL OR a.classOfBusiness = :classOfBusiness) AND " +
           "(:status IS NULL OR a.status = :status)")
    Page<Accumulation> searchAccumulations(
            @Param("name") String name,
            @Param("classOfBusiness") ClassOfBusiness classOfBusiness,
            @Param("status") AccumulationStatus status,
            Pageable pageable
    );

    @Query(value = "SELECT strftime('%Y-%m-%d', created_at / 1000, 'unixepoch') as date, COUNT(*) as count " +
                   "FROM accumulations " +
                   "GROUP BY strftime('%Y-%m-%d', created_at / 1000, 'unixepoch') " +
                   "ORDER BY strftime('%Y-%m-%d', created_at / 1000, 'unixepoch')",
           nativeQuery = true)
    List<Object[]> countAccumulationsByDate();

    @Query("SELECT a.status, AVG(c.sumInsured) " +
           "FROM Accumulation a " +
           "LEFT JOIN a.coverages c " +
           "GROUP BY a.status")
    List<Object[]> getAverageSumInsuredByStatus();
}
