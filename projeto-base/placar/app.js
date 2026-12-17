// Estado: valores que podem mudar enquanto a página está aberta.
let sessoes = 0;
const META = 5;

// Funções: cada uma tem uma responsabilidade.
function adicionarSessao() {
  sessoes = sessoes + 1;
}

function removerSessao() {
  if (sessoes > 0) {
    sessoes = sessoes - 1;
  }
}

function zerarSessoes() {
  sessoes = 0;
}

function mensagemDeProgresso(total) {
  if (total >= META) {
    return "Meta atingida!";
  }
  return "Continue praticando!";
}

// Interface: traduz o estado em informações visíveis na página.
function atualizarTela() {
  document.querySelector("#total").textContent = sessoes;
  document.querySelector("#meta").textContent = META;
  const barra = document.querySelector("#progresso");
  barra.max = META;
  barra.value = sessoes;
  document.querySelector("#mensagem").textContent = mensagemDeProgresso(sessoes);
}

// Eventos: ao clicar, altere o estado e redesenhe a interface.
document.querySelector("#adicionar").addEventListener("click", () => {
  adicionarSessao();
  atualizarTela();
});
document.querySelector("#remover").addEventListener("click", () => {
  removerSessao();
  atualizarTela();
});
document.querySelector("#zerar").addEventListener("click", () => {
  zerarSessoes();
  atualizarTela();
});
atualizarTela();
