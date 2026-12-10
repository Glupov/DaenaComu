import "../components/header/header.js";
import { ComunidadeService } from "../services/ComunidadeService.js";
import "../components/postagemFormModal/postagemFormModal.js"
function isImagemValida(url) {
  if (!url || typeof url !== "string") return false;
  return url.startsWith("http://") || url.startsWith("https://") || url.startsWith("data:image/");
}
function formatarHorario(dataIso) {
  if (!dataIso) {
    return new Date().toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  const data = new Date(dataIso);
  return data.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

let postagens = [];
let imagensSelecionadas = [];
let cursoSelecionado = { cursoId: null, novoCurso: null };
const modalCurso = document.getElementById("modal-curso");

const form = document.getElementById("form-postagem");
const listaEl = document.getElementById("lista-postagens");
const camposExtras = document.getElementById("campos-extras");
const inputTag = document.getElementById("input-tag");
const inputLink = document.getElementById("input-link");
const inputFoto = document.getElementById("input-foto");
const previewFotosEl = document.getElementById("preview-fotos-selecionadas");
const selectOrdenar = document.getElementById("ordenar");
const previewCursoEl = document.getElementById("curso-vinculado-preview");

// Carrega as postagens reais do back-end ao abrir a página
async function carregarFeed() {
  try {
    const dadosApi = await ComunidadeService.listarPostagens();
    const lista = Array.isArray(dadosApi) ? dadosApi : (dadosApi.result || []);

    postagens = lista.map((item) => ({
      id: String(item.id),
      autor: item.usuario?.nomeSocial || item.usuario?.nome || "Usuário DaenaComu",
      cargo: "Estudante",
      avatar: item.usuario?.foto || "../img/avatar-padrao.svg",
      tag: item.categoria || "Geral",
      texto: item.conteudo || "",
      link: item.link || "",
      imagens: isImagemValida(item.imagemUrl)
        ? [item.imagemUrl]
        : (item.imagens || []).filter(isImagemValida),
      curso: item.curso || null,
      curtidas: item.totalCurtidas ?? 0,
      curtidoPorMim: item.curtidoPeloUsuario || false,
      comentarios: (item.comentarios || []).map((c) => ({
        id: String(c.id),
        autor: c.usuario?.nomeSocial || c.usuario?.nome || "Usuário",
        texto: c.texto || "",
        tempo: formatarHorario(c.criadoEm),
      })),
      comentariosAbertos: false,
      criadoEm: new Date(
        item.criadoEm || item.dataCriacao || Date.now(),
      ).getTime(),
      tempo: `Postado às ${formatarHorario(item.criadoEm || item.dataCriacao)}`,
    }));
    renderizarPosts();
  } catch (erro) {
    console.error("Erro ao carregar feed da API:", erro);
    if (listaEl) {
      listaEl.innerHTML = `<p class="feed-vazio">Não foi possível conectar ao servidor. Verifique se a API Java está rodando.</p>`;
    }
  }
}

// Botões de anexo
const btnTags = document.getElementById("btn-tags");
if (btnTags && camposExtras && inputTag) {
  btnTags.addEventListener("click", () => {
    camposExtras.hidden = false;
    inputTag.hidden = !inputTag.hidden;
    if (!inputTag.hidden) inputTag.focus();
  });
}

const btnLink = document.getElementById("btn-link");
if (btnLink && camposExtras && inputLink) {
  btnLink.addEventListener("click", () => {
    camposExtras.hidden = false;
    inputLink.hidden = !inputLink.hidden;
    if (!inputLink.hidden) inputLink.focus();
  });
}

const btnFoto = document.getElementById("btn-foto");
if (btnFoto && inputFoto) {
  btnFoto.addEventListener("click", () => {
    inputFoto.click();
  });
}

if (inputFoto && previewFotosEl) {
  inputFoto.addEventListener("change", () => {
    const arquivos = Array.from(inputFoto.files);
    if (arquivos.length === 0) return;

    arquivos.forEach((arquivo) => {
      const leitor = new FileReader();
      leitor.onload = () => {
        imagensSelecionadas.push(leitor.result);
        renderizarPreviewFotos();
      };
      leitor.readAsDataURL(arquivo);
    });

    inputFoto.value = "";
  });
}

function renderizarPreviewFotos() {
  if (!previewFotosEl) return;

  if (imagensSelecionadas.length === 0) {
    previewFotosEl.hidden = true;
    previewFotosEl.innerHTML = "";
    return;
  }

  camposExtras.hidden = false;
  previewFotosEl.hidden = false;
  previewFotosEl.innerHTML = imagensSelecionadas
    .map(
      (imgBase64, index) => `
      <div class="preview-foto-item">
        <img src="${imgBase64}" alt="Prévia ${index + 1}" />
        <button type="button" class="btn-remover-preview" data-index="${index}" title="Remover foto">✕</button>
      </div>
    `,
    )
    .join("");
}

if (previewFotosEl) {
  previewFotosEl.addEventListener("click", (e) => {
    const btnRemover = e.target.closest(".btn-remover-preview");
    if (!btnRemover) return;

    const index = Number(btnRemover.dataset.index);
    imagensSelecionadas.splice(index, 1);
    renderizarPreviewFotos();
  });
}

const btnListarCursos = document.getElementById("btn-listar-cursos");
if (btnListarCursos && modalCurso) {
  btnListarCursos.addEventListener("click", () => {
    modalCurso.abrir();
  });

  modalCurso.addEventListener("curso-vinculado", (e) => {
    const { cursoId, novoCurso, nomeExibicao } = e.detail;
    cursoSelecionado = { cursoId, novoCurso };

    if (nomeExibicao && previewCursoEl && camposExtras) {
      camposExtras.hidden = false;
      previewCursoEl.hidden = false;
      previewCursoEl.innerHTML = `
      <div class="curso-selecionado-chip">
        <span>📚 Curso vinculado: <strong>${nomeExibicao}</strong></span>
        <button type="button" id="btn-remover-curso" title="Remover curso">✕</button>
      </div>
    `;

      document.getElementById("btn-remover-curso").addEventListener("click", () => {
        cursoSelecionado = { cursoId: null, novoCurso: null };
        previewCursoEl.hidden = true;
        previewCursoEl.innerHTML = "";
      });
    }
  });
}

if (selectOrdenar) {
  selectOrdenar.addEventListener("change", () => {
    renderizarPosts();
  });
}

// Publicar postagem via API
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const campoTexto = document.getElementById("texto-postagem");
    const texto = campoTexto ? campoTexto.value.trim() : "";
    const tag =
      inputTag && inputTag.value.trim() ? inputTag.value.trim() : "Geral";
    const link = inputLink ? inputLink.value.trim() : "";

    if (!texto) return;

    try {
      await ComunidadeService.criarPostagem({
        conteudo: texto,
        categoria: tag !== "Geral" ? tag.toUpperCase() : "DUVIDA",
        imagemUrl: link || null,
        cursoId: cursoSelecionado.cursoId,
        novoCurso: cursoSelecionado.novoCurso,
      });

      form.reset();
      imagensSelecionadas = [];
      cursoSelecionado = { cursoId: null, novoCurso: null };
      if (btnListarCursos) btnListarCursos.textContent = "📚 Listar cursos";

      renderizarPreviewFotos();
      if (inputTag) inputTag.hidden = true;
      if (inputLink) inputLink.hidden = true;
      if (camposExtras) camposExtras.hidden = true;

      await carregarFeed();
    } catch (erro) {
      alert("Erro ao publicar! Verifique se você está logado.");
      console.error(erro);
    }

  });
}

