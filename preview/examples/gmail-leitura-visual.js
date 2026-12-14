const DATA = {
  kicker: "Dev Weekly · 14/dez/2026 · cobre 07–13/dez",
  title: "Agentes de código viram padrão nas equipes",
  subtitle: "Resumo por seção. Os trechos em itálico são a opinião do autor, não fatos.",
  sections: [
    {title: "IA", type: "cards", items: [
      {t: "Pesquisa: 68% das equipes usam agentes no dia a dia", b: "Amostra de 2.400 devs; uso dobrou em 12 meses. Revisão de código é o uso nº 1.", op: "Autor acha que o gargalo virou a revisão humana.", wide: true},
      {t: "Skills viram formato aberto", b: "SKILL.md com frontmatter simples funciona em vários agentes."},
      {t: "Contexto longo fica mais barato", b: "Cache de prompt reduz custo em até 80% em tarefas repetidas."}
    ]},
    {title: "Radar dev", type: "list", items: ["Node 26 entra em LTS.", "Postgres 19 beta com índices vetoriais nativos.", "Novo guia de segurança para servidores MCP."]},
    {title: "Open source", type: "chips", items: ["visual-skills", "tiny-queue", "pg-vector-lite", "edge-cron"]},
    {title: "Mercado · variação da semana", type: "bars", unit: "%", items: [["Índice tech", 3.2], ["Cloud", 1.4], ["Semicondutores", -2.1], ["Cripto", -4.8]], note: "Fechamento de sexta."},
    {title: "Destaque", type: "card", item: {t: "🎧 Podcast da semana", b: "Como montar um time com agentes sem perder qualidade."}}
  ]
};
