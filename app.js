// ---------- CONFIGURAÇÃO ----------
const WHATSAPP = "258877426004";
const GOOGLE_CLIENT_ID = "";        // cole aqui o ID de cliente do Google (termina em .apps.googleusercontent.com)
const VENDEDORES = [];              // emails Google que entram como vendedor, ex.: ["maria@gmail.com"]
const SENHA_VENDEDOR = "mavy2026";  // código do vendedor. Troque por um código seu

const CATS = {bolos:"Bolos", sobremesas:"Sobremesas", buques:"Buquês", doces:"Doces", salgados:"Salgados"};

const BASE = {bolos:900, sobremesas:450, buques:1300, doces:500, salgados:600}; // preço de exemplo por categoria
const ICONE = {bolos:"Bolos", sobremesas:"Sobremesas", buques:"Buquês", doces:"Doces", salgados:"Salgados"}; // texto mostrado se a foto não carregar
// [número da foto, categoria, nome, preço (opcional), preço antigo (opcional)]
// A foto 13 corresponde a img/IMG-20261215-WA0013. Mude nomes e preços à vontade.
const LISTA = [
 [13,"bolos","Bolo de chocolate com morangos"],[14,"bolos","Vintage Cake"],
 [15,"doces","Caixa de donuts"],[16,"sobremesas","Bandeja de pequeno-almoço"],
 [17,"bolos","Bolo de graduação"],[18,"sobremesas","Pudim de leite"],
 [19,"bolos","Vintage Cake"],[20,"sobremesas","Bandeja de pequeno-almoço (caixa)"],
 [21,"bolos","Bolo de borboletas roxas"],[22,"bolos","Bolo de noivado"],
 [23,"bolos","Bolo alto azul"],[24,"bolos","Bolo de aniversário branco"],
 [25,"buques","Buquê rosa de rosas naturais"],[26,"bolos","Bolo rosa decorado"],
 [27,"bolos","Bolo azul de aniversário"],[28,"salgados","Almofadinhas picantes"],
 [29,"buques","Buquê de guloseimas"],[30,"buques","Buquê branco de rosas naturais"],
 [31,"salgados","Pizza caseira"],[32,"buques","Buquê de rosas amarelas e vermelhas"],
 [33,"buques","Buquê de flores amarelas"],[34,"buques","Buquê preto com flores amarelas"],
 [35,"bolos","Bolo do Barcelona"],[36,"bolos","Bolo de chocolate"],
 [37,"bolos","Bolo mil folhas"],[38,"buques","Buquê de chocolates"],
 [39,"buques","Buquê preto de rosas naturais"],[40,"buques","Buquê de rosas naturais"],
 [41,"bolos","Bolo alto rosa e preto"],[42,"bolos","Bolo de chocolate caseiro"],
 [43,"bolos","Bolo de chocolate com coco"],[44,"buques","Buquê branco e preto"],
 [45,"bolos","Bolo de baunilha com caramelo"],[46,"bolos","Bolo branco com corações"],
 [47,"bolos","Bolo rosa de aniversário"],[48,"bolos","Bolo verde personalizado"],
 [49,"bolos","Bolo laranja decorado"],[50,"buques","Buquê branco de rosas"],
 [51,"buques","Buquê preto elegante"],[52,"salgados","Folhados de salsicha"],
 [53,"bolos","Bolo branco com rosa"],[54,"doces","Bolachinhas douradas"],
 [55,"bolos","Bolo de futebol azul e grená"],[56,"bolos","Bolo de aniversário vermelho"],
 [57,"bolos","Bolo de chocolate em anel"],[58,"buques","Buquê de rosas e flores amarelas"],
 [59,"bolos","Bolo azul-marinho com rosa"],[60,"bolos","Bentley Cake"],
 [61,"bolos","Bolo rosa alto"],[62,"buques","Buquê amarelo e preto"],
 [63,"bolos","Bolo red velvet"],[64,"bolos","Box Bentley Cake"],
 [65,"buques","Buquê rosa com rosas"],[66,"salgados","Enroladinhos de salsicha"],
 [67,"bolos","Bolo do Real Madrid"],[68,"salgados","Salgados folhados"],
 [69,"buques","Buquê preto de rosas"],[70,"salgados","Pastéis caseiros"],
 [71,"buques","Buquê de rosas com papel preto"]
];
// Fotos novas: IMG-20261218-WA00xx (25 = IMG-20261218-WA0025). As fotos 0 e 1 são o menu e não entram aqui.
const LISTA2 = [
 [25,"doces","Caixa de doces"],[26,"bolos","Bolo de aniversário vermelho"],
 [27,"doces","Caixa de presente com laço rosa"],[28,"buques","Buquê grande de rosas naturais"],
 [29,"bolos","Bolo de chocolate em anel"],[30,"buques","Buquê de flores roxas"],
 [31,"bolos","Bolo rosa em anel"],[32,"salgados","Pastéis de meia-lua"],
 [33,"doces","Doce caseiro dourado"],[34,"bolos","Box Bentley Cake"],
 [35,"doces","Caixa de donuts"],[36,"salgados","Pizza caseira"],
 [37,"doces","Folhados com chocolate"],[38,"bolos","Bolo azul decorado"],
 [39,"doces","Doces de chocolate"],[40,"buques","Buquê branco de flores"],
 [41,"buques","Buquê de flores azuis"],[42,"salgados","Folhados dourados"],
 [43,"sobremesas","Sobremesa de maracujá"],[44,"salgados","Salgados dourados"],
 [45,"salgados","Salgados variados"],[46,"buques","Buquê rosa de flores mistas"],
 [47,"buques","Rosas naturais"],[48,"salgados","Pizza de azeitonas"],
 [49,"buques","Buquê rosa de guloseimas"],[50,"bolos","Bolo azul redondo"],
 [51,"bolos","Bolo temático de super-herói"],[52,"bolos","Bolo laranja em anel"],
 [53,"doces","Brownies"],[54,"buques","Buquê de borboletas azuis"],
 [55,"buques","Buquê azul com borboletas"]
];
const BASEPROD = LISTA.map(([n,cat,nome,preco,antes]) => ({n,d:"20261215",cat,nome,preco,antes}))
  .concat(LISTA2.map(([n,cat,nome,preco,antes]) => ({n,d:"20261218",cat,nome,preco,antes})))
  .map((p,id) => ({...p, id, preco:p.preco||BASE[p.cat], icone:ICONE[p.cat]}));
