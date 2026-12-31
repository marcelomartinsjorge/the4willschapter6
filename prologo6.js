/* ==========================================================================
   CAP. VI · O PRÓLOGO (v6.20) · as sete idades antes dos 21
   A memória de um menino: a tela é estreita e o som chega abafado; a cada idade, um pouco menos.
   Entre uma idade e outra, o sol passa pela cena uma vez por seca. Aos 21 o Kronk acorda de olho
   fechado, a barriga fala, e a tela se abre inteira. A voz dele só existe desse ponto em diante.
   ========================================================================== */
(() => {
'use strict';
const L = window.LIVRO, P = L.paginas;
const T = (pt, en) => { window.LIVRO_EN[pt] = en; return pt; };
T('Prólogo', 'Prologue');
const SECAS = [0, 2, 4, 7, 11, 13, 16, 18, 21];
// meia largura e meia altura do que se vê (em % da tela), e o corte dos agudos do fundo
const VE = [null, [33, 42], [38, 47], [44, 53], [51, 60], [59, 68], [68, 77], [78, 88]], HZ = [20000, 750, 1100, 1700, 2800, 4600, 7500, 12000];
const parado = matchMedia('(prefers-reduced-motion: reduce)').matches, bot = () => !!window.__JOGO_BOT;
const nIdade = (p) => { let k = P.indexOf(p), n = 0; for (let i = 0; i <= k; i++) if (/^i\d$/.test(P[i].id)) n = +P[i].id[1]; return n; };
const idade = (p) => { const n = nIdade(p); return n >= 1 && n <= 7 ? n : 0; };
const el = document.createElement('div'); el.id = 'memoria'; el.setAttribute('aria-hidden', 'true'); document.body.appendChild(el);
const tit = document.createElement('div'); tit.id = 'titulo6'; tit.setAttribute('aria-hidden', 'true'); document.body.appendChild(tit);
let A = null, ctx = null, tAbre = 0;
const som = (hz, s) => { if (!A || !A.ctx || !A.abafa) return; const t = A.ctx.currentTime; A.abafa.frequency.cancelScheduledValues(t); A.abafa.frequency.setTargetAtTime(hz, t, s); };
const FECHADO = 'olho';
function pagina(p, st, c) {
  A = c.A; ctx = { st, c };
  const n = nIdade(p), i = idade(p); let modo = '';
  tit.className = ''; clearTimeout(tAbre);
  if (i) modo = 'idade'; else if (p.id === 'i8') modo = 'idade'; else if (p.id === 'k8a.1' && !st.feitos.abriu) modo = FECHADO;
  const v = VE[i || 7]; el.style.setProperty('--rx', v[0] + '%'); el.style.setProperty('--ry', v[1] + '%');
  el.className = modo; el.dataset.lado = document.body.classList.contains('lado-dir') ? 'esq' : 'dir';
  document.body.classList.toggle('prologo', !!i);
  som(modo === FECHADO ? 420 : HZ[modo ? (i || 7) : 0], modo === FECHADO ? .5 : 1.2);
}
// o olho abre (k8a, na linha do ronco)
function abre() {
  const { st, c } = ctx || {}; if (!st || st.feitos.abriu) return; st.feitos.abriu = 1;
  el.className = parado ? '' : 'abrindo'; som(20000, .12);
  tit.innerHTML = `<small>${c.U('capN')}</small><b>${L.titulo}</b><i>${document.documentElement.lang === 'en' ? L.subtituloEn : L.subtitulo}</i>`;
  tAbre = setTimeout(() => { el.className = ''; tit.className = 'on'; tAbre = setTimeout(() => { tit.className = ''; }, 4200); }, parado ? 200 : 1500);
}
// a régua das secas no cartão: um risco por seca, os que já passaram acesos
function cartao(p, tr) {
  const m = /^i(\d)$/.exec(p.id || ''); if (!m) return ''; const n = SECAS[+m[1]];
  return `${+m[1] < 8 ? `<p class="ct-prologo">${tr('Prólogo')}</p>` : ''}<span class="ct-secas" aria-hidden="true">${Array.from({ length: 21 }, (_, k) => `<i class="${k < n ? 'foi' : ''}${k === 20 ? ' fim' : ''}" style="--k:${k}"></i>`).join('')}</span>`;
}
const secasAte = (p) => { const m = /^i(\d)$/.exec(p.id || ''); return m && +m[1] > 1 && !parado ? SECAS[+m[1]] - SECAS[+m[1] - 1] : 0; };
// o sol passa uma vez por seca (toque ou tecla pula)
function secas(n, a) {
  return new Promise((ok) => {
    const d = document.createElement('div'); d.id = 'secas'; d.innerHTML = '<i></i>'; document.body.appendChild(d); const s = d.firstChild; const dur = bot() ? 60 : 640; let fim = false, t = [];
    const sai = () => { if (fim) return; fim = true; t.forEach(clearTimeout); removeEventListener('pointerdown', sai, true); removeEventListener('keydown', tecla, true); d.classList.add('sai'); setTimeout(() => d.remove(), 450); ok(); };
    const tecla = (e) => { if (['ArrowRight', 'Enter', ' '].includes(e.key)) { e.preventDefault(); e.stopPropagation(); sai(); } };
    requestAnimationFrame(() => d.classList.add('on'));
    for (let k = 0; k < n; k++) t.push(setTimeout(() => { if (s.animate) s.animate([{ transform: 'translate(-75vw, 34vh)', opacity: 0 }, { transform: 'translate(-34vw, 2vh)', opacity: 1, offset: .28 }, { transform: 'translate(0, -8vh)', opacity: 1, offset: .5 }, { transform: 'translate(34vw, 2vh)', opacity: 1, offset: .72 }, { transform: 'translate(75vw, 34vh)', opacity: 0 }], { duration: dur * 1.1, easing: 'linear' }); if (a && a.ctx) a.hiss(dur / 1000, 300, .6, .035); }, 250 + k * dur));
    t.push(setTimeout(sai, 250 + n * dur + 120));
    setTimeout(() => { if (!fim) { addEventListener('pointerdown', sai, true); addEventListener('keydown', tecla, true); } }, 300);
  });
}
window.PROLOGO6 = { pagina, abre, cartao, secas, secasAte, idade };
})();
