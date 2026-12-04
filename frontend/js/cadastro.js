const formulario = document.querySelector(".signup-form");
const botaoCadastro = formulario.querySelector(".submit-button");

const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoTelefone = document.getElementById("telefone");
const campoSenha = document.getElementById("senha");
const campoConfirmarSenha = document.getElementById("confirmar-senha");
const campoEstabelecimento = document.getElementById("estabelecimento");
const campoCidade = document.getElementById("cidade");

const dadosEstabelecimento = document.getElementById("dados-estabelecimento");
const opcoesTipoCadastro = document.querySelectorAll('input[name="tipo-cadastro"]');

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TAMANHO_MINIMO_SENHA = 8;
const API_URL = "https://farmarota-api.onrender.com";
// Campos na mesma ordem em que aparecem na página
const campos = [
  campoNome,
  campoEmail,
  campoTelefone,
  campoSenha,
  campoConfirmarSenha,
  campoEstabelecimento,
  campoCidade
];

// Associa o id de cada campo à função que valida esse campo
const regras = {
  "nome": obterErroNome,
  "email": obterErroEmail,
  "telefone": obterErroTelefone,
  "senha": obterErroSenha,
  "confirmar-senha": obterErroConfirmacao,
  "estabelecimento": obterErroEstabelecimento,
  "cidade": obterErroCidade
};

// Área de mensagem geral (sucesso ou erro), criada pelo JavaScript
const areaFeedback = criarAreaFeedback();

/* ==========================================================
   TIPO DE CADASTRO
   ========================================================== */
function representanteSelecionado() {
  const opcaoMarcada = formulario.querySelector('input[name="tipo-cadastro"]:checked');
  return opcaoMarcada !== null && opcaoMarcada.value === "representante";
}

function atualizarTipoCadastro() {
  const ehRepresentante = representanteSelecionado();

  dadosEstabelecimento.hidden = !ehRepresentante;
  campoEstabelecimento.required = ehRepresentante;
  campoCidade.required = ehRepresentante;

  // Se o bloco foi escondido, remove erros que ficaram nele
  if (!ehRepresentante) {
    limparErro(campoEstabelecimento);
    limparErro(campoCidade);
  }
}

/* ==========================================================
   MÁSCARA DE TELEFONE
   ========================================================== */
function formatarTelefone(valor) {
  let digitos = valor.replace(/\D/g, "");

  // Se colaram um número com +55, descarta o código do país
  if (digitos.length > 11 && digitos.startsWith("55")) {
    digitos = digitos.slice(2);
  }
  digitos = digitos.slice(0, 11);

  if (digitos.length === 0) return "";
  if (digitos.length <= 2) return "(" + digitos;
  if (digitos.length <= 6) return "(" + digitos.slice(0, 2) + ") " + digitos.slice(2);
  if (digitos.length <= 10) {
    return "(" + digitos.slice(0, 2) + ") " + digitos.slice(2, 6) + "-" + digitos.slice(6);
  }
  return "(" + digitos.slice(0, 2) + ") " + digitos.slice(2, 7) + "-" + digitos.slice(7);
}

function aplicarMascaraTelefone() {
  campoTelefone.value = formatarTelefone(campoTelefone.value);
}

/* ==========================================================
   REGRAS DE VALIDAÇÃO
   Cada função devolve a mensagem de erro ou "" se estiver correto.
   ========================================================== */
function obterErroNome() {
  if (campoNome.value.trim() === "") return "Informe seu nome completo.";
  return "";
}

function obterErroEmail() {
  const email = campoEmail.value.trim();
  if (email === "") return "Informe seu e-mail.";
  if (!REGEX_EMAIL.test(email)) return "Digite um e-mail válido, como nome@exemplo.com.";
  return "";
}

function obterErroTelefone() {
  // O telefone é opcional: só valida se foi preenchido
  const digitos = campoTelefone.value.replace(/\D/g, "");
  if (digitos === "") return "";
  if (digitos.length < 10) return "Digite o telefone com DDD, como (11) 90000-0000.";
  return "";
}

function obterErroSenha() {
  if (campoSenha.value === "") return "Crie uma senha.";
  if (campoSenha.value.length < TAMANHO_MINIMO_SENHA) {
    return "A senha precisa ter pelo menos " + TAMANHO_MINIMO_SENHA + " caracteres.";
  }
  return "";
}

function obterErroConfirmacao() {
  if (campoConfirmarSenha.value === "") return "Confirme sua senha.";
  if (campoConfirmarSenha.value !== campoSenha.value) return "As senhas não são iguais.";
  return "";
}

function obterErroEstabelecimento() {
  if (!representanteSelecionado()) return "";
  if (campoEstabelecimento.value.trim() === "") {
    return "Informe o nome da farmácia ou unidade de saúde.";
  }
  return "";
}

function obterErroCidade() {
  if (!representanteSelecionado()) return "";
  if (campoCidade.value.trim() === "") return "Informe a cidade.";
  return "";
}

/* ==========================================================
   EXIBIÇÃO DE ERROS
   ========================================================== */
function adicionarDescricao(campo, id) {
  const ids = (campo.getAttribute("aria-describedby") || "").split(" ").filter(Boolean);
  if (!ids.includes(id)) ids.push(id);
  campo.setAttribute("aria-describedby", ids.join(" "));
}