let PRODUTOS = BASEPROD;
const porN = n => PRODUTOS.find(p => p.n===n && p.d==="20261215");
const $ = s => document.querySelector(s);
const ler = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
const lerObj = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let extras = ler("mavy_extra");      // produtos adicionados pelo vendedor
let sessao = lerObj("mavy_sessao");  // {nome, email, papel}
const sincronizar = () => { PRODUTOS = extras.slice().reverse().concat(BASEPROD); };
sincronizar();
const achar = id => PRODUTOS.find(p => p.id === id);
const guardarExtras = () => { try { localStorage.setItem("mavy_extra", JSON.stringify(extras)); return true; } catch { return false; } };
const guardarSessao = () => { try { sessao ? localStorage.setItem("mavy_sessao", JSON.stringify(sessao)) : localStorage.removeItem("mavy_sessao"); } catch {} };
let carrinho = ler("mavy_carrinho").filter(i => achar(i.id));
let favoritos = ler("mavy_fav");
let limite = 12, qtd = 1;

function guardar(){
  try {
    localStorage.setItem("mavy_carrinho", JSON.stringify(carrinho));
    localStorage.setItem("mavy_fav", JSON.stringify(favoritos));
  } catch {}
  const nc = carrinho.reduce((t,i)=>t+i.q,0);
  document.querySelectorAll(".nCar").forEach(e => e.textContent = nc);
  document.querySelectorAll(".nFav").forEach(e => e.textContent = favoritos.length);
  document.querySelectorAll(".contaTxt").forEach(e => e.textContent = sessao ? sessao.nome.split(" ")[0] : "Entrar");
  document.querySelectorAll(".baixo a").forEach(a => a.classList.toggle("ativo", a.getAttribute("href") === (location.hash || "#/")));
}
const dataMin = () => { const d = new Date(); d.setDate(d.getDate()+2); const z = n => String(n).padStart(2,"0"); return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`; };
const mt = v => v.toLocaleString("pt-PT") + " MT";
const EXT = ["jpg","jpeg","JPG","JPEG","png","webp"];
const foto = p => {
  if(p.img) return `<div class="foto"><img src="${p.img}" alt="${esc(p.nome)}" loading="lazy"></div>`;
  const base = `img/IMG-${p.d}-WA${String(p.n).padStart(4,"0")}`;
  return `<div class="foto"><img src="${base}.jpg" alt="${esc(p.nome)}" loading="lazy" data-base="${base}" data-i="0" data-icone="${p.icone}" onerror="trocaExt(this)"></div>`;
};
// Se a extensão não for .jpg, tenta as outras; no fim mostra o emoji
function trocaExt(img){
  const i = +img.dataset.i + 1;
  if(i < EXT.length){ img.dataset.i = i; img.src = `${img.dataset.base}.${EXT[i]}`; }
  else img.replaceWith(document.createTextNode(img.dataset.icone));
}
const precoHtml = p => `<span class="preco">${mt(p.preco)}</span>${p.antes?`<s>${mt(p.antes)}</s>`:""}`;

// Cartão reutilizável, usado em todas as telas
const cartao = p => `<article class="carta">
  <a href="#/produto/${p.id}">${foto(p)}<div class="info"><h3>${esc(p.nome)}</h3>
  ${precoHtml(p)}
  ${p.antes?`<div class="meta">Poupa ${Math.round(100-p.preco/p.antes*100)}%</div>`:""}</div></a>
  <button class="coracao" data-fav="${p.id}" aria-label="Favorito"><svg class="ic" viewBox="0 0 24 24" fill="${favoritos.includes(p.id)?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg></button></article>`;
const grelha = (lista, vazio="Nada encontrado. Experimente outra palavra.") =>
  lista.length ? `<div class="grelha">${lista.map(cartao).join("")}</div>` : `<p class="painel">${vazio}</p>`;
const menu = ativa => `<aside class="cats">${Object.entries(CATS).map(([k,v])=>`<a class="${k===ativa?"ativa":""}" href="#/categoria/${k}">${v}</a>`).join("")}</aside>`;

const TELAS = {
  inicio: () => `<section class="heroi">${menu()}
    ${carrossel()}</section>
    <h2>Mais pedidos</h2>${grelha([13,18,25,54,66,38].map(porN))}
    <h2>Mais para adoçar</h2>${grelha(PRODUTOS.slice(0,limite))}
    ${limite<PRODUTOS.length?'<p class="centro"><button class="btn" data-mais>Ver mais</button></p>':""}`,
  categoria: c => `${menu(c)}<h2>${CATS[c]||"Produtos"}</h2>
    <select id="ordem" aria-label="Ordenar"><option value="">Recomendados</option><option value="1">Preço: menor primeiro</option><option value="-1">Preço: maior primeiro</option></select>
    <div id="lista" style="margin-top:10px">${grelha(PRODUTOS.filter(p=>p.cat===c))}</div>`,
  procura: t => {
    const n = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
    return `<h2>Resultados da pesquisa</h2>${grelha(PRODUTOS.filter(p=>n(p.nome+" "+p.cat).includes(n(t||""))))}`;
  },
  produto: id => {
    const p = achar(+id);
    if(!p) return `<p class="painel">Produto não encontrado.</p>`;
    return `<section class="painel produto">${foto(p)}<div class="coluna"><h1>${esc(p.nome)}</h1>
    <div>${precoHtml(p)}</div>
    <p>Preparado por encomenda. Os pedidos são entregues 2 dias depois de feitos.</p>
    <div class="qtd"><button data-q="-1" aria-label="Menos">−</button><span id="q">1</span><button data-q="1" aria-label="Mais">+</button></div>
    <button class="btn" data-add="${p.id}">Adicionar ao carrinho</button>
    <button class="btn escuro" data-add="${p.id}" data-ir>Comprar agora</button></div></section>
    <h2>Também pode gostar</h2>${grelha(PRODUTOS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,8))}`;
  },
  entrar: () => sessao ? `<section class="painel entrada"><h1>Olá, ${esc(sessao.nome)}</h1>
      <p>${sessao.email ? esc(sessao.email) : "Conta de vendedor"}</p>
      <p>Tipo de conta: <b>${sessao.papel==="vendedor"?"Vendedor":"Cliente"}</b></p>
      ${sessao.papel==="vendedor"?'<a class="btn" href="#/vendedor">Painel do vendedor</a>':""}
      <button class="btn escuro" data-sair>Sair</button></section>`
    : `<section class="painel entrada"><img src="logo.png" alt="Mavy Cake"><h1>Entrar na Mavy Cake</h1>
      <p>Guarde os seus favoritos e faça as suas encomendas mais depressa.</p>
      ${GOOGLE_CLIENT_ID ? '<div id="botaoGoogle" class="botao-google"></div>'
        : `<button class="google-fallback" data-semgoogle><svg class="ic" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.9 2.4 30.4 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7a14.500 14.500 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.900-2.100 15.900-5.800l-7.500-5.800c-2.100 1.400-4.800 2.300-8.400 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z"/></svg> Entrar com Google</button>
           <p class="msg" id="avisoGoogle" hidden>O login com Google ainda não está configurado. Cole o seu ID de cliente na linha GOOGLE_CLIENT_ID, no início do app.js.</p>`}
      <div class="separador"><span>ou</span></div>
      <button class="btn escuro" data-vend>Entrar como vendedor</button>
      <form id="formVend" class="coluna" hidden>
        <label>Código do vendedor<input type="password" name="senha" autocomplete="current-password" required></label>
        <p class="msg" id="erroVend" hidden>Código incorreto.</p>
        <button class="btn">Entrar no painel</button></form></section>`,
  vendedor: () => {
    if(!sessao || sessao.papel!=="vendedor") return `<div class="painel centro"><p>Esta área é só para vendedores.</p><br><a class="btn" href="#/entrar">Entrar</a></div>`;
    return `<h2>Painel do vendedor</h2><div class="vend">
      <form class="painel coluna" id="novoProduto"><h3>Novo produto</h3>
        <label>Nome<input name="nome" required maxlength="80"></label>
        <label>Categoria<select name="cat">${Object.entries(CATS).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></label>
        <label>Preço (MT)<input name="preco" type="number" min="1" step="1" inputmode="numeric" required></label>
        <label>Preço antigo, opcional (MT)<input name="antes" type="number" min="1" step="1" inputmode="numeric"></label>
        <label>Foto<input name="foto" type="file" accept="image/*" required></label>
        <button class="btn">Publicar produto</button></form>
      <div class="painel"><h3>Os meus produtos (${extras.length})</h3>
        ${extras.length ? extras.slice().reverse().map(p=>`<div class="linha">${foto(p)}<div class="nome">${esc(p.nome)}<br><b>${mt(p.preco)}</b></div><button class="link" data-apagar="${p.id}">Remover</button></div>`).join("") : "<p>Ainda não adicionou nenhum produto. Os novos aparecem primeiro na loja.</p>"}</div></div>`;
  },
  favoritos: () => `<h2>Os seus favoritos</h2>${grelha(PRODUTOS.filter(p=>favoritos.includes(p.id)),"Toque no coração de um produto para o guardar aqui.")}`,
  carrinho: () => {
    if(!carrinho.length) return `<div class="painel centro"><p>O carrinho está vazio.</p><br><a class="btn" href="#/">Ver produtos</a></div>`;
    const total = carrinho.reduce((t,i)=>t+achar(i.id).preco*i.q,0);
    return `<h2>Carrinho</h2><div class="carrinho"><div class="painel">${carrinho.map(i=>{const p=achar(i.id);return `<div class="linha">${foto(p)}
      <div class="nome">${esc(p.nome)}<br><b>${mt(p.preco)}</b></div>
      <div class="qtd"><button data-muda="${p.id}" data-d="-1" aria-label="Menos">−</button><span>${i.q}</span><button data-muda="${p.id}" data-d="1" aria-label="Mais">+</button></div>
      <button class="link" data-tira="${p.id}">Remover</button></div>`}).join("")}</div>
      <form class="painel coluna" id="pedido"><span class="preco">Total: ${mt(total)}</span>
      <input name="nome" placeholder="O seu nome" required>
      <input name="local" placeholder="Local de entrega" required>
      <label>Data de entrega<input name="data" type="date" min="${dataMin()}" required></label>
      <p class="msg">Os pedidos são entregues 2 dias depois de feitos.</p>
      <textarea name="notas" placeholder="Sabor, mensagem no bolo…"></textarea>
      <button class="btn">Enviar pedido no WhatsApp</button></form></div>`;
  }
};


// ---------- Carrossel da página inicial ----------
// fotos: números das fotos da pasta img (13 = IMG-20261215-WA0013)
const SLIDES = [
 {cl:"rosa", titulo:"Bolos para todos os eventos", texto:"Aniversários, casamentos e graduações, feitos ao seu gosto.", btn:"Ver bolos", href:"#/categoria/bolos", fotos:[13,35,19], icone:"Bolos"},
 {cl:"escuro", titulo:"Buquês que dizem tudo", texto:"Rosas, flores e chocolates para presentear quem você ama.", btn:"Ver buquês", href:"#/categoria/buques", fotos:[25,30,39], icone:"Buquês"},
 {cl:"rosa", titulo:"Doces e bandejas de pequeno-almoço", texto:"Bolachinhas, pudim e donuts feitos com carinho.", btn:"Ver doces", href:"#/categoria/doces", fotos:[54,18,16], icone:"Doces"},
 {cl:"ouro", titulo:"Salgados quentinhos", texto:"Folhados, pastéis e pizzas para o seu evento.", btn:"Ver salgados", href:"#/categoria/salgados", fotos:[52,66,70], icone:"Salgados"}
];
const fotoN = (n,icone) => {
  const base = `img/IMG-20261215-WA${String(n).padStart(4,"0")}`;
  return `<div class="foto"><img src="${base}.jpg" alt="" data-base="${base}" data-i="0" data-icone="${icone}" onerror="trocaExt(this)"></div>`;
};
const carrossel = () => `<div class="carrossel" role="region" aria-roledescription="carrossel" aria-label="Destaques">
  <div class="pista">${SLIDES.map((s,i)=>`<div class="slide ${s.cl}" role="group" aria-label="${i+1} de ${SLIDES.length}">
    <div class="texto"><h1>${s.titulo}</h1><p>${s.texto}</p><a class="btn" href="${s.href}">${s.btn}</a></div>
    <div class="fotos">${s.fotos.map(n=>fotoN(n,s.icone)).join("")}</div></div>`).join("")}</div>
  <button class="seta ant" data-car="-1" aria-label="Anterior">‹</button>
  <button class="seta seg" data-car="1" aria-label="Seguinte">›</button>
  <div class="pontos">${SLIDES.map((s,i)=>`<button data-ponto="${i}" aria-label="Ir para ${i+1}"></button>`).join("")}</div></div>`;

let relogioCarrossel;
function mover(delta, abs){
  const p = $(".pista"); if(!p) return;
  const n = SLIDES.length, w = p.clientWidth;
  let i = abs !== undefined ? abs : (Math.round(p.scrollLeft/w) + delta + n) % n;
  p.scrollTo({left: i*w, behavior: "smooth"});
}
function iniciarCarrossel(){
  clearInterval(relogioCarrossel);
  const p = $(".pista"); if(!p) return;
  const pontos = document.querySelectorAll(".pontos button");
  const marcar = () => { const i = Math.round(p.scrollLeft/p.clientWidth); pontos.forEach((b,k)=>b.classList.toggle("ativo",k===i)); };
  p.addEventListener("scroll", marcar, {passive:true}); marcar();
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let parado = false;
  const c = p.parentElement;
  ["mouseenter","touchstart","focusin"].forEach(ev => c.addEventListener(ev, ()=>parado=true, {passive:true}));
  ["mouseleave","focusout"].forEach(ev => c.addEventListener(ev, ()=>parado=false));
  relogioCarrossel = setInterval(()=>{ if(!parado) mover(1); }, 5000);
}

// ---------- Conta, Google e imagens ----------
function aoEntrarGoogle(resp){
  try {
    const b = resp.credential.split(".")[1].replace(/-/g,"+").replace(/_/g,"/");
    const d = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b), c => c.charCodeAt(0))));
    sessao = {nome: d.name || d.email, email: d.email, papel: VENDEDORES.includes(d.email) ? "vendedor" : "cliente"};
    guardarSessao();
    location.hash = sessao.papel === "vendedor" ? "#/vendedor" : "#/";
    mostrar();
  } catch { avisar("Não foi possível entrar com o Google."); }
}
function iniciarGoogle(tent=0){
  const alvo = $("#botaoGoogle"); if(!alvo || !GOOGLE_CLIENT_ID) return;
  if(!window.google || !google.accounts){ if(tent < 20) setTimeout(() => iniciarGoogle(tent+1), 300); return; }
  google.accounts.id.initialize({client_id: GOOGLE_CLIENT_ID, callback: aoEntrarGoogle});
  google.accounts.id.renderButton(alvo, {theme:"outline", size:"large", shape:"pill", text:"signin_with", locale:"pt-BR", width: Math.min(300, alvo.clientWidth || 300)});
}
// Reduz a foto para caber no armazenamento do navegador
const reduzir = (arq, max=900) => new Promise((ok, erro) => {
  const r = new FileReader();
  r.onerror = erro;
  r.onload = () => {
    const im = new Image();
    im.onerror = erro;
    im.onload = () => {
      const k = Math.min(1, max / Math.max(im.width, im.height));
      const c = document.createElement("canvas");
      c.width = Math.round(im.width*k); c.height = Math.round(im.height*k);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      ok(c.toDataURL("image/jpeg", 0.8));
    };
    im.src = r.result;
  };
  r.readAsDataURL(arq);
});

