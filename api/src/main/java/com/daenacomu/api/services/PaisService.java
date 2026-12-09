package com.daenacomu.api.services;

import com.daenacomu.api.dto.responses.PaisResponse;
import com.daenacomu.api.mappers.PaisMapper;
import com.daenacomu.api.models.PaisModel;
import com.daenacomu.api.repositories.PaisRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PaisService {

    private final PaisRepository paisRepository;
    private final PaisMapper paisMapper;

    public PaisService(PaisRepository paisRepository, PaisMapper paisMapper) {
        this.paisRepository = paisRepository;
        this.paisMapper = paisMapper;
    }


    public PaisResponse getPais(Integer id) {
        PaisModel pais = paisRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("País não encontrado com o id: " + id));
        return paisMapper.entityToResponse(pais);
    }

    public List<PaisResponse> buscarPaises() {
        List<PaisModel> paises = paisRepository.findAll();
        return paisMapper.toPaisListResponse(paises);
    }


}
