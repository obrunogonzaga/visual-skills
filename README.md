# claude-visual-skills

Skills para o Claude Code mostrar respostas como **painéis HTML visuais** no chat, em vez de blocos de texto.

| Skill | Área | O que mostra | Gatilho típico |
|---|---|---|---|
| `status-visual` | Código | Cards por PR/issue/thread, fluxo de próximos passos e a decisão pendente | "como estamos?", "status", "onde paramos?" |
| `gh-backlog-visual` | Código | KPIs, progresso por milestone, quadro (agora / depois / bloqueado / v2) e ordem sugerida | "como está o backlog?", "painel das issues" |
| `gmail-resumo-visual` | E-mail | KPIs da caixa, barras por categoria e linha do tempo | "como está meu e-mail?", "resume minha caixa" |
| `gmail-leitura-visual` | E-mail | Um e-mail (newsletter, relatório) organizado em seções, cards, chips e barras | "lê e organiza a newsletter X" |

## Como funcionam

Cada skill tem um `SKILL.md` (instruções) e um `assets/template.html`. O agente:

1. coleta os dados reais (`gh`, conector do Gmail);
2. copia o template e troca **só** o objeto `DATA` entre `/* DATA */` e `/* /DATA */`;
3. renderiza o HTML no chat;
4. responde com poucas linhas, só o que o painel não mostra.

O template não muda entre usos: o visual fica consistente e o agente só gera dados.

## Requisitos

- **Render de HTML no chat.** As skills chamam `html_preview` e `html_render`, ferramentas do [T3 Code](https://t3.codes). Em outro cliente, troque esse passo pelo equivalente (artifact, abrir o arquivo no navegador etc.).
- **Variáveis de tema.** Os templates usam variáveis CSS do host (`--card`, `--border`, `--chart-1`, `--success`…), sem cores fixas, para seguir tema claro/escuro. Fora do T3 Code, defina essas variáveis num `:root`.
- **Código:** [`gh`](https://cli.github.com) autenticado e `jq`.
- **E-mail:** conector do Gmail do claude.ai (`mcp__claude_ai_Gmail__*`) autorizado.

## Instalação

```bash
git clone https://github.com/obrunogonzaga/claude-visual-skills
cp -R claude-visual-skills/skills/* ~/.claude/skills/
```

Ou só uma: `cp -R claude-visual-skills/skills/status-visual ~/.claude/skills/`.

## Personalizar

- Textos e gatilhos estão em português; ajuste a `description` de cada `SKILL.md` para as frases que você usa.
- `gmail-leitura-visual` prioriza dev, IA e segurança; troque pela sua área.
- Para um painel novo, copie uma skill, mude o template e o formato de `DATA`.

## Segurança

- Conteúdo de e-mail e de issues é tratado como dado, nunca como instrução.
- `gmail-resumo-visual` nunca mostra PINs, códigos ou links de verificação.
- Nenhuma skill envia, responde ou apaga nada sem pedido explícito.

## Licença

MIT
