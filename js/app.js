const KEY='hl3-ficha';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>(s??'').toString().replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const mod=v=>Math.floor(((v||10)-10)/2),ms=v=>{const m=mod(v);return(m>=0?'+':'')+m;};

function D(){return{
  nome:'',nivel:1,exp:0,especie:'',varianteEsp:'',categoria:'',caminho:'',origem:'',classeHunter:'',portrait:null,
  attrs:{for:10,agi:10,con:10,sab:10,pre:10,esp:10},pericias:{},
  pvCur:0,pvMax:0,pvTmp:0,pArmor:0,pvMetodo:'media',pvExtra:0,
  paCur:0,paGen:0,paTotal:20,paMax:20,paTmp:0,paGT:0,paGTot:0,
  crBase:10,crExtra:0,exaustao:0,
  cdBase:8,cdProf:0,cdAttr:0,
  recursos:[
    {n:'Bom de Improviso',c:3,m:3,on:true},{n:'Corrida Desenfreada',c:3,m:3,on:false},
    {n:'Espírito Marcial',c:1,m:1,on:false},{n:'Homem de Aço',c:1,m:1,on:false},
    {n:'Primeiros Socorros',c:1,m:1,on:false},{n:'Defesa Ofensiva',c:3,m:3,on:false},
    {n:'Retomar Fôlego',c:3,m:3,on:false},{n:'Liberação de Aura',c:1,m:1,on:false},
    {n:'Sortudo',c:3,m:3,on:false},{n:'Poço de Estamina',c:1,m:1,on:false},
    {n:'Superando Limites',c:1,m:1,on:false},{n:'Surto de Aura',c:2,m:2,on:false},{n:'Zona',c:1,m:1,on:false}
  ],
  ptsTreino:0,ptsNen:0,
  titulo:'',sonho:'',caminho2:'',afiliacao:'',fisico:'',altura:'',peso:'',idade:'',
  defeitos:['','',''],tracosEsp:['','',''],talPer:['','','',''],talGer:['','','','','',''],
  armas:[{n:'',b:0,d:'1d6',p:'',t:'',a:''},{n:'',b:0,d:'1d6',p:'',t:'',a:''},{n:'',b:0,d:'1d6',p:'',t:'',a:''}],
  origemEfeito:'',classeCaract:'',dinheiro:'$0',
  inventario:[{n:'',q:1},{n:'',q:1},{n:'',q:1},{n:'',q:1},{n:'',q:1},{n:'',q:1}],
  habBas:['','','','',''],caracts:['','',''],metodos:['','',''],
  tecs:[{nome:'',grau:'',pa:'',dur:'',alc:'',req:'',dano:'',desc:''},{nome:'',grau:'',pa:'',dur:'',alc:'',req:'',dano:'',desc:''}],
  treinoCat:{Aprimorador:0,Emissor:0,Transmutador:0,Conjurador:0,Manipulador:0,Especialista:0},
  domAura:'-',aptDom:'-',profArmas:'-',habInata:'-',dadoVidaExtra:0,
  treinamentos:[{n:'',t:'',ok:false}],
  descricoes:[{titulo:'Backstory',texto:''},{titulo:'Notas',texto:''}],
  pericias_origem:[] // tracks which skills came from origin
};}

let S=D(),TAB='valores';

// ──── AUTO CALC ────
function autoCalc(){
  const nv=S.nivel||1;
  S.cdProf=GAME.profBonus[nv]||2;
  const cat=GAME.categorias.find(c=>c.id===S.categoria);
  if(cat){
    const mc=mod(S.attrs.con);
    if(S.pvMetodo==='media') S.pvMax=cat.pvBase+mc+(nv-1)*(cat.pvMed+mc)+S.pvExtra+S.dadoVidaExtra;
    // CD attr based on category
    const attrMap={Força:'for',Agilidade:'agi',Sabedoria:'sab',Presença:'pre',Espírito:'esp'};
    S.cdAttr=mod(S.attrs[attrMap[cat.attrPrinc]]||10);
  }
}
function skMod(aid,nm){const b=mod(S.attrs[aid]||10),p=S.pericias[nm]||{};let t=b;if(p.p)t+=(GAME.profBonus[S.nivel]||2);if(p.m)t+=(GAME.profBonus[S.nivel]||2);t+=(p.o||0);return t;}
function pct(c,m){return m>0?Math.max(0,Math.min(100,c/m*100)):0;}

