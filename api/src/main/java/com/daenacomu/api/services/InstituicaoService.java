package com.daenacomu.api.services;

import com.daenacomu.api.dto.responses.InstituicaoResponse;
import com.daenacomu.api.mappers.InstituicaoMapper;
import com.daenacomu.api.models.InstituicaoModel;
import com.daenacomu.api.repositories.InstituicaoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InstituicaoService {

    private final InstituicaoRepository instituicaoRepository;
    private final InstituicaoMapper instituicaoMapper;

    public InstituicaoService(InstituicaoRepository instituicaoRepository, InstituicaoMapper instituicaoMapper) {
        this.instituicaoRepository = instituicaoRepository;
        this.instituicaoMapper = instituicaoMapper;
    }

    public InstituicaoResponse buscarPorId(Integer id) {
        InstituicaoModel instituicao = instituicaoRepository.findById(id).orElseThrow();
        return instituicaoMapper.entityToResponse(instituicao);
    }
    public List<InstituicaoResponse> buscarTodasInstituicoes(){
        List<InstituicaoModel> instituicoes = instituicaoRepository.findAll();
        return instituicaoMapper.toInstituicaoListResponse(instituicoes);
    }
}
