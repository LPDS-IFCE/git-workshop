# Lista de exercícios guiados — Missão Git

Siga as missões em ordem. **Não pule um checkpoint.** Os comandos usam Git Bash (Windows) ou Bash/Zsh (Linux). Execute uma linha por vez; não digite o símbolo do prompt. Na aula, A01 é um exemplo: substitua pelo código único recebido quando aparecer em nome de branch ou arquivo. A turma usa o mesmo repositório, mas branches diferentes.

## M01 — Preparar o ambiente
Abra [AMBIENTE.md](AMBIENTE.md). Instale Git e VS Code ou confirme que já estão instalados. Abra o terminal integrado e verifique:
```bash
git --version
code --version
pwd
ls
```
Se code não estiver no PATH, abra pela interface. **Checkpoint:** sabe explicar editor, terminal, shell e Git; Git funciona no terminal.

## M02 — Clonar e configurar
Na pasta onde guarda seus projetos (fora de outro repositório):
```bash
git clone --branch main https://github.com/LPDS-IFCE/git-workshop.git
cd git-workshop
git status
git remote -v
git branch --show-current
```
Se usar SSH, configure e teste como em AMBIENTE.md e use a URL SSH em vez de HTTPS: `git@github.com:LPDS-IFCE/git-workshop.git`. Não clone duas vezes. Em máquina compartilhada, configure identidade somente aqui:
```bash
git config --local user.name "Seu nome autorizado"
git config --local user.email "SEU_EMAIL_DE_COMMIT"
git config --get user.name
git config --get user.email
```
Abra a pasta git-workshop no VS Code; abra projeto-base/index.html no navegador, depois o placar. Clique +1, −1, Zerar; recarregue. **Checkpoint:** branch main, origin correto, aplicação funciona.

## M03 — Criar a branch individual
Da raiz do clone:
```bash
git switch main
git pull --ff-only origin main
git switch -c feat/dica-a01
git branch --show-current
```
Troque a01 pelo seu código. **Checkpoint:** a branch mostrada é a sua, não main; status limpo.

## M04 — Editar seu primeiro código HTML
No Explorer do VS Code, copie `projeto-base/contribuicoes/modelo.html` para `projeto-base/contribuicoes/dica-a01.html` (troque a01 pelo código). Não modifique o modelo. Abra a cópia e substitua **somente**:
- No título do navegador, `Confira sua pasta | Guia da Turma` por `Dica A01 | Guia da Turma`.
- No h1, `Confira sua pasta` por `Minha primeira dica Git`.
- No parágrafo dentro de article, a frase atual por `Antes do commit, confira o diff para saber o que mudou.`

Salve (Ctrl+S). Abra a cópia HTML diretamente no navegador e teste o link Voltar. **Checkpoint:** título da aba, h1 e texto novos; o modelo permanece original.

## M05 — Conferir e registrar o primeiro commit
```bash
git status --short
git add projeto-base/contribuicoes/dica-a01.html
git diff --staged
git commit -m "docs: adicionar dica A01"
git log --oneline -3
git status
```
Antes de add, o novo arquivo aparece com ??; git diff comum não mostra conteúdo de arquivo novo. Depois de add, veja o conteúdo preparado. **Checkpoint:** commit próprio aparece no log, working tree limpa. Edite novamente apenas sua dica: troque “Antes do commit” por “Antes de cada commit”. Salve e confira:
```bash
git diff
git add projeto-base/contribuicoes/dica-a01.html
git diff --staged
git commit -m "docs: esclarecer dica A01"
```
Agora tem dois commits que contam a evolução do arquivo. Não faça push ainda.

## M06 — Experimentar .gitignore e cache
Na raiz do clone, leia .gitignore. No Explorer crie um arquivo `projeto-base/.env` com o conteúdo fictício `EXEMPLO=sem-segredo` e uma pasta `projeto-base/.cache/` com arquivo `rascunho.txt`. Se já existirem, não sobrescreva: use uma pasta descartável autorizada.
```bash
git status --short
git status --short --ignored
git check-ignore -v projeto-base/.env
git check-ignore -v projeto-base/.cache/rascunho.txt
```
**Checkpoint:** arquivos aparecem como !! quando solicitado, mas não como pendências normais. Não adicione esses arquivos. Apague apenas os arquivos fictícios que criou através do Explorer. Cache guarda dados reutilizáveis; index/staging é seleção do próximo commit. Um arquivo rastreado não é removido do histórico por .gitignore.

## M07 — Enviar a branch e abrir PR
```bash
git status
git push -u origin feat/dica-a01
```
Use seu código de aluno. Autentique no navegador se solicitado (ver AMBIENTE). No GitHub: Pull requests → New pull request → base main, compare sua branch. Preencha o modelo, revise Files changed, crie PR. Um colega revisa e testa a página individual. Se pedir alteração, edite, teste, add, commit, git push. **Checkpoint:** PR aberto com seus dois commits, sem alterações de terceiros.

