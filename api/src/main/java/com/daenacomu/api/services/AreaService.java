package com.daenacomu.api.services;

import com.daenacomu.api.dto.requests.AreaRequest;
import com.daenacomu.api.dto.responses.AreaResponse;
import com.daenacomu.api.mappers.AreaMapper;
import com.daenacomu.api.models.AreaModel;
import com.daenacomu.api.repositories.AreaRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class AreaService {
    private final AreaMapper areaMapper;
    AreaRepository areaRepository;
    public AreaService(AreaRepository areaRepository, AreaMapper areaMapper) {
        this.areaRepository = areaRepository;
        this.areaMapper = areaMapper;
    }
    @Transactional
    public List<AreaResponse> buscarTodasAsAreas() {
        List<AreaModel> areas = areaRepository.findAll();
        return areaMapper.toAreaListResponse(areas);
    }
    @Transactional
    public List<AreaModel> buscarOuCriarEntidades(List<AreaRequest> requests) {
        if (requests == null || requests.isEmpty()) {
            return new ArrayList<>();
        }
        List<AreaModel> areas = new ArrayList<>();
        for (AreaRequest req : requests) {
            if (req.nome() == null || req.nome().isBlank()) {
                continue;
            }
            AreaModel area = areaRepository.findByNomeIgnoreCase(req.nome().trim())
                    .orElseGet(() -> {
                        AreaModel novaArea = new AreaModel();
                        novaArea.setNome(req.nome().trim());
                        return areaRepository.save(novaArea);
                    });
            areas.add(area);
        }
        return areas;
    }


}
