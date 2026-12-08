package com.daenacomu.api.dto.responses;

import java.util.UUID;

public record EnderecoResponse(
        UUID id,
        CidadeResponse cidade,
        String cep,
        String rua,
        String numero,
        String bairro,
        String complemento
) {
}
