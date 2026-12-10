import { API_URL } from './config.js';

async function tratarResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (response.ok) {
    return { ok: true, data };
  } else {
    throw new Error(data.message || 'Erro na requisição');
  }
}
export async function criarCurso(dadosCurso) {
  try {
    const response = await fetch(`${API_URL}/api/v1/cursos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
        // Se precisar de token:
        // 'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify(dadosCurso)
    });

    return await tratarResponse(response);
  } catch (error) {
    return { ok: false, message: error.message };
  }
}


export async function listarCursos(filtros = {}) {
  try {
    const params = new URLSearchParams();

    Object.entries(filtros).forEach(([chave, valor]) => {
      if (valor !== null && valor !== undefined && valor !== '') {
        params.append(chave, valor);
      }
    });

    const queryString = params.toString();
    const url = `${API_URL}/api/v1/cursos${queryString ? `?${queryString}` : ''}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    return await tratarResponse(response);
  } catch (error) {
    return { ok: false, message: error.message };
  }
}

export async function buscarCursoPorId(cursoId) {
  try {
    const response = await fetch(`${API_URL}/api/v1/cursos/${cursoId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    return await tratarResponse(response);
  } catch (error) {
    return { ok: false, message: error.message };
  }
}




export async function listarAreas() {
  try {
    const response = await fetch(`${API_URL}/api/v1/areas`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    return await tratarResponse(response);
  } catch (error) {
    return { ok: false, message: error.message };
  }
}

export async function listarInstituicoes() {
  try {
    const response = await fetch(`${API_URL}/api/v1/instituicoes`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    return await tratarResponse(response);
  } catch (error) {
    return { ok: false, message: error.message };
  }
}

export async function listarUnidades(instituicaoId = null) {
  try {
    const url = instituicaoId
      ? `${API_URL}/api/v1/instituicoes/${instituicaoId}/unidades`
      : `${API_URL}/api/v1/unidades`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    return await tratarResponse(response);
  } catch (error) {
    return { ok: false, message: error.message };
  }
}

// ==========================================
// LOCALIZAÇÃO (PAÍSES, ESTADOS E CIDADES)
// ==========================================

export async function listarPaises() {
  try {
    const response = await fetch(`${API_URL}/api/v1/paises`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    return await tratarResponse(response);
  } catch (error) {
    return { ok: false, message: error.message };
  }
}

export async function listarEstados(paisId = null) {
  try {
    const url = paisId
      ? `${API_URL}/api/v1/paises/${paisId}/estados`
      : `${API_URL}/api/v1/estados`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    return await tratarResponse(response);
  } catch (error) {
    return { ok: false, message: error.message };
  }
}

export async function listarCidades(estadoId = null) {
  try {
    const url = estadoId
      ? `${API_URL}/api/v1/estados/${estadoId}/cidades`
      : `${API_URL}/api/v1/cidades`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    return await tratarResponse(response);
  } catch (error) {
    return { ok: false, message: error.message };
  }
}
