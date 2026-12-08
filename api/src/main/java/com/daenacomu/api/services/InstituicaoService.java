package com.daenacomu.api.services;

import com.daenacomu.api.dto.requests.InstituicaoRequest;
import com.daenacomu.api.dto.responses.InstituicaoResponse;
import com.daenacomu.api.mappers.InstituicaoMapper;
import com.daenacomu.api.models.InstituicaoModel;
import com.daenacomu.api.repositories.InstituicaoRepository;
import jakarta.transaction.Transactional;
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

    @Transactional
    public InstituicaoModel buscarOuCriarEntidade(InstituicaoRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Os dados da instituição são obrigatórios.");
        }
        if (request.id() != null) {
            return instituicaoRepository.findById(request.id())
                    .orElseThrow(() -> new RuntimeException("Instituição não encontrada com o id: " + request.id()));
        }
        return instituicaoRepository.findByNomeIgnoreCase(request.nome())
                .orElseGet(() -> {
                    InstituicaoModel novaInstituicao = instituicaoMapper.requestToEntity(request);
                    novaInstituicao.setId(null);
                    return instituicaoRepository.save(novaInstituicao);
                });
    }
    public InstituicaoResponse buscarPorId(Integer id){
        InstituicaoModel instituicao = instituicaoRepository.findById(id).orElseThrow();
        return instituicaoMapper.entityToResponse(instituicao);
    }
    public List<InstituicaoResponse> buscarTodasInstituicoes(){
        List<InstituicaoModel> instituicoes = instituicaoRepository.findAll();
        return instituicaoMapper.toInstituicaoListResponse(instituicoes);
    }
}
