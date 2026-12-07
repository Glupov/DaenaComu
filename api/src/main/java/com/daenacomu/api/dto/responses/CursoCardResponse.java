package com.daenacomu.api.dto.responses;

import java.time.Instant;
import java.util.UUID;

public record CursoCardResponse(
        UUID id,
        String nome,
        String status,
        String modalidade,
        Integer mediaAvaliacao,
        Instant dataPubicacao
) {

}
