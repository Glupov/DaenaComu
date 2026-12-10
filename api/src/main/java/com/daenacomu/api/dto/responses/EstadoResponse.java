package com.daenacomu.api.dto.responses;

public record EstadoResponse(
        Integer id,
        String nome,
        String sigla,
        Integer paisId
) {}
