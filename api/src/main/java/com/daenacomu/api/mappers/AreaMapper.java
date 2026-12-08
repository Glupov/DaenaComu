package com.daenacomu.api.mappers;

import com.daenacomu.api.dto.requests.AreaRequest;
import com.daenacomu.api.dto.responses.AreaResponse;
import com.daenacomu.api.models.AreaModel;
import org.springframework.stereotype.Component;

import java.util.Collections;
import java.util.List;

@Component
public class AreaMapper {

    public AreaResponse entityToResponse(AreaModel area) {
        if (area == null) {
            return null;
        }
        return new AreaResponse(
                area.getId(),
                area.getNome()
        );
    }

    public List<AreaResponse> toAreaListResponse(List<AreaModel> areas) {
        if (areas == null || areas.isEmpty()) {
            return Collections.emptyList();
        }
        return areas.stream()
                .map(this::entityToResponse)
                .toList();
    }

    public AreaModel requestToEntity(AreaRequest request) {
        if (request == null) {
            return null;
        }
        AreaModel area = new AreaModel();
        area.setNome(request.nome());
        return area;
    }
}
