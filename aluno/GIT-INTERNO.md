# Git por baixo dos panos
**Objetivo:** compreender o que acontece quando executamos add, commit, switch e push. Não é necessário decorar os comandos de inspeção; vamos investigar juntos.

## 1. O diretório .git
Ao inicializar um repositório comum, Git cria a estrutura interna .git. O código visível permanece fora dela, na área de trabalho. Em outros arranjos (worktree, submódulo), .git pode ser um arquivo que aponta para a estrutura real.
| Estrutura | Função |
|---|---|
| HEAD | Indica a referência atual (normalmente a branch ativa), ou diretamente um commit em detached HEAD. |
| index | Área de preparação: registra caminhos, modos e IDs de objetos selecionados para o próximo commit. |
| objects | Banco de objetos do Git; pode conter objetos avulsos e arquivos pack. |
| refs | Referências para commits, tags e branches remotas conhecidas; podem estar armazenadas em outros formatos. |
| config | Configurações locais, incluindo endereços dos remotos. |
| logs | Histórico local de movimentações de referências (reflog), quando habilitado. |

Analogia: o projeto é uma biblioteca; .git é o arquivo técnico com catálogo, registros e versões. Ele não é uma segunda pasta do projeto para editar manualmente. Não altere nem apague seus arquivos internos.
## 2. Os quatro tipos de objetos
| Objeto | O que contém | Analogia |
|---|---|---|
| Blob | Conteúdo de um arquivo; sem seu nome. | Texto de uma página. |
| Tree | Nomes, modos e IDs de blobs/subtrees. | Sumário que organiza páginas e pastas. |
| Commit | ID da tree raiz, pai(s), autor, committer, datas e mensagem. | Edição catalogada, ligada à edição anterior. |
| Tag anotada | Referência a um objeto, nome, autor da tag, mensagem; pode ser assinada. | Etiqueta com descrição de uma edição. |

