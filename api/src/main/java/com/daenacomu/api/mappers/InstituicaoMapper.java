package com.daenacomu.api.mappers;

import com.daenacomu.api.dto.requests.InstituicaoRequest;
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

    public InstituicaoModel requestToEntity(InstituicaoRequest request) {
        if (request == null) {
            return null;
        }

        InstituicaoModel instituicao = new InstituicaoModel();
        instituicao.setId(request.id());
        instituicao.setNome(request.nome());

        return instituicao;
    }

    public List<InstituicaoModel> toInstituicaoListModel(List<InstituicaoRequest> requests) {
        return requests.stream().map(this::requestToEntity).toList();
    }
}