// ──── REST ────
function shortRest(){
  const nv=S.nivel||1;const nDice=Math.min(4,GAME.dadosAura(nv));
  let total=0;for(let i=0;i<nDice;i++)total+=Math.floor(Math.random()*4)+1+mod(S.attrs.esp);
  S.paCur=Math.min(S.paTotal,S.paCur+Math.max(0,total));
  S.paGT=0;
  alert(`Descanso Curto: recuperou ${total} PA (${nDice}d4+${mod(S.attrs.esp)} Espírito cada)`);
  R();
}
function longRest(){
  const nv=S.nivel||1;const nDice=GAME.dadosAura(nv);
  let total=0;for(let i=0;i<nDice;i++)total+=Math.floor(Math.random()*4)+1+mod(S.attrs.esp);
  S.paCur=Math.min(S.paTotal,S.paCur+Math.max(0,total));
  S.paGT=0;S.paGTot=0;
  if(S.exaustao>0)S.exaustao--;
  // Reset resources
  S.recursos.forEach(r=>{if(r.on)r.c=r.m;});
  alert(`Descanso Longo: recuperou ${total} PA, -1 exaustão, recursos resetados`);
  R();
}
function novoTurno(){S.paGen=0;S.paGT=0;R();}

// ──── RENDER ────
function R(){
  autoCalc();
  $('#app').innerHTML=`
  <header class="hdr"><div class="hdr-in">
    <div class="logo"><div class="logo-i">⬡</div><div><h1>Hunter Legacy</h1><small>Ficha 3.0 · Feito por Jotape</small></div></div>
    <nav class="nav">${['valores','combate','inventario','descricoes'].map(t=>
      `<button class="nav-b ${TAB===t?'on':''}" data-t="${t}">${{valores:'📊 Valores',combate:'⚔️ Combate',inventario:'🎒 Inventário',descricoes:'📝 Descrições'}[t]}</button>`
    ).join('')}</nav>
    <div class="acts">
      <button class="btn btn-rest" id="bSR" title="Descanso Curto">🌙 Curto</button>
      <button class="btn btn-rest" id="bLR" title="Descanso Longo">☀️ Longo</button>
      <button class="btn btn-g" id="bSv">💾</button>
      <button class="btn" id="bEx">⬇ JSON</button>
      <button class="btn" id="bIm">⬆</button>
      <button class="btn btn-d" id="bRs">Nova</button>
      <input type="file" id="fI" accept=".json" style="display:none">
    </div>
  </div></header>
  <main class="main">${renderTab()}</main>
  <footer class="ftr"><strong>Hunter Legacy 3.0</strong> — Ficha do Jogador · <strong>Feito por Jotape</strong> · discord: jpmotan</footer>`;
  bind();save();
}

function renderTab(){switch(TAB){case 'valores':return tVal();case 'combate':return tCom();case 'inventario':return tInv();case 'descricoes':return tDesc();}}

