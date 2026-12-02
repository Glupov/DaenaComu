document.addEventListener('DOMContentLoaded', () => {
  const entrarBtn = document.getElementById('entrarBtn');
  const cadastrarBtn = document.getElementById('cadastrarBtn');
  const formEntrar = document.getElementById('entrar');
  const formCadastrar = document.getElementById('cadastrar');
  const linkIrCadastro = document.getElementById('linkIrCadastro');
  const linkIrLogin = document.getElementById('linkIrLogin');

  function ativarLogin() {
    entrarBtn.classList.add('active');
    cadastrarBtn.classList.remove('active');

    formEntrar.classList.add('active-form');
    formCadastrar.classList.remove('active-form');
  }

  function ativarCadastro() {
    cadastrarBtn.classList.add('active');
    entrarBtn.classList.remove('active');

    formCadastrar.classList.add('active-form');
    formEntrar.classList.remove('active-form');
  }

  entrarBtn.addEventListener('click', ativarLogin);
  cadastrarBtn.addEventListener('click', ativarCadastro);

  if (linkIrCadastro) {
    linkIrCadastro.addEventListener('click', (e) => {
      e.preventDefault();
      ativarCadastro();
    });
  }

  if (linkIrLogin) {
    linkIrLogin.addEventListener('click', (e) => {
      e.preventDefault();
      ativarLogin();
    });
  }

  formEntrar.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(formEntrar));
    console.log('Dados de Login prontos para envio:', dados);
  });

  formCadastrar.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(formCadastrar));

    if (dados.senha !== dados.confirmarSenha) {
      alert('As senhas não coincidem!');
      return;
    }

    console.log('Dados de Cadastro prontos para envio:', dados);
  });
});
