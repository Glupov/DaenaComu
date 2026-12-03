// Gera as estrelas visuais: ★ preenchidas e ☆ vazias
function estrelas(n) {
  return "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n));
}

// Monta o card de cada curso
function cardHTML(c) {
  return `
  <article class="card">
    <div class="card-topo">
      <div class="marca"><span class="circulo" style="background:${c.cor}">${c.sigla}</span>${c.inst}</div>
      <span class="badge">Inscrições abertas</span>
    </div>
    <h3>${c.titulo}</h3>
    <p class="sub">${c.formato} · ${c.cidade} · ${c.horas}</p>
    <p class="desc">${c.desc}</p>
    <div class="nota"><span class="estrelas">${estrelas(c.nota)}</span>${c.nota.toFixed(1).replace(".", ",")} <span class="nivel">${c.nivel}</span></div>
    <div class="data">${c.data}</div>
    <button class="amarelo" data-id="${c.id}">Acessar mais informações</button>
  </article>`;
}

// Renderiza a lista na tela e atualiza a busca em tempo real
const grade = document.getElementById("grade");
const contador = document.getElementById("contador");
function mostrar(texto) {
  const t = (texto || "").toLowerCase();
  const lista = CURSOS.filter((c) =>
    (c.titulo + c.inst + c.area).toLowerCase().includes(t),
  );
  grade.innerHTML = lista.length
    ? lista.map(cardHTML).join("")
    : '<p class="vazio">Nenhum curso encontrado.</p>';
  contador.textContent = lista.length + " cursos encontrados";
}
mostrar("");
document.getElementById("form-busca").addEventListener("submit", (e) => {
  e.preventDefault();
  mostrar(document.getElementById("campo-busca").value);
});

// ---------- CONTROLE DO MODAL ----------
const fundo = document.getElementById("fundo");
const painel = document.getElementById("painel");
const rolagem = document.getElementById("rolagem");

function abrir(id) {
  const c = CURSOS.find((x) => x.id === id);
  if (!c) return;
  const outros = CURSOS.filter((x) => x.id !== id).slice(0, 3);
  document.getElementById("painel-area").textContent = c.area;
  rolagem.innerHTML = `
  <div class="m-dentro">
    <div class="migalha">Catálogo › ${c.area} › ${c.titulo}</div>
    <div class="m-cabeca">
      <span class="circulo" style="background:${c.cor}">${c.sigla}</span>
      <div>
        <small>${c.inst}</small>
        <h2>${c.titulo}</h2>
        <div class="m-meta">${c.formato} · ${c.cidade} · ${c.horas} <span class="badge">Inscrições abertas</span> <span class="estrelas">${estrelas(c.nota)}</span> ${c.nota.toFixed(1).replace(".", ",")} (${c.avals} avaliações)</div>
      </div>
    </div>
    <div class="m-corpo">
      <div>
        <h4>Sobre o curso</h4><p>${c.desc}</p>
        <h4>O que você vai aprender</h4><ul>${c.aprender.map((a) => `<li>${a}</li>`).join("")}</ul>
        <h4>Para quem é</h4><p>${c.para}</p>
        <h4>Requisitos</h4>
        <div class="caixas">
          <div class="caixa"><small>Pré-requisitos</small><b>Nenhum</b></div>
          <div class="caixa"><small>Carga horária</small><b>${c.horas}</b></div>
          <div class="caixa"><small>Nível</small><b>${c.nivel}</b></div>
        </div>
        <h4>Informações do curso</h4>
        <div class="caixas">
          <div class="caixa"><small>Instituição</small><b>${c.inst}</b></div>
          <div class="caixa"><small>Formato</small><b>${c.formato}</b></div>
          <div class="caixa"><small>Local</small><b>${c.cidade}</b></div>
          <div class="caixa"><small>Duração</small><b>${c.horas}</b></div>
          <div class="caixa"><small>Inscrição</small><b>Gratuita</b></div>
          <div class="caixa"><small>Certificado</small><b>Sim</b></div>
        </div>
      </div>
      <aside class="participe">
        <b>Participe deste curso</b>
        <small>${c.data}</small>
        <button class="amarelo">Ir para inscrição</button>
        <button class="contorno">Marcar inscrição</button>
      </aside>
    </div>
  </div>
  <section class="avaliacoes">
    <div class="m-dentro">
      <h3>Avaliações da comunidade</h3>
      <div class="av-grade">
        <div class="media">
          <big>${c.nota.toFixed(1).replace(".", ",")}</big>
          <div class="estrelas">${estrelas(c.nota)}</div>
          <small>${c.avals} avaliações</small>
          ${[5, 4, 3, 2, 1].map((n, i) => `<div class="linha-barra">${n}<i><span style="width:${[70, 20, 6, 3, 1][i]}%"></span></i></div>`).join("")}
        </div>
        <div>
          <div class="avalie">
            <b>Avalie este curso</b>
            <textarea placeholder="Conte o que achou do curso"></textarea>
            <button class="amarelo">Publicar avaliação</button>
          </div>
          <div class="comentario"><b>Marina Souza</b> <span class="estrelas">★★★★★</span><p>Ótimo para quem está começando. Linguagem simples e exemplos claros.</p></div>
          <div class="comentario"><b>Lucas Lima</b> <span class="estrelas">★★★★☆</span><p>Bom conteúdo, mas o prazo de inscrição é curto.</p></div>
        </div>
      </div>
    </div>
  </section>
  <section class="semelhantes">
    <div class="m-dentro">
      <h3>Cursos semelhantes</h3>
      <div class="grade">${outros.map(cardHTML).join("")}</div>
    </div>
  </section>`;
  fundo.classList.add("aberto");
  painel.classList.add("aberto");
  rolagem.scrollTop = 0;
}

function fechar() {
  fundo.classList.remove("aberto");
  painel.classList.remove("aberto");
}

// Qualquer botão com [data-id] (na lista ou no modal) abre o modal correspondente
document.addEventListener("click", (e) => {
  const botao = e.target.closest("[data-id]");
  if (botao) abrir(Number(botao.dataset.id));
});

// Fechamento pelo fundo escuro, pela barra superior e pela tecla Escape
fundo.addEventListener("click", fechar);
document.getElementById("painel-barra").addEventListener("click", fechar);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fechar();
});