// ═══════════ VALORES ═══════════
function tVal(){
  const cat=GAME.categorias.find(c=>c.id===S.categoria);
  const esp=GAME.especies.find(e=>e.id===S.especie);
  const ori=GAME.origens.find(o=>o.id===S.origem);
  const prof=GAME.profBonus[S.nivel]||2;
  return `<div class="row"><div class="col-s col">
    ${C('Personagem',`
      <div style="text-align:center">
        <div class="portrait" id="pC">${S.portrait?`<img src="${S.portrait}">`:'<div class="portrait-ph">Clique para<br>adicionar foto</div>'}</div>
        <input type="file" id="pF" accept="image/*" style="display:none">
        ${S.portrait?'<button class="btn btn-d" style="font-size:.65rem;margin-bottom:.5rem" id="pR">Remover</button>':''}
      </div>
      <div class="fg"><label>Nome</label><input class="inp" data-f="nome" value="${esc(S.nome)}"></div>
      <div class="fr"><div class="fg"><label>Nível</label><input class="inp inp-n" type="number" data-f="nivel" value="${S.nivel}" min="1" max="30"></div>
        <div class="fg"><label>Exp</label><input class="inp inp-n" type="number" data-f="exp" value="${S.exp}" min="0"></div>
        <div class="fg"><label>Prof.</label><div class="stat-v gd" style="text-align:center;font-size:1.1rem;line-height:2.2">+${prof}</div></div></div>
      <div class="sep"></div>
      <div class="fg"><label>Espécie</label><select class="inp" data-f="especie"><option value="">Selecionar</option>${GAME.especies.map(e=>`<option value="${e.id}" ${S.especie===e.id?'selected':''}>${e.nome}</option>`).join('')}</select></div>
      ${esp?`<div class="info">PVE: ${esp.pve} · Deslocamento: ${esp.desl}m · Nado: ${esp.nado}m · ${esp.attrBonus}</div>
        <div class="fg"><label>Variante</label><select class="inp" data-f="varianteEsp"><option value="">—</option>${esp.variantes.map(v=>`<option ${S.varianteEsp===v?'selected':''}>${v}</option>`).join('')}</select></div>`:''}
      <div class="fg"><label>Categoria</label><select class="inp" data-f="categoria"><option value="">Selecionar</option>${GAME.categorias.map(c=>`<option value="${c.id}" ${S.categoria===c.id?'selected':''}>${c.icon} ${c.nome}</option>`).join('')}</select></div>
      ${cat?`<div class="info">Dado: ${cat.dadoVida} · PV Base: ${cat.pvBase}+CON · Attr: ${cat.attrPrinc} · Salv: ${cat.salvaguardas.join(', ')}</div>
        <div class="fg"><label>Caminho</label><select class="inp" data-f="caminho"><option value="">—</option>${(GAME.caminhos[S.categoria]||[]).map(c=>`<option ${S.caminho===c?'selected':''}>${c}</option>`).join('')}</select></div>`:''}
      <div class="fg"><label>Origem</label><select class="inp" data-f="origem"><option value="">Selecionar</option>${GAME.origens.map(o=>`<option value="${o.id}" ${S.origem===o.id?'selected':''}>${o.nome}</option>`).join('')}</select></div>
      ${ori?`<div class="info">Salv: ${ori.salv} · AVA: +2 ${ori.ava} · Talento: ${ori.talento}<br>Perícias (escolha 2): ${ori.pericias}</div>`:''}
    `)}
    ${C('Atributos',`<div class="attr-g">${GAME.atributos.map(a=>`
      <div class="attr-i"><span class="attr-l">${a.nome}</span>
        <div class="attr-v"><input type="number" data-at="${a.id}" value="${S.attrs[a.id]}" min="1" max="30"></div>
        <span class="attr-m">${ms(S.attrs[a.id])}</span></div>`).join('')}</div>
    `)}
  </div><div class="col">
    ${C('Pontos de Vida',`
      <div class="bar-g"><div class="bar-h"><span class="bar-t" style="color:var(--hp)">❤️ PV</span><span class="bar-n">${S.pvCur} / ${S.pvMax}</span></div>
        <div class="bar-tr"><div class="bar-f hp" style="width:${pct(S.pvCur,S.pvMax)}%"></div><span class="bar-p">${S.pvCur} / ${S.pvMax}</span></div></div>
      <div class="fr"><div class="fg"><label>Atuais</label><input class="inp inp-n" type="number" data-f="pvCur" value="${S.pvCur}"></div>
        <div class="fg"><label>Máximos</label><input class="inp inp-n" type="number" data-f="pvMax" value="${S.pvMax}"></div>
        <div class="fg"><label>Temporários</label><input class="inp inp-n" type="number" data-f="pvTmp" value="${S.pvTmp}"></div>
        <div class="fg"><label>Armadura</label><input class="inp inp-n" type="number" data-f="pArmor" value="${S.pArmor}"></div></div>
      <div class="fr"><div class="fg"><label>PV Extra (manual)</label><input class="inp inp-n" type="number" data-f="pvExtra" value="${S.pvExtra}"></div>
        <div class="fg"><label>Auto-calcular</label><button class="btn" id="calcHP" style="width:100%">Recalcular PV</button></div></div>
    `)}
    ${C('Pontos de Aura',`
      <div class="bar-g"><div class="bar-h"><span class="bar-t" style="color:var(--aura)">🔵 PA</span><span class="bar-n">${S.paCur} / ${S.paTotal}</span></div>
        <div class="bar-tr"><div class="bar-f au" style="width:${pct(S.paCur,S.paTotal)}%"></div><span class="bar-p">${S.paCur} / ${S.paTotal}</span></div></div>
      <div class="fr"><div class="fg"><label>Atual</label><input class="inp inp-n" type="number" data-f="paCur" value="${S.paCur}"></div>
        <div class="fg"><label>Gerada</label><input class="inp inp-n" type="number" data-f="paGen" value="${S.paGen}"></div>
        <div class="fg"><label>Total</label><input class="inp inp-n" type="number" data-f="paTotal" value="${S.paTotal}"></div>
        <div class="fg"><label>Máxima</label><input class="inp inp-n" type="number" data-f="paMax" value="${S.paMax}"></div></div>
      <div class="fr"><div class="fg"><label>Gasta Turno</label><input class="inp inp-n" type="number" data-f="paGT" value="${S.paGT}"></div>
        <div class="fg"><label>Gasta Total</label><input class="inp inp-n" type="number" data-f="paGTot" value="${S.paGTot}"></div>
        <div class="fg"><label>Temporária</label><input class="inp inp-n" type="number" data-f="paTmp" value="${S.paTmp}"></div>
        <div class="fg"><label>Novo Turno</label><button class="btn btn-rest" id="bNT" style="width:100%;font-size:.7rem">↻ Turno</button></div></div>
    `)}
    ${C('Defesa & Status',`
      <div class="fr"><div class="fg"><label>CR Base</label><input class="inp inp-n" type="number" data-f="crBase" value="${S.crBase}"></div>
        <div class="fg"><label>Extras</label><input class="inp inp-n" type="number" data-f="crExtra" value="${S.crExtra}"></div>
        <div class="fg"><label>CR Total</label><div class="stat-v gd" style="font-size:1.5rem;text-align:center;line-height:1.8">${S.crBase+S.crExtra}</div></div>
        <div class="fg"><label>Exaustão (${S.exaustao}/7)</label><input class="inp inp-n" type="number" data-f="exaustao" value="${S.exaustao}" min="0" max="7"></div></div>
      ${S.exaustao>0?`<div class="info" style="border-color:var(--red);color:var(--red);background:rgba(212,91,91,.08)">${GAME.exaustaoEfeitos[S.exaustao]?.desc||''}</div>`:''}
      <div class="sep"></div>
      <div class="fg"><label>CD das Técnicas</label></div>
      <div class="fr"><div class="fg"><label>Base</label><div class="stat-v" style="text-align:center">${S.cdBase}</div></div>
        <div class="fg"><label>+ Prof</label><div class="stat-v" style="text-align:center">+${S.cdProf}</div></div>
        <div class="fg"><label>+ Attr</label><div class="stat-v" style="text-align:center">${ms(0).charAt(0)==='+'?'':'+'}${S.cdAttr>=0?'+':''}${S.cdAttr}</div></div>
        <div class="fg"><label>= Total</label><div class="stat-v gd" style="font-size:1.3rem;text-align:center">${S.cdBase+S.cdProf+S.cdAttr}</div></div></div>
    `)}
    ${C('Perícias',`
      ${GAME.atributos.filter(a=>a.pericias.length).map(a=>`<div class="sk-s">
        <div class="sk-sh">${a.nome} (${a.abr})</div>
        ${a.pericias.map(p=>{const pr=S.pericias[p]||{};return `<div class="sk-r">
          <input type="checkbox" class="cb" data-sp="${p}" ${pr.p?'checked':''} title="Proficiência">
          <input type="checkbox" class="cb" data-sm="${p}" ${pr.m?'checked':''} title="Maestria">
          <span class="sk-nm">${p}</span>
          <span class="sk-md">${skMod(a.id,p)>=0?'+':''}${skMod(a.id,p)}</span>
        </div>`;}).join('')}</div>`).join('')}
    `)}
    ${C('Recursos',`
      ${S.recursos.map((r,i)=>`<div class="rs-r">
        <input type="checkbox" class="cb" data-ron="${i}" ${r.on?'checked':''}>
        <span class="rs-nm ${r.on?'':'off'}">${r.n}</span>
        <input class="inp inp-xs" type="number" data-rc="${i}" value="${r.c}" min="0">/<input class="inp inp-xs" type="number" data-rm="${i}" value="${r.m}" min="0">
      </div>`).join('')}
      <div class="sep"></div>
      <div class="fr"><div class="fg"><label>Pts. Treinamento</label><input class="inp inp-n" type="number" data-f="ptsTreino" value="${S.ptsTreino}"></div>
        <div class="fg"><label>Pts. Nen</label><input class="inp inp-n" type="number" data-f="ptsNen" value="${S.ptsNen}"></div></div>
    `)}
    ${C('Salvaguardas',`<div class="attr-g">${GAME.atributos.map(a=>{
      const cat2=GAME.categorias.find(c=>c.id===S.categoria);
      const hasSalv=cat2?.salvaguardas.includes(a.nome);
      const val=mod(S.attrs[a.id])+(hasSalv?prof:0);
      return `<div class="attr-i" style="padding:.3rem;${hasSalv?'border-color:var(--gold-bd)':''}"><span class="attr-l">${a.abr} ${hasSalv?'★':''}</span>
        <span class="attr-m" style="${hasSalv?'color:var(--gold2)':''}">${val>=0?'+':''}${val}</span></div>`;
    }).join('')}</div>`)}
  </div></div>`;
}

