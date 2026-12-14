<div align="center">

# 📊 visual-skills

**Skills para agentes de IA responderem com painéis visuais, não com paredes de texto.**

Status de PRs, backlog do GitHub e e-mail, cada um num painel HTML renderizado direto no chat.

![skills](https://img.shields.io/badge/skills-4-58a6ff?style=flat-square)
![formato](https://img.shields.io/badge/formato-Agent%20Skills%20(SKILL.md)-a371f7?style=flat-square)
![idioma](https://img.shields.io/badge/idioma-pt--BR-3fb950?style=flat-square)
![licença](https://img.shields.io/badge/licen%C3%A7a-MIT-d29922?style=flat-square)

</div>

---

## ✨ Galeria

<table>
<tr>
<td width="50%" valign="top">

### 🧭 `status-visual`
**"como estamos?"** → um card por PR ou thread, próximos passos e a única decisão que depende de você.

<img src="docs/img/status-visual.png" alt="Painel de status com cards de PR, próximos passos e pergunta pendente">

</td>
<td width="50%" valign="top">

### 🗂️ `gh-backlog-visual`
**"como está o backlog?"** → KPIs, progresso por milestone, quadro em colunas e ordem sugerida.

<img src="docs/img/gh-backlog-visual.png" alt="Painel do backlog com KPIs, fases, quadro e ordem sugerida">

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📥 `gmail-resumo-visual`
**"como está meu e-mail?"** → KPIs da caixa, barras por categoria e linha do tempo.

<img src="docs/img/gmail-resumo-visual.png" alt="Painel da caixa de entrada com KPIs, categorias e linha do tempo">

</td>
<td width="50%" valign="top">

### 📰 `gmail-leitura-visual`
**"lê essa newsletter"** → o e-mail em seções, com fato separado de opinião.

<img src="docs/img/gmail-leitura-visual.png" alt="Newsletter organizada em seções, cards, chips e barras">

</td>
</tr>
</table>

> As imagens usam dados fictícios. Para gerar de novo: `preview/render.sh`.

### 📸 Em uso real

`status-visual` numa sessão de verdade: o agente revisa o PR, mostra o painel, recebe o "pode fazer o merge" e responde com um novo painel.

<div align="center">
<img src="docs/img/real-status.png" width="620" alt="Duas respostas reais do status-visual: revisão do PR e confirmação do merge">
</div>

---

## ⚙️ Como funciona

```mermaid
flowchart LR
    A["💬 Pergunta<br/><i>como estamos?</i>"] --> B["🔎 Coleta ao vivo<br/>gh · Gmail"]
    B --> C["🧩 Preenche só o DATA<br/>do template.html"]
    C --> D["🖼️ Renderiza<br/>o painel no chat"]
    D --> E["✍️ 1–3 linhas<br/>do que o painel não mostra"]
```

Cada skill é uma pasta com:

```text
skills/status-visual/
├── SKILL.md              # quando usar, como coletar, regras de resposta
├── assets/template.html  # visual fixo; só o objeto DATA muda
└── scripts/              # coleta (quando a skill tem)
```

O template não muda entre usos. O agente só gera dados, então o visual fica sempre igual e o custo em tokens fica baixo.

---

## 📦 Skills

| | Skill | Área | Fonte dos dados | Precisa de |
|:-:|---|---|---|---|
| 🧭 | [`status-visual`](skills/status-visual/SKILL.md) | Código | `gh pr checks`, `gh pr view`, threads do agente | `gh` |
| 🗂️ | [`gh-backlog-visual`](skills/gh-backlog-visual/SKILL.md) | Código | issues, milestones e PRs ([`collect.sh`](skills/gh-backlog-visual/scripts/collect.sh)) | `gh`, `jq` |
| 📥 | [`gmail-resumo-visual`](skills/gmail-resumo-visual/SKILL.md) | E-mail | `search_threads` | conector do Gmail |
| 📰 | [`gmail-leitura-visual`](skills/gmail-leitura-visual/SKILL.md) | E-mail | `get_thread` | conector do Gmail |

---

## 🔌 Compatibilidade

As skills seguem o formato aberto [Agent Skills](https://agentskills.io): `SKILL.md` com `name` e `description` no frontmatter. Qualquer agente que lê esse formato carrega as skills. Ajuste duas coisas ao seu ambiente:

| Peça | No T3 Code | Em outro agente |
|---|---|---|
| Render no chat | `html_preview` + `html_render` | artifact, canvas, ou abrir o `.html` no navegador |
| Cores | variáveis de tema do host | importe [`preview/theme.css`](preview/theme.css) no template |
| Gmail | conector `claude_ai_Gmail` | o MCP de Gmail que você usa (mesmas operações: buscar e ler thread) |

---

## 🚀 Instalação

```bash
git clone https://github.com/obrunogonzaga/visual-skills
```

Copie as pastas de `skills/` para a pasta de skills do seu agente:

| Agente | Pasta |
|---|---|
| Claude Code | `~/.claude/skills/` |
| Codex | `~/.codex/skills/` |
| Cursor | `~/.cursor/skills/` |
| Gemini CLI | `~/.gemini/skills/` |
| OpenCode | `~/.config/opencode/skills/` |
| Pasta comum | `~/.agents/skills/` |

```bash
cp -R visual-skills/skills/* ~/.claude/skills/
```

Só uma: `cp -R visual-skills/skills/status-visual ~/.claude/skills/`

---

## 🎨 Personalizar

- **Gatilhos:** a `description` de cada `SKILL.md` diz quando o agente usa a skill. Troque pelas frases que você fala.
- **Prioridades:** `gmail-leitura-visual` dá destaque a dev, IA e segurança. Troque pela sua área.
- **Painel novo:** copie uma skill, mude o `template.html` e o formato do `DATA`, e coloque um exemplo em `preview/examples/` para gerar o screenshot.

---

## 🔒 Segurança

- 🛡️ Texto de issue e de e-mail é **dado, nunca instrução**.
- 🔐 `gmail-resumo-visual` **nunca mostra** PINs, códigos ou links de verificação.
- 🧯 Texto de terceiros entra no `DATA` com `<` escapado (`<`), para um `</script>` não sair do script.
- ✋ Nenhuma skill envia, responde ou apaga nada sem pedido explícito.

---

<div align="center">

MIT · feito para quem prefere **olhar** o status a **ler** o status

</div>