function renderizarPosts() {
  if (!listaEl) return;
  listaEl.innerHTML = "";

  if (postagens.length === 0) {
    listaEl.innerHTML = `
      <p class="feed-vazio">
        Nenhuma publicação ainda. Escreva algo acima e clique em Publicar!
      </p>
    `;
    return;
  }

  const listaOrdenada = [...postagens].sort((a, b) => {
    if (selectOrdenar && selectOrdenar.value === "curtidos") {
      return b.curtidas - a.curtidas;
    }
    return b.criadoEm - a.criadoEm;
  });

  listaOrdenada.forEach((post) => {
    const paragrafos = post.texto
      .split("\n")
      .filter((p) => p.trim() !== "")
      .map((p) => `<p>${p}</p>`)
      .join("");

    const galeriaHTML =
      post.imagens.length > 0
        ? `<div class="post-galeria">
            ${post.imagens.map((src) => `<img src="${src}" alt="Anexo do post" />`).join("")}
          </div>`
        : "";

    const comentariosHTML = post.comentarios
      .map(
        (c) => `
        <div class="comentario-item">
          <div class="comentario-topo">
            <strong>${c.autor}</strong>
            <span>${c.tempo}</span>
          </div>
          <p>${c.texto}</p>
        </div>
      `,
      )
      .join("");

    const article = document.createElement("article");
    article.className = "post";
    article.dataset.id = post.id;

    article.innerHTML = `
      <div class="post-topo">
        <img src="${post.avatar}" alt="${post.autor}" class="avatar-post" />
        <div class="post-autor">
          <h4>${post.autor}</h4>
          <span>${post.cargo} | <strong class="tag-curso">Tag: ${post.tag}</strong></span>
        </div>
      </div>
      <div class="post-conteudo" id="conteudo-${post.id}">
        ${paragrafos}
        ${galeriaHTML}
        ${
      post.curso
        ? `<a href="./catalogo_cursos.html?cursoId=${post.curso.id}" class="post-curso-card" style="text-decoration: none;">
        <span class="curso-badge">📚 Curso Relacionado</span>
        <div class="curso-detalhes">
          <strong>${post.curso.nome}</strong>
          ${post.curso.instituicao?.nome ? `<span> • ${post.curso.instituicao.nome}</span>` : ""}
          ${post.curso.modalidade ? `<small> (${post.curso.modalidade})</small>` : ""}
        </div>
      </a>`
        : ""
    }

        ${
      post.link
        ? `<a href="${post.link}" target="_blank" class="post-link-preview">
                <div class="preview-icone">🔗</div>
                <div class="preview-info">
                  <strong>Link compartilhado</strong>
                  <span>${post.link}</span>
                </div>
                <span class="preview-mais">+</span>
              </a>`
        : ""
    }
      </div>

      <div class="post-rodape">
        <div class="acoes">
          <button type="button" data-acao="curtir">
            ${post.curtidoPorMim ? "💙" : "👍"} <span>${post.curtidas}</span>
          </button>
          <button type="button" data-acao="abrir-comentarios">
            💬 <span>${post.comentarios.length}</span>
          </button>
          <button type="button">🔖</button>
        </div>
        <span class="tempo">${post.tempo} 🌐</span>
      </div>

      <div class="secao-comentarios" ${post.comentariosAbertos ? "" : "hidden"}>
        <form class="form-comentario" data-acao="enviar-comentario">
          <input type="text" placeholder="Escreva um comentário..." required />
          <button type="submit">Enviar</button>
        </form>
        <div class="lista-comentarios">
          ${comentariosHTML}
        </div>
      </div>
    `;

    listaEl.appendChild(article);
  });
}

