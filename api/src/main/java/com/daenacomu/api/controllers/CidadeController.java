package com.daenacomu.api.controllers;

import com.daenacomu.api.dto.responses.BaseResponse;
import com.daenacomu.api.dto.responses.CidadeResponse;

import com.daenacomu.api.services.CidadeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/cidades")
public class CidadeController {

    private final CidadeService cidadeService;
    public CidadeController( CidadeService cidadeService) {
        this.cidadeService = cidadeService;
    }

    @GetMapping
    public ResponseEntity<BaseResponse<List<CidadeResponse>>> getCidades() {
        List<CidadeResponse> cidades = cidadeService.getCidades();

        return ResponseEntity.ok(new BaseResponse<>(true, "Cidades encontradas",cidades , null));
    }


}
