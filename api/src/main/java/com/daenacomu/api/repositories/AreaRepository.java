package com.daenacomu.api.repositories;

import com.daenacomu.api.models.AreaModel;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AreaRepository extends JpaRepository<AreaModel, Integer> {
    Optional<AreaModel> findByNomeIgnoreCase(String nome);
}
