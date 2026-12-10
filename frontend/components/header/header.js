class DaenaHeader extends HTMLElement {
  connectedCallback() {
    // Detecta automaticamente se a página atual está dentro de /pages/
    const base = window.location.pathname.includes("/pages/") ? "../" : "";

    this.innerHTML = `
      <header class="cabecalho">
        <a href="${base}index.html" class="logo">
          <img
            src="${base}img/LOGO DESKTOP.svg"
            alt="Ícone DaenaComu"
            class="logo-img"
          />
          <span>DaenaComu</span>
        </a>

        <nav>
          <a class="link" href="${base}pages/catalogo_cursos.html">CURSOS</a>
          <a class="link" href="${base}pages/comunidade.html">COMUNIDADE</a>
          <a class="link" href="${base}index.html#section7">COMO APOIAR</a>
          <a class="link" href="${base}index.html#section6">SOBRE NÓS</a>
          <a class="botao" href="${base}pages/login.html" id="login">LOGIN</a>
        </nav>
      </header>
      <div class="faixa-azul"></div>
    `;
  }
}

customElements.define("daena-header", DaenaHeader);
