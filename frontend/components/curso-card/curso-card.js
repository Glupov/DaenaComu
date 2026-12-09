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
    const sigla = this.getAttribute("sigla") || "DC";
    const cor = this.getAttribute("cor") || "#183494";
    const logo = this.getAttribute("logo") || "";
    const titulo = this.getAttribute("titulo") || "Nome do Curso";
    const detalhes =
      this.getAttribute("detalhes") ||
      [
        this.getAttribute("formato") || "Online",
        this.getAttribute("cidade") || "Todo o Brasil",
        this.getAttribute("horas") || "12 horas",
      ].join(" • ");
    const desc =
      this.getAttribute("descricao") ||
      this.getAttribute("desc") ||
      "Descrição do curso.";

    const ratingRaw =
      this.getAttribute("rating") || this.getAttribute("nota") || "4,8";
    const nota = parseFloat(String(ratingRaw).replace(",", "."));
    const notaSegura = Number.isNaN(nota) ? 4.8 : nota;

    const status = this.getAttribute("status") || "Inscrições abertas";
    const statusClass = this.getAttribute("status-class") || "";
    const data =
      this.getAttribute("publicado") ||
      this.getAttribute("data") ||
      "Publicado recentemente";

    const estrelasTexto =
      "★".repeat(Math.round(notaSegura)) +
      "☆".repeat(5 - Math.round(notaSegura));
    const notaFormatada = notaSegura.toFixed(1).replace(".", ",");
    const isEmBreve =
      status.toLowerCase().includes("breve") ||
      statusClass.toLowerCase().includes("encerradas");

    const badgeClasse = isEmBreve ? "badge badge--breve" : "badge";

    const logoHTML = logo
      ? `<img src="${logo}" alt="${inst}" />`
      : `<span style="background: ${cor}">${sigla}</span>`;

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

    this.shadowRoot
      .getElementById("btn-detalhes")
      .addEventListener("click", () => {
        this.dispatchEvent(
          new CustomEvent("abrir-modal-curso", {
            detail: { id: Number(id), titulo },
            bubbles: true,
            composed: true,
          }),
        );
      });
  }
}

customElements.define("daena-curso-card", DaenaCursoCard);
