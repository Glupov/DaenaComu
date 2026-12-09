package com.daenacomu.api.controllers;

import com.daenacomu.api.dto.requests.ComentarioRequest;
import com.daenacomu.api.dto.requests.PostagemRequest;
import com.daenacomu.api.dto.responses.BaseResponse;
import com.daenacomu.api.dto.responses.ComentarioResponse;
import com.daenacomu.api.dto.responses.PostagemResponse;
import com.daenacomu.api.services.PostagemService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/postagens")
public class PostagemController {

    private final PostagemService postagemService;

    public PostagemController(PostagemService postagemService) {
        this.postagemService = postagemService;
    }

    @GetMapping
    public ResponseEntity<BaseResponse<List<PostagemResponse>>> listarFeed(
            @AuthenticationPrincipal UserDetails userDetails) {
        String email = userDetails != null ? userDetails.getUsername() : null;
        List<PostagemResponse> feed = postagemService.listarFeed(email);

        return ResponseEntity.ok(
                new BaseResponse<>(true, "Feed carregado com sucesso", feed, null)
        );
    }

    @PostMapping
    public ResponseEntity<BaseResponse<PostagemResponse>> criarPostagem(
            @Valid @RequestBody PostagemRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        PostagemResponse criada = postagemService.criarPostagem(request, userDetails.getUsername());

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new BaseResponse<>(true, "Postagem criada com sucesso", criada, null));
    }

    @PostMapping("/{id}/comentarios")
    public ResponseEntity<BaseResponse<ComentarioResponse>> comentar(
            @PathVariable UUID id,
            @Valid @RequestBody ComentarioRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        ComentarioResponse comentario = postagemService.adicionarComentario(id, request, userDetails.getUsername());

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new BaseResponse<>(true, "Comentário adicionado com sucesso", comentario, null));
    }

    @PostMapping("/{id}/curtir")
    public ResponseEntity<BaseResponse<Map<String, Boolean>>> curtir(
            @PathVariable UUID id,
            @AuthenticationPrincipal UserDetails userDetails) {
        boolean curtido = postagemService.alternarCurtida(id, userDetails.getUsername());
        String mensagem = curtido ? "Postagem curtida com sucesso" : "Curtida removida com sucesso";

        return ResponseEntity.ok(
                new BaseResponse<>(true, mensagem, Map.of("curtido", curtido), null)
        );
    }
}
