class DaenaCursoCard extends HTMLElement {
  connectedCallback() {
    const instituicao = this.getAttribute("instituicao") || "Instituição";
    const logo = this.getAttribute("logo") || "../img/LOGO DESKTOP.svg";
    const titulo = this.getAttribute("titulo") || "Nome do Curso";
    const detalhes =
      this.getAttribute("detalhes") || "Online • Todo o Brasil • 0 horas";
    const descricao =
      this.getAttribute("descricao") || "Descrição breve do curso.";
    const rating = this.getAttribute("rating") || "4.8";
    const publicado =
      this.getAttribute("publicado") || "Publicado em 01/11/2026";
    const status = this.getAttribute("status") || "Inscrições abertas";
    const statusClass = this.getAttribute("status-class") || "";

    this.innerHTML = `
      <link rel="stylesheet" href="../components/curso-card/curso-card.css" />
      
      <div class="curso-card">
        <div class="curso-topo">
          <div class="instituicao-info">
            <img src="${logo}" alt="${instituicao}" class="instituicao-logo" />
            <span>${instituicao}</span>
          </div>
          <span class="status-badge ${statusClass}">${status}</span>
        </div>

        <div class="curso-corpo">
          <h3>${titulo}</h3>
          <p class="curso-detalhes">${detalhes}</p>
          <p class="curso-descricao">${descricao}</p>
        </div>

        <div class="curso-rodape">
          <div class="curso-infos-extra">
            <span class="rating">⭐ ${rating}</span>
            <span>${publicado}</span>
          </div>
          <a href="#" class="btn-acessar">Acessar mais informações &rarr;</a>
        </div>
      </div>
    `;
  }
}

customElements.define("daena-curso-card", DaenaCursoCard);
