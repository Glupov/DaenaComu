package com.daenacomu.api.dto.requests;


import java.time.Instant;
import java.util.List;

public record CursoRequest(
        String nome,
        String descricao,
        String imagem,
        String url,
        String requisitos,
        String modalidade,
        String status,
        Instant dataPublicacao,
        Instant prazoInscricao,
        Integer cargaHoraria,
        InstituicaoRequest instituicao,
        UnidadeRequest unidade,
        List<AreaRequest> areas
) {
}
