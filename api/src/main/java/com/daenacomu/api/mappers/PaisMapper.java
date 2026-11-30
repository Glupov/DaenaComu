package com.daenacomu.api.mappers;

import com.daenacomu.api.dto.responses.EstadoResponse;
import com.daenacomu.api.dto.responses.PaisResponse;
import com.daenacomu.api.models.PaisModel;
import org.springframework.stereotype.Component;

import java.util.Collections;
import java.util.List;

@Component
public class PaisMapper {

    public PaisResponse entityToResponse(PaisModel pais) {
        return new PaisResponse( pais.getId(), pais.getNome(), pais.getCodigoAlpha2());
    }

    public List<PaisResponse> toPaisListResponse(List<PaisModel> paises) {
        if (paises == null || paises.isEmpty()) {
            return Collections.emptyList();
        }
        return paises.stream()
                .map(this::entityToResponse)
                .toList();
    }
}
