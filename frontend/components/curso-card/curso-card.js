// =========================================================
// DaenaComu — Web Component: Card de Curso
// =========================================================

class DaenaCursoCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    const id = this.getAttribute("data-id") || "";
    const inst =
      this.getAttribute("instituicao") ||
      this.getAttribute("inst") ||
      "Instituição";

    const siglaGerada = inst
      .split(" ")
      .filter((p) => p.length > 2)
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join("") || "DC";

    const sigla = this.getAttribute("sigla") || siglaGerada;
    const cor = this.getAttribute("cor") || "#183494";
    const logo = this.getAttribute("logo") || "../img/LOGO DESKTOP.svg";
    const titulo = this.getAttribute("titulo") || "Nome do Curso";

    const formatoMap = {
      ONLINE: "Online",
      PRESENCIAL: "Presencial",
      HIBRIDO: "Híbrido",
    };
    const formatoRaw = this.getAttribute("formato") || "ONLINE";
    const formatoLabel = formatoMap[formatoRaw.toUpperCase()] || formatoRaw;

    const detalhes =
      this.getAttribute("detalhes") ||
      [
        formatoLabel,
        this.getAttribute("cidade") || "Todo o Brasil",
        this.getAttribute("horas") || "",
      ]
        .filter(Boolean)
        .join(" • ");

    const desc =
      this.getAttribute("descricao") ||
      this.getAttribute("desc") ||
      "Clique em acessar mais informações para ver os detalhes completos deste curso.";

    const ratingRaw = this.getAttribute("rating") ?? this.getAttribute("nota") ?? "0";
    const nota = parseFloat(String(ratingRaw).replace(",", "."));
    const notaSegura = Number.isNaN(nota) ? 0 : Math.min(5, Math.max(0, nota));

    const status = this.getAttribute("status") || "Inscrições abertas";
    const statusClass = this.getAttribute("status-class") || "";
    const data =
      this.getAttribute("publicado") ||
      this.getAttribute("data") ||
      "Publicado recentemente";

    const estrelasCheias = Math.round(notaSegura);
    const estrelasTexto =
      "★".repeat(estrelasCheias) + "☆".repeat(5 - estrelasCheias);
    const notaFormatada = notaSegura.toFixed(1).replace(".", ",");

    const isEmBreve =
      status.toLowerCase().includes("breve") ||
      status.toLowerCase().includes("rascunho") ||
      statusClass.toLowerCase().includes("encerradas");

    const badgeClasse = isEmBreve ? "badge badge--breve" : "badge";

    const logoHTML = `<img src="${logo}" alt="${inst}" />`;
    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="../components/curso-card/curso-card.css" />

      <div class="card-topo">
        <div class="marca">
          <div class="logo-box">${logoHTML}</div>
          <span class="inst-nome">${inst}</span>
        </div>
        <span class="${badgeClasse}">${status}</span>
      </div>

      <h3>${titulo}</h3>
      <p class="sub">${detalhes}</p>
      <p class="desc">${desc}</p>

      <div class="rodape">
        <div class="nota-box">
          <span class="estrelas">${estrelasTexto}</span>
          <span class="nota-valor">${notaFormatada}</span>
        </div>
        <span class="data">${data}</span>
      </div>

      <button type="button" class="btn-info" id="btn-detalhes">Acessar mais informações</button>
    `;

    const btnDetalhes = this.shadowRoot.getElementById("btn-detalhes");
    if (btnDetalhes && !btnDetalhes.dataset.listenerAttached) {
      btnDetalhes.dataset.listenerAttached = "true";
      btnDetalhes.addEventListener("click", () => {
        this.dispatchEvent(
          new CustomEvent("abrir-modal-curso", {
            detail: { id, titulo }, // Mantém o UUID como String
            bubbles: true,
            composed: true,
          })
        );
      });
    }
  }
}

if (!customElements.get("daena-curso-card")) {
  customElements.define("daena-curso-card", DaenaCursoCard);
}