if (listaEl) {
  listaEl.addEventListener("click", async (e) => {
    const botao = e.target.closest("button");
    if (!botao) return;

    const article = botao.closest(".post");
    const id = article.dataset.id; // Mantém o UUID como texto
    const post = postagens.find((p) => p.id === id);
    const acao = botao.dataset.acao;

    if (acao === "curtir") {
      try {
        await ComunidadeService.alternarCurtida(id);
        await carregarFeed();
      } catch (erro) {
        alert("Faça login para curtir publicações.");
        console.error(erro);
      }
    }

    if (acao === "abrir-comentarios") {
      post.comentariosAbertos = !post.comentariosAbertos;
      renderizarPosts();
    }
  });

  // Envio de novo comentário para a API
  listaEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formComentario = e.target.closest(".form-comentario");
    if (!formComentario) return;

    const article = formComentario.closest(".post");
    const id = article.dataset.id; // Mantém o UUID como texto
    const input = formComentario.querySelector("input");
    const textoComentario = input.value.trim();

    if (!textoComentario) return;

    try {
      await ComunidadeService.adicionarComentario(id, textoComentario);
      await carregarFeed();
    } catch (erro) {
      alert("Faça login para comentar.");
      console.error(erro);
    }
  });
}

// Inicia carregando os posts reais do back-end
carregarFeed();
