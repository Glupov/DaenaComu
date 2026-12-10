package com.daenacomu.api.dto.responses;

import java.time.Instant;
import java.time.OffsetDateTime;
import java.util.UUID;

public record ComentarioResponse(
        UUID id,
        String texto,
        UsuarioResponse usuario,
        Instant criadoEm
) {
}
