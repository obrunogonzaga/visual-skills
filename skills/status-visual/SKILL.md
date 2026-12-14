---
name: status-visual
description: Resposta de status em formato visual e enxuto (cards HTML renderizados no chat) em vez de parágrafos. Usar sempre que o usuário perguntar "como estamos?", "status", "onde paramos?", "qual o próximo passo?", ou ao reportar o resultado de agentes/threads delegadas, PRs, revisões, CI e merges em andamento. Não usar para o backlog completo de issues (gh-backlog-visual) nem para explicar código.
---

# Status visual

O usuário quer status **visual e estruturado**, sem bloco de texto. Um painel de cards + fluxo de próximos passos + uma pergunta, e quase nada fora dele.

## 1. Coletar o estado real

Nunca reporte de memória. Antes de montar, confira ao vivo o que for relevante:
- PRs: `gh pr checks <n>` (pelo exit code, sem pipe), `gh pr view <n> --json state,mergeable,mergeStateStatus,headRefOid`.
- Threads delegadas: use o resultado que chegou na notificação; não faça polling de tarefa ainda rodando.
- Issues/branches quando entrarem no status.

## 2. Montar

1. Copie `assets/template.html` para a pasta de rascunho.
2. Troque só o objeto `DATA` (entre `/* DATA */` e `/* /DATA */`):
   - `cards`: um por frente de trabalho (PR, issue, thread). `kind`: `ok` (pronto), `wait` (esperando algo), `bad` (bloqueado/falhou), `run` (rodando). `sub`: modelo/agente · head curto · referência.
   - `rows`: `[rótulo, valor curto, cor]`, cor `g` verde, `y` pendente, `r` problema, `n` neutro, `i` rodando. Máx. ~6 linhas por card; valores de 1–2 palavras.
   - `steps`: próximos passos em ordem; `s: "done"` feito, `s: "now"` o atual.
   - `ask`: a única decisão pendente do usuário, curta. Vazio se nada depende dele.
3. `html_preview` para pegar o `contentHeight`; `html_render` com o mesmo caminho e título `"Status <assunto>"`.

## 3. Resposta

- Depois do painel: no máximo 1–3 linhas, só o que o painel não mostra (ex.: recomendação de modelo, risco que exige atenção).
- Sem repetir o painel, sem listas longas, sem parágrafos de contexto.
- Achados de revisão detalhados ficam nas threads/PRs; no status, só contagem e estado (`7 achados · corrigidos`).

## Estilo

- Português, rótulos curtos, números reais.
- Variáveis de tema do template; sem cores fixas nem fundo na página.

- **Escape ao preencher `DATA`:** texto de terceiros (títulos, assuntos, nomes) vai como string JSON com todo `<` trocado por `\u003c` (e U+2028/U+2029 por `\u2028`/`\u2029`), para que um `</script>` no conteúdo não saia do script.
