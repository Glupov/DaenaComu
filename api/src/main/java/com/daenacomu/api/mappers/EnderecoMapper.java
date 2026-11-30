package com.daenacomu.api.mappers;

import com.daenacomu.api.dto.requests.EnderecoRequest;
import com.daenacomu.api.dto.responses.EnderecoResponse;
import com.daenacomu.api.models.CidadeModel;
import com.daenacomu.api.models.EnderecoModel;
import org.springframework.stereotype.Component;

@Component
public class EnderecoMapper {

    private final CidadeMapper cidadeMapper;

    public EnderecoMapper(CidadeMapper cidadeMapper) {
        this.cidadeMapper = cidadeMapper;
    }

    public EnderecoResponse entityToResponse(EnderecoModel endereco) {
        if (endereco == null) {
            return null;
        }

        return new EnderecoResponse(
                endereco.getId(),
                cidadeMapper.entityToResponse(endereco.getCidade()),
                endereco.getCep(),
                endereco.getRua(),
                endereco.getNumero(),
                endereco.getBairro(),
                endereco.getComplemento()
        );
    }

    public EnderecoModel requestToEntity(EnderecoRequest request, CidadeModel cidade) {
        if (request == null) {
            return null;
        }

        EnderecoModel endereco = new EnderecoModel();
        endereco.setCidade(cidade);
        endereco.setCep(request.cep());
        endereco.setRua(request.rua());
        endereco.setNumero(request.numero());
        endereco.setBairro(request.bairro());
        endereco.setComplemento(request.complemento());

        return endereco;
    }

    public void atualizarEndereco(EnderecoModel endereco, EnderecoRequest request, CidadeModel novaCidade) {
        if (endereco == null || request == null) {
            return;
        }

        if (request.cep() != null && !request.cep().isBlank()) {
            endereco.setCep(request.cep());
        }
        if (request.rua() != null && !request.rua().isBlank()) {
            endereco.setRua(request.rua());
        }
        if (request.numero() != null && !request.numero().isBlank()) {
            endereco.setNumero(request.numero());
        }
        if (request.bairro() != null && !request.bairro().isBlank()) {
            endereco.setBairro(request.bairro());
        }
        if (request.complemento() != null) {
            endereco.setComplemento(request.complemento());
        }
        if (novaCidade != null) {
            endereco.setCidade(novaCidade);
        }
    }
}
