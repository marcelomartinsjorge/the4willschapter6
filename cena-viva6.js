// Cap. VI · cena viva "O frio bater em Kronk primeiro" (antes da k8o) e o eco dela (k8x, antes da última linha) · v6.16
// Peça separada. Para tirar: apagar este arquivo e a linha dele no index.html; as duas páginas voltam a ser como antes.
// O vento passa pelo espaço entre os dois e bate na Hessa. O jogador puxa o Kronk para perto; a areia passa a bater nas costas dele.
// Não há acerto, erro nem registro. Quem não mexe vê Kronk ir sozinho. Tudo em um canvas só (sem blur animado: leve no celular).
(() => {
'use strict';
const I = 'assets/images/', W0 = 1600, H0 = 900, DIST = 145;             // DIST: quanto Kronk começa longe dela
const leve = (u) => (window.AQV_LEVE ? window.AQV_LEVE(u) : u);
const POS = { kronk: [720, 70], lenha: [430, 600] };
// contornos onde a areia bate: [x, y] em 1600 × 900
const C_PE = [[1081, 128], [1145, 215], [1209, 262], [1235, 372], [1227, 453], [1242, 558], [1270, 698], [1270, 790]];
const C_CURVO = [[919, 106], [1019, 180], [1093, 230], [1180, 298], [1217, 398], [1236, 472], [1248, 559], [1273, 652], [1300, 745], [1310, 880]];
const C_NOITE = [[470, 70], [470, 175], [430, 220], [338, 338], [320, 407], [273, 512], [238, 605], [215, 675], [190, 840]];
const contorno = (c, y) => { if (y < c[0][1] || y > c[c.length - 1][1]) return null; for (let i = 1; i < c.length; i++) if (y <= c[i][1]) { const a = c[i - 1], b = c[i]; return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); } return null; };
const img = (u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
const guarda = {};
const pega = (k, us) => (guarda[k] = guarda[k] || Promise.all(us.map(img)).catch((e) => { delete guarda[k]; throw e; }));
const imgsFrio = () => pega('frio', [I + 'cena/hessa-fundo.webp', I + 'cena/hessa-kronk.webp', I + 'cena/hessa-lenha.webp', leve(I + 'k8-hessa-abrigo.jpg')]);
const imgsEco = () => { const g = ((window.__LIVRO.st.af || {}).gup || 0) >= 1; return pega(g ? 'eco' : 'eco-so', [leve(I + (g ? 'k8-ultima-noite' : 'k8-ultima-noite-so') + '.jpg')]); };   // v6.20 · o Gup só está ali para quem ficou com ele
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), suave = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };

// se as imagens não chegarem em 3,5 s, a página abre normalmente
const abre = (carrega, comeca) => (k) => new Promise((ok) => {
  let saiu = false; document.body.classList.add('mg-on');
  const nada = () => { if (saiu) return; saiu = true; clearTimeout(t); document.body.classList.remove('mg-on'); ok(false); };
  const t = setTimeout(nada, 3500);
  carrega().then((im) => { if (saiu) return; saiu = true; clearTimeout(t); comeca(im, k.A, k.U, () => ok(true)); }).catch(nada);
});
window.CENA_VIVA6 = { prepara: (q) => { (q === 'eco' ? imgsEco() : imgsFrio()).catch(() => {}); }, frio: abre(imgsFrio, (im, A, U, fim) => cena('frio', im, A, U, fim)), eco: abre(imgsEco, (im, A, U, fim) => cena('eco', im, A, U, fim)) };

