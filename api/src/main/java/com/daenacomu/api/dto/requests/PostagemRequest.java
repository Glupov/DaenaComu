package com.daenacomu.api.dto.requests;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.util.UUID;

public record PostagemRequest(
        @NotBlank(message = "O conteúdo da postagem é obrigatório")
        String conteudo,

        String categoria,

        String imagemUrl,

        UUID cursoId,

        @Valid
        CursoRequest novoCurso
) {
}
