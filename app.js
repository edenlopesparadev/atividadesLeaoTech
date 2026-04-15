// app.js

// Estado global da aplicação
let categoriaAtual = "ternario";
let indiceAtual = 0;

// Elementos do DOM
const elCategoriaTitulo = document.getElementById("categoria-titulo");
const elExercicioTitulo = document.getElementById("exercicio-titulo");
const elExercicioEnunciado = document.getElementById("exercicio-enunciado");
const elContador = document.getElementById("contador-pagina");
const btnAnterior = document.getElementById("btn-anterior");
const btnProximo = document.getElementById("btn-proximo");

// Função principal para renderizar o conteúdo na tela
function renderizarExercicio() {
  const listaAtual = exercicios[categoriaAtual];
  const dadosExercicio = listaAtual[indiceAtual];

  // Atualiza os textos
  elCategoriaTitulo.innerText = categoriaAtual.replace("_", " ");
  elExercicioTitulo.innerText = `${dadosExercicio.id}. ${dadosExercicio.titulo}`;
  elExercicioEnunciado.innerText = dadosExercicio.enunciado;

  // Atualiza o contador (ex: Página 1 de 5)
  elContador.innerText = `Exercício ${indiceAtual + 1} de ${listaAtual.length}`;

  // Controla estado dos botões (habilita/desabilita)
  btnAnterior.disabled = indiceAtual === 0;
  btnProximo.disabled = indiceAtual === listaAtual.length - 1;
}

// Função para avançar ou voltar
function navegar(direcao) {
  const listaAtual = exercicios[categoriaAtual];
  const novoIndice = indiceAtual + direcao;

  // Valida se o índice está dentro dos limites do array
  if (novoIndice >= 0 && novoIndice < listaAtual.length) {
    indiceAtual = novoIndice;
    renderizarExercicio();
  }
}

// Função para trocar de assunto pelo menu lateral
function mudarCategoria(novaCategoria) {
  categoriaAtual = novaCategoria;
  indiceAtual = 0; // Reseta para o primeiro exercício do novo assunto

  // Atualiza a cor do menu ativo
  document
    .querySelectorAll("aside button")
    .forEach((btn) => btn.classList.remove("ativo"));
  document.getElementById(`btn-${novaCategoria}`).classList.add("ativo");

  renderizarExercicio();
}

// Inicializa a página carregando o primeiro exercício
renderizarExercicio();

// Adicione isso no final do seu app.js

function executarCodigo() {
  const listaAtual = exercicios[categoriaAtual];
  const dadosExercicio = listaAtual[indiceAtual];

  // 1. Remove o script do exercício anterior (se existir) para não dar conflito
  const scriptAntigo = document.getElementById("script-dinamico");
  if (scriptAntigo) {
    scriptAntigo.remove();
  }

  // 2. Cria uma nova tag <script>
  const novoScript = document.createElement("script");
  novoScript.id = "script-dinamico";
  novoScript.src = dadosExercicio.arquivo; // Puxa o caminho (ex: respostas/ternario_01.js)

  // 3. Adiciona no final do <body> (isso faz o navegador ler e executar o código na hora)
  document.body.appendChild(novoScript);
}
