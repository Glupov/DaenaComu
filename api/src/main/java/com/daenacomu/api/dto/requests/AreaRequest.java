package com.daenacomu.api.dto.requests;

import jakarta.validation.constraints.NotBlank;

public record AreaRequest(
        @NotBlank(message = "O nome da área é obrigatório")
        String nome
) {
}