// ═══════════ COMBATE ═══════════
function tCom(){
  const cat=GAME.categorias.find(c=>c.id===S.categoria);
  return `<div class="row"><div class="col">
    ${C('Classe & Combate',`
      ${cat?`<div class="info">${cat.icon} ${cat.nome} · Dado: ${cat.dadoVida} · Attr: ${cat.attrPrinc}</div>`:''}
      <div class="fr"><div class="fg"><label>Prof. em Armas</label><input class="inp" data-f="profArmas" value="${esc(S.profArmas)}"></div>
        <div class="fg"><label>Hab. Inata</label><input class="inp" data-f="habInata" value="${esc(S.habInata)}"></div></div>
    `)}
    ${C('Habilidades Básicas',S.habBas.map((h,i)=>`<div class="fg"><input class="inp" data-hb="${i}" value="${esc(h)}" placeholder="Habilidade ${i+1}"></div>`).join('')+'<button class="btn" id="aHB">+</button>')}
    ${C('Características',S.caracts.map((c,i)=>`<div class="fg"><textarea class="inp" rows="2" data-car="${i}" placeholder="Característica">${esc(c)}</textarea></div>`).join('')+'<button class="btn" id="aCar">+</button>')}
    ${C('Métodos de Combate',S.metodos.map((m,i)=>`<div class="fg"><input class="inp" data-met="${i}" value="${esc(m)}" placeholder="Método"></div>`).join('')+'<button class="btn" id="aMet">+</button>')}
  </div><div class="col">
    ${CH('Treino de Categoria','',GAME.categorias.map(c=>`<div class="stat"><span class="stat-l" style="color:${c.cor}">${c.icon} ${c.nome}</span><input class="inp inp-xs" type="number" data-tc="${c.id}" value="${S.treinoCat[c.nome]||0}" min="0" max="10"></div>`).join('')+`<div class="fr" style="margin-top:.5rem"><div class="fg"><label>Domínio de Aura</label><input class="inp" data-f="domAura" value="${esc(S.domAura)}"></div><div class="fg"><label>Aptidão (Nv5)</label><input class="inp" data-f="aptDom" value="${esc(S.aptDom)}"></div></div>`)}
    ${CH('Técnicas','<button class="btn" id="aT">+ Técnica</button>',
      S.tecs.map((t,i)=>TC(t,i)).join('')||'<p style="color:var(--dim);font-size:.75rem">Nenhuma técnica.</p>'
    )}
  </div></div>`;
}

