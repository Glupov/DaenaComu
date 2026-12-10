package com.daenacomu.api.mappers;

import com.daenacomu.api.dto.requests.CursoRequest;
import com.daenacomu.api.dto.responses.CursoCardResponse;
import com.daenacomu.api.dto.responses.CursoResponse;
import com.daenacomu.api.models.*;
import com.daenacomu.api.enums.ModalidadeCurso;
import com.daenacomu.api.enums.StatusInscricaoCurso;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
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
                curso.getModalidade() != null ? curso.getModalidade().name() : null,
                curso.getStatus() != null ? curso.getStatus().name() : null,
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
        curso.setDataPublicacao(request.dataPublicacao());
        curso.setPrazoInscricao(request.prazoInscricao());
        curso.setCargaHoraria(request.cargaHoraria());

        if (request.modalidade() != null && !request.modalidade().isBlank()) {
            curso.setModalidade(ModalidadeCurso.valueOf(request.modalidade().trim().toUpperCase()));
        }

        if (request.status() != null && !request.status().isBlank()) {
            curso.setStatus(StatusInscricaoCurso.valueOf(request.status().trim().toUpperCase()));
        } else {
            curso.setStatus(StatusInscricaoCurso.RASCUNHO);
        }

        curso.setInstituicao(instituicao);
        curso.setUnidade(unidade);
        curso.setAreas(areas != null ? areas : new ArrayList<>());

        return curso;
    }

    public CursoCardResponse entityToCardResponse(CursoModel curso) {
        if (curso == null) {
            return null;
        }
        return new CursoCardResponse(
                curso.getId(),
                curso.getNome(),
                curso.getStatus() != null ? curso.getStatus().name() : null,
                curso.getModalidade() != null ? curso.getModalidade().name() : null,
                calcularMediaAvaliacoes(curso.getAvaliacoes()),
                curso.getDataPublicacao()
        );
    }

    public List<CursoCardResponse> toCursoCardListResponse(List<CursoModel> cursos) {
        if (cursos == null || cursos.isEmpty()) {
            return Collections.emptyList();
        }
        return cursos.stream()
                .map(this::entityToCardResponse)
                .toList();
    }
}