// Cap. VI · "Rente na areia" (k8l, no lugar da Tocha). Primeira pessoa: o dedo puxa a areia e o corpo do Kronk vem atrás.
// MUNDO: as regras, sem desenho (os robôs jogam este mesmo código). JOGO: o desenho, o som e o dedo.
(() => {
'use strict';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const FIM = 31, VAO = 8.8;
function mundo(op = {}) {
  const m = {
    t: 0, k: { x: 0, z: 0, vx: 0, vz: 0 }, pend: { x: 0, z: 0 }, raio: 0, expo: 0, visto: 0, barulho: 0, estado: 'joga', tEst: 0, volta: { x: 0, z: 0 }, parado: 0, ev: [], toque: !!op.toque, fome: !!op.fome, luzK: 0,
    pedras: [
      { x: .25, z: 4.9, r: .82, n: 1 }, { x: -1.9, z: 8.6, r: .6, n: 2 },
      { x: -.25, z: 11.9, r: .85, n: 2 }, { x: 1.9, z: 15.6, r: .6, n: 1 }, { x: .2, z: 18.4, r: .82, n: 1 },
      { x: -.1, z: 24.6, r: .9, n: 1 }, { x: -2.1, z: 28.4, r: .7, n: 2 }],
    // nenhuma ronda alcança o ponto de volta de uma pedra grande, nem a que já ficou para trás (renasce.js confere)
    tochas: [
      { z: 7.6, tipo: 'vai', amp: 6.6, v: 1.45, fase: 2.2, R: 2.5 },
      { z: 14.3, tipo: 'vai', amp: 5.6, v: 1.75, fase: 3.6, R: 2.4 }, { z: 20.5, tipo: 'vai', amp: 5.6, v: 1.95, fase: 9.5, R: 2.4 },
      { z: 27, tipo: 'fila', i: 0, v: 1.9, R: 2.4 }, { z: 27, tipo: 'fila', i: 1, v: 1.9, R: 2.4 }, { z: 27, tipo: 'fila', i: 2, v: 1.9, R: 2.4 }],
  };
  m.tochas.forEach((c) => { c.x = 0; c.dir = 1; c.p = c.fase || 0; c.ouve = 0; c.ox = 0; c.x = -9; });
  let fila = 1.2, foi = { x: 0, z: 0 };
  // a roda do poço: range 3,4 s a cada duas passagens da ronda da fila (cerca de 8 s)
  // a ajuda cresce sozinha: conta só a tentativa que durou (quem martela não ganha) e o tempo preso no mesmo trecho
  m.tent = 0; let desde = 0, trecho = 0, herda = 0;
  const NIV = [{ v: 1, R: 1, l: 1 }, { v: .88, R: .93, l: 1 }, { v: .76, R: .85, l: 1.2 }, { v: .66, R: .75, l: 1.5 }, { v: .6, R: .62, l: 2 }, { v: .5, R: .42, l: 5 }, { v: .5, R: .3, l: 40 }];
  const ajuda = () => { const n = clamp(Math.floor(m.tent / 2) + Math.floor(Math.max(0, m.t - trecho - 20) / 9) + herda, 0, 6); m.nivel = n; const a = NIV[n]; return { v: a.v * (m.toque ? .92 : 1), R: a.R, l: a.l }; };
  m.puxa = (dx, dz) => { if (m.estado !== 'joga') return; m.pend.x = clamp(m.pend.x + dx, -1.2, 1.2); m.pend.z = clamp(m.pend.z + dz, -1.6, 2.6); };
  m.solta = () => { m.pend.x *= .55; m.pend.z *= .55; };
  m.luzEm = (x, z) => { let L = 0; for (const c of m.tochas) { const d = Math.hypot(c.x - x, c.z - z), R = c.Ra; if (d < R && !m.sombra(c, x, z)) L = Math.max(L, 1 - d / R); } return L; };
  m.sombra = (c, x, z) => { const ax = x - c.x, az = z - c.z, l2 = ax * ax + az * az; for (const s of m.pedras) { const u = ((s.x - c.x) * ax + (s.z - c.z) * az) / l2; if (u > .05 && u < 1 && Math.hypot(c.x + ax * u - s.x, c.z + az * u - s.z) < s.r * .92) return true; } return false; };
  m.passo = (dt) => {
    m.t += dt; const a = ajuda(), k = m.k;
    // as tochas
    fila += dt * 1.9 * a.v; const ph = fila / VAO; m.range = ((ph + 1.45) % 2) < .95; if (m.range && !m._r) m.ev.push('range'); m._r = m.range;
    for (const c of m.tochas) {
      c.Ra = c.R * a.R; const antes = c.x;
      if (c.tipo === 'fila') { const L = VAO * 3; c.x = ((fila + c.i * VAO) % L) - L / 2; c.dir = 1; }
      else {
        if (c.ouve > 0) { c.ouve -= dt; const al = c.alvo - c.x; if (Math.abs(al) > .1) { c.x += Math.sign(al) * Math.min(Math.abs(al), 2.5 * dt); c.dir = Math.sign(al); } if (c.ouve <= 0) c.surdo = 2.2; }
        else { c.surdo = Math.max(0, (c.surdo || 0) - dt); c.x += c.dir * c.v * a.v * dt; if (c.pausa > 0) { c.pausa -= dt; c.x = antes; } if (Math.abs(c.x) > c.amp && Math.sign(c.x) === c.dir) { c.x = c.amp * c.dir; c.dir *= -1; c.pausa = .5; } }
      }
      c.anda = Math.abs(c.x - antes) > dt * .3;
    }
    if (m.estado === 'visto') { m.tEst += dt; if (m.tEst > .75 && !m._v) { m._v = 1; k.x = m.volta.x; k.z = m.volta.z; k.vx = k.vz = 0; } if (m.tEst > 1.5) { m.estado = 'joga'; m._v = 0; m.paz = 1.5; m.onde = m.onde || []; for (const c of m.tochas) if (m.nivel < 3 && c.tipo === 'vai' && c.z > k.z && c.z - k.z < 7) { c.x = clamp(c.x, -1.6, 1.6); c.alvo = m.volta.x; c.ouve = 3.4 * (m.nivel >= 2 ? .6 : 1); } m.expo = 0; m.parado = 0; } m.pend.x = m.pend.z = 0; m.raio = 0; m.luzK = 0; return; }
    if (m.estado !== 'joga') return;
    // o corpo pesa: vem atrás da mão e escorrega um pouco depois
    const vm = 5, tx = clamp(m.pend.x / .15, -3, 3), tz = clamp(m.pend.z / .15, -3, vm), g = 1 - Math.exp(-dt * 9); k.vx += (tx - k.vx) * g; k.vz += (tz - k.vz) * g;
    let nx = k.x + k.vx * dt, nz = k.z + k.vz * dt; m.pend.x -= k.vx * dt; m.pend.z -= k.vz * dt;
    for (const s of m.pedras) { const d = Math.hypot(nx - s.x, nz - s.z), lim = s.r + .34; if (d < lim) { const ux = (nx - s.x) / (d || 1), uz = (nz - s.z) / (d || 1), bat = Math.hypot(k.vx, k.vz); nx = s.x + ux * lim; nz = s.z + uz * lim; if (bat > 1.6 && !s.bt) { m.ev.push('bate'); s.bt = 1; } if (bat < .3) s.bt = 0;
      // contornar: o corpo escorrega pela pedra enquanto ele puxa
      if (k.vz > .3 && uz < 0) { const lado = ux >= 0 ? 1 : -1; const e = Math.min(1, k.vz / 2.2) * dt * 1.25; nx += lado * e * -uz; nz += e * Math.abs(ux); } } }
    k.x = clamp(nx, -2.6, 2.6); k.z = Math.max(-.6, nz);
    const vel = Math.hypot(k.x - foi.x, k.z - foi.z) / dt; foi.x = k.x; foi.z = k.z; m.vel = (m.vel || 0) + (Math.min(vel, 6) - (m.vel || 0)) * (1 - Math.exp(-dt * 12));
    m.parado = m.vel < .25 ? m.parado + dt : 0;
    let r = Math.max(0, m.vel - 1.5) * 1.75; if (m.toque) r *= .88;
    if (m.fome && m.parado > 7) { m.parado = 1; m.ronco = .8; m.ev.push('ronco'); }
    if (m.ronco > 0) { m.ronco -= dt; r = Math.max(r, 2.6); }
    m.raio = m.range ? 0 : Math.max(r, m.raio - dt * 7);
    // quem ouve vem ver
    for (const c of m.tochas) if (c.tipo !== 'fila' && !(c.ouve > 0) && !(c.surdo > 0) && m.raio > 1 && Math.hypot(c.x - k.x, c.z - k.z) < m.raio + .3) { c.ouve = 2.4; c.alvo = clamp(k.x, -1.5, 1.5); m.barulho++; m.ev.push('ouve'); }
    // na fila, o barulho faz o ferro mais perto chamar os outros: é ser visto
    const grita = !m.range && !(m.paz > 0) && m.raio > 1 && m.tochas.some((c) => c.tipo === 'fila' && Math.hypot(c.x - k.x, c.z - k.z) < m.raio - .4);
    m.luzK = m.luzEm(k.x, k.z); const lim = (m.toque ? .62 : .5) * (a.l || 1);
    if (m.paz > 0) m.paz -= dt;   // um respiro ao voltar
    m.expo = m.luzK > .02 && !(m.paz > 0) ? m.expo + dt * (.45 + m.luzK * 1.3 + m.vel * .24) : Math.max(0, m.expo - dt * 2.4);
    if (m.expo > lim || grita) { m.visto++; if (m.t - desde > 6.5) m.tent++; desde = m.t; (m.onde = m.onde || []).push(+k.z.toFixed(1)); m.porque = grita ? 'som' : 'luz'; m.estado = 'visto'; m.tEst = 0; m.ev.push('visto'); return; }
    // o ponto de volta: a última pedra grande já alcançada
    for (const s of m.pedras) if (s.r > .75 && k.z > s.z - 1.45 && s.z - 1.6 > m.volta.z) { m.volta = { x: s.x, z: s.z - s.r - .36 }; herda = Math.max(0, (m.nivel || 0) - 2); trecho = m.t; m.tent = 0; }
    if (k.z >= FIM) { m.estado = 'fim'; m.ev.push('fim'); }
  };
  m.pr = () => clamp(m.k.z / FIM, 0, 1);
  return m;
}
if (typeof module !== 'undefined') { module.exports = { mundo, FIM }; return; }

// ---- as folhas de figura (24 quadros andando, 16 virando) e onde fica a cabeça da tocha em cada quadro
const ANDA = {"w":283,"h":560,"cols":6,"n":24,"topo":[[239.5,70.0],[241.1,71.7],[243.6,73.3],[247.0,74.2],[252.0,72.5],[253.6,71.7],[257.0,68.3],[260.3,66.7],[262.0,64.2],[262.0,62.5],[261.1,63.3],[260.3,64.2],[260.3,65.0],[260.3,65.8],[261.1,67.5],[262.8,68.3],[264.5,65.8],[264.5,63.3],[262.8,61.7],[260.3,60.8],[257.8,61.7],[256.1,62.5],[256.1,64.2],[256.1,66.7]],"pe":552,"eixo":139};
const VIRA = {"w":317,"h":582,"cols":4,"n":16,"topo":[[313.3,116.7],[293.3,116.7],[273.3,116.7],[232.5,103.3],[191.7,90.0],[152.5,70.0],[119,51],[91,37],[72,26],[55.7,17.5],[43.2,14.2],[17.5,15.8],[11.2,22.5],[18.2,23.3],[23.2,19.2],[27.7,20.8]],"pe":575,"eixo":183};
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;uniform vec2 R;uniform vec4 C;uniform float hor,tt,anel,anelA;uniform vec3 T[6];uniform vec4 B[6];uniform vec3 S[7];uniform vec4 G[6];uniform vec2 K;uniform sampler2D A;
float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec3 ar(vec2 q){vec2 w=q+vec2(n2(q*.3)*.5,n2(q*.27+9.)*.6);vec3 a=texture2D(A,w*.42).rgb;vec3 b=texture2D(A,vec2(w.x*.23+.37,w.y*.23+.11)).rgb;return mix(a,b,.28+.34*n2(q*.45));}
float fino(vec2 q){return dot(texture2D(A,q*1.7+.31).rgb,vec3(.33));}
void main(){vec2 u=gl_FragCoord.xy/R.y;float asp=R.x/R.y;float y=1.-u.y;float dy=y-hor;if(dy<.0005){gl_FragColor=vec4(0.);return;}
float d=C.z*C.w/dy;vec2 q=vec2(C.x+(u.x-asp*.5)*d/C.w,C.y+d);
vec3 t0=ar(q);float e=.012+d*.0035;float l0=dot(t0,vec3(.33));vec2 g=vec2(dot(ar(q+vec2(e,0.)),vec3(.33))-l0,dot(ar(q+vec2(0.,e)),vec3(.33))-l0)/e;
float lod=clamp(1.25-d*.06,0.,1.);g*=.11*lod;float cava=0.;
for(int i=0;i<6;i++){if(G[i].w<=0.)continue;float dz=smoothstep(G[i].z-.03,G[i].z+.03,q.y)*(1.-smoothstep(G[i].y-.10,G[i].y+.02,q.y));if(dz<=0.)continue;float dx=q.x-G[i].x+.012*sin(q.y*17.);float f=0.,fb=0.;for(int k=0;k<4;k++){float x=dx+.105-float(k)*.07;f=max(f,smoothstep(.030,.006,abs(x)));fb+=x*smoothstep(.045,.0,abs(x))*smoothstep(0.,.012,abs(x));}
cava=max(cava,f*dz*G[i].w);g.x-=fb*24.*dz*G[i].w;}
vec3 base=t0*vec3(1.02,.97,.93)*(.86+.3*n2(q*.35));base*=mix(1.,.45+fino(q)*1.05,clamp(1.5-d*.32,0.,.85));base*=1.-.58*cava;
vec3 lua=normalize(vec3(-.45,.72,.5));vec3 N=normalize(vec3(-g.x,1.,-g.y));vec3 col=base*(vec3(.115,.165,.285)*(.34+1.0*pow(max(dot(N,lua),0.),2.)));
for(int i=0;i<6;i++){if(T[i].z<=0.)continue;vec2 v=T[i].xy-q;float l=length(v);float Rr=T[i].z;if(l>Rr*1.9)continue;float s=1.;
for(int j=0;j<7;j++){vec2 a=q-T[i].xy;float un=dot(S[j].xy-T[i].xy,a)/dot(a,a);if(un>.03&&un<1.02){float ds=length(T[i].xy+a*un-S[j].xy);s*=smoothstep(S[j].z*.72,S[j].z*1.04,ds);}}
{vec2 a=q-B[i].zw;float un=dot(B[i].xy-B[i].zw,a)/max(dot(a,a),.0001);if(un>.02&&un<1.){float ds=length(B[i].zw+a*un-B[i].xy);float ab=.10+.10*(1.-un);s*=mix(.34,1.,smoothstep(ab*.6,ab*1.7,ds));}}
float at=smoothstep(Rr*1.04,Rr*.84,l)*(.40+1.05*pow(1.-min(l/Rr,1.),1.5))+.10*smoothstep(Rr*1.9,Rr*.9,l);vec3 dir=normalize(vec3(v.x,.85,v.y));float df=pow(max(dot(N,dir),0.),1.5);
float fl=.94+.06*sin(tt*11.+float(i)*2.)*sin(tt*7.3);col+=base*vec3(1.52,.76,.31)*at*(.22+1.15*df)*s*fl;}
for(int j=0;j<7;j++){float ds=length((q-S[j].xy)*vec2(1.,1.35));col*=mix(.30,1.,smoothstep(S[j].z*.55,S[j].z*1.5,ds));}
if(anelA>0.){float dk=length(q-K);float w=.045+d*.016;float o=0.;for(int k=0;k<3;k++){float ra=anel*(1.-float(k)*.24);o+=smoothstep(w,0.,abs(dk-ra))*(1.-float(k)*.28);}col+=vec3(.75,.80,.95)*o*anelA*.34;}
float nev=clamp((d-10.)/40.,0.,1.);col=mix(col,vec3(.047,.049,.062),nev*.94);col*=1.42;float lm=max(col.r,max(col.g,col.b));col*=1./(1.+max(0.,lm-.45)*.75);float al=smoothstep(0.,.014,dy);gl_FragColor=vec4(pow(col,vec3(.88))*al,al);}`;

const NOMES = ['longe.webp', 'mao.webp', 'pedra1.webp', 'pedra2.webp', 'ferro-anda.webp', 'ferro-vira.webp', 'chama.webp', 'areia.jpg'];
const pega = (u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().then(() => ok(i), () => ok(i)) : ok(i)); i.onerror = no; i.src = u; });
let guarda = null; const prepara = (img) => (guarda = guarda || Promise.all(NOMES.map((n) => pega(img(n)))).catch((e) => { guarda = null; throw e; }));

// ---- o som: tudo segue o que acontece na tela
function sons(A, som) {
  const X = A.ctx; if (!X) return { quadro() {}, toca() {}, roda() {}, fim() {} };
  const sai = X.createGain(); sai.connect(A.master || X.destination); let vivo = true, ult = -1; const h = {};
  const liga = (k, u) => A.buf(som(u)).then((b) => { if (!b || !vivo) return; const s = X.createBufferSource(), g = X.createGain(), f = X.createBiquadFilter(), p = X.createStereoPanner ? X.createStereoPanner() : null; s.buffer = b; s.loop = true; g.gain.value = 0; f.type = 'lowpass'; f.frequency.value = 9000; s.connect(f); f.connect(g); if (p) { g.connect(p); p.connect(sai); } else g.connect(sai); s.start(0, Math.random() * b.duration); h[k] = { s, g, f, p }; });
  liga('arr', 'rente-arrasto'); liga('ron', 'rente-passos'); ['rente-crava', 'rente-roda1', 'rente-roda2', 'rente-roda3', 'rente-roda4', 'sentinela-grito', 'bastao', 'ronco1'].forEach((u) => A.buf(som(u)));
  const toca = (u, v, r = 1) => A.buf(som(u)).then((b) => { if (!b || !vivo) return; const s = X.createBufferSource(), g = X.createGain(); s.buffer = b; s.playbackRate.value = r; g.gain.value = v; s.connect(g); g.connect(sai); s.start(); return g; });
  return {
    toca, roda() { let n; do n = 1 + Math.floor(Math.random() * 4); while (n === ult); ult = n; toca('rente-roda' + n, .95, .96 + Math.random() * .08); },
    quadro(vel, m, camX) {
      const t = X.currentTime; if (h.arr) { h.arr.g.gain.setTargetAtTime(vel < .12 ? 0 : Math.min(1, .16 * vel + .035 * vel * vel), t, .06); h.arr.s.playbackRate.setTargetAtTime(.82 + Math.min(5, vel) * .09, t, .1); }
      if (h.ron) { let v = 0, pan = 0; for (const c of m.tochas) { if (!c.anda) continue; const d = Math.hypot(c.x - m.k.x, c.z - m.k.z), a = Math.max(0, 1 - d / 9); if (a * a > v) { v = a * a; pan = Math.max(-.8, Math.min(.8, (c.x - camX) / 4)); } } h.ron.g.gain.setTargetAtTime(v * .9, t, .15); h.ron.f.frequency.setTargetAtTime(1200 + v * 8000, t, .2); if (h.ron.p) h.ron.p.pan.setTargetAtTime(pan, t, .2); }
    },
    fim() { sai.gain.setTargetAtTime(0, X.currentTime, .5); setTimeout(() => { vivo = false; Object.values(h).forEach((q) => { try { q.s.stop(); } catch (e) {} }); sai.disconnect(); }, 2500); },
  };
}

function jogo(root, c) {
  const { A, img, som, U } = c;
  root.classList.add('rente'); root.innerHTML = '<div class="rt-carga"><i></i></div>';
  return Promise.all([prepara(img), pega(c.posto)]).then(([[longe, mao, p1, p2, fA, fV, chama, areia], posto]) => new Promise((resolve) => {
    const toque = matchMedia('(pointer: coarse)').matches, calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.innerHTML = '<div class="rt-longe"></div><canvas class="rt-gl"></canvas><canvas class="rt-cv"></canvas><div class="rt-escuro"></div><div class="rt-posto"></div><p class="rt-dica" aria-live="polite"></p><p class="rt-roda" aria-hidden="true"></p>';
    const $ = (q) => root.querySelector(q), gcv = $('.rt-gl'), cv = $('.rt-cv'), cx = cv.getContext('2d'), dica = $('.rt-dica'), roda = $('.rt-roda'), escuro = $('.rt-escuro'); $('.rt-posto').style.backgroundImage = `url("${posto.src}")`; const fundo = longe.cloneNode(); fundo.alt = ''; fundo.draggable = false; $('.rt-longe').appendChild(fundo);
    const gl = gcv.getContext('webgl', { premultipliedAlpha: true, antialias: false }); if (!gl) return resolve({ semGL: true });
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(o)); return o; };
    const pg = gl.createProgram(); gl.attachShader(pg, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pg); if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) return resolve({ semGL: true }); gl.useProgram(pg);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const lp = gl.getAttribLocation(pg, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, areia); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const ani = gl.getExtension('EXT_texture_filter_anisotropic'); if (ani) gl.texParameterf(gl.TEXTURE_2D, ani.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(ani.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    const ul = {}; ['R', 'C', 'hor', 'tt', 'anel', 'anelA', 'T', 'B', 'S', 'G', 'K'].forEach((n) => { ul[n] = gl.getUniformLocation(pg, n); });
    const m = c.mundo || mundo({ toque, fome: c.fome }); window.__RT = m; const Z = sons(A, som);
    const tela = (i, f) => { const k = document.createElement('canvas'); k.width = i.width; k.height = i.height; const x = k.getContext('2d'); if (i.src || i.getContext) x.drawImage(i, 0, 0); f(x, k); return k; };
    // a borda meio transparente é cheia antes de tingir; sem isso o multiply pinta um fio azul em volta
    const tinge = (i, r, g, b) => tela(i, (x, k) => { for (let n = 0; n < 5; n++) x.drawImage(i, 0, 0); x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgb(${r},${g},${b})`; x.fillRect(0, 0, k.width, k.height); x.globalCompositeOperation = 'destination-in'; x.drawImage(i, 0, 0); });
    // a pedra de noite, a pedra acesa de frente e só a beirada acesa, quando a tocha passa por trás
    const beira = (i) => tela(i, (x, k) => { x.globalCompositeOperation = 'destination-out'; x.drawImage(i, 0, 11); x.drawImage(i, 4, 9); x.drawImage(i, -4, 9); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(255,150,64,.85)'; x.fillRect(0, 0, k.width, k.height); });
    const funda = (i) => tela(i, (x, k) => { const g = x.createLinearGradient(0, k.height * .62, 0, k.height * .97); g.addColorStop(0, 'rgba(6,8,13,0)'); g.addColorStop(1, 'rgba(6,8,13,.93)'); x.globalCompositeOperation = 'source-atop'; x.fillStyle = g; x.fillRect(0, 0, k.width, k.height); });
    const ped = [null, p1, p2].map((i) => i && funda(i)).map((i) => i && { n: tinge(i, 72, 90, 132), q: tinge(i, 255, 172, 104), b: beira(i), a: i.height / i.width }), mN = tinge(mao, 96, 116, 168), mQ = tinge(mao, 255, 182, 118), monte = tela({ width: 256, height: 96 }, (x, k) => { x.drawImage(areia, 100, 100, 512, 300, 0, 0, 256, 96); x.globalCompositeOperation = 'destination-in'; x.fillStyle = '#000'; x.filter = 'none'; const g = (a, b, r, sy) => { x.save(); x.translate(a, b); x.scale(1, sy); const q = x.createRadialGradient(0, 0, r * .45, 0, 0, r); q.addColorStop(0, '#000'); q.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = q; x.beginPath(); x.arc(0, 0, r, 0, 6.3); x.fill(); x.restore(); }; g(128, 56, 120, .33); }), moN = tinge(monte, 62, 80, 122), moQ = tinge(monte, 255, 160, 92), sA = tinge(fA, 226, 184, 148), sV = tinge(fV, 226, 184, 148);
    const MW = 325, MH = 560;
    let W, H, D, hor, f, hc, GD, res = 1, emPe;
    const mede = () => { const r = root.getBoundingClientRect(); W = r.width; H = r.height; D = Math.min(devicePixelRatio || 1, 2); cv.width = W * D; cv.height = H * D; GD = Math.min(D, 1.5, Math.sqrt(900000 / (W * H))) * res; gcv.width = Math.round(W * GD); gcv.height = Math.round(H * GD); gl.viewport(0, 0, gcv.width, gcv.height); emPe = H > W; hor = emPe ? .40 : .37; f = emPe ? .62 : .84; hc = emPe ? 1.42 : 1.18; }; mede(); addEventListener('resize', mede);
    const cam = { x: 0, z: -1.6, rol: 0 }, proj = (x, z) => { const d = z - cam.z; return d < .5 ? null : { d, x: W / 2 + (x - cam.x) * f / d * H, y: (hor + hc * f / d) * H, s: f / d * H }; };
    // o dedo
    const rep = (i) => (emPe ? 1.55 : 1.95) + (i ? 0 : .2), des = (i) => (i ? 1 : -1) * (emPe ? .43 : .62), sulcos = [];
    let dedo = null, qual = 0, comecou = false, fim = false, teclas = {}; const mm = [0, 1].map((i) => ({ z: rep(i), on: 0, pux: 0, q: 2 })), ESC = .0072 * (innerHeight < 480 ? 1.4 : 1);
    const agarra = () => { mm[qual].on = 0; qual = 1 - qual; const h = mm[qual]; h.on = 1; h.pux = 0; h.vai = rep(qual) + 1.05; h.sulco = null; Z.toca('rente-crava', .5, .92 + Math.random() * .16); };
    const pd = (e) => { if (fim || dedo || (e.target.closest && e.target.closest('button'))) return; e.preventDefault(); dedo = { id: e.pointerId, x: e.clientX, y: e.clientY }; comecou = true; agarra(); try { root.setPointerCapture(e.pointerId); } catch (er) {} };
    const pm = (e) => { if (!dedo || e.pointerId !== dedo.id) return; const dx = e.clientX - dedo.x, dy = e.clientY - dedo.y; dedo.x = e.clientX; dedo.y = e.clientY; m.puxa(-dx * ESC * .8, dy * ESC); };
    const pu = (e) => { if (!dedo || e.pointerId !== dedo.id) return; dedo = null; mm[qual].on = 0; m.solta(); };
    const kd = (e) => { const k = e.key; if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'w', 'a', 's', 'd'].includes(k)) return; e.preventDefault(); e.stopPropagation(); if (fim) return; comecou = true; if (k === ' ') { if (!e.repeat) { agarra(); m.puxa(0, 2.5); setTimeout(() => { mm[qual].on = 0; }, 420); } } else teclas[k] = 1; }, ku = (e) => { delete teclas[e.key]; }, bl = () => { teclas = {}; if (dedo) { dedo = null; mm[qual].on = 0; m.solta(); } }, nada = (e) => e.preventDefault();
    root.addEventListener('pointerdown', pd); root.addEventListener('contextmenu', nada); addEventListener('pointermove', pm); addEventListener('pointerup', pu); addEventListener('pointercancel', pu); addEventListener('keydown', kd, true); addEventListener('keyup', ku, true); addEventListener('blur', bl);
    let dT = 0, dAt = ''; const diz = (t, s = 5, forte) => { if (!forte && dT > 0 && dAt !== t) return; if (dAt === t && dT > 0) { dT = s; return; } dAt = t; dT = s; dica.classList.remove('on'); setTimeout(() => { dica.textContent = t; dica.classList.toggle('on', !!t); }, 120); };
    const po = [], viu = {}, puxaTx = U(toque ? 'puxaT' : 'puxaP'); let ant = performance.now(), raf = 0, tt = 0, rolou = 0, acum = 0, lento = 0, quad = 0;
    diz(puxaTx, 60);
    const fogo = (x, y, u, i, forte) => { cx.globalCompositeOperation = 'lighter'; const r = u * 330 * forte; let g = cx.createRadialGradient(x, y - u * 30, 0, x, y - u * 30, r); g.addColorStop(0, 'rgba(255,150,66,.40)'); g.addColorStop(.3, 'rgba(255,116,44,.13)'); g.addColorStop(1, 'rgba(255,90,20,0)'); cx.fillStyle = g; cx.fillRect(x - r, y - r - u * 30, r * 2, r * 2); const n = Math.floor(tt * 12 + i * 7) % 20, k = u * .66 * (.9 + .1 * forte); cx.drawImage(chama, (n % 10) * 150, Math.floor(n / 10) * 240, 150, 240, x - 75 * k, y - 178 * k, 150 * k, 240 * k); cx.globalCompositeOperation = 'source-over'; };
    const poeira = (x, y, n, v, luz) => { for (let j = 0; j < n && po.length < 150; j++) po.push({ x, y, vx: (Math.random() - .5) * 90 * v, vy: -(20 + Math.random() * 60) * v, t: 0, d: .35 + Math.random() * .45, r: .8 + Math.random() * 1.7, l: luz }); };
    const quadro = (now) => {
      raf = requestAnimationFrame(quadro); if (!root.isConnected) return sai(); const dt = Math.min(.05, (now - ant) / 1000); ant = now; if (window.__mgPausa) return; tt += dt; quad++;
      if (dt > .034) lento++; if (quad === 90) { if (lento > 45 && res > .5) { res *= .7; mede(); } quad = lento = 0; }
      { const v = teclas.ArrowUp || teclas.w ? 1.75 : teclas.ArrowDown || teclas.s ? -1.5 : 0, l = teclas.ArrowLeft || teclas.a ? -1.3 : teclas.ArrowRight || teclas.d ? 1.3 : 0; if (v || l) { m.pend.z = v * .15; m.pend.x = l * .15; if (v > 0 && (!mm[qual].on || mm[qual].pux > .75)) agarra(); teclas._ = 1; } else if (teclas._) { delete teclas._; mm[qual].on = 0; } }
      acum += dt; while (acum > 1 / 60) { m.passo(1 / 60); acum -= 1 / 60; }
      const k = m.k, vel = m.estado === 'joga' ? m.vel || 0 : 0;
      for (const e of m.ev.splice(0)) {
        if (e === 'visto') { if (dedo) { dedo = null; mm[qual].on = 0; } teclas = {}; Z.toca('sentinela-grito', 1); diz(U(m.porque === 'som' ? 'vistoSom' : 'vistoLuz'), 5, true); navigator.vibrate && navigator.vibrate(80); }
        if (e === 'ouve') { Z.toca('sentinela-grito', .28, .82); if (!viu.som) { viu.som = 1; diz(U('barulho'), 6, true); } }
        if (e === 'bate') { rolou = .7; Z.toca('bastao', .35, .6); navigator.vibrate && navigator.vibrate(18); }
        if (e === 'range' && !fim) Z.roda();
        if (e === 'ronco') { Z.toca('ronco1', 1); roda.textContent = 'GRRUM.'; roda.classList.add('barriga', 'on'); setTimeout(() => roda.classList.remove('barriga', 'on'), 1100); }
        if (e === 'fim') acaba();
      }
      if (k.z > 2 && !viu.luz) { viu.luz = 1; diz(U('luz'), 9, true); }
      if (k.z > 22 && !viu.roda) { viu.roda = 1; diz(U('roda'), 12, true); }
      if (viu.roda && k.z > 22 && k.z < 25 && dT <= 0 && m.parado > 5) diz(U('roda'), 8, true);
      if (dT > 0) { dT -= dt; if (dT <= 0) dica.classList.remove('on'); }
      if (k.z > 1.2 && dAt === puxaTx && dT > 1.5) dT = 1.5;
      Z.quadro(vel, m, cam.x);
      // ---- câmera
      cam.x += (k.x * .92 - cam.x) * Math.min(1, dt * 7); cam.z = k.z - 1.62; cam.rol += ((mm[qual].on ? (qual ? 1 : -1) * Math.min(1, vel / 4) : 0) * .018 - cam.rol) * Math.min(1, dt * 5); rolou = Math.max(0, rolou - dt * 2.4);
      const horO = hor; hor += calmo ? 0 : Math.sin(tt * 1.5) * .0025 + Math.abs(Math.sin(k.z * 2.1)) * Math.min(1, vel) * .006 + Math.sin(tt * 60) * rolou * .005 + (m.range ? Math.sin(tt * 38) * .0011 : 0);
      // ---- o posto: a linha do chão da imagem fica no horizonte, e a roda no centro
      const ih = Math.max(H * (hor + .02) / .728, W * 1.03 * longe.height / longe.width) * (1 + m.pr() * (emPe ? .75 : .32)), e2 = ih / longe.height, iw = longe.width * e2, lx = clamp(W / 2 - iw * .4964 - cam.x * 14, W - iw, 0), ly = H * (hor + .006) - ih * .733; fundo.style.transform = `translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px) scale(${e2.toFixed(4)})`;
      if (!roda.classList.contains('barriga')) { if (m.range) roda.textContent = 'Rrrrec.'; roda.classList.toggle('on', !!m.range && !fim); roda.style.left = (lx + iw * (emPe ? .4964 : .613)).toFixed(0) + 'px'; roda.style.top = (emPe ? Math.max(H * .17, H * hor - ih * .335) : Math.max(48, H * hor - ih * .2)).toFixed(0) + 'px'; } else { roda.style.left = '50%'; roda.style.top = '60%'; }
      // ---- as tochas: o corpo parado se vira para a luz de baixo
      for (const o of m.tochas) { const cheg = o.ouve > 0 && !o.anda; o.vt = cheg ? Math.min(6, (o.vt || 0) + dt) : Math.max(0, Math.min(.9, o.vt || 0) - dt * 2.6); o.fase = ((o.fase2 = (o.fase2 || o.z * .37) + Math.abs(o.x - (o.xA == null ? o.x : o.xA)) * (Math.abs(o.x - (o.xA || 0)) > 2 ? 0 : 1) / 1.55)) % 1; o.xA = o.x; }
      // ---- areia
      gl.uniform2f(ul.R, gcv.width, gcv.height); gl.uniform4f(ul.C, cam.x, cam.z, hc, f); gl.uniform1f(ul.hor, hor); gl.uniform1f(ul.tt, tt); gl.uniform2f(ul.K, k.x, k.z - .1); const an = m.raio > .4 ? m.raio : 0; gl.uniform1f(ul.anel, an); gl.uniform1f(ul.anelA, an ? Math.min(1, an / 2) : 0);
      const T = new Float32Array(18), B = new Float32Array(24), S = new Float32Array(21), G = new Float32Array(24);
      m.tochas.forEach((o, i) => { const vi = o.vt > .45; T[i * 3] = o.x; T[i * 3 + 1] = o.z - .05; T[i * 3 + 2] = o.z > cam.z - 1 && o.z - cam.z < 22 ? o.Ra || o.R : 0; B.set([o.x, o.z, o.x + (vi ? -.5 : .42) * o.dir, o.z - (vi ? .3 : .02)], i * 4); }); m.pedras.forEach((o, i) => S.set([o.x, o.z, o.r], i * 3)); sulcos.slice(-6).forEach((o, i) => { o.a = Math.max(0, o.a - dt * .03); G.set([o.x, o.z0, o.z1, o.a], i * 4); });
      gl.uniform3fv(ul.T, T); gl.uniform4fv(ul.B, B); gl.uniform3fv(ul.S, S); gl.uniform4fv(ul.G, G); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
      // ---- figuras
      cx.setTransform(D, 0, 0, D, 0, 0); cx.clearRect(0, 0, W, H);
      const luzPosto = (u, v, r) => { const x = lx + iw * u, y = ly + ih * v, q = r * ih * (.94 + .06 * Math.sin(tt * 9 + u * 40) + .03 * Math.sin(tt * 23 + v * 9)); if (x < -q || x > W + q) return; const g = cx.createRadialGradient(x, y, 0, x, y, q); g.addColorStop(0, 'rgba(255,150,70,.26)'); g.addColorStop(1, 'rgba(255,110,40,0)'); cx.fillStyle = g; cx.fillRect(x - q, y - q, q * 2, q * 2); }; cx.globalCompositeOperation = 'lighter'; luzPosto(.43, .5, .085); luzPosto(.552, .5, .085); luzPosto(.6955, .43, .09); luzPosto(.592, .72, .05); luzPosto(.159, .715, .06); luzPosto(.873, .72, .06); cx.globalCompositeOperation = 'source-over';
      const ord = m.tochas.map((o, i) => ({ o, i, t: 1, z: o.z })).concat(m.pedras.map((o, i) => ({ o, i, t: 0, z: o.z }))).filter((q) => q.z - cam.z > .75 && q.z - cam.z < 26).sort((a, b) => b.z - a.z);
      for (const { o, i, t } of ord) {
        const p = proj(o.x, o.z); if (!p) continue; const nev = clamp((p.d - 9) / 30, 0, .8);
        if (t) {
          const alt = p.s * 1.88, u = alt / 544;
          if (p.x < -alt * .5 || p.x > W + alt * .5) { const a = clamp(1 - (Math.abs(p.x - W / 2) - W / 2) / (p.s * 3.2), 0, 1) * .34 * clamp(1.2 - p.d / 9, 0, 1); if (a > .01) { const gx = p.x < 0 ? -30 : W + 30, gy = p.y - alt * .3, g = cx.createRadialGradient(gx, gy, 0, gx, gy, Math.min(W * .5, 260)); g.addColorStop(0, `rgba(255,140,50,${a})`); g.addColorStop(1, 'rgba(255,120,40,0)'); cx.fillStyle = g; cx.fillRect(0, 0, W, H); } continue; }
          const vi = o.vt > 0, F = vi ? VIRA : ANDA, n = vi ? (o.vt <= .9 ? Math.min(10, Math.floor(o.vt / .9 * 10)) : 10 + [0, 1, 2, 3, 4, 5, 4, 3, 2, 1][Math.floor((o.vt - .9) * 5) % 10]) : Math.floor(o.fase * F.n) % F.n, lado = o.dir < 0 ? -1 : 1, tp = F.topo[n];
          cx.save(); cx.translate(p.x, p.y); { const g = cx.createRadialGradient(0, 0, 0, 0, 0, alt * .2); g.addColorStop(0, 'rgba(6,4,3,.62)'); g.addColorStop(1, 'rgba(6,4,3,0)'); cx.save(); cx.scale(1, .16); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, alt * .2, 0, 6.3); cx.fill(); cx.restore(); } cx.scale(lado, 1); cx.globalAlpha = 1 - nev * .35; cx.drawImage(vi ? sV : sA, (n % F.cols) * F.w, Math.floor(n / F.cols) * F.h, F.w, F.h, -F.eixo * u, -F.pe * u, F.w * u, F.h * u); cx.restore(); cx.globalAlpha = 1;
          fogo(p.x + lado * (tp[0] - F.eixo) * u, p.y + (tp[1] - F.pe) * u, u, i, o.ouve > 0 ? 1.25 : 1);
          if (!vi && o.anda && p.d < 9) { const pas = Math.floor(o.fase * 2); if (pas !== o.pas) { o.pas = pas; poeira(p.x + lado * alt * .16, p.y - 1, 5, clamp(3 / p.d, .3, 1), 1); } }
        } else {
          const g = ped[o.n === 2 ? 2 : 1], lw = p.s * o.r * 2.35, lh = lw * g.a, y = p.y + lh * .10; let q = 0, b = 0; for (const c2 of m.tochas) { const d = Math.hypot(c2.x - o.x, c2.z - o.z), v = clamp(1.25 - d / (c2.Ra * 1.15), 0, 1); if (c2.z > o.z) b = Math.max(b, v); else q = Math.max(q, v); }
          cx.save(); cx.translate(p.x, y); if (i % 2) cx.scale(-1, 1); cx.globalAlpha = clamp((p.d - .75) / .5, 0, 1); { const so = cx.createRadialGradient(0, 0, 0, 0, 0, lw * .58); so.addColorStop(0, 'rgba(3,5,9,.85)'); so.addColorStop(.7, 'rgba(3,5,9,.55)'); so.addColorStop(1, 'rgba(3,5,9,0)'); cx.save(); cx.translate(0, -lh * .07); cx.scale(1, .16); cx.fillStyle = so; cx.beginPath(); cx.arc(0, 0, lw * .58, 0, 6.3); cx.fill(); cx.restore(); }
          const ga = cx.globalAlpha; cx.drawImage(g.n, -lw / 2, -lh, lw, lh); if (q > .02) { cx.globalAlpha = q * .95 * ga; cx.drawImage(g.q, -lw / 2, -lh, lw, lh); } if (b > .02) { cx.globalAlpha = b * .9 * ga; cx.drawImage(g.b, -lw / 2, -lh, lw, lh); } cx.restore(); cx.globalAlpha = 1;
        }
      }
      // ---- as mãos: cravam, ficam presas à areia e puxam
      const lk = clamp(m.expo * 1.8 + m.luzK * .6, 0, 1);
      mm.forEach((h, i) => {
        if (h.on && h.vai) { h.z += (h.vai - h.z) * Math.min(1, dt * 20); h.q += (0 - h.q) * Math.min(1, dt * 20); if (h.vai - h.z < .1) { h.vai = 0;  sulcos.push(h.sulco = { x: h.wx, z0: cam.z + h.z + .30, z1: cam.z + h.z + .30, a: 1 }); if (sulcos.length > 6) sulcos.shift(); } }
        else if (h.on) { const dz = Math.max(-.02, k.vz * dt); h.pux += dz; h.z -= dz * 1.22; h.q = Math.min(15, h.pux / .34 * 15);   /* presa à areia, cedendo um pouco: é isso que abre o sulco */ if (h.sulco) { h.sulco.z1 = Math.min(h.sulco.z1, cam.z + h.z + .30); } if (h.z < rep(i) - .16 && k.vz > .25) agarra(); }   /* puxão comprido: a outra mão assume */
        else { h.z += (rep(i) - h.z) * Math.min(1, dt * 5); h.q += (2.5 + Math.sin(tt * 1.3 + i * 2) * .8 - h.q) * Math.min(1, dt * 6); }
        h.z = clamp(h.z, emPe ? .72 : 1.02, 3); { const lar = cam.x + des(i); if (h.wx == null || !h.on || h.vai) h.wx = h.wx == null || h.vai ? lar : h.wx + (lar - h.wx) * Math.min(1, dt * 9); h.wx = clamp(h.wx, lar - .4, lar + .4); if (h.sulco && h.on) h.sulco.x = h.wx; } const p = proj(h.wx, cam.z + h.z + .32); if (!p) return; const lw = Math.min(p.s * .56, W * .4), lh = lw * MH / MW, n = clamp(Math.round(h.q), 0, 15), ar2 = h.on && h.vai ? Math.min(1, (h.vai - h.z) * 1.6) : 0;
        cx.save(); cx.translate(p.x, p.y - ar2 * lw * .10); { const g = cx.createRadialGradient(0, 0, 0, 0, 0, lw * .62); g.addColorStop(0, `rgba(2,4,8,${.62 - ar2 * .3})`); g.addColorStop(1, 'rgba(2,4,8,0)'); cx.save(); cx.translate(0, lw * (.42 + ar2 * .14)); cx.scale(1, .8); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, lw * .62, 0, 6.3); cx.fill(); cx.restore(); }
        cx.rotate((i ? -1 : 1) * .07 + cam.rol * 2); if (!i) cx.scale(-1, 1); const X0 = -lw * .52, Y0 = -lh * .02, sx = (n % 8) * MW, sy = Math.floor(n / 8) * MH; cx.drawImage(mN, sx, sy, MW, MH, X0, Y0, lw, lh); if (lk > .02) { cx.globalAlpha = lk; cx.drawImage(mQ, sx, sy, MW, MH, X0, Y0, lw, lh); cx.globalAlpha = 1; }
        { const e = h.on && !h.vai ? clamp(h.pux * 4, 0, 1) : 0; if (e > .02) { const mw = lw * .86, mh = mw * .30 * (.6 + .4 * e), mx = -lw * .40, my = Y0 - mh * .34; cx.globalAlpha = e; cx.drawImage(moN, mx, my, mw, mh); if (lk > .02) { cx.globalAlpha = e * lk; cx.drawImage(moQ, mx, my, mw, mh); } cx.globalAlpha = 1; } }   // a areia sobe em volta dos dedos
        cx.restore();
        if (vel > .7 && h.on && !h.vai) poeira(p.x + (Math.random() - .5) * lw * .7, p.y + lh * .03, vel > 2.6 ? 4 : 1, .5 + vel * .22, lk > .1);
      });
      for (let i = po.length - 1; i >= 0; i--) { const q = po[i]; q.t += dt; if (q.t > q.d) { po.splice(i, 1); continue; } q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 420 * dt; cx.fillStyle = `rgba(${q.l ? '240,190,130' : '150,165,195'},${((1 - q.t / q.d) * .55).toFixed(2)})`; cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, 6.3); cx.fill(); }
      // a luz no corpo dele: a tela esquenta antes de ele ser visto
      if (lk > .01) { const g = cx.createLinearGradient(0, H, 0, H * .35); g.addColorStop(0, `rgba(255,140,50,${lk * .38})`); g.addColorStop(1, 'rgba(255,120,40,0)'); cx.globalCompositeOperation = 'lighter'; cx.fillStyle = g; cx.fillRect(0, 0, W, H); cx.globalCompositeOperation = 'source-over'; }
      hor = horO; gcv.style.transform = cv.style.transform = calmo ? '' : `rotate(${cam.rol.toFixed(4)}rad) scale(1.03)`;
      escuro.style.opacity = m.estado === 'visto' ? clamp(1 - Math.abs(m.tEst - .75) / .55, 0, 1).toFixed(3) : 0; if (m.estado === 'visto' && m.tEst > .7) sulcos.length = 0;
    };
    raf = requestAnimationFrame(quadro); if (window.__JOGO_BOT) { const t = setInterval(() => { if (fim) return clearInterval(t); m.k.z += 3; }, 60); }
    function sai() { cancelAnimationFrame(raf); removeEventListener('resize', mede); removeEventListener('pointermove', pm); removeEventListener('pointerup', pu); removeEventListener('pointercancel', pu); removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true); removeEventListener('blur', bl); Z.fim(); const l = gl.getExtension('WEBGL_lose_context'); l && l.loseContext(); }
    function acaba() { if (fim) return; fim = true; dedo = null; dT = 0; dica.classList.remove('on'); root.classList.add('chegou'); setTimeout(() => diz(U('fim'), 9, true), 900); setTimeout(() => { sai(); resolve({ vezes: m.visto, barulho: m.barulho, tempo: Math.round(m.t), visto: m.visto === 0 ? 0 : m.visto < 3 ? 1 : 2, pontos: Math.max(200, 1500 - m.visto * 250) }); }, window.__JOGO_BOT ? 300 : 4200); }
  }));
}
window.RENTE6 = { jogo, mundo, prepara };
// no capítulo: entra no lugar da Tocha. Sem WebGL, ou se uma imagem faltar, a Tocha antiga assume
if (window.JOGOS6 && window.JOGOS6.tocha) {
  const antiga = window.JOGOS6.tocha, IMGS = (n) => 'assets/images/rente/' + n, SOM = (n) => 'assets/audio/sfx/' + n + '.mp3', LV = (u) => (window.AQV_LEVE ? window.AQV_LEVE(u) : u);
  window.RENTE6.adianta = () => prepara(IMGS).catch(() => {});
  window.JOGOS6.tocha = (root, c) => { const volta = () => { root.classList.remove('rente', 'chegou'); root.innerHTML = ''; return antiga(root, c); }; return jogo(root, { A: c.A, img: IMGS, som: SOM, posto: LV('assets/images/k8-posto.jpg'), fome: !!(c.fomeAlta && c.fomeAlta()), U: (k) => c.U('rente')[k] }).then((r) => (r.semGL ? volta() : r), volta); };
}
})();
