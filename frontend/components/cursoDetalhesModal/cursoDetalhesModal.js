import { buscarCursoPorId } from '../../services/CursosService.js';

class CursoDetalhesModal extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
    this.fundo = this.querySelector('#fundo');
    this.painel = this.querySelector('#painel');
    this.rolagem = this.querySelector('#rolagem');
    this.painelArea = this.querySelector('#painel-area');

    this.registrarEventos();
  }

  render() {
    this.innerHTML = `
      <div id="fundo" class="fundo"></div>
      <aside id="painel" class="painel">
        <button type="button" id="painel-barra" class="painel-barra">
          <span id="painel-area">Detalhes do Curso</span>
          <span>⌄</span>
        </button>
        <div id="rolagem" class="painel-rolagem"></div>
      </aside>
    `;
  }

  registrarEventos() {
    this.fundo.addEventListener('click', () => this.fechar());
    this.querySelector('#painel-barra').addEventListener('click', () => this.fechar());

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.painel.classList.contains('aberto')) {
        this.fechar();
      }
    });
  }

  async abrir(id) {
    if (!id) return;

    // Abre o painel imediatamente com feedback de carregamento
    this.painelArea.textContent = 'Carregando...';
    this.rolagem.innerHTML = '<div class="m-dentro"><p>Buscando informações do curso...</p></div>';
    this.fundo.classList.add('aberto');
    this.painel.classList.add('aberto');
    this.rolagem.scrollTop = 0;

    const resposta = await buscarCursoPorId(id);

    if (!resposta.ok || !resposta.data) {
      this.rolagem.innerHTML = '<div class="m-dentro"><p>Não foi possível carregar os detalhes deste curso.</p></div>';
      return;
    }

    const c = resposta.data.result || resposta.data;
    const areaPrincipal = c.areas?.[0]?.nome || 'Geral';
    const sigla = c.nome ? c.nome.slice(0, 2).toUpperCase() : 'DC';
    const cidade = c.unidade?.endereco?.cidade?.nome || 'Online / Nacional';
    const prazoFormatado = c.prazoInscricao
      ? `Inscrições até ${new Date(c.prazoInscricao).toLocaleDateString('pt-BR')}`
      : 'Inscrições abertas';

    this.painelArea.textContent = areaPrincipal;

    this.rolagem.innerHTML = `
      <div class="m-dentro">
        <div class="migalha">Catálogo › ${areaPrincipal} › ${c.nome}</div>

        <div class="m-cabeca">
          <span class="circulo" style="background:#2448C1">${sigla}</span>
          <div>
            <small>${c.instituicao?.nome || 'Instituição parceira'}</small>
            <h2>${c.nome}</h2>
            <div class="m-meta">
              ${c.modalidade || ''} · ${cidade} · ${c.cargaHoraria || 0}h
              <span class="badge">${c.status || 'ABERTA'}</span>
            </div>
          </div>
        </div>

        <div class="m-corpo">
          <div>
            <h4>Sobre o curso</h4>
            <p>${c.descricao || 'Descrição não informada.'}</p>

            <h4>Áreas abordadas</h4>
            <ul>
              ${(c.areas || []).map(a => `<li>${a.nome}</li>`).join('') || '<li>Conteúdo geral</li>'}
            </ul>

            <h4>Requisitos</h4>
            <div class="caixas">
              <div class="caixa"><small>Pré-requisitos</small><b>${c.requisitos || 'Nenhum'}</b></div>
              <div class="caixa"><small>Carga horária</small><b>${c.cargaHoraria || 0}h</b></div>
              <div class="caixa"><small>Modalidade</small><b>${c.modalidade || '-'}</b></div>
            </div>

            <h4>Informações do curso</h4>
            <div class="caixas">
              <div class="caixa"><small>Instituição</small><b>${c.instituicao?.nome || '-'}</b></div>
              <div class="caixa"><small>Unidade</small><b>${c.unidade?.nome || 'Não aplicável'}</b></div>
              <div class="caixa"><small>Local</small><b>${cidade}</b></div>
              <div class="caixa"><small>Inscrição</small><b>Gratuita</b></div>
            </div>
          </div>

          <aside class="participe">
            <b>Participe deste curso</b>
            <small>${prazoFormatado}</small>
            ${c.url
      ? `<a href="${c.url}" target="_blank" rel="noopener noreferrer" class="amarelo" style="text-align:center; text-decoration:none; display:block;">Ir para inscrição</a>`
      : `<button class="amarelo" disabled>Link indisponível</button>`
    }
          </aside>
        </div>
      </div>
    `;
  }

  fechar() {
    this.fundo.classList.remove('aberto');
    this.painel.classList.remove('aberto');
  }
}

customElements.define('curso-detalhes-modal', CursoDetalhesModal);
