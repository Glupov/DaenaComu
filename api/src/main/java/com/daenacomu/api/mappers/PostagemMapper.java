package com.daenacomu.api.mappers;

import com.daenacomu.api.dto.requests.ComentarioRequest;
import com.daenacomu.api.dto.requests.PostagemRequest;
import com.daenacomu.api.dto.responses.ComentarioResponse;
import com.daenacomu.api.dto.responses.PostagemResponse;
import com.daenacomu.api.models.CursoModel;
import com.daenacomu.api.models.PostComentarioModel;
import com.daenacomu.api.models.PostagemModel;
import com.daenacomu.api.models.UsuarioModel;
import org.springframework.stereotype.Component;

import java.util.Collections;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Component
public class PostagemMapper {

    private final UsuarioMapper usuarioMapper;
    private final CursoMapper cursoMapper;

    public PostagemMapper(UsuarioMapper usuarioMapper, CursoMapper cursoMapper) {
        this.usuarioMapper = usuarioMapper;
        this.cursoMapper = cursoMapper;
    }

    public PostagemResponse entityToResponse(PostagemModel postagem, UUID usuarioLogadoId) {
        if (postagem == null) {
            return null;
        }

        int totalCurtidas = postagem.getCurtidas() != null ? postagem.getCurtidas().size() : 0;

        boolean curtido = usuarioLogadoId != null
                && postagem.getCurtidas() != null
                && postagem.getCurtidas().stream()
                .anyMatch(c -> c.getUsuario() != null && c.getUsuario().getId().equals(usuarioLogadoId));

        return new PostagemResponse(
                postagem.getId(),
                postagem.getConteudo(),
                postagem.getCategoria(),
                postagem.getImagemUrl(),
                postagem.getVisualizacoes(),
                totalCurtidas,
                curtido,
                usuarioMapper.toUsuarioResponse(postagem.getUsuario()),
                cursoMapper.entityToCardResponse(postagem.getCurso()),
                toComentarioListResponse(postagem.getComentarios()),
                postagem.getCriadoEm()
        );
    }

    public PostagemModel requestToEntity(PostagemRequest request, UsuarioModel usuario, CursoModel curso) {
        if (request == null) {
            return null;
        }

        PostagemModel postagem = new PostagemModel();
        postagem.setConteudo(request.conteudo());
        postagem.setCategoria(request.categoria());
        postagem.setImagemUrl(request.imagemUrl());
        postagem.setUsuario(usuario);
        postagem.setCurso(curso);
        return postagem;
    }

    public ComentarioResponse comentarioToResponse(PostComentarioModel comentario) {
        if (comentario == null) {
            return null;
        }
        return new ComentarioResponse(
                comentario.getId(),
                comentario.getTexto(),
                usuarioMapper.toUsuarioResponse(comentario.getUsuario()),
                comentario.getCriadoEm()
        );
    }

    public List<ComentarioResponse> toComentarioListResponse(Set<PostComentarioModel> comentarios) {
        if (comentarios == null || comentarios.isEmpty()) {
            return Collections.emptyList();
        }
        return comentarios.stream()
                .map(this::comentarioToResponse)
                .toList();
    }
    public PostComentarioModel comentarioRequestToEntity(
            ComentarioRequest request,
            PostagemModel postagem,
            UsuarioModel usuario) {
        if (request == null) {
            return null;
        }
        PostComentarioModel comentario = new PostComentarioModel();
        comentario.setTexto(request.texto());
        comentario.setPostagem(postagem);
        comentario.setUsuario(usuario);
        return comentario;
    }

}
