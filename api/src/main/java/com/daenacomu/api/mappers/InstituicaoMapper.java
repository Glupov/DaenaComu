package com.daenacomu.api.mappers;

import com.daenacomu.api.dto.responses.InstituicaoResponse;
import com.daenacomu.api.models.InstituicaoModel;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class InstituicaoMapper {

    public InstituicaoResponse entityToResponse(InstituicaoModel instituicao) {
        return new InstituicaoResponse(instituicao.getId(), instituicao.getNome());
    }

    public List<InstituicaoResponse> toInstituicaoListResponse(List<InstituicaoModel> instituicoes) {
        return instituicoes.stream().map(this::entityToResponse).toList();
    }
}
