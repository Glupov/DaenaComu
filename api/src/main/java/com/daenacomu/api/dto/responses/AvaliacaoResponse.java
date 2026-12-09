package com.daenacomu.api.dto.responses;

import java.util.UUID;

public record AvaliacaoResponse(
        UUID id,
        Short pontos,
        String comentarios,
        UsuarioResponse usuario
) {
}
