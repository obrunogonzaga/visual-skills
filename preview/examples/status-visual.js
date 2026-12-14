const DATA = {
  cards: [
    {kind:"ok", title:"PR #212 · login com passkey", sub:"opus · head 4f1c2a9 · issue #198",
     rows:[["CI node 22 / 24","verde","g"],["Revisão","2 achados · corrigidos","g"],["Mergeable","sim","g"]]},
    {kind:"run", title:"PR #215 · fila de e-mails", sub:"sonnet · head 9b07e3d · issue #201",
     rows:[["CI","rodando","i"],["Testes novos","14","n"],["Revisão","pendente","y"]]},
    {kind:"bad", title:"PR #217 · migração do banco", sub:"codex · head c2d55e0 · issue #205",
     rows:[["CI e2e","falhou","r"],["Conflito","schema.sql","r"],["Revisão","bloqueada","y"]]}
  ],
  steps: [{t:"merge #212", s:"done"},{t:"corrigir e2e #217", s:"now"},{t:"revisar #215"},{t:"merge #215 e #217"}],
  ask: "Rebase do #217 em cima do #212 ou espero o merge do #215 primeiro?"
};
