package com.daenacomu.api.mappers;

import com.daenacomu.api.dto.responses.UnidadeResponse;
import com.daenacomu.api.models.UnidadeModel;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class UnidadeMapper {

    private final EnderecoMapper enderecoMapper;
    private final InstituicaoMapper instituicaoMapper;

    public UnidadeMapper(EnderecoMapper enderecoMapper, InstituicaoMapper instituicaoMapper) {
        this.enderecoMapper = enderecoMapper;
        this.instituicaoMapper = instituicaoMapper;
    }

    public UnidadeResponse entityToResponse(UnidadeModel unidade) {
        if (unidade == null) {
            return null;
        }

        return new UnidadeResponse(
                unidade.getId(),
                unidade.getNome(),
                enderecoMapper.entityToResponse(unidade.getEndereco()),
                instituicaoMapper.entityToResponse(unidade.getInstituicao()));
    }
    public List<UnidadeResponse> toUnidadeListResponse(List<UnidadeModel> unidades) {
        return unidades.stream().map(this::entityToResponse).toList();
    }
}
