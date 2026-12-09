document.addEventListener("DOMContentLoaded", () => {
  const filtroGrupos = document.querySelectorAll(
    ".filtros-sidebar .filtro-grupo",
  );
  const btnLimpar = document.querySelector(".btn-limpar");

  filtroGrupos.forEach((grupo) => {
    const input = grupo.querySelector(".input-busca input");
    const labels = grupo.querySelectorAll(".checkbox-lista label");

    if (!input) return;

    // Função central que decide o que fica visível na lista
    const atualizarVisibilidade = () => {
      const termo = input.value.toLowerCase().trim();

      labels.forEach((label) => {
        const checkbox = label.querySelector("input[type='checkbox']");
        const textoLabel = label.textContent.toLowerCase();
        const estaMarcado = checkbox && checkbox.checked;
        const combinaComBusca = termo !== "" && textoLabel.includes(termo);

        // Fica visível se ESTIVER MARCADO (fixo) OU se COMBINAR COM A PESQUISA atual
        if (estaMarcado || combinaComBusca) {
          label.classList.add("visivel");
        } else {
          label.classList.remove("visivel");
        }
      });
    };

    // Atualiza ao digitar na caixinha
    input.addEventListener("input", atualizarVisibilidade);

    // Atualiza ao marcar/desmarcar qualquer checkbox (mantém fixo se marcado, esconde se desmarcado fora da busca)
    labels.forEach((label) => {
      const checkbox = label.querySelector("input[type='checkbox']");
      if (checkbox) {
        checkbox.addEventListener("change", atualizarVisibilidade);
      }
    });
  });

  // Botão Limpar: apaga buscas, desmarca checkboxes e oculta todas as listas
  if (btnLimpar) {
    btnLimpar.addEventListener("click", () => {
      const inputs = document.querySelectorAll(
        ".filtros-sidebar .input-busca input",
      );
      inputs.forEach((input) => {
        input.value = "";
      });

      const checkboxes = document.querySelectorAll(
        ".filtros-sidebar input[type='checkbox']",
      );
      checkboxes.forEach((checkbox) => {
        checkbox.checked = false;
      });

      const labels = document.querySelectorAll(
        ".filtros-sidebar .checkbox-lista label",
      );
      labels.forEach((label) => {
        label.classList.remove("visivel");
      });
    });
  }
});