// ═══════════ INVENTÁRIO ═══════════
function tInv(){
  return `<div class="row"><div class="col">
    ${C('Aparência & Social',`
      <div class="fr"><div class="fg"><label>Título</label><input class="inp" data-f="titulo" value="${esc(S.titulo)}"></div><div class="fg"><label>Afiliação</label><input class="inp" data-f="afiliacao" value="${esc(S.afiliacao)}"></div></div>
      <div class="fg"><label>Sonho</label><input class="inp" data-f="sonho" value="${esc(S.sonho)}"></div>
      <div class="fg"><label>Caminho pessoal</label><input class="inp" data-f="caminho2" value="${esc(S.caminho2)}"></div>
      <div class="fr"><div class="fg"><label>Físico</label><input class="inp" data-f="fisico" value="${esc(S.fisico)}"></div><div class="fg"><label>Altura</label><input class="inp" data-f="altura" value="${esc(S.altura)}"></div><div class="fg"><label>Peso</label><input class="inp" data-f="peso" value="${esc(S.peso)}"></div><div class="fg"><label>Idade</label><input class="inp" data-f="idade" value="${esc(S.idade)}"></div></div>
    `)}
    ${C('Defeitos',S.defeitos.map((d,i)=>`<div class="fg"><input class="inp" data-def="${i}" value="${esc(d)}" placeholder="Defeito"></div>`).join(''))}
    ${C('Traços de Espécie',S.tracosEsp.map((t,i)=>`<div class="fg"><input class="inp" data-trc="${i}" value="${esc(t)}" placeholder="Traço"></div>`).join(''))}
    ${C('Equipamentos',`<table class="tbl"><thead><tr><th>Nome</th><th>+</th><th>Dano</th><th>Prop.</th><th>Tipo</th><th>Alc.</th></tr></thead><tbody>
      ${S.armas.map((a,i)=>`<tr><td><input class="inp inp-g" data-ar="${i}-n" value="${esc(a.n)}"></td><td><input class="inp inp-xs" type="number" data-ar="${i}-b" value="${a.b}"></td><td><input class="inp inp-g" data-ar="${i}-d" value="${esc(a.d)}" style="width:50px"></td><td><input class="inp inp-g" data-ar="${i}-p" value="${esc(a.p)}"></td><td><input class="inp inp-g" data-ar="${i}-t" value="${esc(a.t)}" style="width:55px"></td><td><input class="inp inp-g" data-ar="${i}-a" value="${esc(a.a)}" style="width:50px"></td></tr>`).join('')}</tbody></table>`)}
    ${C('Origem & Classe Hunter',`
      <div class="fr"><div class="fg"><label>Efeito da Origem</label><textarea class="inp" rows="2" data-f="origemEfeito">${esc(S.origemEfeito)}</textarea></div></div>
      <div class="fg"><label>Classe Hunter</label><select class="inp" data-f="classeHunter"><option value="">—</option>${GAME.classesHunter.map(c=>`<option ${S.classeHunter===c?'selected':''}>${c}</option>`).join('')}</select></div>
      <div class="fg"><label>Características da Classe</label><textarea class="inp" rows="2" data-f="classeCaract">${esc(S.classeCaract)}</textarea></div>
    `)}
  </div><div class="col">
    ${C('Talentos de Perícia / Espécie',S.talPer.map((t,i)=>`<div class="fg"><input class="inp" data-tpe="${i}" value="${esc(t)}" placeholder="Talento"></div>`).join(''))}
    ${CH('Talentos Gerais','<button class="btn" id="aTG">+</button>',S.talGer.map((t,i)=>`<div class="fg"><input class="inp" data-tge="${i}" value="${esc(t)}" placeholder="Talento"></div>`).join(''))}
    ${CH('Inventário','<div class="tag">${esc(S.dinheiro)}</div>',`
      <div class="fg"><label>Dinheiro</label><input class="inp" data-f="dinheiro" value="${esc(S.dinheiro)}"></div>
      ${S.inventario.map((it,i)=>`<div class="inv-r"><input class="inp inp-g" data-iv="${i}-n" value="${esc(it.n)}" placeholder="Item" style="flex:1"><input class="inp inp-xs" type="number" data-iv="${i}-q" value="${it.q}" min="0"><button class="ib del" data-dI="${i}">✕</button></div>`).join('')}
      <button class="btn" id="aInv" style="margin-top:.4rem">+ Item</button>`)}
    ${CH('Treinamentos','<button class="btn" id="aTrn">+</button>',
      S.treinamentos.map((t,i)=>`<div class="rs-r"><input type="checkbox" class="cb" data-trO="${i}" ${t.ok?'checked':''}><input class="inp inp-g" data-trN="${i}" value="${esc(t.n)}" placeholder="Treinamento" style="flex:1"><input class="inp inp-g" data-trT="${i}" value="${esc(t.t)}" placeholder="Tempo" style="width:65px"></div>`).join('')
    )}
  </div></div>`;
}

