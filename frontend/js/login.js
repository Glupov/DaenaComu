import {cadastroService, loginService, completarPerfilService} from "../services/LoginService.js";

document.addEventListener('DOMContentLoaded', () => {
  const formsWrapper = document.querySelector('.forms-wrapper');
  const entrarBtn = document.getElementById('entrarBtn');
  const cadastrarBtn = document.getElementById('cadastrarBtn');

  const formEntrar = document.getElementById('entrar');
  const formCadastrar = document.getElementById('cadastrar');
  const formRecuperar = document.getElementById('recuperar');

  const linkIrCadastro = document.getElementById('linkIrCadastro');
  const linkEsqueciSenha = document.getElementById('linkEsqueciSenha');
  const linkVoltarLogin = document.getElementById('linkVoltarLogin');

  function mostrarFormulario(modo) {
    [formEntrar, formCadastrar, formRecuperar].forEach(f => f.classList.remove('active-form'));
    entrarBtn.classList.remove('active');
    cadastrarBtn.classList.remove('active');
    formsWrapper.classList.remove('modo-recuperar');

    if (modo === 'login') {
      formEntrar.classList.add('active-form');
      entrarBtn.classList.add('active');
    } else if (modo === 'cadastro') {
      formCadastrar.classList.add('active-form');
      cadastrarBtn.classList.add('active');
    } else if (modo === 'recuperar') {
      formRecuperar.classList.add('active-form');
      formsWrapper.classList.add('modo-recuperar');
    }
  }

  entrarBtn.addEventListener('click', () => mostrarFormulario('login'));
  cadastrarBtn.addEventListener('click', () => mostrarFormulario('cadastro'));

  if (linkIrCadastro) {
    linkIrCadastro.addEventListener('click', (e) => {
      e.preventDefault();
      mostrarFormulario('cadastro');
    });
  }

  if (linkEsqueciSenha) {
    linkEsqueciSenha.addEventListener('click', (e) => {
      e.preventDefault();
      mostrarFormulario('recuperar');
    });
  }

  if (linkVoltarLogin) {
    linkVoltarLogin.addEventListener('click', (e) => {
      e.preventDefault();
      mostrarFormulario('login');
    });
  }

  formEntrar.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(formEntrar));
    const response = await loginService(dados);

    if (!response.ok) {
      alert(response.message || 'E-mail ou senha inválidos.');
      return;
    }
    window.location.href = '../pages/comunidade.html';
  });

  formCadastrar.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(formCadastrar));
    if (dados.senha !== dados.confirmarSenha) {
      alert('As senhas não coincidem!');
      return;
    }
    const payloadRegistro = {
      nome: dados.nome,
      email: dados.email,
      senha: dados.senha
    };
    const response = await cadastroService(payloadRegistro);
    if (!response.ok) {
      alert(response.message || 'Erro ao cadastrar usuário.');
      return;
    }
    const loginAuto = await loginService({
      email: dados.email,
      senha: dados.senha
    });
    if (loginAuto.ok) {
      window.location.href = './completar-cadastro.html';
    } else {
      alert('Conta criada! Faça login para completar seu perfil.');
      mostrarFormulario('login');
    }
  });

  formRecuperar.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(formRecuperar));
    console.log('Recuperar senha para:', dados.email);
  });
});
