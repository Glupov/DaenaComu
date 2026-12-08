package com.daenacomu.api.repositories;

import com.daenacomu.api.models.CidadeModel;
import com.daenacomu.api.models.EstadoModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CidadeRepository extends JpaRepository<CidadeModel, Integer> {

    List<CidadeModel> findByEstadoId(Integer estadoId);
}
