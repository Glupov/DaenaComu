package com.daenacomu.api.controllers;

import com.daenacomu.api.dto.responses.BaseResponse;
import com.daenacomu.api.dto.responses.CidadeResponse;
import com.daenacomu.api.dto.responses.EstadoResponse;
import com.daenacomu.api.mappers.EstadoMapper;
import com.daenacomu.api.services.CidadeService;
import com.daenacomu.api.services.EstadoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/estados")
public class EstadoController {

    private final EstadoService estadoService;
    private final CidadeService cidadeService;

    public EstadoController(EstadoService estadoService, EstadoMapper estadoMapper, CidadeService cidadeService) {
        this.estadoService = estadoService;
        this.cidadeService = cidadeService;
    }

    @GetMapping
    public ResponseEntity<BaseResponse<List<EstadoResponse>>> getEstados() {
        List<EstadoResponse> estados = estadoService.buscarTodosOsEstados();

        return ResponseEntity.ok(new BaseResponse<>(true, "Estados encontrados", estados, null));
    }

    @GetMapping("/{estadoId}/cidades")
    public ResponseEntity<BaseResponse<List<CidadeResponse>>> getCidadesPorEstado(@PathVariable Integer estadoId) {
        List<CidadeResponse> cidades = cidadeService.getCidadesPorEstado(estadoId);
        return ResponseEntity.ok(new BaseResponse<>(true, "Cidades encontradas", cidades, null));
    }
}
