package com.daenacomu.api.controllers;

import com.daenacomu.api.dto.responses.BaseResponse;
import com.daenacomu.api.dto.responses.InstituicaoResponse;
import com.daenacomu.api.services.InstituicaoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/instituicoes")
public class InstituicaoController {

    private final InstituicaoService instituicaoService;
    public InstituicaoController( InstituicaoService instituicaoService) {
        this.instituicaoService = instituicaoService;
    }

    @GetMapping
    public ResponseEntity<BaseResponse<List<InstituicaoResponse>>> getInstituicoes(){
        List<InstituicaoResponse> instituicoes = instituicaoService.buscarTodasInstituicoes();
        return ResponseEntity.ok(new BaseResponse<>(true,"Instituicoes encontradas com sucesso!",instituicoes,null));
    }

    @GetMapping("/{instituicaoId}")
    public ResponseEntity<BaseResponse<InstituicaoResponse>> getInstituicaoPorId(@PathVariable Integer instituicaoId){
        InstituicaoResponse instituicao = instituicaoService.buscarPorId(instituicaoId);
        return ResponseEntity.ok(new BaseResponse<>(true,"Instituicao encontrada com sucesso!",instituicao,null));
    }

}
