package com.daenacomu.api.controllers;

import com.daenacomu.api.dto.requests.CursoRequest;
import com.daenacomu.api.dto.responses.BaseResponse;
import com.daenacomu.api.dto.responses.CursoCardResponse;
import com.daenacomu.api.dto.responses.CursoResponse;
import com.daenacomu.api.services.CursoService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/cursos")
public class CursoController {

    private final CursoService cursoService;

    public CursoController(CursoService cursoService) {
        this.cursoService = cursoService;
    }

    @GetMapping
    public ResponseEntity<BaseResponse<Page<CursoCardResponse>>> listarCursos(
            @RequestParam(required = false) String busca,
            @RequestParam(required = false) Integer areaId,
            @RequestParam(required = false) String modalidade,
            @RequestParam(required = false) Integer cidadeId,
            @PageableDefault(size = 20, sort = "dataPublicacao", direction = Sort.Direction.DESC) Pageable pageable) {

        Page<CursoCardResponse> cursos = cursoService.listarCursos(busca, areaId, modalidade, cidadeId, pageable);
        return ResponseEntity.ok(new BaseResponse<>(true, "Cursos encontrados com sucesso!", cursos, null));
    }

    @GetMapping("/{cursoId}")
    public ResponseEntity<BaseResponse<CursoResponse>> buscarCursoPorId(@PathVariable UUID cursoId) {
        CursoResponse curso = cursoService.buscarPorId(cursoId);
        return ResponseEntity.ok(new BaseResponse<>(true, "Curso encontrado com sucesso!", curso, null));
    }

    @PostMapping
    public ResponseEntity<BaseResponse<CursoResponse>> criarCurso(@RequestBody @Valid CursoRequest request) {
        CursoResponse cursoCriado = cursoService.criarCurso(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new BaseResponse<>(true, "Curso criado com sucesso!", cursoCriado, null));
    }
}