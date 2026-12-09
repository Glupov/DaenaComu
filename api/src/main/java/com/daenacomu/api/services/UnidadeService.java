package com.daenacomu.api.services;

import com.daenacomu.api.dto.requests.UnidadeRequest;
import com.daenacomu.api.dto.responses.UnidadeResponse;
import com.daenacomu.api.mappers.EnderecoMapper;
import com.daenacomu.api.mappers.UnidadeMapper;
import com.daenacomu.api.models.CidadeModel;
import com.daenacomu.api.models.EnderecoModel;
import com.daenacomu.api.models.InstituicaoModel;
import com.daenacomu.api.models.UnidadeModel;
import com.daenacomu.api.repositories.CidadeRepository;
import com.daenacomu.api.repositories.UnidadeRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UnidadeService {

    private final UnidadeRepository unidadeRepository;
    private final UnidadeMapper unidadeMapper;
    private final EnderecoMapper enderecoMapper;
    private final CidadeRepository cidadeRepository;

    public UnidadeService(UnidadeRepository unidadeRepository, UnidadeMapper unidadeMapper, EnderecoMapper enderecoMapper, CidadeRepository cidadeRepository) {
        this.unidadeRepository = unidadeRepository;
        this.unidadeMapper = unidadeMapper;
        this.enderecoMapper = enderecoMapper;
        this.cidadeRepository = cidadeRepository;
    }

    public UnidadeResponse buscarPorId(Integer id) {
        UnidadeModel unidade = unidadeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Estado não encontrado com o id: " + id));
        return unidadeMapper.entityToResponse(unidade);
    }
    public List<UnidadeResponse> buscarTodasUnidades(){
        List<UnidadeModel> unidades = unidadeRepository.findAll();
        return unidadeMapper.toUnidadeListResponse(unidades);
    }
    public List<UnidadeResponse> buscarPorInstituicao(Integer instituicaoId){
        List<UnidadeModel> unidades = unidadeRepository.findByInstituicaoId(instituicaoId);
        return unidadeMapper.toUnidadeListResponse(unidades);
    }

    @Transactional
    public UnidadeModel buscarOuCriarEntidade(UnidadeRequest request, InstituicaoModel instituicao) {
        if (request == null) {
            return null;
        }
        if (request.id() != null) {
            return unidadeRepository.findById(request.id())
                    .orElseThrow(() -> new RuntimeException("Unidade não encontrada com o id: " + request.id()));
        }
        if (request.endereco() == null) {
            throw new IllegalArgumentException("O endereço é obrigatório para cadastrar uma nova unidade.");
        }

        CidadeModel cidade = cidadeRepository.findById(request.endereco().cidadeId())
                .orElseThrow(() -> new RuntimeException("Cidade não encontrada com o id: " + request.endereco().cidadeId()));

        EnderecoModel endereco = enderecoMapper.requestToEntity(request.endereco(), cidade);

        UnidadeModel novaUnidade = new UnidadeModel();
        novaUnidade.setNome(request.nome());
        novaUnidade.setInstituicao(instituicao);
        novaUnidade.setEndereco(endereco);

        return unidadeRepository.save(novaUnidade);
    }
}
