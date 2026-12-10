import {
  listarCursos,
  listarAreas,
  listarEstados,
  listarInstituicoes
} from "../services/CursosService.js";

document.addEventListener("DOMContentLoaded", async () => {
  const cursosGrid = document.getElementById("cursos-grid");
  const contadorCursos = document.querySelector(".contador-cursos strong");
  const selectOrdenar = document.getElementById("select-ordenar");
  const btnLimpar = document.querySelector(".btn-limpar");
  const paginacaoContainer = document.getElementById("paginacao-cursos");
  const modalDetalhes = document.getElementById("modal-detalhes-curso");

  let paginaAtual = 0;

  document.addEventListener("abrir-modal-curso", (e) => {
    const { id } = e.detail;
    if (id && modalDetalhes) {
      modalDetalhes.abrir(id);
    }
  });
  window.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const cursoIdUrl = params.get("cursoId");

    if (cursoIdUrl && modalDetalhes) {
      modalDetalhes.abrir(cursoIdUrl);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  });
  function preencherCheckboxes(containerId, itens) {
    const container = document.getElementById(containerId);
    if (!container || !Array.isArray(itens)) return;

    container.innerHTML = itens
      .map((item) => `<label><input type="checkbox" value="${item.id}" /> ${item.nome}</label>`)
      .join("");
  }

  // 1. Popula Área, Estado e Instituição vindos do banco de dados
  const resAreas = await listarAreas();
  if (resAreas.ok) preencherCheckboxes("lista-area", resAreas.data?.result);

  const resEstados = await listarEstados();
  if (resEstados.ok) preencherCheckboxes("lista-estado", resEstados.data?.result);

  const resInst = await listarInstituicoes();
  if (resInst.ok) preencherCheckboxes("lista-instituicao", resInst.data?.result);

  // 2. Busca e renderiza os cursos paginados e filtrados
  async function atualizarCatalogo(resetarPagina = false) {
    if (!cursosGrid) return;

    if (resetarPagina) {
      paginaAtual = 0;
    }

    cursosGrid.innerHTML = `<p>Carregando cursos...</p>`;

    const areaMarcada = document.querySelector("#lista-area input:checked");
    const formatoMarcado = document.querySelector("#lista-formato input:checked");
    const inscricaoMarcada = document.querySelector("#lista-inscricao input:checked");

    const filtros = {
      areaId: areaMarcada ? areaMarcada.value : "",
      modalidade: formatoMarcado ? formatoMarcado.value : "",
      sort: selectOrdenar ? selectOrdenar.value : "dataPublicacao,desc",
      page: paginaAtual,
      size: 6
    };

    const resposta = await listarCursos(filtros);

    if (!resposta.ok) {
      cursosGrid.innerHTML = `<p>${resposta.message || "Erro ao carregar cursos."}</p>`;
      return;
    }

    const pageData = resposta.data?.result;
    let cursos = pageData?.content || [];

    if (inscricaoMarcada) {
      cursos = cursos.filter((c) => c.status === inscricaoMarcada.value);
    }

    const totalElementos = inscricaoMarcada ? cursos.length : (pageData?.totalElements ?? cursos.length);
    const totalPaginas = inscricaoMarcada ? 1 : (pageData?.totalPages ?? 1);

    if (contadorCursos) {
      contadorCursos.textContent = `${totalElementos} ${totalElementos === 1 ? "curso encontrado" : "cursos encontrados"}`;
    }

    cursosGrid.innerHTML = "";
    if (cursos.length === 0) {
      cursosGrid.innerHTML = `<p>Nenhum curso encontrado.</p>`;
      renderizarPaginacao(1, true, true);
      return;
    }

    cursos.forEach((curso) => {
      const card = document.createElement("daena-curso-card");
      card.setAttribute("data-id", curso.id);
      card.setAttribute("titulo", curso.nome);
      card.setAttribute("formato", curso.modalidade || "ONLINE");
      card.setAttribute("status", curso.status === "ABERTA" ? "Inscrições abertas" : "Em breve");
      card.setAttribute("status-class", curso.status === "ABERTA" ? "" : "encerradas");
      card.setAttribute("rating", curso.mediaAvaliacao ?? 0);

      const dataFormatada = curso.dataPublicacao
        ? `Publicado em ${new Date(curso.dataPublicacao).toLocaleDateString("pt-BR")}`
        : "Publicado recentemente";
      card.setAttribute("publicado", dataFormatada);

      cursosGrid.appendChild(card);
    });

    renderizarPaginacao(totalPaginas, pageData?.first ?? true, pageData?.last ?? true);
  }

  // 3. Renderiza os botões de Anterior e Próxima
  function renderizarPaginacao(totalPaginas, isFirst, isLast) {
    if (!paginacaoContainer) return;

    const total = Math.max(1, totalPaginas);
    let botoesNumerados = "";

    for (let i = 0; i < total; i++) {
      const ativo = i === paginaAtual ? "ativo" : "";
      botoesNumerados += `
        <button type="button" class="btn-pagina ${ativo}" data-page="${i}">
          ${i + 1}
        </button>
      `;
    }

    paginacaoContainer.innerHTML = `
      <button type="button" class="btn-pagina" id="btn-pag-ant" ${isFirst ? "disabled" : ""}>
        &larr; Anterior
      </button>
      ${botoesNumerados}
      <button type="button" class="btn-pagina" id="btn-pag-prox" ${isLast ? "disabled" : ""}>
        Próxima &rarr;
      </button>
    `;

    paginacaoContainer.querySelectorAll("[data-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        paginaAtual = Number(btn.dataset.page);
        atualizarCatalogo(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    document.getElementById("btn-pag-ant")?.addEventListener("click", () => {
      if (!isFirst) {
        paginaAtual--;
        atualizarCatalogo(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    document.getElementById("btn-pag-prox")?.addEventListener("click", () => {
      if (!isLast) {
        paginaAtual++;
        atualizarCatalogo(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }


  // 4. Eventos da barra lateral (abre ao clicar, filtra ao digitar e busca ao marcar)
  const filtroGrupos = document.querySelectorAll(".filtros-sidebar .filtro-grupo");

  filtroGrupos.forEach((grupo) => {
    const input = grupo.querySelector(".input-busca input");
    const labels = grupo.querySelectorAll(".checkbox-lista label");

    if (!input) return;

    const atualizarVisibilidade = (estaFocado = false) => {
      const termo = input.value.toLowerCase().trim();

      labels.forEach((label) => {
        const checkbox = label.querySelector("input[type='checkbox']");
        const textoLabel = label.textContent.toLowerCase();
        const estaMarcado = checkbox && checkbox.checked;
        const combinaComBusca = termo === "" ? estaFocado : textoLabel.includes(termo);

        if (estaMarcado || combinaComBusca) {
          label.classList.add("visivel");
        } else {
          label.classList.remove("visivel");
        }
      });
    };

    input.addEventListener("focus", () => atualizarVisibilidade(true));
    input.addEventListener("input", () => atualizarVisibilidade(true));

    document.addEventListener("click", (e) => {
      if (!grupo.contains(e.target)) {
        atualizarVisibilidade(false);
      }
    });

    labels.forEach((label) => {
      const checkbox = label.querySelector("input[type='checkbox']");
      if (checkbox) {
        checkbox.addEventListener("change", () => {
          if (checkbox.checked) {
            labels.forEach((outroLabel) => {
              const outroCb = outroLabel.querySelector("input[type='checkbox']");
              if (outroCb && outroCb !== checkbox) outroCb.checked = false;
            });
          }
          atualizarVisibilidade(true);
          atualizarCatalogo(true); // Reseta para página 0 ao filtrar
        });
      }
    });
  });

  if (selectOrdenar) {
    selectOrdenar.addEventListener("change", () => atualizarCatalogo(true));
  }

  if (btnLimpar) {
    btnLimpar.addEventListener("click", () => {
      document.querySelectorAll(".filtros-sidebar .input-busca input").forEach((i) => (i.value = ""));
      document.querySelectorAll(".filtros-sidebar input[type='checkbox']").forEach((cb) => (cb.checked = false));
      document.querySelectorAll(".filtros-sidebar .checkbox-lista label").forEach((l) => l.classList.remove("visivel"));
      atualizarCatalogo(true);
    });
  }

  await atualizarCatalogo(true);
});