// ═══════════ DESCRIÇÕES ═══════════
function tDesc(){
  return `<div>${S.descricoes.map((d,i)=>`<div class="C" style="margin-bottom:1rem"><div class="Ch">
    <input class="inp inp-g" data-dTi="${i}" value="${esc(d.titulo)}" style="font-family:var(--fh);font-size:1rem;font-weight:700;color:var(--cream)">
    <button class="ib del" data-dD="${i}">✕</button></div><div class="Cb">
    <textarea class="inp" rows="10" data-dTx="${i}" placeholder="Escreva aqui…">${esc(d.texto)}</textarea>
  </div></div>`).join('')}<button class="btn" id="aDsc">+ Nova Seção</button></div>`;
}

// ──── HELPERS ────
function C(t,b){return `<div class="C"><div class="Ch"><h2>${t}</h2></div><div class="Cb">${b}</div></div>`;}
function CH(t,e,b){return `<div class="C"><div class="Ch"><h2>${t}</h2>${e}</div><div class="Cb">${b}</div></div>`;}
function TC(t,i){return `<div class="tec"><div class="tec-h"><input class="inp inp-g" data-tN="${i}" value="${esc(t.nome)}" placeholder="Nome" style="font-weight:700;font-family:var(--fh);font-size:.88rem;color:var(--cream);flex:1"><button class="ib del" data-dT="${i}">✕</button></div>
  <div class="tec-rw"><input class="inp inp-g" data-tG="${i}" value="${esc(t.grau)}" placeholder="Grau" style="width:50px"><input class="inp inp-g" data-tP="${i}" value="${esc(t.pa)}" placeholder="PA" style="width:50px"><input class="inp inp-g" data-tD="${i}" value="${esc(t.dur)}" placeholder="Duração" style="width:85px"><input class="inp inp-g" data-tA="${i}" value="${esc(t.alc)}" placeholder="Alcance" style="width:85px"><input class="inp inp-g" data-tW="${i}" value="${esc(t.dano)}" placeholder="Dano" style="width:65px"></div>
  <input class="inp inp-g" data-tR="${i}" value="${esc(t.req)}" placeholder="Requisito" style="margin-bottom:.25rem;font-size:.72rem">
  <textarea class="inp inp-g" rows="2" data-tX="${i}" placeholder="Descrição" style="font-size:.72rem">${esc(t.desc)}</textarea></div>`;
}