Uma tag leve é somente uma referência, não um novo objeto tag.
## 3. Como um hash identifica objetos
Git calcula o ID a partir da representação do objeto: tipo, tamanho, separador NUL e conteúdo. No formato tradicional usa SHA-1 (40 caracteres hexadecimais); repositórios no formato SHA-256 usam 64. O hash permite verificar identidade/integridade do objeto, não é criptografia de segredo nem prova de autoria. Dois blobs com o mesmo conteúdo normalizado no mesmo formato têm o mesmo ID (salvo colisões). O nome do arquivo está na tree, não no blob.
Quando o conteúdo muda, normalmente o identificador muda. O ID de commit também depende de metadados e pais, por isso dois commits com arquivos iguais podem ter IDs diferentes.
## 4. Git armazena snapshots, não apenas listas de alterações
Um commit aponta para uma tree que descreve o estado dos arquivos rastreados. Arquivos inalterados reutilizam os blobs anteriores; Git não precisa duplicar o projeto inteiro fisicamente. Objetos podem ser comprimidos e agrupados em packfiles, incluindo representação delta para economizar espaço. Isso não altera o modelo lógico de snapshots.
git diff compara dois estados. Não significa que o commit é apenas um diff.
## 5. O que cada ação faz
- Salvar no VS Code: altera o arquivo na working tree; não cria commit.
- git add: normalmente grava ou reutiliza o blob correspondente e atualiza a entrada no index; não move HEAD nem publica.
- git commit: constrói/reutiliza trees a partir do index, cria o commit e atualiza a referência atual.
- git switch -c: cria uma referência de branch e a torna ativa; não duplica o projeto inteiro.
- git switch: atualiza HEAD e, conforme necessário, index e arquivos; protege contra certas perdas de alterações locais.
- git merge: integra históricos. Se a referência puder apenas avançar, fast-forward; caso contrário, normalmente combina mudanças desde um ancestral comum e cria commit com dois pais. Conflitos surgem quando não é possível combinar automaticamente.
- git fetch: recebe objetos necessários e atualiza referências de rastreamento remoto, sem integrar na branch atual. git pull obtém e integra (merge ou rebase conforme configuração; --ff-only restringe a avanço direto).
- git push: transmite objetos necessários e solicita a atualização de referências remotas, sujeita a permissões e políticas. Não envia as edições não commitadas. PR/MR é um recurso da plataforma, não um objeto Git.
## 6. Experimento guiado — radiografia de um commit (10 min)
Use o repositório descartável treino-git da Missão 1, depois dos dois primeiros commits. Não faça esta experiência no projeto coletivo. Todos os comandos de inspeção abaixo são de leitura.
```sh
git rev-parse --git-dir
git symbolic-ref HEAD
git rev-parse HEAD
git cat-file -t HEAD
git cat-file -p HEAD
git ls-tree HEAD
git cat-file -p HEAD:README.md
git ls-files --stage README.md
```
Leia uma linha por vez. Esperado: caminho .git; referência refs/heads/main (se estiver na main); ID real do commit; tipo commit; tree, parent, author, committer, mensagem; entrada README.md com tipo blob; conteúdo do arquivo commitado; ID do blob no index. IDs e datas serão diferentes entre máquinas. Em um primeiro commit não existe parent.
**Pergunta:** o que aconteceria se outro arquivo tivesse conteúdo idêntico? Predição: o blob pode ser reutilizado; a tree distinguiria os nomes. A docente demonstra usando o experimento abaixo.
## 7. Experimento adicional — a mesma história, novos ponteiros (15 min)
Em uma pasta nova, chamada internals-lab, inicialize com git init -b main e configure a identidade local se necessário. Crie a.txt com o texto Aprender Git. Copie o arquivo pelo Explorer, mantendo exatamente o mesmo conteúdo, e renomeie a cópia b.txt. Salve ambos.
```sh
git add a.txt b.txt
git ls-files --stage
git commit -m "docs: criar dois arquivos iguais"
git ls-tree HEAD
git rev-parse HEAD
git switch -c feat/experimento
git rev-parse HEAD
```
**Esperado:** os dois nomes apontam para o mesmo ID de blob; a nova branch começa no mesmo commit da main. Altere apenas a.txt, salve, prepare e registre:
```sh
git add a.txt
git commit -m "docs: mudar apenas a"
git ls-tree HEAD
git log --oneline --graph --all
git branch -v
```
**Esperado:** a.txt tem novo ID; b.txt conserva o original; feat/experimento avança e main fica no commit inicial. Compare git cat-file -p HEAD e git cat-file -p main. Aponte o parent do commit atual.
Volte para main com git switch main (confirme antes que status está limpo); confira que a.txt voltou ao conteúdo inicial. Não precisa fazer merge, excluir branch nem manipular .git.
## 8. Investigação bônus — diferenças em três estados
Ainda na main de internals-lab, edite a.txt, salve e execute git add a.txt. Edite novamente e salve.
```sh
git status --short
git diff
git diff --staged
git show HEAD:a.txt
git show :a.txt
```
A saída MM na forma curta indica que o arquivo possui alteração preparada e outra não preparada. git show HEAD:a.txt mostra a versão commitada; git show :a.txt mostra a versão no index; abra o arquivo no editor para ver a versão atual. Não faça commit se quiser apenas observar. O experimento fica na pasta descartável.
## 9. Conclusão
Você não precisa decorar plumbing (comandos de baixo nível); é suficiente saber ler status, diff e log, entender snapshots, objetos e referências. Trabalhe sempre a partir da pasta certa e não edite .git manualmente.
Referências oficiais: https://git-scm.com/book/en/v2/Git-Internals-Git-Objects ; https://git-scm.com/book/en/v2/Git-Internals-Git-References ; https://git-scm.com/book/en/v2/Git-Internals-Packfiles ; https://git-scm.com/docs/git-cat-file ; https://git-scm.com/docs/git-ls-files .
