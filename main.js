(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var brl = function (v) { return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }); };
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WA = '5511972744274';
  var wa = function (m) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(m); };

  /* Estoque lido do Instagram @kadumultimarcas em 28/11/2026 (Kwid da prévia Prévia Já). */
  var CARS = [
    { id: 'zrv', marca: 'Honda', modelo: 'ZR-V', versao: 'Touring 2.0', ano: '2024', anoN: 2024, km: 22900, preco: null, cambio: 'Automático CVT', comb: null, cor: 'Branco', cat: 'SUV', n: 14, giro: [1, 2, 11, 10, 12],
      selos: ['Único dono', 'Revisões na concessionária', 'Laudo aprovado'],
      op: ['Honda Sensing', 'Painel digital', 'Ar digital dual zone', 'Central multimídia', 'Câmera de ré', 'Sensores de estacionamento', 'Faróis full LED', 'Teto solar', 'Rodas de liga leve'] },
    { id: 'xc40', marca: 'Volvo', modelo: 'XC40', versao: 'R-Design Recharge híbrida', ano: '2021', anoN: 2021, km: 60000, preco: 199900, cambio: 'Automático', comb: 'Híbrido', cor: 'Preto', cat: 'SUV', n: 15, giro: [1, 2, 13, 12, 14],
      selos: ['Blindado III-A', 'Revisões Volvo', 'Laudo aprovado'],
      op: ['Blindagem Carbon III-A homologada Volvo', 'Vidros AGP', 'Teto solar', 'Bancos em couro', 'Painel digital', 'Central multimídia', 'Chave presencial', 'Pneus novos'] },
    { id: 'corolla-cross', marca: 'Toyota', modelo: 'Corolla Cross', versao: 'XRE 2.0', ano: '2021/2022', anoN: 2022, km: 41000, preco: 135900, cambio: 'Automático', comb: 'Flex', cor: 'Cinza', cat: 'SUV', n: 13, giro: [1, 2, 11, 10, 12],
      selos: ['Abaixo da FIPE', 'Único dono', 'Laudo aprovado'],
      op: ['Central multimídia', 'Bancos em couro', 'Ar digital', 'Câmera de ré', 'Rodas de liga leve'] },
    { id: 'civic', marca: 'Honda', modelo: 'Civic', versao: 'EXL 2.0', ano: '2021', anoN: 2021, km: null, preco: 116900, cambio: 'Automático CVT', comb: 'Flex', cor: 'Prata', cat: 'Sedã', n: 10, giro: [1, 2, 9, 8, 10],
      selos: ['10 mil abaixo da FIPE', 'Laudo aprovado'],
      op: ['Bancos em couro', 'Central multimídia', 'Ar digital', 'Chave presencial', 'Partida por botão', 'Câmera de ré', 'Controle de estabilidade e tração'] },
    { id: 'hb20-22', marca: 'Hyundai', modelo: 'HB20', versao: 'Evolution 1.0 12V', ano: '2022', anoN: 2022, km: 34900, preco: 69900, cambio: 'Manual', comb: 'Flex', cor: 'Branco', cat: 'Hatch', n: 13, giro: [1, 2, 10, 9, 11],
      selos: ['Baixa km', 'Laudo aprovado'],
      op: ['Apple CarPlay e Android Auto', 'Câmera de ré', 'Sensor de estacionamento', 'Airbags frontais e laterais', 'Freios ABS com EBD', 'Assistente de partida em rampa', 'Direção elétrica', 'Rodas aro 15'] },
    { id: 'hb20-17', marca: 'Hyundai', modelo: 'HB20', versao: 'Comfort Style 1.6', ano: '2017', anoN: 2017, km: 43000, preco: null, cambio: 'Automático', comb: 'Flex', cor: 'Preto', cat: 'Hatch', n: 12, giro: [1, 2, 10, 9, 11],
      selos: ['Baixa km', 'Laudo aprovado'],
      op: ['Ar-condicionado', 'Direção hidráulica', 'Vidros, travas e retrovisores elétricos', 'Computador de bordo', 'Volante multifuncional', 'Rodas de liga leve'] },
    { id: 'kwid', marca: 'Renault', modelo: 'Kwid', versao: 'Zen 1.0', ano: '2024/2025', anoN: 2025, km: null, preco: null, cambio: 'Manual', comb: 'Flex', cor: 'Preto', cat: 'Hatch', n: 9, giro: [1, 2, 3, 5, 4], tall: true,
      selos: ['Completo', 'Baixa km', 'Laudo aprovado'],
      op: ['Ar-condicionado', 'Freios ABS', 'Vidros elétricos dianteiros', 'Travas elétricas', 'Alarme', 'Computador de bordo', 'Bluetooth', 'Entrada USB'] },
    { id: 'polo-sedan', marca: 'Volkswagen', modelo: 'Polo Sedan', versao: '1.6 Flex', ano: '2007', anoN: 2007, km: null, preco: 31900, cambio: 'Manual', comb: 'Flex', cor: 'Preto', cat: 'Sedã', n: 12, giro: [1, 2, 10, 9, 11],
      selos: ['Completo', 'Laudo aprovado'],
      op: ['Veículo completo', 'Espaço interno', 'Custo-benefício'] }
  ];
  var pad = function (i) { return (i < 10 ? '0' : '') + i; };
  var src = function (c, i, t) { return 'img/car/' + c.id + '-' + pad(i) + (t ? '-t' : '') + '.webp'; };
  var title = function (c) { return c.marca + ' ' + c.modelo + ' ' + c.versao; };
  var priceTx = function (c) { return c.preco ? brl(c.preco) : 'Consulte'; };
  var kmTx = function (c) { return c.km ? c.km.toLocaleString('pt-BR') + ' km' : 'km com a loja'; };
  var msg = function (c) { return 'Olá! Vi no site o ' + title(c) + ' ' + c.ano + ' ' + c.cor.toLowerCase() + '. Ainda está disponível?'; };

  /* WhatsApp */
  function bindWa(root) {
    $$('[data-wa]', root).forEach(function (a) { a.href = wa(a.getAttribute('data-wa')); a.target = '_blank'; a.rel = 'noopener'; });
  }
  bindWa();

  /* intro */
  var intro = $('#intro');
  function ready() { document.body.classList.add('ready'); if (typeof restart === 'function') restart(); }
  if (RM || sessionStorage.getItem('kadu-intro')) { intro.classList.add('gone'); ready(); }
  else {
    sessionStorage.setItem('kadu-intro', '1');
    document.documentElement.style.overflow = 'hidden';
    var n = 0, nEl = $('#introN'), tm, done = false;
    setTimeout(function () { tm = setInterval(function () { n++; nEl.textContent = n; if (n >= 25) clearInterval(tm); }, 34); }, 1000);
    var close = function () {
      if (done) return; done = true; clearInterval(tm); nEl.textContent = 25;
      intro.classList.add('out'); document.documentElement.style.overflow = '';
      setTimeout(ready, 450); setTimeout(function () { intro.classList.add('gone'); }, 1250);
    };
    setTimeout(close, 2600);
    intro.addEventListener('click', close);
    document.addEventListener('keydown', close, { once: true });
  }

  /* menu */
  var nav = $('#nav'), burger = $('#burger');
  burger.addEventListener('click', function () { var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu'); });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });

  /* giro: arrastar ou passar o mouse troca o ângulo */
  function giro(el, c, onChange) {
    var idx = 0, sx = null, base = 0, drag = false;
    var set = function (i) { i = Math.max(0, Math.min(c.giro.length - 1, i)); if (i !== idx) { idx = i; onChange(i); } };
    el.addEventListener('pointerdown', function (e) { sx = e.clientX; base = idx; drag = false; });
    el.addEventListener('pointermove', function (e) {
      if (sx !== null && e.pointerType !== 'mouse') {
        var d = e.clientX - sx; if (Math.abs(d) > 8) drag = true;
        set(base + Math.round(d / 45));
      } else if (e.pointerType === 'mouse') {
        var r = el.getBoundingClientRect();
        set(Math.floor((e.clientX - r.left) / r.width * c.giro.length));
      }
    });
    var up = function () { sx = null; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') set(0); });
    el.addEventListener('click', function (e) { if (drag) { e.preventDefault(); e.stopPropagation(); drag = false; } }, true);
    el.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') set(idx + 1); if (e.key === 'ArrowLeft') set(idx - 1); });
    return { reset: function () { idx = 0; } };
  }
  // pré-carrega ângulos
  function preload(c) { c.giro.forEach(function (i) { var im = new Image(); im.src = src(c, i); }); }

  /* hero */
  var hex = $('#stageHex'), im1 = $('#stageImg'), im2 = $('#stageImg2'), tk = $('#ticket'), dots = $('#stageDots');
  var cur = 0, angle = 0, timer = null;
  function heroShow(c) {
    var s = src(c, 2);
    im2.src = s; im2.alt = title(c) + ' ' + c.ano + ' no salão da Kadu';
    hex.classList.add('swap');
    setTimeout(function () { im1.src = s; im1.alt = im2.alt; hex.classList.remove('swap'); }, 700);
  }
  function heroCar(i) {
    cur = (i + CARS.length) % CARS.length; var c = CARS[cur];
    heroShow(c); hg.reset(); preload(c);
    $('#tkMk').textContent = c.marca; $('#tkMd').textContent = c.modelo + ' ' + c.versao;
    $('#tkAno').textContent = c.ano; $('#tkKm').textContent = kmTx(c); $('#tkPr').textContent = priceTx(c);
    tk.classList.remove('flip'); void tk.offsetWidth; tk.classList.add('flip');
    $$('button', dots).forEach(function (b, k) { b.setAttribute('aria-selected', k === cur); });
  }
  dots.innerHTML = CARS.map(function (c, k) { return '<button type="button" role="tab" aria-label="' + esc(title(c)) + '"></button>'; }).join('');
  $$('button', dots).forEach(function (b, k) { b.addEventListener('click', function () { heroCar(k); restart(); }); });
  var hg = giro(hex, { giro: [2, 1, 3, 4, 5] }, function (a) {
    var c = CARS[cur], order = [2].concat(c.giro.filter(function (x) { return x !== 2; }));
    var s = src(c, order[a] || 2); im1.src = s; im2.src = s; stop();
  });
  function restart() { stop(); if (!RM) timer = setInterval(function () { heroCar(cur + 1); }, 5200); }
  function stop() { clearInterval(timer); timer = null; }
  hex.addEventListener('pointerleave', function () { if (!timer) restart(); });
  $('#tkGo').addEventListener('click', function () { openFicha(CARS[cur]); });
  heroCar(0); if (document.body.classList.contains('ready')) restart();

  /* manifesto palavra por palavra */
  var mf = $('#manif');
  mf.innerHTML = mf.textContent.split(' ').map(function (w) { return '<span class="w' + (/Transparência|negócio/.test(w) ? ' r' : '') + '">' + esc(w) + '</span>'; }).join(' ');
  var words = $$('.w', mf);

  /* contadores */
  $('#numCars').setAttribute('data-count', CARS.length);
  function count(el) {
    var to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), suf = el.dataset.suf || '', t0 = null;
    if (RM) { el.textContent = to.toFixed(dec).replace('.', ',') + suf; return; }
    var step = function (t) { t0 = t0 || t; var p = Math.min(1, (t - t0) / 1400); p = 1 - Math.pow(1 - p, 3); el.textContent = (to * p).toFixed(dec).replace('.', ',') + suf; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* salão */
  var track = $('#salaoTrack');
  track.innerHTML = CARS.map(function (c, k) {
    return '<article class="car"><div class="car__ph" data-k="' + k + '" tabindex="0" aria-label="' + esc(title(c)) + ', arraste para girar"><span class="car__n">' + pad(k + 1) + '/' + pad(CARS.length) + '</span>' +
      '<img src="' + src(c, c.giro[0]) + '" alt="' + esc(title(c) + ' ' + c.ano + ' ' + c.cor) + '" width="864" height="902" loading="lazy">' +
      '<span class="car__ang">' + c.giro.map(function (x, j) { return '<i' + (j ? '' : ' class="on"') + '></i>'; }).join('') + '</span></div>' +
      '<div class="car__tx"><p class="car__mk">' + esc(c.marca) + '</p><h3 class="car__md">' + esc(c.modelo + ' ' + c.versao) + '</h3>' +
      '<p class="car__meta"><span>' + esc(c.ano) + '</span><span>' + esc(kmTx(c)) + '</span><span>' + esc(c.cambio) + '</span></p>' +
      '<div class="car__bt"><span class="car__pr' + (c.preco ? '' : ' c') + '">' + priceTx(c) + '</span><span class="car__ctas"><a class="car__wa" href="' + wa(msg(c)) + '" target="_blank" rel="noopener" aria-label="Chamar no WhatsApp sobre o ' + esc(title(c)) + '"><img src="icons/whatsapp.svg" alt="" width="20" height="20"></a><button class="car__open" type="button" data-k="' + k + '">Ver ficha</button></span></div></div></article>';
  }).join('');
  $$('.car__ph', track).forEach(function (ph) {
    var c = CARS[+ph.dataset.k], img = $('img', ph), bars = $$('.car__ang i', ph), pre = false;
    ph.addEventListener('pointerenter', function () { if (!pre) { preload(c); pre = true; } });
    ph.addEventListener('touchstart', function () { if (!pre) { preload(c); pre = true; } }, { passive: true });
    giro(ph, c, function (i) { img.src = src(c, c.giro[i]); bars.forEach(function (b, j) { b.classList.toggle('on', j === i); }); });
    ph.addEventListener('click', function () { openFicha(c); });
  });
  $$('.car__open', track).forEach(function (b) { b.addEventListener('click', function () { openFicha(CARS[+b.dataset.k]); }); });

  var salao = $('#salao'), pin = $('#salaoPin'), bar = $('#salaoBar');
  var hz = false, hzDist = 0;
  function sizeSalao() {
    hz = window.innerWidth > 760 && window.innerHeight >= 700 && !RM;
    salao.classList.toggle('flat', !hz);
    if (!hz) { salao.style.height = ''; track.style.transform = ''; return; }
    hzDist = Math.max(0, track.scrollWidth - window.innerWidth);
    salao.style.height = (window.innerHeight + hzDist) + 'px';
  }

  /* estoque */
  var st = { cat: '', auto: false, ord: 'novo' }, grid = $('#grid');
  function render() {
    var L = CARS.filter(function (c) { return (!st.cat || c.cat === st.cat) && (!st.auto || /Autom/.test(c.cambio)); });
    L.sort(function (a, b) {
      if (st.ord === 'menor') return (a.preco || 9e9) - (b.preco || 9e9);
      if (st.ord === 'maior') return (b.preco || 0) - (a.preco || 0);
      return b.anoN - a.anoN;
    });
    grid.innerHTML = L.length ? L.map(function (c, k) {
      return '<article class="cd" tabindex="0" role="button" data-id="' + c.id + '" style="animation-delay:' + (k * 60) + 'ms" aria-label="Ver ficha do ' + esc(title(c)) + '">' +
        '<div class="cd__ph"><img src="' + src(c, 2, true) + '" alt="' + esc(title(c) + ' ' + c.ano + ' ' + c.cor) + '" width="384" height="401" loading="lazy"><div class="cd__sel">' + c.selos.slice(0, 2).map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div></div>' +
        '<div class="cd__tx"><p class="cd__mk">' + esc(c.marca) + ' · ' + esc(c.cat) + '</p><h3 class="cd__md">' + esc(c.modelo + ' ' + c.versao) + '</h3>' +
        '<p class="cd__meta">' + esc(c.ano) + ' · ' + esc(kmTx(c)) + ' · ' + esc(c.cambio) + '</p>' +
        '<p class="cd__pr' + (c.preco ? '' : ' c') + '">' + (c.preco ? brl(c.preco) : 'Preço com a loja') + '</p>' +
        '<div class="cd__ctas"><a class="cd__wa" href="' + wa(msg(c)) + '" target="_blank" rel="noopener" aria-label="Chamar no WhatsApp sobre o ' + esc(title(c)) + '"><img src="icons/whatsapp.svg" alt="" width="18" height="18">WhatsApp</a><span class="cd__go">Ver ficha</span></div></div></article>';
    }).join('') : '<p class="empty">Nenhum carro com esse filtro agora. Chama no WhatsApp que a gente procura pra você.</p>';
    $$('.cd', grid).forEach(function (el) {
      var c = CARS.filter(function (x) { return x.id === el.dataset.id; })[0];
      el.addEventListener('click', function (e) { if (e.target.closest('.cd__wa')) return; openFicha(c); });
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFicha(c); } });
    });
  }
  $$('.flt__chips button').forEach(function (b) {
    b.addEventListener('click', function () { $$('.flt__chips button').forEach(function (x) { x.classList.toggle('on', x === b); }); st.cat = b.dataset.cat; render(); });
  });
  $('#fAuto').addEventListener('change', function (e) { st.auto = e.target.checked; render(); });
  $('#fOrd').addEventListener('change', function (e) { st.ord = e.target.value; render(); });
  render();

  /* ficha */
  var dlg = $('#ficha'), fin = $('#fichaIn');
  function openFicha(c) {
    var fotos = []; for (var i = 1; i <= c.n; i++) fotos.push(i);
    var gi = 0;
    var spec = [['Ano', c.ano], ['Km', kmTx(c)], ['Câmbio', c.cambio], ['Combustível', c.comb || 'Consulte'], ['Cor', c.cor], ['Categoria', c.cat]];
    fin.innerHTML =
      '<div class="fg">' +
        '<div class="fg__track" id="fgTrack">' + fotos.map(function (f, k) { return '<img src="' + src(c, f) + '" alt="' + esc(title(c)) + ', foto ' + (k + 1) + ' de ' + fotos.length + '"' + (k > 1 ? ' loading="lazy"' : '') + '>'; }).join('') + '</div>' +
        '<button class="fg__nav fg__nav--p" type="button" aria-label="Foto anterior">‹</button><button class="fg__nav fg__nav--n" type="button" aria-label="Próxima foto">›</button>' +
        '<span class="fg__c" id="fgC">1/' + fotos.length + '</span>' +
        '<div class="fg__th">' + fotos.map(function (f, k) { return '<button type="button" class="' + (k ? '' : 'on') + '" aria-label="Ver foto ' + (k + 1) + '"><img src="' + src(c, f, true) + '" alt="" loading="lazy"></button>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="fx">' +
        '<div class="fx__card">' +
          '<p class="fx__mk">' + esc(c.marca) + ' · ' + esc(c.cat) + '</p>' +
          '<h3 class="fx__t" id="fichaT">' + esc(c.modelo) + ' <em>' + esc(c.versao) + '</em></h3>' +
          '<div class="fx__prrow"><p class="fx__pr' + (c.preco ? '' : ' c') + '">' + (c.preco ? brl(c.preco) : 'Preço com a loja') + '</p><span class="fx__laudo">✓ Laudo cautelar aprovado</span></div>' +
          '<dl class="fx__spec">' + spec.map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + esc(s[1]) + '</dd></div>'; }).join('') + '</dl>' +
        '</div>' +
        '<p class="fx__h">Destaques</p><ul class="fx__sel">' + c.selos.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' +
        '<p class="fx__h">Itens</p><ul class="fx__op">' + c.op.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' +
        '<div class="fx__more"><a href="#proposta" data-prop="' + c.id + '">Montar proposta com entrada e troca →</a><a href="https://ig.me/m/kadumultimarcas" target="_blank" rel="noopener">Perguntar no Instagram →</a></div>' +
      '</div>' +
      '<div class="fx__cta"><div class="fx__ctatx"><b>' + esc(c.modelo + ' ' + c.ano) + '</b><span>' + (c.preco ? brl(c.preco) : 'Preço com a loja') + '</span></div>' +
        '<a class="btn btn--wa" href="' + wa(msg(c)) + '" target="_blank" rel="noopener"><img src="icons/whatsapp.svg" alt="" width="20" height="20">Quero esse carro</a></div>';
    dlg.setAttribute('aria-labelledby', 'fichaT');
    var tr = $('#fgTrack', fin), th = $$('.fg__th button', fin), cEl = $('#fgC', fin);
    var go = function (k) { gi = (k + fotos.length) % fotos.length; tr.scrollTo({ left: gi * tr.clientWidth, behavior: RM ? 'auto' : 'smooth' }); };
    var mark = function (k) { gi = k; cEl.textContent = (k + 1) + '/' + fotos.length; th.forEach(function (b, j) { b.classList.toggle('on', j === k); }); var t = th[k]; t.parentNode.scrollTo({ left: t.offsetLeft - t.parentNode.clientWidth / 2 + t.offsetWidth / 2, behavior: 'smooth' }); };
    var sct; tr.addEventListener('scroll', function () { clearTimeout(sct); sct = setTimeout(function () { var k = Math.round(tr.scrollLeft / tr.clientWidth); if (k !== gi || cEl.textContent.indexOf(k + 1 + '/') !== 0) mark(k); }, 60); }, { passive: true });
    th.forEach(function (b, j) { b.addEventListener('click', function () { go(j); }); });
    $('.fg__nav--p', fin).addEventListener('click', function () { go(gi - 1); });
    $('.fg__nav--n', fin).addEventListener('click', function () { go(gi + 1); });
    $('[data-prop]', fin).addEventListener('click', function () { dlg.close(); pCar.value = c.id; upd(); });
    dlg.onkeydown = function (e) { if (e.key === 'ArrowRight') go(gi + 1); if (e.key === 'ArrowLeft') go(gi - 1); };
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    fin.scrollTop = 0; tr.scrollLeft = 0;
    document.documentElement.style.overflow = 'hidden';
  }
  $('#fichaX').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  /* proposta */
  var pCar = $('#pCar'), pEnt = $('#pEnt'), parc = 48;
  pCar.innerHTML = CARS.map(function (c) { return '<option value="' + c.id + '">' + esc(title(c) + ' ' + c.ano) + '</option>'; }).join('');
  function upd() {
    var c = CARS.filter(function (x) { return x.id === pCar.value; })[0];
    var ent = +pEnt.value, troca = $('#pTroca').checked, ttx = $('#pTrocaTx').value.trim();
    $('#pEntV').textContent = brl(ent); $('#plEnt').textContent = ent ? brl(ent) : 'Sem entrada';
    $('#plImg').src = src(c, 2, true); $('#plCar').textContent = title(c) + ' ' + c.ano;
    $('#plPr').textContent = priceTx(c);
    $('#plParc').textContent = parc ? 'Financiar em ' + parc + 'x' : 'À vista';
    $('#plTroca').textContent = troca ? (ttx || 'Tenho carro na troca') : 'Sem troca';
    $('#pTrocaBox').hidden = !troca;
    var m = 'Olá! Montei uma proposta no site da Kadu:\n• Carro: ' + title(c) + ' ' + c.ano + (c.preco ? ' (' + brl(c.preco) + ')' : '') +
      '\n• Entrada: ' + (ent ? brl(ent) : 'sem entrada') + '\n• Pagamento: ' + (parc ? 'financiar em ' + parc + 'x' : 'à vista') +
      '\n• Troca: ' + (troca ? (ttx || 'tenho carro na troca') : 'sem troca') + '\nPode me passar a simulação?';
    $('#plGo').href = wa(m);
  }
  [pCar, pEnt, $('#pTroca'), $('#pTrocaTx')].forEach(function (el) { el.addEventListener('input', upd); el.addEventListener('change', upd); });
  $$('#pParc button').forEach(function (b) { b.addEventListener('click', function () { $$('#pParc button').forEach(function (x) { x.classList.toggle('on', x === b); }); parc = +b.dataset.v; upd(); }); });
  upd();

  /* venda */
  $('#vendaF').addEventListener('submit', function (e) {
    e.preventDefault();
    var m = 'Olá! Quero vender ou trocar meu carro com a Kadu.\n• Modelo: ' + ($('#vMod').value.trim() || 'a informar') + '\n• Ano: ' + ($('#vAno').value.trim() || 'a informar') + '\n• Km: ' + ($('#vKm').value.trim() || 'a informar') + '\nVocês avaliam?';
    window.open(wa(m), '_blank', 'noopener');
  });

  /* aberto agora (fuso de São Paulo) */
  (function () {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var g = function (t) { return (p.filter(function (x) { return x.type === t; })[0] || {}).value; };
    var d = g('weekday'), h = +g('hour') % 24 + (+g('minute')) / 60, el = $('#open');
    var close = d === 'Sun' ? 0 : d === 'Sat' ? 13 : 18, isOpen = close && h >= 8 && h < close;
    el.classList.add(isOpen ? 'on' : 'off');
    $('span', el).textContent = isOpen ? 'Aberto agora · fecha às ' + close + 'h' : (d === 'Sat' && h >= 13) || d === 'Sun' ? 'Fechado agora · abre segunda às 8h' : h < 8 ? 'Fechado agora · abre hoje às 8h' : 'Fechado agora · abre amanhã às 8h';
  })();

  /* observers */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var t = e.target;
      if (t.dataset.count) count(t);
      else if (t.id === 'map') t.innerHTML = '<iframe title="Mapa da Kadu Multimarcas" src="' + t.dataset.src + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';
      else t.classList.add('in');
      io.unobserve(t);
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  $$('[data-count], #map, .venda, .como__l li, .sec-hd, .rev__l blockquote, .visite__tx, .prop__tx').forEach(function (el) {
    if (!el.dataset.count && el.id !== 'map' && !el.classList.contains('venda') && !el.matches('.como__l li')) el.classList.add('rv');
    io.observe(el);
  });

  /* rolagem: um só rAF */
  var hd = $('#hd'), fab = $('.fab'), lastY = 0, ticking = false, heroEl = $('#hero'), wall = $('.hero__wall span');
  function frame() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    hd.classList.toggle('solid', y > 40);
    if (Math.abs(y - lastY) > 4) { hd.classList.toggle('hide', y > lastY && y > vh * 0.8 && !nav.classList.contains('open')); lastY = y; }
    if (!RM) {
      var hp = Math.min(1, y / vh);
      wall.style.setProperty('--sx', (-hp * 220).toFixed(1));
      hex.style.setProperty('--hs', (1 - hp * 0.12).toFixed(3));
      // manifesto
      var r = mf.getBoundingClientRect(), pr = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      var on = Math.round(pr * words.length);
      for (var i = 0; i < words.length; i++) words[i].classList.toggle('on', i < on);
    }
    if (hz) {
      var sr = salao.getBoundingClientRect(), p = Math.min(1, Math.max(0, -sr.top / (salao.offsetHeight - vh)));
      track.style.transform = 'translate3d(' + (-p * hzDist).toFixed(1) + 'px,0,0)';
      bar.style.width = (p * 100) + '%';
    }
    var ft = $('.ft').getBoundingClientRect().top;
    var over = [salao, $('#estoque'), $('#proposta')].some(function (el) { var r = el.getBoundingClientRect(); return r.top < vh - 40 && r.bottom > vh - 100; });
    fab.classList.toggle('off', y < vh * 0.6 || ft < vh || over);
  }
  var onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { sizeSalao(); onScroll(); });
  window.addEventListener('load', function () { sizeSalao(); onScroll(); });
  sizeSalao(); frame();
})();
