package com.daenacomu.api.dto.responses;

public record UnidadeResponse (
        Integer id,
        String nome,
        EnderecoResponse endereco,
        InstituicaoResponse instituicao
){
}
