document.addEventListener("DOMContentLoaded", () => {
  const inputsBusca = document.querySelectorAll(
    ".filtros-sidebar .filtro-grupo .input-busca input",
  );
  const btnLimpar = document.querySelector(".btn-limpar");

  //   Lógica de Filtro em tempo real
  inputsBusca.forEach((input) => {
    input.addEventListener("input", (e) => {
      const termo = e.target.value.toLowerCase().trim();
      const targetId = e.target.getAttribute("data-target");
      const listaContainer = document.getElementById(targetId);

      if (!listaContainer) return;

      const labels = listaContainer.querySelectorAll("label");

      labels.forEach((label) => {
        const textoLabel = label.textContent.toLowerCase();

        if (textoLabel.includes(termo)) {
          label.style.display = "";
        } else {
          label.style.display = "none";
        }
      });
    });
  });

  //   Bortão limpar
  if (btnLimpar) {
    btnLimpar.addEventListener("click", () => {
      inputsBusca.forEach((input) => {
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
        label.style.display = "";
      });
    });
  }
});
