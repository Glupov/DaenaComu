package com.daenacomu.api.repositories;

import com.daenacomu.api.models.PostagemModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface PostagemRepository extends JpaRepository<PostagemModel, UUID> {

    List<PostagemModel> findAllByOrderByCriadoEmDesc();

    List<PostagemModel> findByCategoriaIgnoreCaseOrderByCriadoEmDesc(String categoria);
}
