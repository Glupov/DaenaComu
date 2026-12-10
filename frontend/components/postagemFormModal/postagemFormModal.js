import {
  listarCursos,
  listarInstituicoes,
  listarUnidades,
  listarPaises,
  listarEstados,
  listarCidades
} from '../../services/CursosService.js';

class PostagemFormModal extends HTMLElement {
  constructor() {
    super();
    this.instituicoesCache = [];
    this.unidadesCache = [];
    this.paisesCache = [];
    this.estadosCache = [];
    this.cidadesCache = [];
  }

  connectedCallback() {
    this.render();
    this.dialog = this.querySelector('dialog');
    this.form = this.querySelector('form');
    this.checkNovoCurso = this.querySelector('#check-novo-curso');
    this.secaoCursoExistente = this.querySelector('#secao-curso-existente');
    this.secaoNovoCurso = this.querySelector('#secao-novo-curso');
    this.secaoEnderecoUnidade = this.querySelector('#secao-endereco-unidade');

    this.selectCurso = this.form.elements['cursoId'];
    this.inputInstituicao = this.form.elements['instituicaoNome'];
    this.inputUnidade = this.form.elements['unidadeNome'];
    this.inputCep = this.form.elements['enderecoCep'];
    this.selectEstado = this.form.elements['enderecoEstadoId'];
    this.selectCidade = this.form.elements['enderecoCidadeId'];

    this.registrarEventos();
  }

  render() {
    this.innerHTML = `
      <dialog id="modal-curso-dialog" class="daena-modal">
        <form class="daena-modal-form">
          <div class="modal-header">
            <h1 class="modal-title">Vincular Curso à Publicação</h1>
            <button type="button" class="closeModal" title="Fechar">✕</button>
          </div>

          <div class="modal-body">
            <label class="checkbox-toggle">
              <input type="checkbox" id="check-novo-curso">
              <span>O curso não está na lista? Cadastrar novo curso</span>
            </label>

            <!-- OPÇÃO 1: SELECIONAR CURSO EXISTENTE -->
            <div id="secao-curso-existente" class="grid-campos">
              <label class="campo-full">
                Selecione o Curso*
                <select name="cursoId">
                  <option value="">Nenhum curso selecionado</option>
                </select>
              </label>
            </div>

            <!-- OPÇÃO 2: CADASTRAR NOVO CURSO -->
            <div id="secao-novo-curso" class="grid-campos" style="display: none;">
              <h3 class="subtitulo-secao campo-full">Dados do Novo Curso</h3>

              <label class="campo-full">
                Nome do Curso*
                <input type="text" name="cursoNome" placeholder="Ex: Paçocaria">
              </label>

              <label class="campo-full">
                Descrição*
                <textarea name="cursoDescricao" rows="2" placeholder="Scrum e Kanban na prática."></textarea>
              </label>

              <label>
                Modalidade*
                <select name="cursoModalidade">
                  <option value="PRESENCIAL">Presencial</option>
                  <option value="ONLINE">Online / EAD</option>
                  <option value="HIBRIDO" selected>Híbrido</option>
                </select>
              </label>

              <label>
                Status*
                <select name="cursoStatus">
                  <option value="ABERTA" selected>Aberta</option>
                  <option value="ENCERRADA">Encerrada</option>
                  <option value="EM_BREVE">Em breve</option>
                </select>
              </label>

              <label>
                Prazo de Inscrição*
                <input type="datetime-local" name="cursoPrazoInscricao">
              </label>

              <label>
                Carga Horária (h)*
                <input type="number" name="cursoCargaHoraria" min="1" placeholder="1800">
              </label>

              <label>
                Instituição*
                <input type="text" name="instituicaoNome" list="lista-instituicoes" placeholder="Selecione ou digite uma nova">
                <datalist id="lista-instituicoes"></datalist>
              </label>

              <label>
                Unidade (opcional para Online)
                <input type="text" name="unidadeNome" list="lista-unidades" placeholder="Selecione ou digite uma nova">
                <datalist id="lista-unidades"></datalist>
              </label>

              <!-- SUBSEÇÃO DINÂMICA: ENDEREÇO DA NOVA UNIDADE -->
              <div id="secao-endereco-unidade" class="grid-campos campo-full" style="display: none; background: rgba(255,255,255,0.08); padding: 16px; border-radius: 14px;">
                <h4 class="subtitulo-secao campo-full" style="margin: 0;">Endereço da Nova Unidade</h4>

                <label>
                  CEP*
                  <input type="text" name="enderecoCep" maxlength="9" placeholder="00000-000">
                </label>

                <label>
                  Número*
                  <input type="text" name="enderecoNumero" placeholder="Ex: 123">
                </label>

                <label class="campo-full">
                  Rua / Logradouro*
                  <input type="text" name="enderecoRua" placeholder="Av. Paulista">
                </label>

                <label>
                  Bairro*
                  <input type="text" name="enderecoBairro" placeholder="Centro">
                </label>

                <label>
                  Complemento
                  <input type="text" name="enderecoComplemento" placeholder="Bloco B (opcional)">
                </label>

                <label>
                  Estado*
                  <select name="enderecoEstadoId">
                    <option value="">Selecione o estado</option>
                  </select>
                </label>

                <label>
                  Cidade*
                  <select name="enderecoCidadeId">
                    <option value="">Selecione o estado primeiro</option>
                  </select>
                </label>
              </div>

              <label class="campo-full">
                Requisitos*
                <input type="text" name="cursoRequisitos" placeholder="Ensino médio completo">
              </label>

              <label>
                URL da Imagem (opcional)
                <input type="url" name="cursoImagem" placeholder="https://exemplo.com">
              </label>

              <label>
                URL do Curso*
                <input type="url" name="cursoUrl" placeholder="https://exemplo.com">
              </label>

              <label class="campo-full">
                Áreas (separadas por vírgula)*
                <input type="text" name="cursoAreas" placeholder="Gestão e Negócios, Tecnologia">
              </label>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn-cancelar">Cancelar</button>
            <button type="submit" class="btn-salvar">Confirmar</button>
          </div>
        </form>
      </dialog>
    `;
  }

