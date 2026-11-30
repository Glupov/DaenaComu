package com.daenacomu.api.dto.requests;

public record EnderecoRequest(
        String cep,
        String rua,
        String numero,
        String bairro,
        String complemento,
        Integer cidadeId
) {
}
