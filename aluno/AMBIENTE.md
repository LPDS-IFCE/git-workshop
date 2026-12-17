# Preparação — M01 e M02

## 1. Escolher editor e terminal
VS Code é um editor de código extensível, diferente do Visual Studio e da linguagem usada. Explorer abre a pasta, Search procura texto, Source Control exibe Git, editor altera o arquivo e Terminal executa comandos. Salvar: Ctrl+S. Terminal > New Terminal. Windows: escolha Git Bash para os comandos do caderno; PowerShell também executa Git, mas sintaxe de shell pode mudar.

## 2. Instalação Windows
- Git: https://git-scm.com/downloads — instalador Git for Windows (inclui Git Bash).
- VS Code: https://code.visualstudio.com/download — User Installer da arquitetura correta. Feche/reabra terminal após instalar.
- Alternativa, PowerShell com winget, quando disponível e autorizado:
```powershell
winget install --id Git.Git -e
winget install --id Microsoft.VisualStudioCode -e
```
- Se Chocolatey já estiver instalado e autorizado: `choco install git vscode`. Chocolatey é um gerenciador de pacotes: https://chocolatey.org/. Não é obrigatório e pode exigir permissões.

## 3. Instalação Linux
No Debian/Ubuntu: `sudo apt update` e `sudo apt install git`. Fedora: `sudo dnf install git`. Use sudo somente quando autorizado. Para VS Code, baixe pacote oficial da arquitetura/distribuição em https://code.visualstudio.com/download. Se baixou .deb, execute na pasta do arquivo (confira o nome) `sudo apt install ./code_*.deb`; se .rpm no Fedora, `sudo dnf install ./code-*.rpm`. Consulte https://code.visualstudio.com/docs/setup/linux para outros sistemas e métodos. Verifique git --version e code --version; code é opcional.

## 4. HTTPS (caminho principal)
Use conta autorizada no GitHub, e-mail verificado e proteção de conta. Confirme convite de colaboração. Clone conforme M02. Clone público pode não pedir login. No primeiro push, o Git Credential Manager (se instalado) pode abrir o navegador; confirme sua conta e autorize. Se indisponível, GitHub CLI (https://cli.github.com/): `gh auth login`, selecione GitHub.com, HTTPS e autenticação Git; `gh auth status`. Se política exigir token, crie com permissões mínimas e expiração e forneça no prompt protegido; senha comum do GitHub não funciona para operações Git por HTTPS. Nunca coloque token em URL/arquivo/comando. Não deixe credenciais pessoais em máquinas de uso coletivo.

## 5. SSH (alternativa; faça antes do clone ou troque a URL depois)
Pública pode ser registrada; privada fica no computador e deve ser protegida. Use Git Bash/Bash/Zsh:
```bash
ssh -V
ls -la ~/.ssh
ssh-keygen -t ed25519 -C "workshop-git"
```
Verifique se já existe chave antes de gerar. Aceite o caminho padrão apenas se livre; caso contrário escolha outro nome, não sobrescreva. Use passphrase. Se usou o caminho padrão:
```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
cat ~/.ssh/id_ed25519.pub
```
No GitHub > Settings > SSH and GPG keys > New SSH key: cole somente a chave pública. Escolha Authentication Key. Teste `ssh -T git@github.com`. Na primeira conexão compare a fingerprint com https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints antes de aceitar. Confira o usuário da mensagem. No M02 escolha `git clone --branch main git@github.com:LPDS-IFCE/git-workshop.git`; se já clonou, não repita: `git remote set-url origin git@github.com:LPDS-IFCE/git-workshop.git`. Em qualquer caso, confirme git remote -v.

## 6. Duas contas no mesmo computador (opcional)
Identidade de autoria não autentica. Em cada clone, use git config --local user.name e user.email, confira git config --show-origin --get user.email. Para organização por pastas, exemplo de ~/.gitconfig:
```ini
[includeIf "gitdir:~/repos/pessoal/"]
    path = ~/.gitconfig-pessoal
[includeIf "gitdir:~/repos/trabalho/"]
    path = ~/.gitconfig-trabalho
```
Cada arquivo incluído contém [user], name e email. Para autenticação SSH, gere pares distintos (nomes diferentes, não sobrescreva), cadastre cada .pub na respectiva conta e configure ~/.ssh/config:
```sshconfig
Host github-pessoal
  HostName github.com
  User git
  IdentityFile ~/.ssh/id_ed25519_pessoal
  IdentitiesOnly yes
Host github-trabalho
  HostName github.com
  User git
  IdentityFile ~/.ssh/id_ed25519_trabalho
  IdentitiesOnly yes
```
Teste ssh -T git@github-pessoal e ssh -T git@github-trabalho. No clone autorizado da conta correspondente, use URL com o alias, por exemplo git@github-trabalho:LPDS-IFCE/git-workshop.git. HTTPS: confira qual conta está ativa no gerenciador de credenciais; mantenha sessões separadas conforme ferramenta e política. Não altere configuração global de outras pessoas.

## 7. Personalização opcional
Oh My Posh (https://ohmyposh.dev/) personaliza prompt em vários shells; Oh My Zsh (https://ohmyz.sh/) configura Zsh, principalmente Linux/macOS; Chocolatey é gerenciador de pacotes Windows. Prompt visual pode mostrar branch, mas Git funciona sem temas. Não instale durante a trilha principal. Consulte instruções oficiais e politique local antes de modificar shell, fontes ou instalar gerenciadores.
