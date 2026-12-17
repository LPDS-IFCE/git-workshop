# Missão Git — Workshop IFCE / LPDS

**Repositório oficial:** https://github.com/LPDS-IFCE/git-workshop

Aprenderemos controle de versão e colaboração construindo pequenas melhorias no **Guia da Turma**, site estático didático com um **Placar de Estudos** interativo. A referência é o IFCE e o Laboratório de Processamento Digital de Sinais (PDS). Não é um portal institucional.

## Comece aqui

1. Siga a [lista de atividades guiadas](aluno/EXERCICIOS.md) na ordem. Os identificadores M01–M10 são os mesmos da apresentação.
2. Instale Git e VS Code conforme [preparação do ambiente](aluno/AMBIENTE.md).
3. Quando o professor orientar, clone a branch principal:

```bash
git clone --branch main https://github.com/LPDS-IFCE/git-workshop.git
cd git-workshop
git status
```

Abra a pasta inteira no VS Code. Abra `projeto-base/index.html` no navegador; clique no Placar de Estudos, teste os três botões. Não precisa instalar Node.js nem iniciar servidor.

## Arquivos

- `aluno/EXERCICIOS.md`: roteiro sequencial de prática, comandos e checkpoints.
- `aluno/AMBIENTE.md`: instalação e autenticação HTTPS, SSH e múltiplas contas.
- `aluno/REFERENCIAS.md`: comandos e links de aprofundamento.
- `projeto-base/index.html`: página inicial do Guia da Turma.
- `projeto-base/contribuicoes/modelo.html`: modelo para a contribuição individual.
- `projeto-base/placar/index.html`, `app.js`, `placar.css`: estrutura, comportamento e estilo do placar.
- `.gitignore`: regras da equipe para arquivos locais, temporários e credenciais.
- `.github/pull_request_template.md`: modelo de descrição de PR.

## Como contribuímos

Fluxo simplificado inspirado no GitHub Flow: começar da main atualizada → branch própria → editar, salvar, testar → status/diff → add, commit → push → PR → revisão → merge pelo professor → atualizar main. Não envie commits diretamente à main. Este fluxo não é o Git Flow clássico com develop/release/hotfix.

Cada aluno recebe um código único (por exemplo A01). Cada equipe recebe uma tarefa diferente do placar. Não use nomes pessoais, tokens ou senhas no código. A capacidade de escrever no remoto depende de permissão; se não tiver acesso, avise o professor.

A apresentação e o roteiro de condução ficam no material do professor, que pode distribuir os slides separadamente.
