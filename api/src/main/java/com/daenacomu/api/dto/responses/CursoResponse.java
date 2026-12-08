package com.daenacomu.api.dto.responses;

import java.util.List;
import java.util.UUID;

public record CursoResponse(
        UUID id,
        String nome,
        String descricao,
        String imagem,
        String url,
        String requisitos,
        String modalidade,
        String status,
        Double mediaAvaliacoes,
        InstituicaoResponse instituicao,
        UnidadeResponse unidade,
        List<AreaResponse> areas,
        List<AvaliacaoResponse> avaliacoes
) {
}