## M08 — Merge e atualização
O professor integra PRs aprovados um por vez e, se necessário, adiciona os links das páginas no índice do Guia. Depois de seu PR integrado:
```bash
git switch main
git pull --ff-only origin main
git status
git log --oneline --graph --all -12
```
Abra novamente sua página no navegador. **Checkpoint:** main contém a contribuição integrada, a cópia local está limpa. Se ainda não integrou, espere ou siga a orientação do professor.

## M09 — Missão de equipe: evoluir o Placar
Uma equipe por tarefa (A/B/C/D), nunca várias equipes fazendo a mesma alteração. Antes de começar, use main atualizada e crie uma branch da tarefa. Abra projeto-base/placar/index.html pela página inicial. Leia app.js: let sessoes = estado; const META = meta; funções = ações; if = decisão; addEventListener = clique; atualizarTela = exibição. Não altere outros trechos.

### A — Mensagem inicial | feat/placar-mensagem
Arquivo: projeto-base/placar/app.js. Dentro de mensagemDeProgresso(total), ANTES do if existente, acrescente:
```js
if (total === 0) {
  return "Pronto para a primeira sessão?";
}
```
Teste: recarregue, veja a nova frase; clique +1, veja o incentivo; 5 sessões mostram a meta atingida.

### B — Limite do contador | feat/placar-limite
Arquivo: projeto-base/placar/app.js. Substitua a função adicionarSessao inteira por:
```js
function adicionarSessao() {
  if (sessoes < META) {
    sessoes = sessoes + 1;
  }
}
```
Teste: clique seis vezes; total para em 5. Remover volta a 4.

### C — Confirmação de reset | feat/placar-reset
Arquivo: projeto-base/placar/app.js. Substitua a função zerarSessoes inteira por:
```js
function zerarSessoes() {
  if (window.confirm("Deseja zerar o placar?")) {
    sessoes = 0;
  }
}
```
Teste: adicione duas sessões; clique Zerar; cancelar mantém 2, confirmar volta a 0.

### D — Realce visual | feat/placar-visual
Arquivo: projeto-base/placar/placar.css. Acrescente ao final:
```css
.acoes button:hover {
  background: #0f766e;
}
```
Teste: mouse sobre cada botão muda o fundo, texto continua legível; Tab exibe foco.

### Ciclo da equipe
Exemplo B, substitua a branch pelo nome de sua tarefa:
```bash
git switch main
git pull --ff-only origin main
git switch -c feat/placar-limite
```
Edite a função designada e teste. Depois:
```bash
git status
git diff
git add projeto-base/placar/app.js
git diff --staged
git commit -m "feat: limitar contador à meta"
git push -u origin feat/placar-limite
```
A/C adaptam mensagem e branch; D adiciona placar.css. Abra PR, revisão cruzada, professor integra e turma atualiza main (M07–M08). **Checkpoint:** todos os comportamentos aceitos continuam funcionando. Se houver conflito, pare e peça ajuda.

## M10 — Conflito controlado (fora do clone)
Faça em uma pasta descartável, **fora** de git-workshop. Confira que os arquivos fictícios de M06 foram apagados e que não há segredos na pasta. Copie toda a pasta projeto-base para conflito-placar (inclua style.css, placar e index.html). Abra conflito-placar como pasta no VS Code. Confirme pwd e ls; nela existe placar/app.js. Não existe uma pasta .git copiada. Inicialize:
```bash
git init -b main
git config --local user.name "Treino"
git config --local user.email "treino@example.com"
git add .
git commit -m "chore: preparar simulacao"
git switch -c equipe-a
```
Em placar/app.js altere a linha const META (normalmente 5) para 3. Salve.
```bash
git add placar/app.js
git commit -m "feat: meta tres"
git switch main
git switch -c equipe-b
```
Mude a mesma linha original para 8. Salve.
```bash
git add placar/app.js
git commit -m "feat: meta oito"
git switch main
git merge equipe-a
git merge equipe-b
git status
```
O segundo merge deve conflitar. Abra placar/app.js, leia HEAD, ======= e equipe-b. Substitua o bloco inteiro por uma linha: const META = 6; salve e teste placar/index.html (meta exibida 6).
```bash
git add placar/app.js
git diff --staged
git commit -m "merge: definir meta seis"
git status
git log --oneline --graph --all
```
**Checkpoint:** nenhum marcador de conflito, histórico integrado, status limpo. Nunca faça push deste laboratório. Se desistir antes de concluir, git merge --abort (com árvore inicialmente limpa).
