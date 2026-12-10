package com.daenacomu.api.repositories;

import com.daenacomu.api.models.PostCurtidaId;
import com.daenacomu.api.models.PostCurtidaModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PostCurtidaRepository extends JpaRepository<PostCurtidaModel, PostCurtidaId> {
}
