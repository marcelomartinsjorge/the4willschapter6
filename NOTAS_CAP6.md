# Capítulo 6 (Kronk, o Maior) · Notas

## Versão 1 (29/10/2026)

O capítulo inteiro, montado a partir do `CAP6_ROTEIRO_v1.md` aprovado, com a batalha em três telas. Roda do começo ao fim. Onde falta mídia, entra uma provisória (ver `MIDIAS_CAP6.md`).

### Arquivos
- `index.html` · o livro
- `capitulo6.js` · o roteiro: páginas, escolhas, o nariz, os jogos, a tela final. Textos em par `T('português', 'english')`; o inglês é o original.
- `motor6.js` · o motor (o do Cap. V, sem a Luz e o odre; com a névoa, o comer, o olhar, a fome e o nariz).
- `jogos6.js` · os minijogos sem sprite (faro, quieto, tocha, debaixo da pedra, treino, carne, as mãos).
- `batalha6.js` · a Batalha das Goelas (canvas, beat 'em up em três telas).
- `livro.css` + `content/cap06/tema.css` · o visual; `content/cap06/chapter-config.js` · o codex impessoal.
- `MIDIAS_CAP6.md` · tudo o que falta gerar, com nome de arquivo, pasta e prompt.
- `fontes/manifesto.py` · a lista das imagens (eu uso para refazer as provisórias).

### Os sistemas do Kronk
- **A névoa (Cap. III)** cobre as sete primeiras idades e abre onde o dedo passa. Ela afina a cada idade (de 0,85 aos 2 secas a 0,12 aos 18); aos 21 não há névoa.
- **Comer:** toda idade termina com o gesto de segurar. Enquanto o dedo segura, ouve-se o mastigar, o calor sobe da borda de baixo e o texto aparece. Depois a névoa fecha (o sono) e a próxima idade começa sozinha.
  - **Aos 21,** o mesmo gesto aparece duas vezes, na noite do 1º sol e na da Hessa. O dedo segura e não há mastigar nem calor; a página escurece de uma vez e o próximo sol começa.
- **O nariz, "O que o nariz guardar":** é o codex do Kronk, num botão no topo (o nariz, com a contagem de cheiros) ou na tecla N.
  - Cheiro novo: um cartão com o nome e a linha do Kronk.
  - Cheiro antigo que volta: o nome acende em ouro no meio da tela.
  - O "Shaa dormir" da Hessa fica aceso no canto até o fim da página. O "Assobio" no posto treme e apaga.
- **A fome (só aos 21), sem barra:**
  - **Ouvido:** o ronco, que fica constante com fome alta; no celular, também uma vibração.
  - **Olho:** a imagem perde a cor; com as máscaras, só a comida fica colorida.
  - **Texto:** a barriga em CAPS âmbar entra tremendo, e cinco frases têm uma versão curta para a fome alta.
  - **Mão:** a opção da barriga nasce embaixo do dedo, flutuando. Ela só arma depois de 0,38 s, para o toque que abriu a escolha não escolher.
- **Olhar até parar:** segurar enquanto a respiração espaça (cinco respiros, cada vez mais longe um do outro). Soltar só pausa. No fim, o "Sss".
  - Aparece na morte da Hessa (k8p) e, se o jogador escolher, no Simon (k8u). "Acabar" é um toque, com o golpe da maça e a tela tremendo.
- **Os afetos** (Hessa, o velho, Dorgh, Ikk, Gup) e a crença (`acredita`) ficam escondidos. Os avisos são no estilo Telltale.

### Os minijogos
- **Faro** (sete vezes: F1 a F7). Os fios de cheiro entram pela borda e ondulam; o dedo em cima de um fio o fortalece até virar palavra.
  - A isca puxa: o fio se curva para o dedo.
  - **F5 (a caçada):** é preciso seguir o rastro do começo ao fim. Tocar o bicho antes da hora, ou demorar mais de 42 s, faz o bicho fugir, e vem um mais magro.
  - **F6 (a água):** depois do primeiro fio aparecem os três "Cavar aqui".
  - **Com fome alta:** os fios ficam mais nítidos e entra um fio a mais (carne de três sol).
- **Quieto** (2 secas): segurar até a marcha passar; cada vez que o dedo solta, o Kronk faz um som.
- **A tocha** (o posto): segurar quando a luz vem, soltar para andar. Ser visto faz o Kronk voltar um passo (`visto`, de 0 a 3).
- **Debaixo da pedra** (7 secas): os cinco pontos, como a Laje do Cap. V.
- **O treino** (7 secas): duas imagens da Hessa (guarda e pau erguido); tocar quando ela abre. Cinco trocas.
- **A carne** (11 secas): arrastar para a boca, para a mão da Ikk ou para o lado de rasgar.
- **As mãos** (13 secas): arrastar para cima; a tela resiste, treme e volta. Três vezes.

### A Batalha das Goelas
- **Três telas.** Cada uma trava até o último inimigo cair; aí aparece o →, o Kronk anda até a borda e a imagem desliza para a próxima.
- **Controles:**
  - computador: A/D ou as setas para andar; J (ou clique) para o golpe; segurar J (ou o clique) e soltar para o pesado; espaço (ou o clique direito) para esquivar;
  - celular: quatro botões na tela.
- **Tempos:** o golpe acerta em 0,23 s; o pesado fica erguido enquanto o dedo segura e acerta 0,2 s depois de soltar; a esquiva tem 0,38 s de invulnerabilidade; levar um golpe trava 0,3 s.
- **Vida e fúria escondidas:**
  - **Vida:** 12, ou 9 com fome alta. Aparece na borda vermelha e no som, que fica abafado. Volta 1 ponto a cada 5 s longe da luta.
  - **Fúria:** começa em 15, ou 40 com fome alta. A partir de 50, o Kronk fica 20% mais rápido, a imagem esquenta e entram os tambores. A partir de 80, a visão fecha em túnel e o pesado acerta todos no alcance.
- **Os inimigos:**
  - **soldado:** o golpe rápido bate na guarda; o pesado quebra; atacar na subida do braço interrompe o golpe dele.
  - **escudeiro:** só o pesado conta; dois pesados quebram o escudo e ele vira soldado.
  - **arqueiro:** a corda estica com som, e dá para esquivar.
  - **Simon:** três golpes com começos diferentes; desvia de metade; o gesto dos dois dedos na troca da 2ª para a 3ª fase.
- **Os aliados, fora da tela:** a flecha da Ikk derruba o arqueiro da tela 2; o golpe do Dorgh quebra um escudo da tela 3.
- **Sem derrota:** "Kronk levantar.", e a onda recomeça. Com duas quedas na mesma onda, os inimigos passam a dar 20% menos dano.
- **Os sprites de hoje** são os do jogo antigo, convertidos para WebP pela metade do tamanho (79 MB viraram 5 MB). O Simon, até os clipes dele chegarem, é o soldado mais claro.

### O que o capítulo lê do Cap. V
`aqv_estado.cap5`, com os padrões do roteiro: `shaaViva` (Shaa ou Ghru), `tukk` (Tukk ou Rruk; um braço), `despedida` (lua, nome), `estalou`, `hessaFaixa`, `escolhas.dente`.

### O que grava (`aqv_estado.cap6`)
Os campos da §10.2 do roteiro (velho, afetos, acredita, respostas, laje, partilhou, treino, quieto, forca13, as escolhas dos 21, visto, caminho, rangido, lua21, dorghVivo, aoLado, nariz, fomeFinal, batalha), mais a pontuação.

### Pontuação escondida (`cap06`)
- **Faro:** a soma dos sete; mais rápido e com menos iscas, mais pontos.
- **Treino:** 600 por acerto.
- **Quieto:** o couro mais a tocha.
- **As Goelas:** mortos × 300, mais a fúria máxima × 10, menos os golpes recebidos × 120, mais o bônus de tempo.
- Tudo é somado à jornada pela mesma função do Supabase.

### Diferenças em relação ao roteiro (para você conferir)
1. **Cinco frases curtas para a fome alta** (§1.3 pede as duas versões, e o roteiro não as escreveu). Ficam em k8b, k8c, k8h e k8w, e nenhuma é dublada. Exemplo: "Kronk contar fogueira. Pouca."
2. **Linhas curtas dentro dos minijogos**, todas na voz do Kronk:
   - os fios do faro: "Sangue. Muito." · "Leite. Mãe." · "Esse, não.";
   - o bicho que foge: "Bicho cheirar Kronk. Bicho correr.";
   - a tocha: "Ferro olhar. Ferro gritar. Kronk voltar um passo.";
   - o quieto: "Kronk fazer som. Tambor parar.";
   - o fim da caçada e do posto.
3. **Um cheiro novo no nariz:** "cheiro de poço" (aprendido no poço pequeno, em k8c), porque o F6 acende esse nome. Também "cheiro de carne de três sol", que vem da isca da caçada.
4. **Uma linha de abertura** nas páginas de minijogo que não tinham texto (ex.: "Debaixo da pedra, sombra e cheiro." · "Cheiro subir do lá embaixo.").
5. **O odre da Hessa** (`escolhas.odre = entregar`, no Cap. V) ainda não aparece, porque o roteiro não escreveu a linha. Se quiser, proponho uma.

### Um defeito do Cap. V, corrigido aqui
No motor do Cap. V, quem fecha o intertítulo com um clique fica com a tecla presa: dali em diante, →, espaço e Enter são engolidos e não fazem nada. No Cap. VI isso travava o andar da batalha. A correção são duas linhas no `livro.js` do Cap. V; posso aplicar lá também.

### Versão 1.1 (mídias)
A lista de mídias passou a trazer a idade do Kronk em todo prompt (§1.0), e a imagem do comer virou oito (`comer-02` … `comer-18-gup`), uma por idade. O código já aponta para os novos nomes.

## Versão 2 (05/11/2026): as mídias entraram, os jogos foram revistos

### Mídias
- Todas as imagens, vídeos, sons e falas que você mandou estão no lugar, com os nomes do `MIDIAS_CAP6.md`. As imagens foram reduzidas para 1920 px e os vídeos de fundo comprimidos para 1280 px, sem som. Os pôsteres saem do 1º quadro.
- **Os sprites saíram dos 31 vídeos do Flow.** O processo:
  - recortei o verde, com o limite calculado por clipe (o fundo dos clipes do Simon e do escudeiro é mais acinzentado);
  - tirei os objetos que voam e batem no personagem, guardando só o corpo e o que ele segura; nas mortes também ficam a arma e o escudo que caem;
  - escolhi dos 6 s os quadros que emendam com os outros clipes;
  - acelerei os golpes (o golpe rápido do Kronk dura 0,6 s);
  - virei soldado e escudeiro para a direita e pus todos na mesma escala por personagem, com os laços de andar e de guarda achados automaticamente.
- **A ponta da arma cortada:** cada golpe agora deixa um arco de luz (quente no Kronk, frio no inimigo) que cobre a ponta no instante do golpe.
- **A estocada do escudeiro** (o clipe E3 não veio) foi montada com os quadros de espada estendida do E5, com o corpo avançando 70 px no meio do golpe.
- **Imagens com emenda:** em `k8-agua-boa` e `k8-ritual`, a direita escurece até a emenda sumir. Ela fica debaixo do painel de texto.
- **Máscaras da fome** feitas para `k8-poco`, `k8-caca`, `k8-ritual`, `k8-agua-boa` e `k8-mao-hessa`: só a água e a carne ficam com cor.
- **Rostos** (das suas imagens extras): Hessa (velha e jovem), Ikk, Dorgh, Tukk, Rruk e Gup aparecem:
  - nos avisos "vai lembrar disso";
  - nos cartões do nariz;
  - na tela final.
- **Os cartões das idades** de 2, 7 e 11 secas usam o Kronk daquela idade (as suas imagens extras).
- `batalha-longe-loop`: mais baixo e abafado (filtro de distância e eco), e o volume da zona caiu de 0,5 para 0,3.

### Texto ajustado às imagens
- **k5e (13 secas):** a imagem mostra riscos no ombro, e aos 16 o Dorgh diz "Kronk num ter corte nenhum". Entrou uma linha: "No ombro de Kronk, risco de unha. Unha dos que segurar. Corte de briga, nenhum." A marca vem das mãos que o seguraram no morro.
- **Codex "O posto das Goelas":** dizia "não tem muralha", mas as imagens mostram muro de pedra perto do poço e cerca de estacas. Ficou: "uma cerca de estacas afiadas; em volta do poço mais fundo, um trecho de muro de pedra velha que os próprios Grakh tinham erguido gerações antes".
- **k7d:** quando o Kronk responde "KRONK NUM SABER" e o velho cospe, o fundo troca para a sua imagem extra do velho apontando, com o cuspe na areia (`k7-velho-cospe`). Só quando o velho tem os dois braços.
- **O posto (k8l a k8n):** o vídeo do Simon com o rapaz é o certo. Ele entra fora de foco na aproximação e na tocha, um pouco menos no faro, e fica nítido no k8n, quando o nariz acha o homem (é a revelação). A imagem `k8-pao` vira o pôster.
- **O recuo (k8v):** o vídeo mostra o Dorgh vivo. Na rota em que ele morre, o fundo passa a ser a tela 3 da batalha (o pátio do poço com os corpos).
- **k8i:** usa a sua imagem extra do Kronk deitado com a mão aberta na areia ("Mão achar areia").

### Os jogos (ver `AUDITORIA_JOGOS_CAP6.md`)
- **Quieto:** é sobre o ar. Respirar só com a marcha alta; quando a sombra para no couro, segurar.
- **Treino:** o cheiro vem antes do pau e há duas fintas. A imagem extra do Kronk batendo na guarda fechada aparece quando ele cai na finta.
- **Faro:**
  - no F4, as cinco crias têm o mesmo fio;
  - um cheiro que o nariz já guardou fica forte mais rápido e brilha em ouro.
- **Tocha:** a luz muda de velocidade e às vezes para.
- **Batalha:**
  - o suor frio antes de cada golpe;
  - a esquiva no último instante deixa o mundo lento;
  - o arco do golpe;
  - o Simon entra com o rangido da roda;
  - o golpe final para o mundo;
  - ao cair, "Ninguém segurar Kronk. Kronk levantar."

### Testado
As duas rotas do começo ao fim e a batalha inteira, jogada pelo robô (10 mortos, nenhuma queda), sem nenhum erro de script. É teste automático, sem gente.

## O que falta
- As mídias que não vieram: ver `PENDENCIAS_MIDIAS_CAP6.md`.
- O link para o Capítulo VII no fim.

## Versão 6.11 (12/12/2026): interatividade v6 e a cultura dos Grakh

Feito com o Prompt Mestre de Interatividade v6 (decisões D23 a D28). Telas com agência: de 60–62% para 70–71% por rota. Avisos: 13 por rota.

### O que entrou
- `k8a` · o Gup na barriga (`gup21`, só com `gup` = ficar ou erguer): mão nas costas dele (fome +5) ou levantar.
- `k8g` e `k8g2` · a mão da Hessa (`cabeca21`). `devolver` é cobrada em `k8p` ("Igual no fogo.").
- `k8s` · o Gup agarra a perna (`gupperna`; agora a partir de `af.gup` ≥ 1). `voltar` ("KRONK VOLTAR.") e `dente` (só se `esc5 dente = presente`) levam aviso. Imagem do dente: `k8-gup-dente`.
- `k8l2` (nova) · qual cheiro primeiro (`rastro`). O faro f7 lê `deEstado`: `pao` (ar 7, pão já cheirado), `fino` (fio do "quase Assobio" mais largo, 12 → 18), `vento` (ar 10). `jogos6.js` aceita `deEstado(st, base)` em qualquer faro.
- `k8o3` · a frase torta da Hessa (`torta21`). O fim (`k8x`) continua sem escolha.
- `k8v` · os que voltar (`volta21`, do momento). `k8v1` · o pote cinza (`pote21`, só com `laje = pote`; a graxa deixou de ser automática). `k8v2` · a mãe na cinza (`cinza21`, do momento). `k8v3` (nova) · a unha da Ikk (`ikkCabelo`, só com `af.ikk` ≥ 2).
- Avisos tirados: `k3g` (os três) e `k8c` ("Dar a vez pra Hessa"). Avisos postos: `k8s`.
- Chaves novas em `estadoFinal`: `promessaGup`, `cabeca21`, `cinza21`, `torta21`, `ikkCabelo`, `rastro`.

### Os gestos dos Grakh (o peito é só de Laura e Simon)
- **Afirmar força, respeitar:** bater o punho na areia (um Grakh) · bater o pé na areia, uma vez cada (o bando).
- **Dar cheiro, pertencer:** esfregar o pulso no pescoço do outro (Hessa, Ikk, Gup). Cheirar o pescoço é ler; esfregar o pulso é deixar.
- **Luto:** esfregar cinza do fogo morto no braço do vivo. Quem esfrega perdeu alguém.
- O inimigo bate no peito com dois dedos (`k8l`, `k8n`, `k8u`): fica, para o contraste.
- O id interno `peito` (resposta aos 7 anos) não mudou: as saves e o Cap. X leem `p7 = peito`. Só o texto mudou.

### Contemplativos declarados (§5.5)
- `k6a → k6b → k6c` (a guerra pelo cheiro aos 16) e `k8x` (o fim: "Pira esperar Kronk dizer. Kronk num dizer.").

## Versão 6.11.1 (21/12/2026): três defeitos técnicos, sem texto novo
- `inicio` passou a copiar `cuidouHessa` e `tom` do Cap. V. Sem isso, o risco no braço da Hessa (`k3c`) e a fala dela sobre o jeito do velho da luz (`k8o3`) nunca variavam.
- Tela final: a graxa cinza no primeiro corte só para quem escolheu passá-la (`pote21 = corte`).
- `k2-luto.jpg`: o pôster provisório deu lugar ao primeiro quadro do vídeo.

## Versão 6.12 (22/12/2026): clareza, celular e minijogos
Aplicado tudo de `CAP6_CLAREZA_E_MOBILE_v1_PROPOSTAS.md`, menos E1–E3. **As escolhas de três opções ficam como estão:** o cuidado com o número três vale só para o texto. Inclui a 6.11.1.

### Texto
- `k2c`: os Grakh choram os mortos deles ("Uns grande num voltar.").
- Gestos plantados antes das cenas que dependem deles: pé na areia (`k1b`), pulso no pescoço (`k1c`), cinza no braço (`k8b`).
- O velho que morre na coluna virou "Grande de mão de cinza"; as linhas do Tukk em `k8v` foram para `k8v2`, depois da fala da mãe.
- `k8m` sem ar: "Ferro acordar outro ferro. Kronk ficar rente na areia."

### Jogos
- `k8n` (o pão, o Rangido) aparece em todas as rotas. `st.f.semAr` deixa só "Cheirar o caminho e voltar".
- "Ir na coisa fina" dá a primeira camada do cheiro. A quarta camada é "Gordura."
- Quieto: parado ou segurando sem parar gera barulho. Tocha: ser visto custa caminho.
- Batalha: a queda recomeça a tela atual, um pouco mais fácil. Cavar gasta Sol (6).

### Celular
- Painel até 55% em pé; barriga acima do painel; câmera na luta em pé; etiqueta do cheiro ao lado do nariz com o aparelho deitado.
- `assets/images/m/`: 87 imagens leves, só para o celular. Ao trocar uma imagem, refaça a versão leve.
- Pausa total quando a aba some ou a tela bloqueia.

### Tela final
- Cinco linhas de eco e no máximo quatro notas do nariz.

### Máscaras da fome
- Novas: `k8-figado` (`k8f2` e `k8g-barriga`), `k8r-carne-fogo`, `k8r-carne-rasgar`, `k8r-carne-comer`.
- A fome só existe aos 21 (`st.f.fomeOn`). As dez chamadas de máscara das idades de 2 a 18 saíram: os arquivos não existiam e o efeito nunca apareceria.
- Tela com vídeo de fundo não usa máscara (o recorte é parado).

## Versão 6.13.1 (22/12/2026): a batalha
- **Recomeço por onda.** Toda queda, inclusive a terceira, volta para a onda em que o Kronk caiu. Onda vencida fica vencida.
- A dificuldade só desce depois de uma queda; antes podia voltar a subir na onda seguinte.
- Inimigo morto antes de uma queda não conta mais duas vezes (o número vai para a contagem nas mãos).
- **O primeiro golpe avisa:** o mundo para um instante, a borda sangra, a respiração soa, o traço da vida pisca. A borda vermelha ficou mais visível com pouco dano.
- **Fúria alta (80):** clarão quente na primeira vez.
- **Conserto:** com o Kronk encostado na borda, quem entrava ficava preso fora da tela, sem atacar (o Simon também). Agora entra pelo lado livre.
- **Tutorial fora do personagem:** a tela antes da luta explica vida, fôlego, borda vermelha e fúria. Na luta, dois avisos (`legendas.ferido`, `legendas.furia`) saem no alto, em `.bt-tut`, com letra diferente da fala do Kronk. Explicação de tela nunca é legenda do Kronk.

## Versão 6.15 (24/12/2026; a 6.14 não foi publicada): capa, idioma, navegação e a voz do Kronk na luta
- **Capa no padrão dos outros capítulos** (instrução, idioma no canto direito). Em pé, o rosto fica no meio (`f` = 0,325; `r` = 1,791). Deitado e no PC, a imagem anda 27vw para a direita: antes o título ficava em cima do Kronk.
- **Inglês** é o idioma principal também na descrição de compartilhamento e nos rótulos dos botões, que trocam junto com o PT/EN.
- **Deslizar** vale na tela inteira (antes, só no painel) e aciona o Continuar. Nunca com jogo aberto nem onde o dedo segura.
- **Tab:** com um botão escolhido, Enter e Espaço acionam o botão. `overscroll-behavior: none`: deslizar não sai do livro.
- **Voz na luta:** lista em `vozes` (`capitulo6.js`), arquivos em `assets/audio/batalha/voz-<id>.mp3`. Sem o arquivo, a fala não toca nem aparece. No máximo uma a cada 5 s, sem repetir até todas tocarem, e nenhuma na morte do Simon.
- **Textos:** aplicadas todas as propostas de `CAP6_FINS_DE_CONVERSA_E_VICIOS_v6_14_PROPOSTAS.md` (F1–F11, C1–C4, V1–V8). O conselho agora termina ("— Hoje, não."), e a fala do Dorgh depois da morte da Hessa responde a essa.
- **É "a Pira"**, no feminino, em todo o capítulo. Na idade dos 13, "o pedaço dos que num voltar" é a comida que sobrou deles.
- **16 falas de luta gravadas**, com volume igualado (cerca de -15,5 LUFS) e sem silêncio nas pontas.
- **Conserto na luta:** com o Kronk encostado na borda, um soldado ainda podia ficar fora da tela, atacando de lá ou parado (brecha do conserto da 6.13). Agora quem entra empurra o Kronk para dentro.

## Versão 6.16 (24/12/2026): cena viva "O frio bater em Kronk primeiro"
- **Peça separada:** `cena-viva6.js`, mais um bloco no fim de `content/cap06/tema.css`. Para tirar, apague o arquivo e a linha dele no `index.html`: as duas páginas voltam a ser como antes.
- **A cena (antes da `k8o`, uma vez só, só para quem vai em frente):** o vento passa entre os dois e bate na Hessa. O jogador arrasta o Kronk para perto (ou usa a seta ←). Quanto mais perto, mais areia bate nele, mais o fogo sobe. Perto o bastante, ele se curva sobre ela e vem a rajada. Depois abre a página, com a D19.
- **Sem acerto nem erro:** quem não mexe vê o Kronk ir sozinho depois de 13 s. Toque curto dá um passo pequeno. "Próxima", →, Enter, espaço e Esc saem a qualquer hora. Nada é registrado além de "já viu" (`cv:k8o`, `cv:k8x`).
- **O eco (`k8x`, no Continuar antes da D31):** o vento agora vem da esquerda, bate no Kronk e não chega na cria. Sem gesto.
- **Se as imagens não carregarem em 3,5 s,** a página abre direto, com o vídeo de antes.
- **Imagens:** `k8-hessa-abrigo.jpg` é a gerada; `assets/images/cena/` foi feita por código a partir de `k8-hessa.jpg` (fundo sem Kronk, Kronk recortado, lenha). Quem viu a cena lê a `k8o` sobre a imagem dele curvado.
- **Sons:** `rajada-corpo.mp3` e `fogo-vento.mp3` vieram muito baixos; volume corrigido.
- **Limpeza:** saiu o triângulo branco perto da perna do Kronk em `k8-hessa.jpg`, na versão leve e no vídeo.

## Versão 6.17 (28/12/2026): "Rente na areia" e a passada de textos
- **Jogo novo na `k8l`, no lugar da Tocha:** `rente6.js`, mais um bloco no fim de `content/cap06/tema.css`. Primeira pessoa: o jogador puxa a areia para baixo e o corpo do Kronk vem atrás.
  - Tocha acesa ilumina; a pedra faz sombra; puxar depressa faz barulho e o soldado para, se vira e vem. Quando a roda range, ninguém ouve.
  - Não há derrota: quem é visto volta para a última pedra grande. Quem fica preso recebe ajuda aos poucos.
  - Toque, mouse e teclado (setas ou WASD; espaço dá um puxão forte).
- **O que o jogo devolve:** `st.f.visto` 0, 1 ou 2 (nunca visto; 1 ou 2 vezes; 3 ou mais). Os textos depois do jogo e a batalha leem isso como antes. O nome interno continua `tocha`, para não perder leitura salva.
- **Reserva:** sem WebGL, ou se uma imagem não carregar, a Tocha antiga (`jogos6.js`) assume. Para tirar o jogo novo, apague a linha do `rente6.js` no `index.html`.
- **Mídias:** `assets/images/rente/` (8 arquivos) e `assets/audio/sfx/rente-*.mp3` (7 arquivos). O fogo que o Flow pôs no soldado andando foi apagado; a chama das tochas vem do vídeo `chama-tocha`. Os sons vieram muito baixos; volume corrigido. As imagens só carregam na página do jogo e na anterior.
- **Textos:** as mudanças de texto aprovadas em `CAP6_JOGOS_E_VICIOS_v6_17_PROPOSTAS.md`, em português e inglês. Nenhuma fala dublada mudou.

## Versão 6.18 (28/12/2026): renascer no "Rente na areia"
- **O defeito:** na 5ª e na 6ª pedra, a ronda que já tinha ficado para trás iluminava o ponto de volta. Parado na 6ª pedra, o jogador era visto de novo em mais de 70% das voltas.
- **O conserto:** as rondas e as duas últimas pedras grandes mudaram um pouco de lugar; nenhuma luz alcança o ponto de volta. Ao voltar, há 1,5 s em que Kronk não pode ser visto. O dedo ou a tecla que ficou apertada é solta, para ele não sair da pedra sozinho.
- **Dificuldade:** igual à da 6.17 (robôs).

## Versão 6.20 (31/12/2026): imagens, quadros e o prólogo
- **Nenhuma frase mudou.** Textos, escolhas, jogos e falas dubladas são os da 6.19 (comparado por script).
- **O prólogo (`prologo6.js`, mais um bloco no fim de `content/cap06/tema.css`):** dos 2 aos 18 a tela é estreita e o som de fundo chega abafado; a cada idade, um pouco menos. Entre uma idade e outra o sol passa uma vez por seca (um toque pula). As aberturas dizem "Prólogo" e têm uma régua de 21 riscos. Na `k8a.1` a tela fica fechada enquanto o Kronk cheira de olho fechado; no GRRUM ela se abre inteira e aparece o título. Para tirar tudo, apague a linha do `prologo6.js` no `index.html`.
- **Sem voz antes dos 21**, por decisão do Marcelo (31/12): os testes de voz mais nova ficaram ruins.
- **Quadros (`quadros6.js`):** 8 telas longas viraram 2 a 4 quadros, um assunto por imagem. O último quadro guarda o nome antigo da tela; o jogo salvo agora lembra o nome da página, e o salvo antigo é convertido.
- **Quem fala:** toda fala tem nome, com uma cor por pessoa.
- **Imagens refeitas ou novas:** ver `quadros6.js`. Os originais estão no git (commit 96ce4bb).
- **Volta da guerra e a mãe (imagens do Marcelo, editadas):** `k8-mae-cinza`, `k8-recuo-fila`, `k8-recuo-fila-sem-dorgh` (rota em que o Dorgh morre) e `k8-recuo-volta` (recorte da mesma foto). Saíram os cortes vermelhos do Kronk, que nunca foi cortado, um clipe no cabelo e as brasas da fogueira fria. O vídeo borrado `k8-recuo.mp4` deixou de ser usado; o arquivo continua na pasta.
- **Sons:** nove sons e duas falas (D18, D25) com volume acertado; três fundos sonoros agora têm 35 s em vez de 14.
