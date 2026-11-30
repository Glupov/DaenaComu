package com.daenacomu.api.services;

import com.daenacomu.api.dto.responses.EstadoResponse;
import com.daenacomu.api.mappers.EstadoMapper;
import com.daenacomu.api.models.EstadoModel;
import com.daenacomu.api.repositories.EstadoRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EstadoService {

    private final EstadoRepository estadoRepository;
    private final EstadoMapper estadoMapper;

    public EstadoService(EstadoRepository estadoRepository, EstadoMapper estadoMapper) {
        this.estadoRepository = estadoRepository;
        this.estadoMapper = estadoMapper;
    }
    @Transactional
    public EstadoResponse getEstado(Integer id) {
        EstadoModel estado = estadoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Estado não encontrado com o id: " + id));
        return  estadoMapper.entityToResponse(estado);
    }
    @Transactional
    public List<EstadoResponse> buscarTodosOsEstados(){
        List<EstadoModel> estados = estadoRepository.findAll();
        return estadoMapper.toEstadoListResponse(estados);
    }
    @Transactional()
    public List<EstadoResponse> buscarEstadosPorPais(Integer paisId) {
        List<EstadoModel> estados = estadoRepository.findByPaisId(paisId);
        if (estados == null || estados.isEmpty()) {
            throw new RuntimeException("Estado não encontrado com o paisId: " + paisId);
        }

        return estados.stream()
                .map(estadoMapper::entityToResponse)
                .collect(Collectors.toList());
    }

}
