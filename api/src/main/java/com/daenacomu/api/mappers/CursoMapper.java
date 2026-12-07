package com.daenacomu.api.mappers;

import com.daenacomu.api.dto.requests.CursoRequest;
import com.daenacomu.api.dto.responses.CursoResponse;
import com.daenacomu.api.models.*;
import org.springframework.stereotype.Component;

import java.util.Collections;
import java.util.List;


@Component
public class CursoMapper {

    private final InstituicaoMapper instituicaoMapper;
    private final UnidadeMapper unidadeMapper;
    private final AreaMapper areaMapper;
    private final AvaliacaoMapper avaliacaoMapper;

    public CursoMapper(
            InstituicaoMapper instituicaoMapper,
            UnidadeMapper unidadeMapper,
            AreaMapper areaMapper,
            AvaliacaoMapper avaliacaoMapper) {
        this.instituicaoMapper = instituicaoMapper;
        this.unidadeMapper = unidadeMapper;
        this.areaMapper = areaMapper;
        this.avaliacaoMapper = avaliacaoMapper;
    }

    public CursoResponse entityToResponse(CursoModel curso) {
        if (curso == null) {
            return null;
        }
        return new CursoResponse(
                curso.getId(),
                curso.getNome(),
                curso.getDescricao(),
                curso.getImagem(),
                curso.getUrl(),
                curso.getRequisitos(),
                curso.getModalidade(),
                curso.getStatus(),
                calcularMediaAvaliacoes(curso.getAvaliacoes()),
                instituicaoMapper.entityToResponse(curso.getInstituicao()),
                unidadeMapper.entityToResponse(curso.getUnidade()),
                areaMapper.toAreaListResponse(curso.getAreas()),
                avaliacaoMapper.toAvaliacaoListResponse(curso.getAvaliacoes())
        );
    }

    private Double calcularMediaAvaliacoes(List<AvaliacaoModel> avaliacoes) {
        if (avaliacoes == null || avaliacoes.isEmpty()) {
            return 0.0;
        }

        double media = avaliacoes.stream()
                .filter(a -> a.getPontos() != null)
                .mapToInt(AvaliacaoModel::getPontos)
                .average()
                .orElse(0.0);

        return Math.round(media * 10.0) / 10.0;
    }

    public List<CursoResponse> toCursoListResponse(List<CursoModel> cursos) {
        if (cursos == null || cursos.isEmpty()) {
            return Collections.emptyList();
        }
        return cursos.stream()
                .map(this::entityToResponse)
                .toList();
    }

    public CursoModel requestToEntity(
            CursoRequest request,
            InstituicaoModel instituicao,
            UnidadeModel unidade,
            List<AreaModel> areas) {
        if (request == null) {
            return null;
        }

        CursoModel curso = new CursoModel();
        curso.setNome(request.nome());
        curso.setDescricao(request.descricao());
        curso.setImagem(request.imagem());
        curso.setUrl(request.url());
        curso.setRequisitos(request.requisitos());
        curso.setModalidade(request.modalidade());
        curso.setStatus(request.status());
        curso.setInstituicao(instituicao);
        curso.setUnidade(unidade);
        curso.setAreas(areas != null ? areas : Collections.emptyList());

        return curso;
    }
}
