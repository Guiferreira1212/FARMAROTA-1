/* ==========================================================
   CONSULTA DE MEDICAMENTOS
   Depende de dados.js (que cria MEDICAMENTOS_DEMO), carregado antes.
   ========================================================== */

const formularioBusca = document.getElementById("formulario-busca");
const campoBusca = document.getElementById("busca");
const botaoLimpar = document.getElementById("botao-limpar");
const filtroPrograma = document.getElementById("filtro-programa");
const filtroCategoria = document.getElementById("filtro-categoria");
const listaSugestoes = document.getElementById("sugestoes-medicamentos");
const contagem = document.getElementById("contagem-resultados");
const mensagemEstado = document.getElementById("mensagem-estado");
const mensagemTitulo = document.getElementById("mensagem-titulo");
const mensagemTexto = document.getElementById("mensagem-texto");
const listaResultados = document.getElementById("lista-resultados");

const AVISO_USO =
  "Use medicamentos somente com prescrição e orientação de um profissional de saúde.";
const AVISO_DEMO =
  "Dado demonstrativo: não indica disponibilidade em nenhuma unidade de saúde.";

// Lista completa carregada no início (os filtros trabalham em cima dela)
let medicamentos = [];

/* ==========================================================
   ORIGEM DOS DADOS
   ========================================================== */

// TODO BACKEND: trocar o corpo desta função por uma chamada à API, por exemplo:
//   const resposta = await fetch("/api/medicamentos");
//   if (!resposta.ok) throw new Error("Falha ao buscar medicamentos");
//   return await resposta.json();
// O resto do arquivo não precisa mudar, desde que a API devolva objetos com
// os mesmos campos de dados.js (nome, principioAtivo, categoria, apresentacao,
// programas e descricao).
async function buscarMedicamentos() {
  return MEDICAMENTOS_DEMO;
}

/* ==========================================================
   FUNÇÕES AUXILIARES
   ========================================================== */

// Minúsculas e sem acento: "Hipertensão" e "hipertensao" ficam iguais
function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Cria um elemento com classe e texto. Usamos textContent (e não innerHTML)
// para que o texto vindo dos dados nunca seja interpretado como HTML.
function criarElemento(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

function adicionarDetalhe(lista, rotulo, valor) {
  lista.appendChild(criarElemento("dt", "", rotulo));
  lista.appendChild(criarElemento("dd", "", valor));
}

/* ==========================================================
   CARDS E MENSAGENS
   ========================================================== */
function criarCard(med) {
  const card = criarElemento("li", "card card-accent med-card");

  card.appendChild(criarElemento("h3", "med-card-title", med.nome));

  const selos = criarElemento("ul", "med-badges");
  med.programas.forEach(function (programa) {
    selos.appendChild(criarElemento("li", "med-badge", programa));
  });
  card.appendChild(selos);

  card.appendChild(
    criarElemento("p", "med-card-active", "Princípio ativo: " + med.principioAtivo)
  );

  const detalhes = criarElemento("dl", "med-card-details");
  adicionarDetalhe(detalhes, "Categoria", med.categoria);
  adicionarDetalhe(detalhes, "Apresentação", med.apresentacao);
  card.appendChild(detalhes);

  const maisInformacoes = criarElemento("details", "med-card-more");
  maisInformacoes.appendChild(criarElemento("summary", "", "Mais informações"));
  maisInformacoes.appendChild(criarElemento("p", "", med.descricao));
  maisInformacoes.appendChild(criarElemento("p", "", AVISO_USO));
  card.appendChild(maisInformacoes);

  card.appendChild(criarElemento("p", "med-card-note", AVISO_DEMO));

  return card;
}

function mostrarEstado(titulo, texto) {
  mensagemTitulo.textContent = titulo;
  mensagemTexto.textContent = texto;
  mensagemEstado.hidden = false;
}

function esconderEstado() {
  mensagemEstado.hidden = true;
}

function textoContagem(quantidade) {
  if (quantidade === 1) return "1 medicamento encontrado";
  return quantidade + " medicamentos encontrados";
}

/* ==========================================================
   FILTROS E RESULTADOS
   ========================================================== */
function obterFiltrados() {
  const termo = normalizarTexto(campoBusca.value.trim());
  const programa = filtroPrograma.value;
  const categoria = filtroCategoria.value;

  return medicamentos.filter(function (med) {
    const combinaTexto =
      termo === "" ||
      normalizarTexto(med.nome).includes(termo) ||
      normalizarTexto(med.principioAtivo).includes(termo);
    const combinaPrograma = programa === "" || med.programas.includes(programa);
    const combinaCategoria = categoria === "" || med.categoria === categoria;

    return combinaTexto && combinaPrograma && combinaCategoria;
  });
}

function atualizarResultados() {
  const filtrados = obterFiltrados();

  botaoLimpar.hidden = campoBusca.value === "";
  listaResultados.replaceChildren();
  contagem.textContent = textoContagem(filtrados.length);

  if (filtrados.length === 0) {
    mostrarEstado(
      "Nenhum medicamento encontrado",
      "Confira a grafia do nome ou remova algum filtro para ampliar a busca."
    );
    return;
  }

  esconderEstado();
  filtrados.forEach(function (med) {
    listaResultados.appendChild(criarCard(med));
  });
}

/* ==========================================================
   PREENCHIMENTO DOS CAMPOS (categorias e sugestões)
   ========================================================== */
function preencherCategorias() {
  const categorias = Array.from(new Set(medicamentos.map(function (med) {
    return med.categoria;
  }))).sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });

  categorias.forEach(function (categoria) {
    const opcao = criarElemento("option", "", categoria);
    opcao.value = categoria;
    filtroCategoria.appendChild(opcao);
  });
}

function preencherSugestoes() {
  medicamentos.forEach(function (med) {
    const opcao = document.createElement("option");
    opcao.value = med.nome;
    listaSugestoes.appendChild(opcao);
  });
}

/* ==========================================================
   EVENTOS E INICIALIZAÇÃO
   ========================================================== */
function configurarEventos() {
  // A busca é feita enquanto o usuário digita; o Enter não deve recarregar a página
  formularioBusca.addEventListener("submit", function (evento) {
    evento.preventDefault();
  });

  campoBusca.addEventListener("input", atualizarResultados);
  filtroPrograma.addEventListener("change", atualizarResultados);
  filtroCategoria.addEventListener("change", atualizarResultados);

  botaoLimpar.addEventListener("click", function () {
    campoBusca.value = "";
    atualizarResultados();
    campoBusca.focus();
  });
}

async function iniciar() {
  configurarEventos();
  mostrarEstado("Carregando medicamentos...", "Aguarde um instante.");

  try {
    medicamentos = await buscarMedicamentos();
  } catch (erro) {
    console.error("Erro ao carregar os medicamentos:", erro);
    mostrarEstado(
      "Não foi possível carregar os medicamentos",
      "Atualize a página ou tente novamente em alguns instantes."
    );
    return;
  }

  preencherCategorias();
  preencherSugestoes();
  atualizarResultados();
}

iniciar();
