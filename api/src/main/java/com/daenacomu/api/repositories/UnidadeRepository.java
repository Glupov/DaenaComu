package com.daenacomu.api.repositories;

import com.daenacomu.api.models.UnidadeModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UnidadeRepository extends JpaRepository<UnidadeModel, Integer> {
    List<UnidadeModel> findByInstituicaoId(Integer instituicaoId);
}
