import { API_URL } from './config.js'

async function tratarResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (response.ok) {
    return { ok: true, data };
  } else {
    throw new Error(data.message);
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
