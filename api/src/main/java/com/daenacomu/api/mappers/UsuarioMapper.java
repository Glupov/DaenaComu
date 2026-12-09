package com.daenacomu.api.mappers;
import com.daenacomu.api.dto.requests.RegistroRequest;
import com.daenacomu.api.dto.responses.UsuarioResponse;
import com.daenacomu.api.models.UsuarioModel;
import org.springframework.stereotype.Component;

@Component
public class UsuarioMapper {

    private final EnderecoMapper enderecoMapper;

    public UsuarioMapper(EnderecoMapper enderecoMapper) {
        this.enderecoMapper = enderecoMapper;
    }

    public UsuarioModel cadastroRequestToEntity(RegistroRequest novoUsuario, String senha) {
        UsuarioModel usuario = new UsuarioModel();
        usuario.setNome(novoUsuario.nome());
        usuario.setEmail(novoUsuario.email());
        usuario.setSenha(senha);
        return usuario;
    }

    public UsuarioResponse toUsuarioResponse(UsuarioModel usuario) {
        return new UsuarioResponse(
                usuario.getId(),
                usuario.getNome(),
                usuario.getNome_social(),
                usuario.getPronomes(),
                usuario.getEmail(),
                usuario.getFoto(),
                usuario.getCapaUrl(),
                usuario.getBio(),
                usuario.getNascimento(),
                enderecoMapper.entityToResponse(usuario.getEndereco())
        );
    }
}
