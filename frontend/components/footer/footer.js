class DaenaFooter extends HTMLElement {
  connectedCallback() {
    const base = window.location.pathname.includes("/pages/") ? "../" : "";

    this.innerHTML = `
      <link rel="stylesheet" href="${base}components/footer/footer.css" />

      <footer class="rodape">
        <div class="rodape-topo">
          <div class="rodape-marca">
            <a href="${base}index.html" class="logo-rodape">DaenaComu</a>
            <p>
              Oportunidades que conectam você ao futuro. Encontre cursos
              gratuitos, descubra novas profissões e compartilhe oportunidades.
            </p>
          </div>

          <ul class="rodape-links">
            <li><a href="${base}index.html#section6">Sobre nós</a></li>
            <li><a href="${base}pages/catalogo_cursos.html">Catálogo de cursos</a></li>
            <li><a href="${base}pages/comunidade.html">Comunidade</a></li>
            <li><a href="${base}index.html#section7">Como apoiar</a></li>
          </ul>

          <div class="rodape-contato">
            <a href="mailto:contato@daenacomu.com.br" class="email-contato">
              contato@daenacomu.com.br
            </a>
            <div class="redes-sociais">
              <a href="#" aria-label="Instagram">
                <img src="${base}img/Instagram.svg" alt="Instagram" />
              </a>
              <a href="#" aria-label="YouTube">
                <img src="${base}img/YouTube.svg" alt="YouTube" />
              </a>
              <a href="#" aria-label="TikTok">
                <img src="${base}img/TikTok.svg" alt="TikTok" />
              </a>
            </div>
          </div>
        </div>

        <div class="rodape-base">
          <p class="copyright">© 2026 DaenaComu. Todos os direitos reservados.</p>
          <div class="links-legais">
            <a href="${base}pages/privacidade.html">Privacidade</a>
            <a href="${base}pages/termos.html">Termos de uso</a>
            <a href="${base}pages/acessibilidade.html">Acessibilidade</a>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define("daena-footer", DaenaFooter);
