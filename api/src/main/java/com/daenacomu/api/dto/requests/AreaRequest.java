package com.daenacomu.api.dto.requests;

import jakarta.validation.constraints.NotBlank;

public record AreaRequest(
        Integer id,
        @NotBlank(message = "O nome da área é obrigatório")
        String nome
) {
}
