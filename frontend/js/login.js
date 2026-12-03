/* ==========================================================
   LOGIN — somente validações e interações do frontend.
   TODO BACKEND: a autenticação de verdade ainda não existe.
   ========================================================== */

const formulario = document.getElementById("formulario-login");
const campoEmail = document.getElementById("email");
const campoSenha = document.getElementById("senha");
const botaoAlternarSenha = document.getElementById("alternar-senha");
const botaoEsqueciSenha = document.getElementById("botao-esqueci-senha");
const areaFeedback = document.getElementById("feedback-login");

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Campos na mesma ordem em que aparecem na página
const campos = [campoEmail, campoSenha];

// Associa o id de cada campo à função que valida esse campo
const regras = {
  "email": obterErroEmail,
  "senha": obterErroSenha
};

// Classe CSS de cada tipo de mensagem geral
// (.form-feedback-erro vem do cadastro.css e .demo-note, do global.css)
const CLASSE_POR_TIPO = {
  erro: "form-feedback-erro",
  info: "demo-note"
};

/* ==========================================================
   REGRAS DE VALIDAÇÃO
   Cada função devolve a mensagem de erro ou "" se estiver correto.
   ========================================================== */
function obterErroEmail() {
  const email = campoEmail.value.trim();
  if (email === "") return "Informe seu e-mail.";
  if (!REGEX_EMAIL.test(email)) return "Digite um e-mail válido, como nome@exemplo.com.";
  return "";
}

function obterErroSenha() {
  if (campoSenha.value === "") return "Informe sua senha.";
  return "";
}

/* ==========================================================
   EXIBIÇÃO DE ERROS
   ========================================================== */
function mostrarErro(campo, mensagem) {
  const idErro = campo.id + "-erro";
  let erro = document.getElementById(idErro);

  if (erro === null) {
    erro = document.createElement("p");
    erro.id = idErro;
    erro.className = "field-error";
    // Usa o .field (e não o pai direto) para a mensagem ficar abaixo
    // do campo de senha, e não dentro da caixa do botão Mostrar
    campo.closest(".field").appendChild(erro);
  }

  erro.textContent = mensagem;
  campo.setAttribute("aria-invalid", "true");
  campo.setAttribute("aria-describedby", idErro);
}

function limparErro(campo) {
  const erro = document.getElementById(campo.id + "-erro");

  if (erro !== null) erro.remove();
  campo.removeAttribute("aria-invalid");
  campo.removeAttribute("aria-describedby");
}

function mostrarFeedback(tipo, texto) {
  areaFeedback.className = "form-feedback " + CLASSE_POR_TIPO[tipo];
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

function tratarEnvio(evento) {
  // Impede o envio padrão do formulário (recarregar a página)
  evento.preventDefault();

  const primeiroInvalido = validarFormulario();

  if (primeiroInvalido !== null) {
    mostrarFeedback("erro", "Corrija os campos destacados para continuar.");
    primeiroInvalido.focus();
    return;
  }

  // TODO BACKEND: aqui entrará o fetch() com e-mail, senha e a opção
  // "lembrar de mim" para a rota de login. Só depois da resposta do
  // servidor será possível dizer que o usuário entrou na conta.
  mostrarFeedback(
    "info",
    "Os dados estão no formato correto, mas o login ainda não está conectado ao " +
    "servidor. Nenhuma conta foi acessada."
  );
}

/* ==========================================================
   MOSTRAR / OCULTAR SENHA E "ESQUECEU SUA SENHA?"
   ========================================================== */
function alternarVisibilidadeSenha() {
  const estavaVisivel = campoSenha.type === "text";

  campoSenha.type = estavaVisivel ? "password" : "text";
  botaoAlternarSenha.textContent = estavaVisivel ? "Mostrar" : "Ocultar";
}

function avisarRecuperacaoIndisponivel() {
  // TODO BACKEND: trocar por um link para a página de recuperação de senha
  mostrarFeedback(
    "info",
    "A recuperação de senha ainda não está disponível: ela depende do servidor."
  );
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
  formulario.addEventListener("submit", tratarEnvio);

  // Qualquer digitação apaga o aviso geral, que pode ficar desatualizado
  formulario.addEventListener("input", limparFeedback);

  // Quando o usuário corrige um campo com erro, a mensagem some
  campos.forEach(function (campo) {
    campo.addEventListener("input", function () {
      revalidarSeTiverErro(campo);
    });
  });

  botaoAlternarSenha.addEventListener("click", alternarVisibilidadeSenha);
  botaoEsqueciSenha.addEventListener("click", avisarRecuperacaoIndisponivel);
}

configurarEventos();