  registrarEventos() {
    this.querySelector('.closeModal').addEventListener('click', () => this.fechar());
    this.querySelector('.btn-cancelar').addEventListener('click', () => this.fechar());

    this.dialog.addEventListener('click', (e) => {
      if (e.target === this.dialog) this.fechar();
    });

    this.checkNovoCurso.addEventListener('change', (e) => {
      const criarNovo = e.target.checked;
      this.secaoCursoExistente.style.display = criarNovo ? 'none' : 'block';
      this.secaoNovoCurso.style.display = criarNovo ? 'grid' : 'none';
      this.alternarObrigatoriedadeNovoCurso(criarNovo);
      if (!criarNovo) this.alternarSecaoEndereco(false);
    });

    // Busca unidades se a instituição já existir
    this.inputInstituicao.addEventListener('change', async (e) => {
      const nomeDigitado = e.target.value.trim().toLowerCase();
      const instEncontrada = this.instituicoesCache.find(
        i => i.nome.toLowerCase() === nomeDigitado
      );

      if (instEncontrada) {
        await this.carregarUnidades(instEncontrada.id);
      } else {
        this.unidadesCache = [];
        this.querySelector('#lista-unidades').innerHTML = '';
      }
      this.verificarNecessidadeEndereco();
    });

    // Verifica se a unidade digitada é nova para exibir ou ocultar o endereço
    this.inputUnidade.addEventListener('input', () => this.verificarNecessidadeEndereco());
    this.inputUnidade.addEventListener('change', () => this.verificarNecessidadeEndereco());

    // Carrega cidades quando o estado muda
    this.selectEstado.addEventListener('change', async (e) => {
      await this.carregarCidades(e.target.value);
    });

    // Busca automática no ViaCEP ao digitar 8 números
    this.inputCep.addEventListener('input', async (e) => {
      const cepLimpo = e.target.value.replace(/\D/g, '');
      if (cepLimpo.length === 8) {
        await this.buscarCep(cepLimpo);
      }
    });

    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.confirmarSelecao();
    });
  }

  verificarNecessidadeEndereco() {
    const nomeUnidade = this.inputUnidade.value.trim();
    if (!nomeUnidade) {
      this.alternarSecaoEndereco(false);
      return;
    }

    const unidadeExistente = this.unidadesCache.find(
      u => u.nome.toLowerCase() === nomeUnidade.toLowerCase()
    );

    // Só exige endereço se o nome digitado NÃO existir na lista
    this.alternarSecaoEndereco(!unidadeExistente);
  }

  alternarSecaoEndereco(exibir) {
    this.secaoEnderecoUnidade.style.display = exibir ? 'grid' : 'none';
    const camposEndereco = [
      'enderecoCep', 'enderecoNumero', 'enderecoRua',
      'enderecoBairro', 'enderecoEstadoId', 'enderecoCidadeId'
    ];
    camposEndereco.forEach(nome => {
      if (this.form.elements[nome]) {
        this.form.elements[nome].required = exibir;
      }
    });
  }
  alternarObrigatoriedadeNovoCurso(ativo) {
    const obrigatorios = [
      'cursoNome', 'cursoDescricao', 'cursoUrl',
      'cursoRequisitos', 'cursoPrazoInscricao', 'cursoCargaHoraria',
      'instituicaoNome', 'cursoAreas'
    ];
    obrigatorios.forEach(nome => {
      if (this.form.elements[nome]) {
        this.form.elements[nome].required = ativo;
      }
    });
  }

  extrairLista(resposta) {
    if (!resposta || !resposta.ok || !resposta.data) return [];
    const dados = resposta.data.result !== undefined ? resposta.data.result : resposta.data;
    if (Array.isArray(dados)) return dados;
    if (Array.isArray(dados.content)) return dados.content;
    return [];
  }

  async carregarDadosIniciais() {
    const [resCursos, resInstituicoes, resEstados] = await Promise.all([
      listarCursos(),
      listarInstituicoes(),
      listarEstados()
    ]);

    const listaCursos = this.extrairLista(resCursos);
    this.selectCurso.innerHTML = '<option value="">Nenhum curso selecionado</option>';
    listaCursos.forEach(c => {
      this.selectCurso.innerHTML += `<option value="${c.id}" data-nome="${c.nome}">${c.nome}</option>`;
    });

    this.instituicoesCache = this.extrairLista(resInstituicoes);
    this.querySelector('#lista-instituicoes').innerHTML = this.instituicoesCache
      .map(inst => `<option value="${inst.nome}">`)
      .join('');

    this.estadosCache = this.extrairLista(resEstados);
    this.selectEstado.innerHTML = '<option value="" disabled selected>Selecione o estado</option>';
    this.estadosCache.forEach(est => {
      this.selectEstado.innerHTML += `<option value="${est.id}" data-sigla="${est.sigla || est.uf || ''}">${est.nome}</option>`;
    });
  }

  async carregarUnidades(instituicaoId) {
    if (!instituicaoId) return;
    const res = await listarUnidades(instituicaoId);
    this.unidadesCache = this.extrairLista(res);

    this.querySelector('#lista-unidades').innerHTML = this.unidadesCache
      .map(u => `<option value="${u.nome}">`)
      .join('');
  }

  async carregarCidades(estadoId, nomeCidadeParaSelecionar = null) {
    if (!estadoId) return;
    this.selectCidade.innerHTML = '<option value="">Carregando cidades...</option>';
    const res = await listarCidades(estadoId);
    this.cidadesCache = this.extrairLista(res);

    this.selectCidade.innerHTML = '<option value="" disabled selected>Selecione a cidade</option>';
    this.cidadesCache.forEach(cid => {
      const selected = nomeCidadeParaSelecionar &&
      cid.nome.toLowerCase() === nomeCidadeParaSelecionar.toLowerCase()
        ? 'selected'
        : '';
      this.selectCidade.innerHTML += `<option value="${cid.id}" ${selected}>${cid.nome}</option>`;
    });
  }

  async buscarCep(cep) {
    try {
      const resp = await fetch(`https://viacep.com.br{cep}/json/`);
      const dados = await resp.json();
      if (dados.erro) return;

      this.form.elements['enderecoRua'].value = dados.logradouro || '';
      this.form.elements['enderecoBairro'].value = dados.bairro || '';

      const estadoMatch = this.estadosCache.find(
        e => (e.sigla || e.uf || '').toUpperCase() === dados.uf.toUpperCase()
      );
      if (estadoMatch) {
        this.selectEstado.value = estadoMatch.id;
        await this.carregarCidades(estadoMatch.id, dados.localidade);
      }
    } catch (erro) {
      console.warn('Não foi possível consultar o CEP:', erro);
    }
  }

  async abrir() {
    this.form.reset();
    this.checkNovoCurso.checked = false;
    this.secaoCursoExistente.style.display = 'block';
    this.secaoNovoCurso.style.display = 'none';
    this.alternarObrigatoriedadeNovoCurso(false);
    this.alternarSecaoEndereco(false);

    await this.carregarDadosIniciais();
    this.dialog.showModal();
  }

  fechar() {
    this.dialog.close();
  }

  confirmarSelecao() {
    const fd = new FormData(this.form);
    const dados = Object.fromEntries(fd.entries());

    let resultado = { cursoId: null, novoCurso: null, nomeExibicao: null };

    if (this.checkNovoCurso.checked) {
      const areasArray = dados.cursoAreas
        .split(',')
        .map(a => a.trim())
        .filter(Boolean)
        .map(nome => ({ nome }));

      const instExistente = this.instituicoesCache.find(
        i => i.nome.toLowerCase() === dados.instituicaoNome.trim().toLowerCase()
      );
      const instituicaoPayload = instExistente
        ? { id: instExistente.id }
        : { nome: dados.instituicaoNome.trim() };

      let unidadePayload = null;
      if (dados.unidadeNome && dados.unidadeNome.trim() !== '') {
        const unidadeExistente = this.unidadesCache.find(
          u => u.nome.toLowerCase() === dados.unidadeNome.trim().toLowerCase()
        );

        if (unidadeExistente) {
          unidadePayload = { id: unidadeExistente.id };
        } else {
          unidadePayload = {
            nome: dados.unidadeNome.trim(),
            endereco: {
              cep: dados.enderecoCep.replace(/\D/g, ''),
              rua: dados.enderecoRua.trim(),
              numero: dados.enderecoNumero.trim(),
              bairro: dados.enderecoBairro.trim(),
              complemento: dados.enderecoComplemento?.trim() || null,
              cidadeId: Number(dados.enderecoCidadeId)
            }
          };
        }
      }

      resultado.novoCurso = {
        nome: dados.cursoNome.trim(),
        descricao: dados.cursoDescricao.trim(),
        imagem: dados.cursoImagem?.trim() || null,
        url: dados.cursoUrl.trim(),
        requisitos: dados.cursoRequisitos.trim(),
        modalidade: dados.cursoModalidade,
        status: dados.cursoStatus,
        dataPublicacao: new Date().toISOString(),
        prazoInscricao: new Date(dados.cursoPrazoInscricao).toISOString(),
        cargaHoraria: Number(dados.cursoCargaHoraria),
        instituicao: instituicaoPayload,
        unidade: unidadePayload,
        areas: areasArray
      };
      resultado.nomeExibicao = dados.cursoNome.trim();
    } else if (dados.cursoId) {
      resultado.cursoId = isNaN(Number(dados.cursoId)) ? dados.cursoId : Number(dados.cursoId);
      const optionSelecionada = this.selectCurso.selectedOptions[0];
      resultado.nomeExibicao = optionSelecionada?.dataset.nome || 'Curso selecionado';
    }

    this.dispatchEvent(new CustomEvent('curso-vinculado', {
      detail: resultado,
      bubbles: true
    }));

    this.fechar();
  }
}

customElements.define('postagem-form-modal', PostagemFormModal);
