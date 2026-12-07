package com.daenacomu.api.dto.requests;


public record CursoRequest(
        String nome,
        String descricao,
        String imagem,
        String url,
        String requisitos,
        String modalidade,
        String status,
        Integer instituicaoid,
        Integer unidadeid,
        Integer[] areasid
) {

}
