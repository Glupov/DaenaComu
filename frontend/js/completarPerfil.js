import { completarPerfilService } from "../services/LoginService.js";

document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = './login.html';
    return;
  }

  const step1 = document.getElementById('step1');
  const step2 = document.getElementById('step2');
  const stepSucesso = document.getElementById('stepSucesso');

  const progressFill = document.getElementById('progressFill');
  const step2Indicator = document.getElementById('step2Indicator');

  const btnContinuar = document.getElementById('btnContinuar');
  const btnVoltar = document.getElementById('btnVoltar');
  const btnEditarPerfil = document.getElementById('btnEditarPerfil');
  const form = document.getElementById('formPerfil');

  const fotoInput = document.getElementById('fotoInput');
  const avatarPreview = document.getElementById('avatarPreview');
  let fotoBase64 = null;

  fotoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      fotoBase64 = reader.result;
      avatarPreview.innerHTML = `<img src="${fotoBase64}" alt="Avatar" />`;
    };
    reader.readAsDataURL(file);
  });

  function irParaEtapa(etapa) {
    [step1, step2, stepSucesso].forEach(painel => {
      painel.classList.remove('active-step');
    });

    if (etapa === 1) {
      step1.classList.add('active-step');
      progressFill.style.width = '50%';
      step2Indicator.classList.remove('active');
    } else if (etapa === 2) {
      step2.classList.add('active-step');
      progressFill.style.width = '100%';
      step2Indicator.classList.add('active');
    } else if (etapa === 3) {
      stepSucesso.classList.add('active-step');
      progressFill.style.width = '100%';
    }
  }

  btnContinuar.addEventListener('click', () => {
    const nomeSocial = document.getElementById('nomeSocial');
    const nascimento = document.getElementById('nascimento');

    if (!nomeSocial.value.trim()) {
      nomeSocial.reportValidity();
      return;
    }

    if (!nascimento.value) {
      nascimento.reportValidity();
      return;
    }

    irParaEtapa(2);
  });


  btnVoltar.addEventListener('click', () => {
    irParaEtapa(1);
  });

  btnEditarPerfil.addEventListener('click', () => {
    irParaEtapa(1);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(form);

    const payLoad = {
      nomeSocial: formData.get('nomeSocial')?.trim() || null,
      pronomes: formData.get('pronomes')?.trim() || null,
      foto: fotoBase64 || null,
      capaUrl: null,
      bio: formData.get('bio')?.trim() || null,
      nascimento: formData.get('nascimento') || null
    };

    const resposta = await completarPerfilService(payLoad);

    if (resposta.ok) {
      irParaEtapa(3);
    } else {
      alert(resposta.message || 'Erro ao salvar as informações do perfil.');
    }
  });
});
