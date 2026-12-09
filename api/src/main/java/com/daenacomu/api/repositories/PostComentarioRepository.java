package com.daenacomu.api.repositories;

import com.daenacomu.api.models.PostComentarioModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface PostComentarioRepository extends JpaRepository<PostComentarioModel, UUID> {

    List<PostComentarioModel> findByPostagemIdOrderByCriadoEmAsc(UUID postagemId);
}