function mostrar(manter){
  const [, rota="", param] = location.hash.split("/");
  const tela = TELAS[rota] || TELAS.inicio;
  $("#tela").innerHTML = tela(param && decodeURIComponent(param));
  qtd = 1; guardar(); iniciarCarrossel(); iniciarGoogle();
  if(manter !== true) scrollTo(0,0);
}
function avisar(txt){
  const a=$("#aviso"); a.textContent=txt; a.classList.add("ver");
  setTimeout(()=>a.classList.remove("ver"),1800);
}
function juntar(id,n){
  const item = carrinho.find(i=>i.id===id);
  if(item) item.q += n; else carrinho.push({id,q:n});
  carrinho = carrinho.filter(i=>i.q>0);
}

document.addEventListener("click", e => {
  const b = e.target.closest("button"); if(!b) return;
  const d = b.dataset;
  if("sair" in d){ sessao=null; guardarSessao(); try{ google.accounts.id.disableAutoSelect(); }catch{} location.hash="#/"; mostrar(); return; }
  if("vend" in d){ const f=$("#formVend"); f.hidden=!f.hidden; if(!f.hidden) f.querySelector("input").focus(); return; }
  if("semgoogle" in d){ $("#avisoGoogle").hidden=false; return; }
  if(d.apagar){ extras=extras.filter(x=>x.id!==+d.apagar); guardarExtras(); sincronizar(); carrinho=carrinho.filter(i=>achar(i.id)); favoritos=favoritos.filter(x=>achar(x)); guardar(); mostrar(true); return; }
  if(d.car){ mover(+d.car); return; }
  if(d.ponto){ mover(0,+d.ponto); return; }
  if(d.q){ qtd=Math.max(1,qtd+ +d.q); $("#q").textContent=qtd; return; }
  if(d.add){ juntar(+d.add,qtd); guardar(); avisar("Adicionado ao carrinho"); if("ir" in d) location.hash="#/carrinho"; return; }
  if(d.fav){ const id=+d.fav; favoritos=favoritos.includes(id)?favoritos.filter(x=>x!==id):[...favoritos,id]; }
  else if(d.muda) juntar(+d.muda,+d.d);
  else if(d.tira) carrinho=carrinho.filter(i=>i.id!==+d.tira);
  else if("mais" in d) limite+=12;
  else return;
  guardar(); mostrar(true);
});
document.addEventListener("change", e => {
  if(e.target.id!=="ordem") return;
  const c=location.hash.split("/")[2], o=+e.target.value;
  const l=PRODUTOS.filter(p=>p.cat===c);
  if(o) l.sort((a,b)=>(a.preco-b.preco)*o);
  $("#lista").innerHTML=grelha(l);
});
document.addEventListener("submit", async e => {
  e.preventDefault();
  if(e.target.id==="pesquisa"){ location.hash="#/procura/"+encodeURIComponent($("#termo").value.trim()); return; }
  if(e.target.id==="formVend"){
    if(new FormData(e.target).get("senha")===SENHA_VENDEDOR){ sessao={nome:"Vendedor",email:"",papel:"vendedor"}; guardarSessao(); location.hash="#/vendedor"; mostrar(); }
    else $("#erroVend").hidden=false;
    return;
  }
  if(e.target.id==="novoProduto"){
    const f=new FormData(e.target);
    try {
      const img=await reduzir(f.get("foto"));
      const preco=+f.get("preco"), antes=+f.get("antes");
      extras.push({id:Date.now(), cat:f.get("cat"), nome:String(f.get("nome")).trim(), preco, antes:antes>preco?antes:undefined, img, icone:ICONE[f.get("cat")]});
      if(!guardarExtras()){ extras.pop(); avisar("Sem espaço no navegador. Remova produtos antigos."); return; }
      sincronizar(); avisar("Produto publicado"); mostrar(true);
    } catch { avisar("Não foi possível ler a foto."); }
    return;
  }
  const f=new FormData(e.target);
  if(f.get("data") < dataMin()){ avisar("A entrega é possível a partir de 2 dias depois do pedido."); return; }
  const itens=carrinho.map(i=>`- ${i.q}x ${achar(i.id).nome} (${mt(achar(i.id).preco*i.q)})`).join("\n");
  const total=carrinho.reduce((t,i)=>t+achar(i.id).preco*i.q,0);
  const msg=`Olá Mavy Cake! Quero encomendar:\n${itens}\nTotal: ${mt(total)}\nNome: ${f.get("nome")}\nEntrega: ${f.get("local")}, ${f.get("data")}\nNotas: ${f.get("notas")||"-"}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,"_blank");
});
addEventListener("hashchange", mostrar);
mostrar();

// ---------- Intro com o logo ----------
(function(){
  const i = document.getElementById("intro"); if(!i) return;
  let visto = false;
  try { visto = sessionStorage.getItem("mavy_intro") === "1"; } catch {}
  if(visto){ i.remove(); return; }
  const fechar = () => { i.classList.add("sai"); setTimeout(() => i.remove(), 700); try { sessionStorage.setItem("mavy_intro","1"); } catch {} };
  i.addEventListener("click", fechar);
  setTimeout(fechar, 2600);
})();