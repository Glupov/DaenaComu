package com.daenacomu.api.repositories;


import com.daenacomu.api.models.CursoModel;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.UUID;

public interface CursoRepository extends JpaRepository<CursoModel, UUID> {

    @Query("""
        SELECT DISTINCT c FROM CursoModel c
        LEFT JOIN c.areas a
        LEFT JOIN c.unidade u
        LEFT JOIN u.endereco e
        LEFT JOIN e.cidade cid
        WHERE (:busca = '' 
               OR LOWER(c.nome) LIKE LOWER(CONCAT('%', :busca, '%')) 
               OR LOWER(c.descricao) LIKE LOWER(CONCAT('%', :busca, '%')))
          AND (:areaId IS NULL OR a.id = :areaId)
          AND (:modalidade = '' 
               OR CAST(c.modalidade AS string) = UPPER(:modalidade))
          AND (:cidadeId IS NULL OR cid.id = :cidadeId)
    """)
        Page<CursoModel> buscarComFiltros(
                @Param("busca") String busca,
                @Param("areaId") Integer areaId,
                @Param("modalidade") String modalidade,
                @Param("cidadeId") Integer cidadeId,
                Pageable pageable
        );
    }


