package com.daenacomu.api.services;

import com.daenacomu.api.dto.requests.CursoRequest;
import com.daenacomu.api.dto.responses.CursoCardResponse;
import com.daenacomu.api.dto.responses.CursoResponse;
import com.daenacomu.api.mappers.CursoMapper;
import com.daenacomu.api.models.AreaModel;
import com.daenacomu.api.models.CursoModel;
import com.daenacomu.api.models.InstituicaoModel;
import com.daenacomu.api.models.UnidadeModel;
import com.daenacomu.api.repositories.CursoRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class CursoService {

    private final CursoRepository cursoRepository;
    private final CursoMapper cursoMapper;
    private final InstituicaoService instituicaoService;
    private final UnidadeService unidadeService;
    private final AreaService areaService;

    public CursoService(CursoRepository cursoRepository, CursoMapper cursoMapper, InstituicaoService instituicaoService, UnidadeService unidadeService, AreaService areaService) {
        this.cursoRepository = cursoRepository;
        this.cursoMapper = cursoMapper;
        this.instituicaoService = instituicaoService;
        this.unidadeService = unidadeService;
        this.areaService = areaService;
    }

    @Transactional
    public Page<CursoCardResponse> listarCursos(
            String busca,
            Integer areaId,
            String modalidade,
            Integer cidadeId,
            Pageable pageable) {

        String buscaTratada = (busca == null) ? "" : busca.trim();
        String modalidadeTratada = (modalidade == null) ? "" : modalidade.trim();

        Page<CursoModel> paginaCursos = cursoRepository.buscarComFiltros(
                buscaTratada,
                areaId,
                modalidadeTratada,
                cidadeId,
                pageable
        );

        return paginaCursos.map(cursoMapper::entityToCardResponse);
    }

    public CursoResponse buscarPorId(UUID id) {
        CursoModel curso = cursoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Curso não encontrado com o id: " + id));

        return cursoMapper.entityToResponse(curso);
    }

    @Transactional
    public CursoResponse criarCurso(CursoRequest request) {
        InstituicaoModel instituicao = instituicaoService.buscarOuCriarEntidade(request.instituicao());
        if (instituicao == null) {
            throw new IllegalArgumentException("Instituição é obrigatória para criar um curso.");
        }

        UnidadeModel unidade = (request.unidade() != null)
                ? unidadeService.buscarOuCriarEntidade(request.unidade(), instituicao)
                : null;

        List<AreaModel> areas = areaService.buscarOuCriarEntidades(request.areas());

        CursoModel curso = cursoMapper.requestToEntity(request, instituicao, unidade, areas);


        CursoModel cursoSalvo = cursoRepository.save(curso);
        return cursoMapper.entityToResponse(cursoSalvo);
    }

}