function removerDescricao(campo, id) {
  const ids = (campo.getAttribute("aria-describedby") || "")
    .split(" ")
    .filter(function (item) { return item !== "" && item !== id; });

  if (ids.length > 0) {
    campo.setAttribute("aria-describedby", ids.join(" "));
  } else {
    campo.removeAttribute("aria-describedby");
  }
}

function mostrarErro(campo, mensagem) {
  const idErro = campo.id + "-erro";
  let erro = document.getElementById(idErro);

  if (erro === null) {
    erro = document.createElement("p");
    erro.id = idErro;
    erro.className = "field-error";
    campo.parentElement.appendChild(erro);
  }

  erro.textContent = mensagem;
  campo.setAttribute("aria-invalid", "true");
  adicionarDescricao(campo, idErro);
}

function limparErro(campo) {
  const idErro = campo.id + "-erro";
  const erro = document.getElementById(idErro);

  if (erro !== null) erro.remove();
  campo.removeAttribute("aria-invalid");
  removerDescricao(campo, idErro);
}

function criarAreaFeedback() {
  const area = document.createElement("div");
  area.className = "form-feedback";
  area.setAttribute("role", "status");
  botaoCadastro.parentElement.before(area);
  return area;
}

function mostrarFeedback(tipo, texto) {
  areaFeedback.className = "form-feedback form-feedback-" + tipo;
  areaFeedback.textContent = texto;
}

function limparFeedback() {
  areaFeedback.className = "form-feedback";
  areaFeedback.textContent = "";
}

/* ==========================================================
   VALIDAÇÃO E ENVIO
   ========================================================== */
function validarCampo(campo) {
  const mensagem = regras[campo.id]();

  if (mensagem !== "") {
    mostrarErro(campo, mensagem);
    return false;
  }

  limparErro(campo);
  return true;
}

// Valida todos os campos e devolve o primeiro inválido (ou null)
function validarFormulario() {
  let primeiroInvalido = null;

  campos.forEach(function (campo) {
    const valido = validarCampo(campo);
    if (!valido && primeiroInvalido === null) {
      primeiroInvalido = campo;
    }
  });

  return primeiroInvalido;
}

async function tratarEnvio(evento) {
  evento.preventDefault();

  const primeiroInvalido = validarFormulario();
  if (primeiroInvalido !== null) {
    mostrarFeedback("erro", "Corrija os campos destacados para continuar.");
    primeiroInvalido.focus();
    return;
  }

  const tipo = formulario.querySelector('input[name="tipo-cadastro"]:checked').value;
  const dados = {
    nome: campoNome.value.trim(),
    email: campoEmail.value.trim(),
    telefone: campoTelefone.value.trim() || null,
    senha: campoSenha.value,
    confirmar_senha: campoConfirmarSenha.value,
    tipo_cadastro: tipo,
    estabelecimento: tipo === "representante" ? campoEstabelecimento.value.trim() : null,
    cidade: tipo === "representante" ? campoCidade.value.trim() : null
  };

  botaoCadastro.disabled = true;
  botaoCadastro.textContent = "Enviando...";
  limparFeedback();

  try {
  const resposta = await fetch(`${API_URL}/api/usuarios/cadastro`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(dados)
});
    const resultado = await resposta.json();

    if (!resposta.ok) {
      const mensagem = typeof resultado.detail === "string"
        ? resultado.detail
        : (Array.isArray(resultado.detail)
          ? resultado.detail.map(item => item.msg).join(" ")
          : "Não foi possível realizar o cadastro.");
      throw new Error(mensagem);
    }

    formulario.reset();
    atualizarTipoCadastro();
    mostrarFeedback("sucesso", "Conta criada com sucesso! Bem-vindo(a), " + resultado.nome + ".");
  } catch (erro) {
    mostrarFeedback("erro", erro.message === "Failed to fetch"
      ? "Não foi possível conectar ao servidor. Tente novamente em instantes."
      : erro.message);
  } finally {
    botaoCadastro.disabled = false;
    botaoCadastro.textContent = "Criar conta";
  }

  areaFeedback.scrollIntoView({ block: "center" });
}

/* ==========================================================
   EVENTOS E INICIALIZAÇÃO
   ========================================================== */
function revalidarSeTiverErro(campo) {
  if (campo.hasAttribute("aria-invalid")) {
    validarCampo(campo);
  }
}

function configurarEventos() {
  // Desliga as mensagens padrão do navegador para usar as nossas
  formulario.noValidate = true;

  formulario.addEventListener("submit", tratarEnvio);

  // Qualquer digitação apaga o aviso geral, que pode ficar desatualizado
  formulario.addEventListener("input", limparFeedback);

  campoTelefone.addEventListener("input", aplicarMascaraTelefone);

  // Quando o usuário corrige um campo com erro, a mensagem some
  campos.forEach(function (campo) {
    campo.addEventListener("input", function () {
      revalidarSeTiverErro(campo);
    });
  });

  // Mudar a senha pode corrigir (ou quebrar) a confirmação
  campoSenha.addEventListener("input", function () {
    revalidarSeTiverErro(campoConfirmarSenha);
  });

  opcoesTipoCadastro.forEach(function (opcao) {
    opcao.addEventListener("change", atualizarTipoCadastro);
  });
}

configurarEventos();
atualizarTipoCadastro();