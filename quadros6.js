/* ==========================================================================
   CAP. VI · QUADROS, IMAGENS E NOMES (v6.20), como nos Caps. I a V
   Uma cena longa vira dois ou mais quadros: um assunto por imagem. O texto NÃO muda: aqui só se diz
   quantos parágrafos (na ordem do capitulo6.js) entram em cada quadro, e com que imagem.
   O último quadro fica com o nome antigo da tela: escolha, jogo e save continuam valendo.
   ========================================================================== */
(() => {
'use strict';
const L = window.LIVRO, P = L.paginas;
const T = (pt, en) => { window.LIVRO_EN[pt] = en; return pt; };
const IMG = (n) => 'assets/images/' + n + '.jpg', VID = (n) => 'assets/video/' + n + '.mp4', MASC = (n) => 'assets/images/mascaras/' + n + '.png';
const F = (n, o) => Object.assign({ img: IMG(n), dim: .42 }, o || {}), V = (n, o) => Object.assign({ video: VID(n), img: IMG(n), kb: 'none', dim: .4 }, o || {});
const DIR = { lado: 'dir' }, UMA = { umaVez: true };
const acha = (id) => P.find((p) => p.id === id);
const af = (st, k) => (st.af && st.af[k]) || 0, comGup = (st) => af(st, 'gup') >= 1, umBraco = (st) => (st.c5 || {}).tukk === 'sem_braco', temCarne = (st) => st.escolhas.caca21 !== 'comer';
// a ordem antiga, para quem tem um jogo salvo só com o número da página
L.ordemV619 = P.map((p) => p.id);

// ---------------------------------------------------------------- 1 · troca de imagem ou de lado, sem dividir
const FUNDO = {
  i2: F('k2-couro-fresta', { dim: .5 }),
  k2b: F('k2-couro-rostos', { dim: .5, ...DIR }),
  k3e: F('k3-lagarto', { clima: 'areia', alto: true, foco: '50% 80%', ...DIR }),
  k3g: F('k3-ritual-hessa', { dim: .45, clima: 'brasas', ...DIR }),
  k4c: F('k4-carne-mao', { dim: .42, clima: 'brasas', ...DIR }),
  i5: F('k5-morro-longe', { dim: .5, clima: 'poeira', ...DIR }),
  k5a: F('k5-morro-costas', { clima: 'poeira', ...DIR }),
  i6: V('k6-maquinas', { dim: .5, ...DIR }),
  k6a: V('k6-escudos', { clima: 'poeira', ...DIR }),
  k6b: V('k6-corrida', { dim: .45, clima: 'poeira', ...UMA }),
  k6c: F('k6-goelas-tomadas', { alto: true, foco: '60% 80%' }),
  i7: F('k7-roda-velhos', { dim: .5, clima: 'brasas', ...DIR }),
  i8: F('k6-goelas-poco', { dim: .5, clima: 'poeira', ...DIR }),
  'k8g-barriga': F('k8-figado-perto', { clima: 'brasas', ...DIR }),
  'k8g-ikk': (st) => F(af(st, 'ikk') >= 2 ? 'k8-ikk' : 'k8-ikk-maos', { dim: .45, clima: 'brasas', ...DIR }),
  k8g2: F('k8-hessa-so', { dim: .4 }),
  k8o2: V('k8-hessa-rosto', { dim: .3, clima: 'estrelas', ...DIR }),
  k8o3: V('k8-hessa-dois', { dim: .3, clima: 'estrelas', ...DIR }),
  k8p: V('k8-hessa-rosto', { dim: .3, ...DIR }),
  k8o: (st) => (st.feitos['cv:k8o'] ? F('k8-hessa-abrigo', { dim: .34, clima: 'estrelas', ...DIR }) : V('k8-hessa-dois', { dim: .32, clima: 'estrelas', ...DIR })),
  k8q: (st) => (temCarne(st) ? F('k8-mao-hessa', { dim: .45, mascara: MASC('k8-mao-hessa'), dx: 14 }) : F('k8-mao-hessa-vazia', { dim: .45, dx: 14 })),
  k8r2: F('k8-pintura-so', { dim: .5, clima: 'poeira', ...DIR }),
  k8u: F('k8-rangido', { dim: .38, ...DIR }),
  k8v3: F('k8-fogueiras-poucas', { dim: .45, clima: 'brasas' }),
  k8w: F('k8-ultima-noite-so', { dim: .42, clima: 'estrelas', ...DIR }),
  k8x: (st) => F(comGup(st) ? 'k8-ultima-noite' : 'k8-ultima-noite-so', { dim: .4, dx: comGup(st) ? -23 : 0, kb: 'out', clima: 'estrelas', ...DIR }),
};
Object.keys(FUNDO).forEach((id) => { acha(id).fundo = FUNDO[id]; });
acha('k8r').escolha.opcoes.forEach((o) => { if (o.fundo) { o.fundo = Object.assign({}, o.fundo); delete o.fundo.lado; } });   // as duas fotos foram espelhadas: a caixa não pula mais de lado
acha('k8p').olhar.para = true;                       // no último ar, a imagem para
acha('k8q').comer.mao = (st) => !temCarne(st);       // sem carne: segurar a mão, e não "comer"
T('Segurar', 'Hold'); T('Segure.', 'Hold.');
// "Sol vir": a última linha traz a manhã
acha('k8x').sons.push({ p: -1, faz: (A, st) => window.__LIVRO.setFundo(F(comGup(st) ? 'k8-ultima-manha' : 'k8-ultima-manha-so', { dim: .3, dx: comGup(st) ? -23 : 0, kb: 'none', clima: 'poeira', ...DIR })) });
// o nome e o rosto da Ikk só aparecem quando ela aparece
{ const a = acha('k4a').texto, b = acha('k4b').texto; const k = a.findIndex((t) => t && t.cheiro === 'ikk'); a[k] = a[k].t; const j = b.findIndex((t) => typeof t === 'string' && /Pequena chamar Ikk/.test(t)); b[j] = { t: b[j], cheiro: 'ikk' }; }
// a roda range na tela que dá nome a ele; a corneta toca junto da frase dela
acha('k6c').sons = [{ sfx: 'rente-roda1', p: 2, v: .55 }];
acha('k8u').sons = acha('k8u').sons.filter((s) => s.sfx !== 'corneta-recuo');

// ---------------------------------------------------------------- 2 · quem fala
const QUEM = {
  cinza: [T('Grande de mão de cinza', 'Big one with ash hands'), '#c9c0b2'], grandes: [T('Os grande', 'The big ones'), '#d8b98a'], novo: [T('Um novo', 'A young one'), '#e0906a'],
  grakh: [T('Os Grakh', 'The Grakh'), '#d8b98a'], velhos: [T('Os velho', 'The old ones'), '#b9ad9a'], homem: [T('Homem', 'Man'), '#e58f86'], mae: [T('A mãe', 'The mother'), '#d9a9b8'],
};
const COR = { hessaJ: '#f0b25a', hessa: '#f0b25a', ikk: '#9fc6a0', ikkP: '#9fc6a0', dorgh: '#e0906a', gup: '#a9c7de', velho: '#c9c0b2' };
{ const base = L.falante; L.falante = (id, st) => { if (QUEM[id]) return { nome: QUEM[id][0], rosto: null, cor: QUEM[id][1] }; const f = base(id, st); return f ? Object.assign({ cor: COR[id] }, f) : f; }; }
const FALAS = { k2c: 'cinza', k4c2: 'cinza', k5b2: 'grandes', k5c: 'cinza', k5d: 'novo', k6c: 'grakh', k7a: 'velhos', k8n: 'homem', k8v2: 'mae' };
Object.entries(FALAS).forEach(([id, q]) => { const p = acha(id); ['texto', 'depois'].forEach((c) => { if (Array.isArray(p[c])) p[c] = p[c].map((t) => (typeof t === 'string' && t.startsWith('—') ? { t, quem: q } : t && t.t && !t.quem && t.t.startsWith('—') ? Object.assign({}, t, { quem: q }) : t)); }); });

// ---------------------------------------------------------------- 3 · quadros
const COPIA = ['zona', 'nevoa', 'se'], SO_NO_PRIMEIRO = ['aoEntrar', 'fome', 'parte'];
function quadros(id, lista) {
  const p = acha(id), k = P.indexOf(p), txt = p.texto, novos = []; let a = 0;
  const soma = lista.reduce((s, q) => s + q.n, 0); if (soma !== txt.length) { console.error('quadros: ' + id + ' tem ' + txt.length + ' parágrafos, não ' + soma); return; }
  lista.forEach((q, i) => {
    const ultimo = i === lista.length - 1, alvo = ultimo ? p : { id: id + '.' + (i + 1) };
    if (!ultimo) { COPIA.forEach((c) => { if (c in p) alvo[c] = p[c]; }); if (i === 0) SO_NO_PRIMEIRO.forEach((c) => { if (c in p) alvo[c] = p[c]; }); }
    alvo._t = txt.slice(a, a + q.n); a += q.n; alvo.fundo = q.f; novos.push([alvo, q.sons]);
  });
  SO_NO_PRIMEIRO.forEach((c) => { delete p[c]; }); delete p.sons;
  novos.forEach(([q, s]) => { if (s) q.sons = s; q.texto = q._t; delete q._t; });
  P.splice(k, 1, ...novos.map(([q]) => q));
}
const ABRE = { faz: () => window.PROLOGO6 && window.PROLOGO6.abre(), p: 1 }, RONCO = { fn: (A) => A.ronco(1), p: 1 };   // 'faz' vale também com o som desligado

quadros('k3c', [
  { n: 1, f: F('k3-hessa-guarda', { clima: 'areia' }), sons: [{ sfx: 'bastao', p: 0, v: .5 }] },
  { n: 7, f: F('k3-hessa-braco', { dim: .42, clima: 'areia' }) }]);
quadros('k8a', [
  { n: 3, f: F('k8-despertar', { dim: .34, kb: 'out', foco: '55% 50%' }), sons: [ABRE, RONCO] },
  { n: 3, f: (st) => (comGup(st) ? F('k8-gup', { dim: .38, ...DIR }) : F('k8-hessa-so', { dim: .4 })), sons: [{ sfx: 'respira', p: 1, v: .55 }] }]);
quadros('k8h', [
  { n: 3, f: V('k8-conselho', { dim: .34, clima: 'brasas' }), sons: [{ sfx: 'rangido-longe', p: 0, v: .5 }] },
  { n: 2, f: V('k8-hessa-rosto', { dim: .3, clima: 'brasas', ...DIR }) },
  { n: 5, f: V('k8-conselho', { dim: .34, clima: 'brasas' }) }]);
quadros('k8n', [
  { n: 6, f: F('k8-pao', { dim: .3 }) },
  { n: 4, f: F('k8-pao-roda', { dim: .3 }), sons: [{ sfx: 'rangido-roda', p: 1, v: .6 }] }]);
quadros('k8r', [
  { n: 1, f: V('k8-pira', { dim: .4, clima: 'brasas' }), sons: [{ sfx: 'choro-grakh', p: 0, v: .5 }] },
  { n: 1, f: F('k8-maca-hessa', { dim: .4, clima: 'brasas', ...DIR }) },
  { n: 3, f: V('k8-pira', { dim: .4, clima: 'brasas' }) }]);
quadros('k8s', [
  { n: 5, f: (st) => F(af(st, 'velho') >= 1 ? 'k8-pintura' : 'k8-pintura-so', { dim: .42, clima: 'poeira', ...DIR }), sons: [{ sfx: 'tambores-guerra', p: 0, v: .55 }] },
  { n: 4, f: (st) => (comGup(st) ? F('k8-gup-rosto', { dim: .38, clima: 'poeira', foco: '50% 40%', dx: -22, ...DIR }) : F('k8-pintura-bando', { dim: .4, clima: 'poeira', ...DIR })) }]);
quadros('k8v', [
  { n: 5, f: F('k8-recuo-volta', { dim: .3, clima: 'poeira', alto: true }), sons: [{ sfx: 'corneta-recuo', p: 0, v: .5 }, { sfx: 'choro-grakh2', p: 1, v: .45 }] },
  { n: 6, f: (st) => F(af(st, 'dorgh') >= 2 ? 'k8-recuo-fila' : 'k8-recuo-fila-sem-dorgh', { dim: .3, clima: 'poeira' }) }]);
quadros('k8v2', [
  { n: 2, f: F('k8-fogueiras', { dim: .45, clima: 'brasas' }), sons: [{ sfx: 'choro-grakh', p: 1, v: .4 }] },
  { n: 1, f: F('k8-mae-cinza-longe', { dim: .3 }) },
  { n: 8, f: (st) => F(umBraco(st) ? 'k7-velho-um-braco-perto' : 'k7-velho-perto', { dim: .42, clima: 'brasas' }) },
  { n: 3, f: F('k8-mae-cinza', { dim: .22, alto: true }) }]);   // caixa no alto: a fogueira apagada fica à vista
})();
