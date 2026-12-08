package com.daenacomu.api.dto.requests;

import org.springframework.stereotype.Component;


public record InstituicaoRequest(
        Integer id,
        String nome
) {
}
