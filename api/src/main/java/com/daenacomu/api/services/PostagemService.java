package com.daenacomu.api.services;

import com.daenacomu.api.dto.requests.ComentarioRequest;
import com.daenacomu.api.dto.requests.PostagemRequest;
import com.daenacomu.api.dto.responses.ComentarioResponse;
import com.daenacomu.api.dto.responses.CursoResponse;
import com.daenacomu.api.dto.responses.PostagemResponse;
import com.daenacomu.api.mappers.PostagemMapper;
import com.daenacomu.api.models.*;
import com.daenacomu.api.repositories.*;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class PostagemService {

    private final PostagemRepository postagemRepository;
    private final PostComentarioRepository comentarioRepository;
    private final PostCurtidaRepository curtidaRepository;
    private final UsuarioRepository usuarioRepository;
    private final CursoRepository cursoRepository;
    private final CursoService cursoService;
    private final PostagemMapper postagemMapper;

    public PostagemService(
            PostagemRepository postagemRepository,
            PostComentarioRepository comentarioRepository,
            PostCurtidaRepository curtidaRepository,
            UsuarioRepository usuarioRepository,
            CursoRepository cursoRepository,
            CursoService cursoService,
            PostagemMapper postagemMapper) {
        this.postagemRepository = postagemRepository;
        this.comentarioRepository = comentarioRepository;
        this.curtidaRepository = curtidaRepository;
        this.usuarioRepository = usuarioRepository;
        this.cursoRepository = cursoRepository;
        this.cursoService = cursoService;
        this.postagemMapper = postagemMapper;
    }

    @Transactional
    public PostagemResponse criarPostagem(PostagemRequest request, String emailUsuario) {
        UsuarioModel usuario = usuarioRepository.findByEmail(emailUsuario)
                .orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado"));

        CursoModel cursoVinculado = null;

        if (request.novoCurso() != null) {
            CursoResponse cursoCriado = cursoService.criarCurso(request.novoCurso());
            cursoVinculado = cursoRepository.findById(cursoCriado.id())
                    .orElseThrow(() -> new EntityNotFoundException("Erro ao vincular curso criado"));
        } else if (request.cursoId() != null) {
            cursoVinculado = cursoRepository.findById(request.cursoId())
                    .orElseThrow(() -> new EntityNotFoundException("Curso não encontrado"));
        }

        PostagemModel postagem = postagemMapper.requestToEntity(request, usuario, cursoVinculado);
        PostagemModel salva = postagemRepository.save(postagem);

        return postagemMapper.entityToResponse(salva, usuario.getId());
    }

    @Transactional(readOnly = true)
    public List<PostagemResponse> listarFeed(String emailUsuarioLogado) {
        UUID usuarioId = emailUsuarioLogado != null
                ? usuarioRepository.findByEmail(emailUsuarioLogado).map(UsuarioModel::getId).orElse(null)
                : null;

        final UUID idFinal = usuarioId;
        return postagemRepository.findAllByOrderByCriadoEmDesc().stream()
                .map(post -> postagemMapper.entityToResponse(post, idFinal))
                .toList();
    }

    @Transactional
    public ComentarioResponse adicionarComentario(UUID postagemId, ComentarioRequest request, String emailUsuario) {
        PostagemModel postagem = postagemRepository.findById(postagemId)
                .orElseThrow(() -> new EntityNotFoundException("Postagem não encontrada"));

        UsuarioModel usuario = usuarioRepository.findByEmail(emailUsuario)
                .orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado"));

        PostComentarioModel comentario = postagemMapper.comentarioRequestToEntity(request, postagem, usuario);
        PostComentarioModel salvo = comentarioRepository.save(comentario);

        return postagemMapper.comentarioToResponse(salvo);
    }

    @Transactional
    public boolean alternarCurtida(UUID postagemId, String emailUsuario) {
        PostagemModel postagem = postagemRepository.findById(postagemId)
                .orElseThrow(() -> new EntityNotFoundException("Postagem não encontrada"));

        UsuarioModel usuario = usuarioRepository.findByEmail(emailUsuario)
                .orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado"));

        PostCurtidaId curtidaId = new PostCurtidaId(postagem.getId(), usuario.getId());

        if (curtidaRepository.existsById(curtidaId)) {
            curtidaRepository.deleteById(curtidaId);
            return false;
        } else {
            PostCurtidaModel curtida = new PostCurtidaModel();
            curtida.setId(curtidaId);
            curtida.setPostagem(postagem);
            curtida.setUsuario(usuario);
            curtidaRepository.save(curtida);
            return true;
        }
    }
}
