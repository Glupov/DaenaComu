package com.daenacomu.api.services;

import com.daenacomu.api.dto.responses.CidadeResponse;
import com.daenacomu.api.mappers.CidadeMapper;
import com.daenacomu.api.models.CidadeModel;
import com.daenacomu.api.repositories.CidadeRepository;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class CidadeService {

    private final CidadeMapper cidadeMapper;
    private final CidadeRepository cidadeRepository;


    public CidadeService(CidadeMapper cidadeMapper, CidadeRepository cidadeRepository) {
        this.cidadeMapper = cidadeMapper;
        this.cidadeRepository = cidadeRepository;
    }

    public CidadeModel getCidadePorId(Integer id){
        return cidadeRepository.findById(id).orElseThrow();
    }


    public List<CidadeResponse> getCidades() {
        List<CidadeModel> cidades = cidadeRepository.findAll();
        return cidadeMapper.toCidadeListResponse(cidades);
    }
    public List<CidadeResponse> getCidadesPorEstado(Integer estadoId) {
        List<CidadeModel> cidades = cidadeRepository.findByEstadoId(estadoId);
        return cidadeMapper.toCidadeListResponse(cidades);
    }

}
