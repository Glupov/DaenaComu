package com.daenacomu.api.dto.requests;

import jakarta.validation.constraints.NotBlank;

public record ComentarioRequest(
        @NotBlank(message = "O texto do comentário é obrigatório")
        String texto
) {
}