function cena(tipo, im, A, U, resolve) {
  const eco = tipo === 'eco', toque = matchMedia('(pointer: coarse)').matches, parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = document.createElement('section'); el.id = 'cenaViva'; el.className = tipo; el.setAttribute('role', 'dialog');
  el.innerHTML = `<canvas></canvas><p class="cv-dica" aria-live="polite"></p><button type="button" class="cv-prox">${U('prox')}</button>`;
  document.body.appendChild(el); document.body.classList.add('mg-on', 'cena-viva');
  const cv = el.querySelector('canvas'), cx = cv.getContext('2d'), dica = el.querySelector('.cv-dica'), prox = el.querySelector('.cv-prox');

  // ---- quadro: deitado cobre a tela; em pé mostra os dois inteiros e o resto vira céu e areia
  let W, H, D, S, ox, oy, pe, camada = {};
  const claro = (i, w, h, g) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * S * D); c.height = Math.ceil(h * S * D); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, c.width, c.height); if (g) { x.globalCompositeOperation = 'lighter'; x.globalAlpha = g; x.drawImage(i, 0, 0, c.width, c.height); } return c; };
  const fundoCheio = (i, g) => {
    // já no tamanho da tela, com as bordas de cima e de baixo dissolvidas (só em pé)
    const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const x = c.getContext('2d'); x.scale(D, D);
    x.fillStyle = '#070b11'; x.fillRect(0, 0, W, H); const q = claro(i, W0, H0, g);
    if (!pe) { x.drawImage(q, ox, oy, W0 * S, H0 * S); return c; }
    // em pé: o céu e a areia da própria imagem, espelhados, continuam para cima e para baixo; as emendas se dissolvem
    const y0 = oy, y1 = oy + H0 * S, bs = eco ? q : claro(im[0], W0, H0, g), k = S * D, e = 64;
    const tira = (px, py, pw, ph, dx, dy, lar, alt, vy, vx) => { x.save(); x.translate(vx ? dx + lar : dx, vy ? dy + alt : dy); x.scale(vx ? -1 : 1, vy ? -1 : 1); x.drawImage(bs, px * k, py * k, pw * k, ph * k, 0, 0, lar, alt); x.restore(); };
    const cx0 = eco ? 1000 : clamp(-ox / S, 0, W0), cw = eco ? 600 : Math.min(W0 - cx0, W / S), altC = 330 * S;
    for (let n = 0, y = y0; y + altC > 0; n++, y -= altC) tira(cx0, 0, cw, 330, 0, y, W, altC + 1, n % 2 === 1);
    const altA = 200 * S, larA = 300 * S; for (let n = 0, y = y1 - e; y < H; n++, y += altA) for (let j = 0, xx = 0; xx < W; j++, xx += larA) tira(1295, 690, 300, 200, xx, y, larA + 1, altA + 1, n % 2 === 0, j % 2);
    const qx = q.getContext('2d'); qx.setTransform(1, 0, 0, 1, 0, 0); qx.globalAlpha = 1; qx.globalCompositeOperation = 'destination-in'; let gr = qx.createLinearGradient(0, 0, 0, q.height); const d = e * D / q.height; gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(eco ? d * .45 : d, '#000'); gr.addColorStop(1 - d, '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)'); qx.fillStyle = gr; qx.fillRect(0, 0, q.width, q.height);
    x.drawImage(q, ox, oy, W0 * S, H0 * S);
    gr = x.createLinearGradient(0, 0, 0, y0 + 30); gr.addColorStop(0, 'rgba(5,8,13,.8)'); gr.addColorStop(1, 'rgba(5,8,13,0)'); x.fillStyle = gr; x.fillRect(0, 0, W, y0 + 30);
    gr = x.createLinearGradient(0, y1 - 110, 0, y1 + (H - y1) * .75); gr.addColorStop(0, 'rgba(7,8,11,0)'); gr.addColorStop(.4, `rgba(7,8,11,${eco ? .8 : .6})`); gr.addColorStop(1, 'rgba(7,8,11,.96)'); x.fillStyle = gr; x.fillRect(0, y1 - 110, W, H - y1 + 112);
    return c;
  };
  const mede = () => {
    W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, W * H > 1.2e6 ? 1.5 : 2); cv.width = Math.round(W * D); cv.height = Math.round(H * D); pe = H > W;
    if (pe) { const x0 = eco ? 110 : 545, larg = eco ? 900 : 875; S = Math.max(W / larg, H * .46 / H0); ox = W / 2 - (x0 + larg / 2) * S; ox = clamp(ox, W - W0 * S, 0); oy = Math.max(0, H * .43 - H0 * S / 2); }
    else { S = Math.max(W / W0, H / H0); ox = clamp(W / 2 - (eco ? 700 : 940) * S, W - W0 * S, 0); oy = clamp(-(eco ? 30 : 85) * S, H - H0 * S, 0); }
    camada = eco ? { fim: fundoCheio(im[0], .12) } : { ini: fundoCheio(im[0], .3), fim: fundoCheio(im[3], .12), kr: claro(im[1], im[1].width, im[1].height, .3), le: claro(im[2], im[2].width, im[2].height, .2) };
  };
  const mede2 = () => { mede(); const y = pe ? Math.min(oy + H0 * S + 14, H - 160) : 0; dica.style.bottom = pe ? 'auto' : ''; dica.style.top = pe ? y + 'px' : ''; };
  mede2(); addEventListener('resize', mede2);
  const X = (x) => ox + x * S, Y = (y) => oy + y * S;

  // ---- som
  let vFrio = null, vFogo = null, acabou = false;
  const vol = (h, v, t = .35) => { if (!h || !A.ctx) return; const g = h.g.gain, n = A.ctx.currentTime, a = g.value; g.cancelScheduledValues(n); g.setValueAtTime(a, n); g.setTargetAtTime(v, n, t); };
  let volEm = 0;
  if (A.ctx) {
    if (!eco) { A.setZone('frio'); A.loop('assets/audio/sfx/fogo-vento.mp3', .0001, .02).then((h) => { vFrio = h; if (acabou) A.stop(h, .2); }); A.loop('assets/audio/fogo-loop.mp3', .0001, .02).then((h) => { vFogo = h; if (acabou) A.stop(h, .2); }); }
    A.buf('assets/audio/sfx/rajada-corpo.mp3');
  }

  // ---- estado
  const t0 = performance.now(); let ant = t0, raf = 0, T = 0;
  let p = 0, alvo = 0, chegou = eco ? 0 : null, mexeu = 0, sozinho = false, tecla = false, dedo = null, rajou = false, passoSom = 0, dicaT = null, cutuca = 0;
  const forca = () => { const r = chegou == null ? 0 : T - chegou - (eco ? 1.6 : 1.5); return r < 0 ? 0 : r < .9 ? r / .9 : Math.max(0, 1 - (r - .9) / 1.8); };   // a rajada forte (o pico do som vem 1,2 s depois do começo)
  const FIM = eco ? 6.2 : 6.4;
  const diz = (t) => { if (dicaT === t) return; dicaT = t; dica.classList.remove('on'); setTimeout(() => { if (dicaT !== t) return; dica.textContent = t; if (t) dica.classList.add('on'); }, t ? 60 : 450); };

  // ---- areia
  const dirV = eco ? 1 : -1, N = Math.round(clamp(W * H / 4200, 70, 210) * (parado ? .4 : 1)), gr = [], fa = [];
  const topo = () => (pe ? -oy / S * .85 : 40);
  const nasce = (g, solto) => { g.y = topo() + Math.random() * (820 - topo()); g.v = (620 + Math.random() * 620) * (parado ? .45 : 1); g.c = 16 + Math.random() * 42; g.a = .16 + Math.random() * .42; g.th = Math.random(); g.q = 14 + Math.random() * 16; g.x = eco ? (solto ? Math.random() * W0 : -40 - Math.random() * 500) : (solto ? Math.random() * W0 : W0 + 40 + Math.random() * 500); g.b = false; return g; };
  for (let i = 0; i < N; i++) gr.push(nasce({}, true));
  const bate = (x, y, f) => { if (fa.length > 170) return; const n = 1 + (Math.random() < f ? 1 : 0); for (let i = 0; i < n; i++) { const up = Math.random() < .55 ? -1 : 1; fa.push({ x, y, vx: -dirV * (30 + Math.random() * 130), vy: up * (60 + Math.random() * 190), t: 0, d: .28 + Math.random() * .4, r: .8 + Math.random() * 1.5 }); } };

  // ---- comando: arrastar em qualquer lugar, ou a seta. Toque curto dá um passo pequeno e mostra o gesto
  const curso = () => (pe ? Math.min(W * .5, 210) : clamp(DIST * S * 1.5, 150, 260));
  const usa = () => { mexeu = T; sozinho = false; };
  const pd = (ev) => { if (ev.target === prox) return; ev.preventDefault(); if (eco || chegou != null || dedo) return; dedo = { id: ev.pointerId, x: ev.clientX, p: alvo, max: 0 }; usa(); };
  const pm = (ev) => { if (!dedo || ev.pointerId !== dedo.id || chegou != null) return; const dx = dedo.x - ev.clientX; dedo.max = Math.max(dedo.max, Math.abs(dx)); alvo = clamp(dedo.p + dx / curso(), 0, 1); if (Math.abs(dx) > 4) usa(); };
  const pu = (ev) => { if (!dedo || ev.pointerId !== dedo.id) return; if (dedo.max < 8 && chegou == null) { alvo = clamp(alvo + .07, 0, 1); cutuca = T; } dedo = null; };
  const kd = (ev) => { if (ev.key === 'ArrowLeft' && !eco) { ev.preventDefault(); ev.stopPropagation(); tecla = true; usa(); } else if (['ArrowRight', 'Escape', ' ', 'Enter'].includes(ev.key)) { ev.preventDefault(); ev.stopPropagation(); if (!ev.repeat && T > .5) termina(600); } };
  const ku = (ev) => { if (ev.key === 'ArrowLeft') { tecla = false; mexeu = T; } };
  const perde = () => { tecla = false; dedo = null; };
  const nada = (ev) => ev.preventDefault();
  el.addEventListener('pointerdown', pd); addEventListener('pointermove', pm); addEventListener('pointerup', pu); addEventListener('pointercancel', pu); el.addEventListener('contextmenu', nada);
  addEventListener('keydown', kd, true); addEventListener('keyup', ku, true); addEventListener('blur', perde);
  prox.onclick = () => termina(600);

  function termina(ms) {
    if (acabou) return; acabou = true; el.style.setProperty('--sai', ms + 'ms'); 
    removeEventListener('resize', mede2); removeEventListener('pointermove', pm); removeEventListener('pointerup', pu); removeEventListener('pointercancel', pu);
    removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true); removeEventListener('blur', perde);
    A.stop(vFrio, 1); A.stop(vFogo, 1.6); if (!eco && A.zoneH) vol(A.zoneH, .36, .8);
    // a página nova é montada por baixo antes de a cena sumir: não pisca a página velha
    document.body.classList.remove('mg-on', 'cena-viva'); el.classList.add('sai'); resolve();
    setTimeout(() => { cancelAnimationFrame(raf); el.remove(); }, ms);
  }

  const luz = (x, y, r, cor, a) => { if (a <= .004) return; const g = cx.createRadialGradient(X(x), Y(y), 0, X(x), Y(y), r * S); g.addColorStop(0, `rgba(${cor},${a.toFixed(3)})`); g.addColorStop(1, `rgba(${cor},0)`); cx.fillStyle = g; cx.fillRect(X(x - r), Y(y - r), 2 * r * S, 2 * r * S); };

  function passo(t) {
    raf = requestAnimationFrame(passo); const dt = Math.min(.05, (t - ant) / 1000); ant = t; T = (t - t0) / 1000;
    // --- quem anda
    if (chegou == null) {
      if (tecla) { alvo = clamp(alvo + dt * .42, 0, 1); mexeu = T; }
      const calma = T - mexeu;
      if (!dedo && !tecla && ((!mexeu && T > 13) || (mexeu && calma > 7))) sozinho = true;
      if (sozinho) alvo = clamp(alvo + dt * .2, 0, 1);
      const v = (alvo - p) * Math.min(1, dt * 5); p += clamp(v, -dt * .7, dt * .7);   // Kronk ser pesado: vem atrás do dedo
      passoSom += Math.abs(v); if (passoSom > .3) { passoSom = 0; if (A.ctx) A.sfx('passos-areia', .28); }
      if (T > 3.4 && p < .3 && !sozinho) diz(U(toque ? 'cenaFrioToque' : 'cenaFrioPC')); else if (p > .45 || sozinho) diz('');
      if (p > .93) { chegou = T; p = 1; dedo = null; diz(''); el.classList.add('chegou'); }
    }
    const dc = chegou == null ? -1 : T - chegou, troca = eco ? 1 : suave((dc - .25) / .7), f = forca();
    if (chegou != null && !rajou && dc > (eco ? 1.1 : 1.2)) { rajou = true; if (A.ctx) A.sfx('rajada-corpo', eco ? .8 : .95); }
    if (chegou != null && dc > FIM) termina(1300);
    const q = eco ? 1 : p;
    if (A.ctx && !acabou && T - volEm > .12) { volEm = T; vol(vFrio, .75 * (1 - q)); vol(vFogo, .1 + .6 * q); if (!eco && A.zoneH) vol(A.zoneH, .36 * (1.25 - .8 * q)); }

    // --- desenho
    cx.setTransform(D, 0, 0, D, 0, 0); cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over';
    const treme = parado ? 0 : f * 1.6, zoom = parado || eco ? 1 : 1 + .035 * suave(Math.max(0, dc) / 6);
    if (zoom > 1 || treme) { const cxx = X(900), cyy = Y(500); cx.translate(cxx + Math.sin(T * 47) * treme * .6, cyy + Math.sin(T * 39) * treme * .4); cx.scale(zoom, zoom); cx.translate(-cxx, -cyy); }
    const chama = .5 + .5 * Math.sin(T * 9 + Math.sin(T * 5.3) * 2), agit = (1 - q) * (.5 + .5 * Math.sin(T * 21 + Math.sin(T * 13) * 2));
    if (troca < 1) {
      cx.drawImage(camada.ini, 0, 0, W, H);
      const frio = 1 - p;
      luz(680, 560, 420, '5,9,20', .62 * frio);
      areia(dt, dc, f, false);
      const dx = DIST * (1 - p), bob = parado ? 0 : Math.sin(T * 1.7) * 1.1;
      // a sombra dele na areia
      cx.save(); cx.translate(X(1150 + dx), Y(782)); cx.scale(1, .13); const sg = cx.createRadialGradient(0, 0, 0, 0, 0, 190 * S); sg.addColorStop(0, 'rgba(3,5,9,.6)'); sg.addColorStop(1, 'rgba(3,5,9,0)'); cx.fillStyle = sg; cx.beginPath(); cx.arc(0, 0, 190 * S, 0, 6.3); cx.fill(); cx.restore();
      cx.drawImage(camada.kr, X(POS.kronk[0] + dx), Y(POS.kronk[1]) + bob, im[1].width * S, im[1].height * S);
      cx.drawImage(camada.le, X(POS.lenha[0]), Y(POS.lenha[1]), im[2].width * S, im[2].height * S); cx.globalAlpha = 1;
      luz(715, 735, 270, '4,6,14', .74 * frio + .2 * agit * frio); luz(715, 690, 150, '4,6,14', .5 * frio);   // o vento deita o fogo
      cx.globalCompositeOperation = 'lighter'; luz(715, 710, 340, '255,130,50', (.03 + .2 * p) * (.8 + .2 * chama)); luz(690, 500, 170, '255,150,80', .13 * p); cx.globalCompositeOperation = 'source-over';
      if (chegou == null && T > 3.6 && p < .3 && !sozinho) setas(dx);
    }
    if (troca > 0) { cx.globalAlpha = troca; cx.drawImage(camada.fim, 0, 0, W, H); cx.globalAlpha = 1; if (!eco) { cx.globalCompositeOperation = 'lighter'; luz(715, 700, 360, '255,130,50', .12 * troca * (.8 + .2 * chama)); cx.globalCompositeOperation = 'source-over'; } }
    if (troca >= 1) areia(dt, dc, f, true);
    // a nuvem de areia que cobre a troca de imagem
    if (!eco && dc >= 0 && dc < 1.5) { const n = Math.sin(Math.PI * clamp(dc / 1.4, 0, 1)); luz(1120, 420, 520, '120,104,84', .6 * n); luz(980, 620, 430, '110,94,76', .5 * n); }
    faisca(dt);
    // o frio: azul nas bordas, cresce enquanto ele a cobre
    const az = eco ? .22 + .3 * f : .12 + .3 * p + .22 * f; const v2 = cx.createRadialGradient(W / 2, Y(560), Math.min(W, H) * .3, W / 2, Y(520), Math.max(W, H) * .72); v2.addColorStop(0, 'rgba(24,44,78,0)'); v2.addColorStop(1, `rgba(20,38,70,${az.toFixed(3)})`); cx.fillStyle = v2; cx.fillRect(-20, -20, W + 40, H + 40);
  }

  // três riscos curtos do lado de Kronk, para o lado dela
  function setas(dx) { const x = X(752 + dx), y = Y(560), b = T - cutuca < 1.2 ? 1 : .62; cx.lineWidth = 2.5; cx.lineCap = 'round'; cx.lineJoin = 'round';
    for (let i = 0; i < 3; i++) { const a = b * (.25 + .75 * Math.max(0, Math.sin(T * 3.4 - i * .8))); cx.strokeStyle = `rgba(255,232,190,${a.toFixed(3)})`; const xx = x - 12 - i * 13; cx.beginPath(); cx.moveTo(xx, y - 9); cx.lineTo(xx - 8, y); cx.lineTo(xx, y + 9); cx.stroke(); } }

  function areia(dt, dc, f, curvo) {
    const k = 1 + f * .7; cx.lineWidth = Math.max(1, 1.5 * Math.min(1.3, S * 1.3)); cx.lineCap = 'round';
    const cont = eco ? C_NOITE : curvo ? C_CURVO : C_PE, des = eco || curvo ? 0 : DIST * (1 - p);
    for (const g of gr) {
      const x1 = g.x; g.x += dirV * g.v * k * dt; const yy = g.y + Math.sin(T * 2.2 + g.q) * 6;
      const c = contorno(cont, yy), cc = c == null ? null : c + des;
      const barra = cc != null && (eco || curvo || g.th < p * 1.04);
      if (barra && !g.b && (eco ? x1 <= cc && g.x >= cc : x1 >= cc && g.x <= cc)) { bate(cc, yy, .4 + f); nasce(g); g.x -= dirV * Math.random() * 200 * (1 - f); continue; }
      if (barra && (eco ? g.x > cc : g.x < cc)) { if (!g.b) nasce(g, false); continue; }   // atrás dele não passa vento
      if (eco && yy > 640 && g.x > 640 && g.x < 1240) { nasce(g); continue; }              // a cria, no abrigo dele
      if (eco ? g.x > W0 + 80 : g.x < -80) { nasce(g); continue; }
      cx.strokeStyle = `rgba(226,214,190,${(g.a * (.72 + .5 * f)).toFixed(3)})`; cx.beginPath(); cx.moveTo(X(g.x), Y(yy)); cx.lineTo(X(g.x - dirV * g.c * k), Y(yy - 2)); cx.stroke();
    }
  }
  function faisca(dt) { for (let i = fa.length - 1; i >= 0; i--) { const s = fa[i]; s.t += dt; if (s.t > s.d) { fa.splice(i, 1); continue; } s.x += s.vx * dt; s.y += s.vy * dt; s.vx += dirV * 260 * dt; const a = 1 - s.t / s.d; cx.fillStyle = `rgba(240,226,198,${(.8 * a).toFixed(3)})`; cx.beginPath(); cx.arc(X(s.x), Y(s.y), Math.max(.7, s.r * Math.min(1.2, S * 1.5)), 0, 6.3); cx.fill(); } }

  requestAnimationFrame(() => el.classList.add('on')); raf = requestAnimationFrame(passo);
  if (window.__CENA_DEBUG) window.__cv = () => ({ T, p, alvo, chegou, sozinho, dica: dica.textContent, on: dica.classList.contains('on'), fa: fa.length });
}
})();
