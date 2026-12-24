// Contas e grupo. Usa COURSES, rank, gente, render, esc, avatar… definidos no index.html.
(function(){
  const $ = function(id){ return document.getElementById(id); };
  const C = window.OPT_CFG || {};
  const ESTADOS = { explorar: "Ainda a explorar", quase: "Quase decidido", decidido: "Decidido" };
  const form = $("contaForm"), msg = $("contaMsg"), grupoMsg = $("grupoMsg");
  const diz = function(t, mau){ msg.textContent = t; msg.classList.toggle("mau", !!mau); };

  if(!window.supabase || !/^https:\/\/[^/]+$/.test(C.url || "") || !C.chave){
    form.hidden = true;
    grupoMsg.textContent = "As contas não estão disponíveis agora. O resto do site funciona na mesma.";
    return;
  }
  const sb = window.supabase.createClient(C.url, C.chave, { auth: { persistSession: true, storageKey: "optativas-auth" } });
  let uid = null, admin = false, sujo = false, espera = null, fila = Promise.resolve(), vez = 0;

  function limpa(p){
    return {
      id: String(p.user_id), nome: String(p.nome || "").slice(0, 40), nota: String(p.nota || "").slice(0, 140),
      estado: ESTADOS[p.estado] ? p.estado : "explorar",
      top: (Array.isArray(p.top) ? p.top : []).filter(function(s, i, a){ const c = courseBySigla(s); return c && !c.mandatory && a.indexOf(s) === i; })
    };
  }
  const eu = function(){ return gente.find(function(p){ return p.id === uid; }); };
  function erro(e){
    if(e && (e.code === "PGRST205" || e.code === "42P01")) return "As contas ainda não estão ligadas. Falta correr o supabase/optativas.sql.";
    if(e && e.code === "anonymous_provider_disabled") return "Falta ligar \"Allow anonymous sign-ins\" no Supabase.";
    if(e && e.status === 429) return "Muita gente a criar conta ao mesmo tempo nesta rede. Tenta daqui a uns minutos.";
    return "Não consegui ligar à base de dados. Tenta outra vez.";
  }

  async function le(){
    const n = ++vez;
    const r = await sb.from("optativas").select("user_id,nome,nota,estado,top").order("nome");
    if(n !== vez) return;
    if(r.error){ grupoMsg.textContent = erro(r.error); return; }
    gente = r.data.map(limpa);
    const m = eu(); if(m) m.top = rank.top.slice();
    pinta();
  }

  function pinta(){
    const m = eu();
    $("contaTitulo").textContent = m ? "A tua conta" : "Cria a tua conta";
    $("contaTexto").textContent = m
      ? "As tuas \"Top escolhas\" aparecem no grupo e atualizam sozinhas."
      : "Um clique, sem password. O grupo passa a ver as tuas \"Top escolhas\"; as descartadas ficam só para ti.";
    $("contaBtn").textContent = m ? "Guardar" : "Criar conta";
    $("contaApagar").hidden = !m;
    $("contaChip").innerHTML = m ? avatar(m) + "<span>" + esc(m.nome.split(" ")[0]) + "</span>" : '<i class="ti ti-user-plus" aria-hidden="true"></i><span>Criar conta</span>';
    if(m && !form.contains(document.activeElement)){ $("contaNome").value = m.nome; $("contaNota").value = m.nota; $("contaEstado").value = m.estado; }

    const comum = function(p){ return p.top.filter(function(s){ return rank.top.indexOf(s) !== -1; }).length; };
    const ordem = gente.slice().sort(function(a, b){ return (b.id === uid) - (a.id === uid) || comum(b) - comum(a) || a.nome.localeCompare(b.nome, "pt"); });
    grupoMsg.textContent = gente.length ? "" : "Ainda não há ninguém no grupo. Cria a tua conta e manda o link aos teus amigos.";
    $("genteGrid").innerHTML = ordem.map(function(p){
      const meu = p.id === uid, n = comum(p);
      return '<article class="pessoa' + (meu ? " eu" : "") + '"><div class="pessoa-topo">' + avatar(p) +
        '<div><h3>' + esc(p.nome) + (meu ? " (tu)" : "") + '</h3><p>' + ESTADOS[p.estado] + (!meu && uid && n ? ", " + n + " em comum contigo" : "") + '</p></div>' +
        (admin && !meu ? '<button type="button" class="icon-btn" data-apaga="' + esc(p.id) + '" aria-label="Apagar ' + esc(p.nome) + '"><i class="ti ti-trash" aria-hidden="true"></i></button>' : "") + '</div>' +
        (p.nota ? '<p class="pessoa-nota">' + esc(p.nota) + '</p>' : "") +
        (p.top.length ? '<ol>' + p.top.map(function(s){
          return '<li><button type="button"' + cor(courseBySigla(s)) + (rank.top.indexOf(s) !== -1 ? ' class="comum"' : "") + ' data-ficha="' + s + '"><b>' + s + '</b><span>' + courseBySigla(s).nome + '</span></button></li>';
        }).join("") + '</ol>' : '<p class="pessoa-nota">Ainda sem escolhas.</p>') + '</article>';
    }).join("");

    const conta = {};
    gente.forEach(function(p){ p.top.forEach(function(s){ conta[s] = (conta[s] || 0) + 1; }); });
    const pop = Object.keys(conta).sort(function(a, b){ return conta[b] - conta[a] || a.localeCompare(b); }).slice(0, 6);
    $("popular").hidden = gente.length < 2 || !pop.length;
    $("popularLista").innerHTML = pop.map(function(s){
      const c = courseBySigla(s);
      return '<li><button type="button"' + cor(c) + ' data-ficha="' + s + '"><span class="pop-bar" style="width:' + (conta[s] / gente.length * 100) + '%"></span><b>' + s + '</b><span class="pop-nome">' + c.nome + '</span><b>' + conta[s] + ' de ' + gente.length + '</b></button></li>';
    }).join("");
    render();
  }

  // grava só as Top escolhas, pouco depois da última mudança
  function grava(){
    clearTimeout(espera);
    if(!sujo || !eu()) return;
    sujo = false;
    const top = rank.top.slice();
    fila = fila.then(async function(){
      const r = await sb.from("optativas").update({ top: top, updated_at: new Date().toISOString() }).eq("user_id", uid);
      if(r.error){ sujo = true; diz("As últimas mudanças ainda não chegaram ao grupo. Volto a tentar.", true); }
      else if(msg.classList.contains("mau")) diz("");
    }).catch(function(){ sujo = true; });
  }
  document.addEventListener("rank", function(){
    const m = eu();
    if(!m) return pinta();
    m.top = rank.top.slice(); sujo = true; pinta();
    clearTimeout(espera); espera = setTimeout(grava, 500);
  });
  document.addEventListener("visibilitychange", function(){ grava(); if(!document.hidden) le(); });
  addEventListener("online", function(){ grava(); le(); });

  form.addEventListener("submit", async function(e){
    e.preventDefault();
    const nome = $("contaNome").value.trim().replace(/\s+/g, " ");
    if(!nome){ diz("Escreve o teu nome.", true); $("contaNome").focus(); return; }
    const novo = !eu();
    $("contaBtn").disabled = true; diz(novo ? "A criar a conta…" : "A guardar…");
    try {
      if(!uid){
        const s = await sb.auth.signInAnonymously();
        if(s.error) throw s.error;
        uid = s.data.user.id;
      }
      const r = await sb.from("optativas").upsert({ user_id: uid, nome: nome, nota: $("contaNota").value.trim(), estado: $("contaEstado").value, top: rank.top, updated_at: new Date().toISOString() });
      if(r.error) throw r.error;
      document.activeElement && document.activeElement.blur();
      await le();
      diz(novo ? (rank.top.length ? "Conta criada. O grupo já vê as tuas escolhas." : "Conta criada. Agora marca cadeiras com a estrela.") : "Guardado.");
    } catch(x){ diz(erro(x), true); }
    $("contaBtn").disabled = false;
  });

  $("contaApagar").addEventListener("click", async function(e){
    const b = e.currentTarget;
    if(!b.dataset.sim){ b.dataset.sim = 1; b.textContent = "Apagar mesmo?"; setTimeout(function(){ delete b.dataset.sim; b.textContent = "Apagar conta"; }, 4000); return; }
    clearTimeout(espera); sujo = false;
    await fila;
    const r = await sb.from("optativas").delete().eq("user_id", uid);
    if(r.error) return diz(erro(r.error), true);
    await sb.auth.signOut({ scope: "local" });
    uid = null; admin = false; form.reset();
    await le(); diz("Conta apagada. A tua lista continua neste browser.");
  });

  $("genteGrid").addEventListener("click", async function(e){
    const b = e.target.closest("[data-apaga]");
    if(!b) return;
    if(!b.dataset.sim){ b.dataset.sim = 1; b.textContent = "Apagar?"; return; }
    const r = await sb.from("optativas").delete().eq("user_id", b.dataset.apaga);
    if(r.error) diz(erro(r.error), true);
    le();
  });

  (async function(){
    try {
      const s = (await sb.auth.getSession()).data.session;
      if(s && !uid) uid = s.user.id;
      await le();
      if(uid){ const a = await sb.rpc("optativas_admin"); if(a.data === true){ admin = true; pinta(); } }
    } catch(x){ grupoMsg.textContent = erro(x); }
    let t;
    sb.channel("optativas").on("postgres_changes", { event: "*", schema: "public", table: "optativas" }, function(){ clearTimeout(t); t = setTimeout(le, 300); }).subscribe();
  })();
})();
