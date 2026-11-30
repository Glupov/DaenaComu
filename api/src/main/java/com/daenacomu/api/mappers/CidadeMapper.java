package com.daenacomu.api.mappers;

import com.daenacomu.api.dto.responses.CidadeResponse;
import com.daenacomu.api.models.CidadeModel;
import org.springframework.stereotype.Component;

import java.util.Collections;
import java.util.List;


@Component
public class CidadeMapper {

    public CidadeResponse entityToResponse(CidadeModel cidade) {
        return new CidadeResponse(cidade.getId(), cidade.getNome(), cidade.getEstado().getId());
    }

    public List<CidadeResponse> toCidadeListResponse(List<CidadeModel> cidades) {
        if (cidades == null) {
            return Collections.emptyList();
        }
        return cidades.stream()
                .map(this::entityToResponse)
                .toList();
    }

}