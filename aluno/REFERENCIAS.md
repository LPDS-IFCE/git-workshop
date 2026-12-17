# Referências e cola rápida

| Ação | Comando |
|---|---|
| Ver pasta e estado | pwd; git status |
| Ver a branch | git branch --show-current |
| Copiar | git clone --branch main URL |
| Atualizar main | git switch main; git pull --ff-only origin main |
| Criar branch | git switch -c feat/nome |
| Comparar | git diff; git diff --staged |
| Preparar | git add CAMINHO |
| Registrar | git commit -m "mensagem" |
| Histórico | git log --oneline --graph --all |
| Enviar branch | git push -u origin BRANCH |
| Receber sem integrar | git fetch origin |
| Investigar exclusão | git check-ignore -v CAMINHO |
| Despreparar sem perder edição | git restore --staged CAMINHO |
| Durante merge local conflituoso | git merge --abort (se decidir cancelar antes de concluir) |

Substitua os nomes em maiúsculas. Nunca use reset --hard ou push --force como solução automática.

## Leitura
- https://git-scm.com/book/pt-br/v2
- https://git-scm.com/docs
- https://docs.github.com/
- https://code.visualstudio.com/docs
- https://github.com/ahmedgulabkhan/git-for-noobs
- https://blog.crstian.me/en/post/2019-07-17-git-tutorial/
- https://www.freecodecamp.org/portuguese/news/o-guia-do-iniciante-para-o-git-e-o-github/
- https://rafaellaurindo.dev/blog/guia-completo-de-git-para-iniciantes-tudo-o-que-voce-precisa-saber-para-comecar-com-controle-de-versao