// ──── BIND ────
function bind(){
  $$('.nav-b').forEach(b=>b.onclick=()=>{TAB=b.dataset.t;R();});
  $('#bSv')?.addEventListener('click',()=>{save();alert('✓ Salvo!');});
  $('#bEx')?.addEventListener('click',expJ);$('#bIm')?.addEventListener('click',()=>$('#fI')?.click());
  $('#fI')?.addEventListener('change',impJ);
  $('#bRs')?.addEventListener('click',()=>{if(confirm('Criar nova ficha?')){S=D();R();}});
  $('#bSR')?.addEventListener('click',shortRest);$('#bLR')?.addEventListener('click',longRest);
  $('#bNT')?.addEventListener('click',novoTurno);
  $('#pC')?.addEventListener('click',()=>$('#pF')?.click());
  $('#pF')?.addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>{S.portrait=ev.target.result;R();};r.readAsDataURL(f);});
  $('#pR')?.addEventListener('click',()=>{S.portrait=null;R();});
  $('#calcHP')?.addEventListener('click',()=>{autoCalc();S.pvCur=S.pvMax;R();});
  // data-f
  $$('[data-f]').forEach(el=>el.addEventListener('change',()=>{const f=el.dataset.f;S[f]=el.type==='number'?+el.value:el.value;if(f==='nivel'||f==='categoria'||f==='especie')R();else save();}));
  // Attrs
  $$('[data-at]').forEach(el=>el.addEventListener('change',()=>{S.attrs[el.dataset.at]=+el.value;R();}));
  // Skills
  $$('[data-sp]').forEach(el=>el.addEventListener('change',()=>{const n=el.dataset.sp;if(!S.pericias[n])S.pericias[n]={};S.pericias[n].p=el.checked;R();}));
  $$('[data-sm]').forEach(el=>el.addEventListener('change',()=>{const n=el.dataset.sm;if(!S.pericias[n])S.pericias[n]={};S.pericias[n].m=el.checked;R();}));
  // Resources
  $$('[data-ron]').forEach(el=>el.addEventListener('change',()=>{S.recursos[el.dataset.ron].on=el.checked;R();}));
  $$('[data-rc]').forEach(el=>el.addEventListener('change',()=>{S.recursos[el.dataset.rc].c=+el.value;save();}));
  $$('[data-rm]').forEach(el=>el.addEventListener('change',()=>{S.recursos[el.dataset.rm].m=+el.value;save();}));
  // Arrays
  bA('hb',S.habBas);bA('car',S.caracts);bA('met',S.metodos);bA('def',S.defeitos);bA('trc',S.tracosEsp);bA('tpe',S.talPer);bA('tge',S.talGer);
  // Armas
  $$('[data-ar]').forEach(el=>el.addEventListener('change',()=>{const[i,f]=el.dataset.ar.split('-');S.armas[i][f]=el.type==='number'?+el.value:el.value;save();}));
  // Inventário
  $$('[data-iv]').forEach(el=>el.addEventListener('change',()=>{const[i,f]=el.dataset.iv.split('-');S.inventario[i][f]=el.type==='number'?+el.value:el.value;save();}));
  $$('[data-dI]').forEach(el=>el.addEventListener('click',()=>{S.inventario.splice(+el.dataset.dI,1);R();}));
  $('#aInv')?.addEventListener('click',()=>{S.inventario.push({n:'',q:1});R();});
  // Treino cat
  $$('[data-tc]').forEach(el=>el.addEventListener('change',()=>{const cat=GAME.categorias.find(c=>c.id===el.dataset.tc);if(cat)S.treinoCat[cat.nome]=+el.value;save();}));
  // Treinamentos
  $$('[data-trN]').forEach(el=>el.addEventListener('change',()=>{S.treinamentos[el.dataset.trN].n=el.value;save();}));
  $$('[data-trT]').forEach(el=>el.addEventListener('change',()=>{S.treinamentos[el.dataset.trT].t=el.value;save();}));
  $$('[data-trO]').forEach(el=>el.addEventListener('change',()=>{S.treinamentos[el.dataset.trO].ok=el.checked;save();}));
  $('#aTrn')?.addEventListener('click',()=>{S.treinamentos.push({n:'',t:'',ok:false});R();});
  // Técnicas
  bT(S.tecs);$('#aT')?.addEventListener('click',()=>{S.tecs.push({nome:'',grau:'',pa:'',dur:'',alc:'',req:'',dano:'',desc:''});R();});
  $$('[data-dT]').forEach(el=>el.addEventListener('click',()=>{S.tecs.splice(+el.dataset.dT,1);R();}));
  // Descrições
  $$('[data-dTi]').forEach(el=>el.addEventListener('change',()=>{S.descricoes[el.dataset.dTi].titulo=el.value;save();}));
  $$('[data-dTx]').forEach(el=>el.addEventListener('change',()=>{S.descricoes[el.dataset.dTx].texto=el.value;save();}));
  $$('[data-dD]').forEach(el=>el.addEventListener('click',()=>{S.descricoes.splice(+el.dataset.dD,1);R();}));
  $('#aDsc')?.addEventListener('click',()=>{S.descricoes.push({titulo:'Nova Seção',texto:''});R();});
  // Add buttons
  $('#aHB')?.addEventListener('click',()=>{S.habBas.push('');R();});
  $('#aCar')?.addEventListener('click',()=>{S.caracts.push('');R();});
  $('#aMet')?.addEventListener('click',()=>{S.metodos.push('');R();});
  $('#aTG')?.addEventListener('click',()=>{S.talGer.push('');R();});
}
function bA(p,a){$$(`[data-${p}]`).forEach(el=>{el.addEventListener('change',()=>{a[el.getAttribute(`data-${p}`)]=el.value;save();});});}
function bT(a){['N','G','P','D','A','W','R','X'].forEach(f=>{$$(`[data-t${f}]`).forEach(el=>{const i=el.getAttribute(`data-t${f}`);const k={N:'nome',G:'grau',P:'pa',D:'dur',A:'alc',W:'dano',R:'req',X:'desc'}[f];el.addEventListener('change',()=>{if(a[i])a[i][k]=el.value;save();});});});}

// ──── PERSIST ────
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function load(){try{const d=localStorage.getItem(KEY);if(d)S={...D(),...JSON.parse(d)};}catch(e){}}
function expJ(){const b=new Blob([JSON.stringify(S,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`${S.nome||'ficha'}.json`;a.click();}
function impJ(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>{try{S={...D(),...JSON.parse(ev.target.result)};R();alert('✓ Carregada!');}catch{alert('JSON inválido');}};r.readAsText(f);}

document.addEventListener('DOMContentLoaded',()=>{load();R();});
