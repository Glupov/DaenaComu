package com.daenacomu.api.controllers;

import com.daenacomu.api.dto.responses.BaseResponse;
import com.daenacomu.api.dto.responses.UnidadeResponse;
import com.daenacomu.api.services.UnidadeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/unidades")
public class UnidadeController {

    private final UnidadeService unidadeService;

    public UnidadeController(UnidadeService unidadeService) {
        this.unidadeService = unidadeService;
    }

    @GetMapping
    public ResponseEntity<BaseResponse<List<UnidadeResponse>>> getTodasUnidades(
            @RequestParam(required = false) Integer instituicaoId) {

        List<UnidadeResponse> unidades = (instituicaoId != null)
                ? unidadeService.buscarPorInstituicao(instituicaoId)
                : unidadeService.buscarTodasUnidades();

        return ResponseEntity.ok(new BaseResponse<>(true, "Unidades encontradas", unidades, null));
    }
}
