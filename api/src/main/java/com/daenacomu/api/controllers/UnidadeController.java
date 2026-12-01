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

    @GetMapping("/{instituicaoId}")
    public ResponseEntity<BaseResponse<List<UnidadeResponse>>> getUnidadesPorInstituicao(@PathVariable Integer instituicaoId){
        List<UnidadeResponse> unidades = unidadeService.buscarPorInstituicao(instituicaoId);
        return ResponseEntity.ok(new BaseResponse<>(true, "Unidades encontradas", unidades, null));
    }
    @GetMapping
    public ResponseEntity<BaseResponse<List<UnidadeResponse>>> getTodasUnidades(){
        List<UnidadeResponse> unidades = unidadeService.buscarTodasUnidades();
        return ResponseEntity.ok(new BaseResponse<>(true, "Unidades encontradas", unidades, null));
    }
}
