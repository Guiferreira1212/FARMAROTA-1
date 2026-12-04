/* ==========================================================
LOGIN — validações e autenticação com a API FarmaRota.
========================================================== */

const formulario = document.getElementById("formulario-login");
const campoEmail = document.getElementById("email");
const campoSenha = document.getElementById("senha");
const botaoAlternarSenha = document.getElementById("alternar-senha");
const botaoEsqueciSenha = document.getElementById("botao-esqueci-senha");
const areaFeedback = document.getElementById("feedback-login");

const API_URL = "https://farmarota-api.onrender.com";

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const campos = [campoEmail, campoSenha];

const regras = {
"email": obterErroEmail,
"senha": obterErroSenha
};

const CLASSE_POR_TIPO = {
erro: "form-feedback-erro",
info: "demo-note"
};

/* ==========================================================
REGRAS DE VALIDAÇÃO
========================================================== */

function obterErroEmail() {
const email = campoEmail.value.trim();

if (email === "") return "Informe seu e-mail.";
if (!REGEX_EMAIL.test(email)) {
return "Digite um e-mail válido, como nome@exemplo.com.";
}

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

const botaoEntrar = formulario.querySelector(
'button[type="submit"]'
);

botaoEntrar.disabled = true;
botaoEntrar.textContent = "Entrando...";

try {
const resposta = await fetch(`${API_URL}/api/auth/login`, {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({
email: campoEmail.value.trim(),
senha: campoSenha.value
})
});

const dados = await resposta.json();

if (!resposta.ok) {
  throw new Error(dados.detail || "Não foi possível entrar.");
}

sessionStorage.setItem("access_token", dados.access_token);
sessionStorage.setItem("usuario", JSON.stringify(dados.usuario));

mostrarFeedback("info", "Login realizado com sucesso!");

window.location.href = "index.html";

} catch (erro) {
mostrarFeedback(
"erro",
erro.message === "Failed to fetch"
? "Não foi possível conectar ao servidor."
: erro.message
);

} finally {
botaoEntrar.disabled = false;
botaoEntrar.textContent = "Entrar";
}
}

/* ==========================================================
MOSTRAR / OCULTAR SENHA E RECUPERAÇÃO
========================================================== */

function alternarVisibilidadeSenha() {
const estavaVisivel = campoSenha.type === "text";

campoSenha.type = estavaVisivel ? "password" : "text";
botaoAlternarSenha.textContent = estavaVisivel ? "Mostrar" : "Ocultar";
}

function avisarRecuperacaoIndisponivel() {
mostrarFeedback(
"info",
"A recuperação de senha ainda não está disponível."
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

formulario.addEventListener("input", limparFeedback);

campos.forEach(function (campo) {
campo.addEventListener("input", function () {
revalidarSeTiverErro(campo);
});
});

botaoAlternarSenha.addEventListener("click", alternarVisibilidadeSenha);
botaoEsqueciSenha.addEventListener("click", avisarRecuperacaoIndisponivel);
}

configurarEventos();