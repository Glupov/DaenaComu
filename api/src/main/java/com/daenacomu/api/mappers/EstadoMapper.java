package com.daenacomu.api.mappers;

import com.daenacomu.api.dto.responses.EstadoResponse;
import com.daenacomu.api.models.EstadoModel;
import org.springframework.stereotype.Component;

import java.util.Collections;
import java.util.List;

@Component
public class EstadoMapper {
    public EstadoResponse entityToResponse( EstadoModel estado) {
        return new EstadoResponse( estado.getId(), estado.getNome(), estado.getSigla(), estado.getPais().getId());
    }
    public List<EstadoResponse> toEstadoListResponse(List<EstadoModel> estados) {
        if (estados == null || estados.isEmpty()) {
            return Collections.emptyList();
        }
        return estados.stream()
                .map(this::entityToResponse)
                .toList();
    }


}
