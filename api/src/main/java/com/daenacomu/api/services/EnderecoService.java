package com.daenacomu.api.services;

import com.daenacomu.api.dto.requests.EnderecoRequest;
import com.daenacomu.api.dto.responses.EnderecoResponse;
import com.daenacomu.api.mappers.CidadeMapper;
import com.daenacomu.api.mappers.EnderecoMapper;
import com.daenacomu.api.models.CidadeModel;
import com.daenacomu.api.models.EnderecoModel;
import com.daenacomu.api.repositories.EnderecoRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class EnderecoService {

    private final CidadeService cidadeService;
    private final EnderecoMapper enderecoMapper;
    private final EnderecoRepository enderecoRepository;

    public EnderecoService(CidadeService cidadeService, EnderecoMapper enderecoMapper, EnderecoRepository enderecoRepository, CidadeMapper cidadeMapper) {
        this.cidadeService = cidadeService;
        this.enderecoMapper = enderecoMapper;
        this.enderecoRepository = enderecoRepository;
    }

    public EnderecoResponse getEnderecoPorId(UUID id) {
        EnderecoModel endereco = buscarEnderecoPorId(id);
        return enderecoMapper.entityToResponse(endereco);
    }

    @Transactional
    public EnderecoResponse criarEndereco(EnderecoRequest request) {
        EnderecoModel novoEndereco = criarEntidadeEndereco(request);
        return enderecoMapper.entityToResponse(novoEndereco);
    }


    @Transactional
    public EnderecoResponse atualizarEndereco(UUID id, EnderecoRequest request) {
        EnderecoModel enderecoExistente = buscarEnderecoPorId(id);

        CidadeModel novaCidade = null;
        if (request.cidadeId() != null) {
            novaCidade = cidadeService.getCidadePorId(request.cidadeId());
        }

        enderecoMapper.atualizarEndereco(enderecoExistente, request, novaCidade);
        EnderecoModel enderecoSalvo = enderecoRepository.save(enderecoExistente);

        return enderecoMapper.entityToResponse(enderecoSalvo);
    }

    @Transactional
    public void deletarEndereco(UUID id) {
        EnderecoModel endereco = buscarEnderecoPorId(id);
        enderecoRepository.delete(endereco);
    }

    public EnderecoModel buscarEnderecoPorId(UUID id) {
        return enderecoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Endereço não encontrado com o id: " + id));
    }

    @Transactional
    public EnderecoModel criarEntidadeEndereco(EnderecoRequest request) {
        CidadeModel cidade = cidadeService.getCidadePorId(request.cidadeId());
        EnderecoModel endereco = enderecoMapper.requestToEntity(request, cidade);
        return enderecoRepository.save(endereco);
    }
}
