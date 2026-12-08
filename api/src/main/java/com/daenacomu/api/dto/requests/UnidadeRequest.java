package com.daenacomu.api.dto.requests;

public record UnidadeRequest(
        Integer id,
        String nome,
        EnderecoRequest endereco
) {}
