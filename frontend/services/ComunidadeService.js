const API_URL = "http://localhost:8080/api/v1/postagens";

function getHeaders(exigirLogin = true) {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  } else if (exigirLogin) {
    alert(
      "Você precisa estar logado para realizar esta ação. Redirecionando para o login...",
    );
    window.location.href = "./login.html";
    throw new Error("Usuário não autenticado.");
  }

  return headers;
}

export const ComunidadeService = {
  async listarPostagens() {
    const response = await fetch(API_URL, {
      method: "GET",
      headers: getHeaders(false), // Permite ver o feed mesmo sem login
    });
    if (!response.ok) throw new Error("Erro ao carregar postagens.");
    const baseResponse = await response.json();
    return baseResponse.data || [];
  },

  async criarPostagem(dados) {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: getHeaders(true),
      body: JSON.stringify(dados),
    });
    if (!response.ok) throw new Error("Erro ao publicar postagem.");
    const baseResponse = await response.json();
    return baseResponse.data;
  },

  async alternarCurtida(id) {
    const response = await fetch(`${API_URL}/${id}/curtir`, {
      method: "POST",
      headers: getHeaders(true),
    });
    if (!response.ok) throw new Error("Erro ao curtir postagem.");
    const baseResponse = await response.json();
    return baseResponse.data;
  },

  async adicionarComentario(postagemId, conteudo) {
    const response = await fetch(`${API_URL}/${postagemId}/comentarios`, {
      method: "POST",
      headers: getHeaders(true),
      body: JSON.stringify({ conteudo }),
    });
    if (!response.ok) throw new Error("Erro ao enviar comentário.");
    const baseResponse = await response.json();
    return baseResponse.data;
  },
};
