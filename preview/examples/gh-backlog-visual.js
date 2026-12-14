const DATA = {
  kpis: [["24","issues abertas"],["12","prontas p/ fazer"],["4","bloqueadas"],["3","PRs abertos"]],
  phases: [
    {name:"Fases 1 → 2 (4 fases)", closed:true, done:41, total:41},
    {name:"3.0 Autenticação", done:6, open:4, blocked:1, later:0, total:11},
    {name:"3.1 Pagamentos", done:1, open:5, blocked:3, later:1, total:10},
    {name:"4.0 App mobile", done:0, open:3, blocked:0, later:7, total:10}
  ],
  legend: {blocked:"bloqueada (externo)", later:"futuro / v2"},
  columns: [
    {kind:"now", title:"Fazer agora", items:[
      {n:"#231", t:"sessão expira sem aviso", tag:"bug", tagKind:"bug"},
      {n:"#198", t:"login com passkey", tag:"3.0", tagKind:"phase"},
      {n:"#203", t:"rate limit no /auth", tag:"3.0", tagKind:"phase"}]},
    {kind:"next", title:"Depois", items:[
      {n:"#207", t:"checkout com Pix", tag:"3.1", tagKind:"phase"},
      {n:"#209", t:"recibo por e-mail", tag:"3.1", tagKind:"phase"}]},
    {kind:"blocked", title:"Bloqueado", items:[
      {n:"#205", t:"contrato do gateway", tag:"destrava tudo", tagKind:"alert"},
      {n:"#211", t:"webhook de estorno", tag:"3.1", tagKind:"phase"}]},
    {kind:"later", title:"v2 / controle", items:[
      {n:"#150", t:"Plano: pagamentos", tag:"tracker"},
      {n:"#240", t:"modo offline", tag:"v2"}]}
  ],
  order: [
    {ref:"#231", text:"sessão expira sem aviso", why:"bug em produção"},
    {ref:"#198", text:"login com passkey", why:"PR #212 já aprovado"},
    {ref:"#203", text:"rate limit no /auth", why:"fecha a fase 3.0"},
    {ref:"#207", text:"checkout com Pix", why:"não depende do gateway"},
    {ref:"#209", text:"recibo por e-mail", why:"usa a fila do #215"}
  ],
  note: "Cobrar o contrato do gateway (#205): destrava 3 issues da fase 3.1."
};
