package com.daenacomu.api.dto.responses;

import java.time.Instant;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;

public record PostagemResponse(
        UUID id,
        String conteudo,
        String categoria,
        String imagemUrl,
        Integer visualizacoes,
        Integer totalCurtidas,
        Boolean curtidoPeloUsuario,
        UsuarioResponse usuario,
        CursoCardResponse curso,
        List<ComentarioResponse> comentarios,
        Instant criadoEm
) {
}
