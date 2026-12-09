package com.daenacomu.api.controllers;

import com.daenacomu.api.dto.responses.AreaResponse;
import com.daenacomu.api.dto.responses.BaseResponse;
import com.daenacomu.api.services.AreaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/areas")
public class AreaController {

    private final AreaService areaService;

    public AreaController(AreaService areaService) {
        this.areaService = areaService;
    }

    @GetMapping
    public ResponseEntity<BaseResponse<List<AreaResponse>>> getAreas() {
        List<AreaResponse> areas = areaService.buscarTodasAsAreas();
        return ResponseEntity.ok(new BaseResponse<>(true, "Áreas encontradas com sucesso!", areas, null));
    }
}
