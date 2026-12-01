package com.daenacomu.api.services;

import com.daenacomu.api.dto.responses.UnidadeResponse;
import com.daenacomu.api.mappers.UnidadeMapper;
import com.daenacomu.api.models.UnidadeModel;
import com.daenacomu.api.repositories.UnidadeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UnidadeService {

    private final UnidadeRepository unidadeRepository;
    private final UnidadeMapper unidadeMapper;

    public UnidadeService(UnidadeRepository unidadeRepository, UnidadeMapper unidadeMapper) {
        this.unidadeRepository = unidadeRepository;
        this.unidadeMapper = unidadeMapper;
    }

    public UnidadeResponse buscarPorId(Integer id) {
        UnidadeModel unidade = unidadeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Estado não encontrado com o id: " + id));
        return unidadeMapper.entityToResponse(unidade);
    }
    public List<UnidadeResponse> buscarTodasUnidades(){
        List<UnidadeModel> unidades = unidadeRepository.findAll();
        return unidadeMapper.toUnidadeListResponse(unidades);
    }
    public List<UnidadeResponse> buscarPorInstituicao(Integer instituicaoId){
        List<UnidadeModel> unidades = unidadeRepository.findByInstituicaoId(instituicaoId);
        return unidadeMapper.toUnidadeListResponse(unidades);
    }
}
