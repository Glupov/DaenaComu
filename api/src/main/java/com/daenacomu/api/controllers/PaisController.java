package com.daenacomu.api.controllers;

import com.daenacomu.api.dto.responses.BaseResponse;
import com.daenacomu.api.dto.responses.EstadoResponse;
import com.daenacomu.api.dto.responses.PaisResponse;
import com.daenacomu.api.services.EstadoService;
import com.daenacomu.api.services.PaisService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/paises")
public class PaisController {

    private final PaisService paisService;
    private final EstadoService estadoService;

    public PaisController(PaisService paisService, EstadoService estadoService) {
        this.paisService = paisService;
        this.estadoService = estadoService;
    }

    @GetMapping
    public ResponseEntity<BaseResponse<List<PaisResponse>>> getPaises() {
        List<PaisResponse> paises = paisService.buscarPaises();
        return ResponseEntity.ok(new BaseResponse<>(true, "Paises encontrados com sucesso!", paises, null));
    }
    @GetMapping("/{paisId}/estados")
    public ResponseEntity<BaseResponse<List<EstadoResponse>>> getEstadosPais(@PathVariable Integer paisId) {
        List<EstadoResponse> estados = estadoService.buscarEstadosPorPais(paisId);

        return ResponseEntity.ok(new BaseResponse<>(true,"Estados encontrados com sucesso!",estados,null));

    }
}
