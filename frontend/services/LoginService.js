import { API_URL } from './config.js'
async function tratarResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (response.ok) {
    return { ok: true, data };
  } else {
    throw new Error(data.message || 'Erro ao tentar realizar login');
  }
}


export async function loginService(payLoad) {
  try {
    const response = await fetch(`${API_URL}/api/v1/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payLoad)
    });

    const resultado = await tratarResponse(response);

    const token = resultado.data?.result?.accessToken;
    if (token) {
      localStorage.setItem('token', token);
    }

    return resultado;
  } catch (error) {
    return { ok: false, message: error.message };
  }
}

export async function cadastroService(payLoad) {
  try {
    const response = await fetch(`${API_URL}/api/v1/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payLoad)
    });
    return await tratarResponse(response);
  } catch (error) {
    return { ok: false, message: error.message };
  }
}
export async function completarPerfilService(payLoad) {
  const token = localStorage.getItem('token');
  console.log(token);
  try {
    const response = await fetch(`${API_URL}/api/v1/auth/complete-registration`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(payLoad)
    });

    return await tratarResponse(response);
  } catch (error) {
    return { ok: false, message: error.message };
  }
}
