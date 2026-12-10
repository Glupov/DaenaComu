package com.daenacomu.api.mappers;

import com.daenacomu.api.dto.requests.AvaliacaoRequest;
import com.daenacomu.api.dto.responses.AvaliacaoResponse;
import com.daenacomu.api.models.AvaliacaoModel;
import com.daenacomu.api.models.CursoModel;
import com.daenacomu.api.models.UsuarioModel;
import org.springframework.stereotype.Component;

import java.util.Collections;
import java.util.List;

@Component
public class AvaliacaoMapper {

    private final UsuarioMapper usuarioMapper;

    public AvaliacaoMapper(UsuarioMapper usuarioMapper) {
        this.usuarioMapper = usuarioMapper;
    }

    public AvaliacaoResponse entityToResponse(AvaliacaoModel avaliacao) {
        if (avaliacao == null) {
            return null;
        }
        return new AvaliacaoResponse(
                avaliacao.getId(),
                avaliacao.getPontos(),
                avaliacao.getComentario(),
                usuarioMapper.toUsuarioResponse(avaliacao.getUsuario())
        );
    }

    public List<AvaliacaoResponse> toAvaliacaoListResponse(List<AvaliacaoModel> avaliacoes) {
        if (avaliacoes == null || avaliacoes.isEmpty()) {
            return Collections.emptyList();
        }
        return avaliacoes.stream()
                .map(this::entityToResponse)
                .toList();
    }

    public AvaliacaoModel requestToEntity(AvaliacaoRequest request, CursoModel curso, UsuarioModel usuario) {
        if (request == null) {
            return null;
        }
        AvaliacaoModel avaliacao = new AvaliacaoModel();
        avaliacao.setPontos(request.pontos());
        avaliacao.setComentario(request.comentario());
        avaliacao.setCurso(curso);
        avaliacao.setUsuario(usuario);
        return avaliacao;
    }
}
