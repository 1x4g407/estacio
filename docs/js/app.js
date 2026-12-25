(function () {
  'use strict';
  var DISCIPLINAS = [
    { id: 'big-data', prefixo: '', nome: 'Tópicos de Big Data em Python', capa: 'imagens/capa.jpg',
      descricao: 'Fundamentos e aplicações de Big Data, Hadoop, Spark com Python, Pandas e Big Data Analytics.',
      temas: ['tema-01','tema-02','tema-03','tema-04','tema-05','tema-06','tema-07'] },
    { id: 'backend', prefixo: 'backend-', nome: 'Desenvolvimento de Back-end', capa: 'imagens/backend-tema-01/capa.jpg',
      descricao: 'Transmissão de dados em sistemas web, programação servidor com Java, persistência com Spring Data, mensageria e Web Services.',
      temas: ['backend-tema-01','backend-tema-02','backend-tema-03','backend-tema-04','backend-tema-05','backend-tema-06'] },
    { id: 'lps', prefixo: 'lps-', nome: 'Linhas de Produtos de Software', capa: 'imagens/lps-tema-01/capa.jpg',
      descricao: 'Conceitos de linhas de produtos de software, variabilidade, engenharia de domínio e engenharia de aplicação.',
      temas: ['lps-tema-01','lps-tema-02','lps-tema-03','lps-tema-04','lps-tema-05'] },
    { id: 'historia', prefixo: 'historia-', nome: 'História dos Povos Indígenas e Afro-descendentes', capa: 'imagens/historia-tema-01/capa.jpg',
      descricao: 'Primeiras populações do Brasil, escravismo indígena, ancestralidade e tradições africanas, quilombos e movimentos negros.',
      temas: ['historia-tema-01','historia-tema-02','historia-tema-03','historia-tema-04','historia-tema-05','historia-tema-06','historia-tema-07'] },
    { id: 'medidas', prefixo: 'medidas-', nome: 'Medidas de Esforço de Desenvolvimento de Software', capa: 'imagens/medidas-tema-01/capa.jpg',
      descricao: 'Fundamentos de métricas e medidas, análise e aplicação de pontos de função, técnicas de estimativa de esforço e custo e estimativas com base estatística.',
      temas: ['medidas-tema-01','medidas-tema-02','medidas-tema-03','medidas-tema-04','medidas-tema-05'] },
    { id: 'ihc', prefixo: 'ihc-', nome: 'Engenharia de Usabilidade', capa: 'imagens/ihc-tema-01/capa.jpg',
      descricao: 'Ergonomia em interação humano-computador, desenvolvimento de interface humano-computador e avaliação de interface humano-computador (heurística, lista de verificação e ensaio de interação).',
      temas: ['ihc-tema-01','ihc-tema-02','ihc-tema-03'] },
    { id: 'arquitetura', prefixo: 'arquitetura-', nome: 'Arquitetura de Sistemas', capa: 'imagens/arquitetura-tema-01/capa.jpg',
      descricao: 'Fundamentos da arquitetura de sistemas, interação entre componentes e construção de componentes, com materiais complementares.',
      temas: ['arquitetura-tema-01','arquitetura-tema-02','arquitetura-tema-03','arquitetura-complementar-01','arquitetura-complementar-02'] },
    { id: 'algoritmos', prefixo: 'algoritmos-', nome: 'Algoritmos e Complexidade', capa: 'imagens/algoritmos-tema-01/capa.jpg',
      descricao: 'Análise de algoritmos e complexidade, recursividade, ordenação avançada, árvores binárias e AVL, grafos e prática.',
      temas: ['algoritmos-tema-01','algoritmos-tema-03','algoritmos-tema-04','algoritmos-tema-05','algoritmos-tema-06','algoritmos-tema-07'] }
  ];
  var ORDEM = DISCIPLINAS.reduce(function (acc, d) { return acc.concat(d.temas); }, []);
  function disciplinaDe(temaId) {
    return DISCIPLINAS.filter(function (d) { return d.temas.indexOf(temaId) >= 0; })[0];
  }
  function hashTema(temaId, secaoId) {
    var disc = disciplinaDe(temaId);
    var curto = temaId.slice(disc.prefixo.length);
    var base = disc.id === 'big-data' ? '#/' + curto : '#/' + disc.id + '/' + curto;
    return secaoId ? base + '/' + secaoId : base;
  }
  window.TEMAS = window.TEMAS || {};
  if (window.TEMA && !window.TEMAS['tema-02']) window.TEMAS['tema-02'] = window.TEMA;
  var TEMAS = window.TEMAS;
  var temaAtual = null;      /* id do tema aberto; null = pagina da disciplina */
  var TEMA = null, secoes = [], estado = null;
  function chaveTema(id) { return 'estacio-local-' + id; }
  function lerEstado(id) {
    var e = { feitas: {}, marcadas: {}, ultima: null, notas: {}, quiz: {} };
    try {
      var salvo = JSON.parse(localStorage.getItem(chaveTema(id)) || 'null');
      if (salvo) e = Object.assign(e, salvo);
    } catch (err) { /* localStorage indisponivel */ }
    return e;
  }
  function salvar() {
    if (!temaAtual) return;
    try { localStorage.setItem(chaveTema(temaAtual), JSON.stringify(estado)); } catch (e) {}
  }
  function progressoTema(id) {
    var t = TEMAS[id]; if (!t) return { feitas: 0, total: 0, pct: 0 };
    var e = id === temaAtual ? estado : lerEstado(id);
    var feitas = t.secoes.filter(function (x) { return e.feitas[x.id]; }).length;
    return { feitas: feitas, total: t.secoes.length,
             pct: t.secoes.length ? Math.round(feitas / t.secoes.length * 100) : 0 };
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function textoPlano(html) {
    var d = document.createElement('div'); d.innerHTML = html || '';
    return d.textContent.replace(/\s+/g, ' ').trim();
  }
  var atual = 0;
  var termoBusca = '';

  /* ---------- renderização de blocos ---------- */
  var CALLOUT_CLASSE = {
    'Saiba mais': 'callout-azul', 'Atenção': 'callout-ambar', 'Reflexão': 'callout-teal',
    'Comentário': 'callout-teal', 'Explore +': 'callout-roxo', 'Podcast': 'callout-roxo'
  };
  var CALLOUT_ICONE = {
    'Saiba mais': '💡', 'Atenção': '⚠️', 'Reflexão': '🤔', 'Comentário': '💬',
    'Explore +': '🚀', 'Podcast': '🎧'
  };
  function blocoHTML(b, secao) {
    switch (b.t) {
      case 'h2': return '<h2>' + b.html + '</h2>';
      case 'h3': return '<h3>' + b.html + '</h3>';
      case 'p': return '<p' + (b.destaque ? ' class="destaque"' : '') + '>' + b.html + '</p>';
      case 'ul':
        return '<ul>' + b.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>';
      case 'codigo':
        return '<div class="codigo"><div class="codigo-topo"><span>' + esc(b.linguagem || 'código') +
          '</span><button type="button" class="copiar">Copiar</button></div><pre><code>' + b.html + '</code></pre></div>';
      case 'video':
        return videoHTML(b.titulo, b.descricao);
      case 'fig':
        var larga = b.legenda || b.larga || /p18|p33|p34/.test(b.src);
        return '<figure class="figura ' + (larga ? 'larga' : 'flutua') + '"><img src="' + esc(b.src) +
          '" alt="' + esc(b.alt || 'Figura do conteúdo') + '" loading="lazy">' +
          (b.legenda ? '<figcaption>' + esc(b.legenda) + '</figcaption>' : '') + '</figure>';
      case 'cartoes':
        return '<div class="cartoes">' + b.cartoes.map(function (c) {
          return '<article class="cartao">' +
            (c.img ? '<img src="' + esc(c.img) + '" alt="" loading="lazy">' : '') +
            '<h4>' + esc(c.titulo) + '</h4><p>' + c.html + '</p></article>';
        }).join('') + '</div>';
      case 'acordeao':
        return '<div class="acordeao"><button type="button" class="acordeao-cab" aria-expanded="false">' +
          '<span>' + esc(b.titulo) + '</span><span class="seta" aria-hidden="true">▾</span></button>' +
          '<div class="acordeao-corpo">' +
          (b.img ? '<img src="' + esc(b.img) + '" alt="" loading="lazy">' : '') +
          '<p>' + b.html + '</p></div></div>';
      case 'abas':
        var botoes = b.abas.map(function (a, i) {
          return '<button type="button" role="tab" aria-selected="' + (i === 0) + '" data-aba="' + i + '">' +
            esc(a.titulo) + '</button>';
        }).join('');
        var paineis = b.abas.map(function (a, i) {
          return '<div class="aba-painel" role="tabpanel" data-painel="' + i + '"' + (i ? ' hidden' : '') +
            '><p>' + a.html + '</p></div>';
        }).join('');
        return '<div class="abas"><div class="abas-botoes" role="tablist">' + botoes + '</div>' + paineis + '</div>';
      case 'callout':
        if (b.titulo === 'Podcast') return videoHTML('Podcast do tema', textoPlano(b.html), 'Ouvir no conteúdo online', '🎧');
        return '<aside class="callout ' + (CALLOUT_CLASSE[b.titulo] || 'callout-azul') + '"><h4>' +
          (CALLOUT_ICONE[b.titulo] || 'ℹ️') + ' ' + esc(b.titulo) + '</h4><p>' + b.html + '</p></aside>';
      case 'quiz': return quizHTML(b, secao);
      default: return '';
    }
  }
  function videoHTML(titulo, descricao, rotulo, icone) {
    return '<div class="video-cartao"><div class="video-play" aria-hidden="true">' +
      (icone ? '<span style="font-size:28px;margin:0">' + icone + '</span>'
             : '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>') +
      '</div><div><h4>' + esc(titulo) + '</h4>' +
      (descricao ? '<p>' + esc(descricao) + '</p>' : '') +
      '<a class="btn" href="' + esc(TEMA.online) + '" target="_blank" rel="noopener">' +
      esc(rotulo || 'Assistir no conteúdo online') + ' ↗</a></div></div>';
  }
  function quizHTML(b, secao) {
    if (!b.alternativas || !b.alternativas.length) {
      return '<section class="quiz"><h4>' + esc(b.titulo) + '</h4>' +
        '<p class="enunciado">' + b.enunciado + '</p>' +
        (b.explicacao
          ? '<div class="acordeao"><button type="button" class="acordeao-cab" aria-expanded="false">' +
            '<span>Chave de resposta</span><span class="seta" aria-hidden="true">▾</span></button>' +
            '<div class="acordeao-corpo"><p>' + b.explicacao + '</p></div></div>'
          : '') + '</section>';
    }
    var id = secao.id + '-' + b.titulo;
    var respondido = estado.quiz[id];
    var alts = b.alternativas.map(function (a) {
      var cls = 'alternativa';
      if (respondido) {
        if (a.letra === b.correta) cls += ' certa';
        else if (a.letra === respondido) cls += ' errada';
      }
      return '<button type="button" class="' + cls + '" data-letra="' + a.letra + '">' +
        '<span class="letra">' + a.letra + '</span><span>' + a.html + '</span></button>';
    }).join('');
    var feedback = '';
    if (respondido) {
      if (!b.correta) {
        feedback = '<div class="quiz-feedback mostrar ok"><strong>Resposta registrada: alternativa ' +
          respondido + '.</strong>' + (b.explicacao || 'O gabarito não consta no material baixado.') + '</div>';
      } else {
        var ok = respondido === b.correta;
        feedback = '<div class="quiz-feedback mostrar ' + (ok ? 'ok' : 'nok') + '"><strong>' +
          (ok ? '✅ Você acertou! A alternativa ' + b.correta + ' está correta.'
              : '❌ Não foi dessa vez. A alternativa ' + b.correta + ' está correta.') +
          '</strong>' + b.explicacao + '</div>';
      }
    }
    return '<section class="quiz" data-quiz="' + esc(id) + '" data-correta="' + esc(b.correta || '') + '">' +
      '<h4>' + esc(b.titulo) + '</h4><p class="enunciado">' + b.enunciado + '</p>' +
      '<div class="alternativas">' + alts + '</div>' +
      '<button type="button" class="btn btn-primario quiz-responder" style="margin-top:0" ' +
      (respondido ? 'hidden' : 'disabled') + '>Responder</button>' +
      (respondido ? '<button type="button" class="btn btn-secundario quiz-refazer">Refazer questão</button>' : '') +
      feedback + '</section>';
  }

  /* vídeos: h3 (+ parágrafo seguinte) viram cartão de vídeo */
  function blocosComVideos(secao) {
    var saida = [], blocos = secao.blocos;
    for (var i = 0; i < blocos.length; i++) {
      var b = blocos[i];
      var ehVem = /-vem$/.test(secao.id);
      var titulo = b.t === 'h3' ? textoPlano(b.html) : '';
      var ehVideoIntro = b.t === 'h3' && blocos[i + 1] && blocos[i + 1].t === 'p' &&
        /^(No vídeo|Neste vídeo|Assista|Vamos conferir, no vídeo|Você vai acompanhar, no vídeo|Confira, no vídeo|Acompanhe no vídeo)/.test(textoPlano(blocos[i + 1].html));
      var ehVideoSecao = i === 0 && b.t === 'p' &&
        /^(Neste vídeo|Vamos conferir, no vídeo|Você vai acompanhar, no vídeo|Confira, no vídeo|Acompanhe no vídeo|Assista ao vídeo|No vídeo,)/.test(textoPlano(b.html));
      if (ehVideoSecao) {
        saida.push({ t: 'video', titulo: secao.titulo === 'Fala, mestre!' ? 'Fala, mestre!' : 'Vídeo da seção',
                     descricao: textoPlano(b.html) });
      } else if (ehVem && b.t === 'h3') {
        saida.push({ t: 'video', titulo: titulo, descricao: '' });
      } else if (ehVideoIntro) {
        saida.push({ t: 'video', titulo: titulo, descricao: textoPlano(blocos[i + 1].html) });
        i++;
      } else {
        saida.push(b);
      }
    }
    return saida;
  }

  /* ---------- menu ---------- */
  var gruposAbertos = {};
  function renderMenu() {
    var lista = document.getElementById('menu-lista');
    var html = '', moduloAtual = null;
    secoes.forEach(function (s, i) {
      if (s.modulo !== moduloAtual) {
        if (moduloAtual !== null) html += '</ul></div>';
        moduloAtual = s.modulo;
        var aberto = gruposAbertos[s.modulo] !== false;
        html += '<div class="grupo' + (aberto ? '' : ' fechado') + '" data-modulo="' + esc(s.modulo) + '">' +
          '<button type="button" class="grupo-cab" aria-expanded="' + aberto + '"><span>' + esc(s.modulo) +
          '</span><span class="seta" aria-hidden="true">▾</span></button><ul class="grupo-itens">';
      }
      html += '<li><button type="button" class="item-secao' + (i === atual ? ' atual' : '') +
        (estado.feitas[s.id] ? ' feita' : '') + '" data-secao="' + i + '">' +
        '<span class="item-check" aria-hidden="true">' + (estado.feitas[s.id] ? '✓' : '') + '</span>' +
        '<span class="item-titulo">' + esc(s.titulo) + '</span>' +
        (estado.marcadas[s.id] ? '<span class="item-marca" aria-label="marcada">★</span>' : '') +
        '</button></li>';
    });
    html += '</ul></div>';
    lista.innerHTML = html;
    lista.querySelectorAll('.grupo-cab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var g = btn.parentElement, mod = g.getAttribute('data-modulo');
        gruposAbertos[mod] = g.classList.contains('fechado');
        renderMenu();
      });
    });
    lista.querySelectorAll('.item-secao').forEach(function (btn) {
      btn.addEventListener('click', function () {
        irPara(parseInt(btn.getAttribute('data-secao'), 10));
        fecharMenu();
      });
    });
    var marc = document.getElementById('menu-marcacoes');
    var marcadas = secoes.map(function (s, i) { return { s: s, i: i }; })
      .filter(function (x) { return estado.marcadas[x.s.id]; });
    marc.innerHTML = marcadas.length
      ? '<ul class="grupo-itens">' + marcadas.map(function (x) {
          return '<li><button type="button" class="item-secao" data-secao="' + x.i + '">' +
            '<span class="item-marca">★</span><span class="item-titulo">' + esc(x.s.titulo) +
            '</span></button></li>';
        }).join('') + '</ul>'
      : '<p class="sem-marcacoes">Nenhuma seção marcada ainda. Use o botão “Marcar seção” no topo de cada seção.</p>';
    marc.querySelectorAll('.item-secao').forEach(function (btn) {
      btn.addEventListener('click', function () {
        irPara(parseInt(btn.getAttribute('data-secao'), 10));
        fecharMenu();
      });
    });
    atualizarProgresso();
  }
  function atualizarProgresso() {
    var feitas = secoes.filter(function (s) { return estado.feitas[s.id]; }).length;
    var pct = Math.round(feitas / secoes.length * 100);
    document.getElementById('progresso-barra').style.width = pct + '%';
    document.getElementById('progresso').setAttribute('aria-valuenow', pct);
    document.getElementById('mini-barra-fill').style.width = pct + '%';
    document.getElementById('menu-progresso-texto').textContent =
      feitas + ' de ' + secoes.length + ' seções concluídas (' + pct + '%)';
  }

  /* ---------- seção ---------- */
  function renderSecao() {
    var s = secoes[atual];
    var main = document.getElementById('conteudo');
    var html = '';
    if (s.id === 'itens-iniciais') {
      var capa = TEMA.capa || 'imagens/capa.jpg';
      html += '<section class="hero"><img src="' + esc(capa) + '" alt="">' +
        '<div class="hero-corpo"><p class="eyebrow">' + esc(TEMA.disciplina) + '</p>' +
        '<h1>' + esc(TEMA.tema.replace(/^Tema \d+ - /, '')) + '</h1>' +
        (TEMA.subtitulo ? '<p>' + esc(TEMA.subtitulo) + '</p>' : '') +
        (TEMA.autor ? '<p class="autor">' + esc(TEMA.autor) + '</p>' : '') +
        '<button type="button" class="btn btn-primario" id="btn-acessar">Acessar conteúdo →</button>' +
        '</div></section>';
    }
    html += '<article class="secao-cartao"><header class="secao-cab">' +
      '<p class="eyebrow">' + esc(s.modulo) + '</p><h1>' + esc(s.titulo) + '</h1>' +
      '<div class="secao-acoes">' +
      '<button type="button" class="chip-btn' + (estado.feitas[s.id] ? ' ativo' : '') + '" id="btn-feita">' +
      (estado.feitas[s.id] ? '✓ Seção concluída' : 'Marcar como concluída') + '</button>' +
      '<button type="button" class="chip-btn' + (estado.marcadas[s.id] ? ' marcado' : '') + '" id="btn-marcar">' +
      (estado.marcadas[s.id] ? '★ Marcada' : '☆ Marcar seção') + '</button>' +
      '</div></header><div class="corpo">';
    html += blocosComVideos(s).map(function (b) {
      return b.t === 'video' ? videoHTML(b.titulo, b.descricao) : blocoHTML(b, s);
    }).join('');
    html += '</div>';
    /* avaliação por estrelas */
    var nota = estado.notas[s.id] || 0;
    html += '<div class="avaliacao"><p>O que você achou do conteúdo?</p><div class="estrelas" role="radiogroup" aria-label="Avaliação da seção">' +
      [1, 2, 3, 4, 5].map(function (n) {
        return '<button type="button" role="radio" aria-checked="' + (nota === n) + '" aria-label="' + n +
          ' estrela' + (n > 1 ? 's' : '') + '" data-nota="' + n + '" class="' + (n <= nota ? 'cheia' : '') + '">★</button>';
      }).join('') + '</div></div>';
    /* navegação */
    var ultima = atual === secoes.length - 1;
    html += '<nav class="navegacao" aria-label="Navegação entre seções">' +
      '<button type="button" class="btn btn-secundario" id="btn-voltar"' + (atual === 0 ? ' disabled' : '') + '>← Voltar</button>' +
      '<button type="button" class="btn btn-primario" id="btn-avancar" style="margin-top:0">' +
      (ultima ? 'Concluir tema ✓' : 'Avançar →') + '</button></nav>';
    if (ultima && estado.feitas[s.id]) {
      html += '<div class="fim-tema"><strong>🎉 Tema concluído!</strong><br>Você percorreu todas as seções de ' +
        esc(TEMA.tema) + '. Use o menu para revisar qualquer parte.</div>';
    }
    var discAtual = disciplinaDe(temaAtual);
    var posTema = discAtual.temas.indexOf(temaAtual);
    html += '<nav class="nav-temas" aria-label="Navegação entre temas">' +
      (posTema > 0 ? '<a class="btn btn-secundario" href="' + hashTema(discAtual.temas[posTema - 1]) + '">← ' +
        esc(TEMAS[discAtual.temas[posTema - 1]].tema.split(' - ')[0]) + '</a>' : '<span></span>') +
      '<a class="btn btn-secundario" href="#/' + discAtual.id + '">Todos os temas</a>' +
      (posTema < discAtual.temas.length - 1 ? '<a class="btn btn-secundario" href="' + hashTema(discAtual.temas[posTema + 1]) + '">' +
        esc(TEMAS[discAtual.temas[posTema + 1]].tema.split(' - ')[0]) + ' →</a>' : '<span></span>') +
      '</nav>';
    html += '</article>';
    main.innerHTML = html;
    ligarEventosSecao(s);
    if (termoBusca) destacar(termoBusca);
    document.title = s.titulo + ' · ' + TEMA.tema;
  }
  function ligarEventosSecao(s) {
    var acessar = document.getElementById('btn-acessar');
    if (acessar) acessar.addEventListener('click', function () {
      estado.feitas[s.id] = true; salvar(); irPara(atual + 1);
    });
    document.getElementById('btn-feita').addEventListener('click', function () {
      estado.feitas[s.id] = !estado.feitas[s.id];
      if (!estado.feitas[s.id]) delete estado.feitas[s.id];
      salvar(); renderSecao(); renderMenu();
    });
    document.getElementById('btn-marcar').addEventListener('click', function () {
      estado.marcadas[s.id] = !estado.marcadas[s.id];
      if (!estado.marcadas[s.id]) delete estado.marcadas[s.id];
      salvar(); renderSecao(); renderMenu();
    });
    document.getElementById('btn-voltar').addEventListener('click', function () {
      if (atual > 0) irPara(atual - 1);
    });
    document.getElementById('btn-avancar').addEventListener('click', function () {
      estado.feitas[s.id] = true; salvar();
      if (atual < secoes.length - 1) irPara(atual + 1);
      else { renderSecao(); renderMenu(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    });
    document.querySelectorAll('.codigo .copiar').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var texto = btn.closest('.codigo').querySelector('code').textContent;
        function feito() { btn.textContent = 'Copiado ✓'; setTimeout(function () { btn.textContent = 'Copiar'; }, 1600); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(texto).then(feito, feito);
        } else {
          var ta = document.createElement('textarea');
          ta.value = texto; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); } catch (e) {}
          ta.remove(); feito();
        }
      });
    });
    document.querySelectorAll('.acordeao-cab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var box = btn.parentElement, aberto = box.classList.toggle('aberto');
        btn.setAttribute('aria-expanded', aberto);
      });
    });
    document.querySelectorAll('.abas').forEach(function (abas) {
      abas.querySelectorAll('[data-aba]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var i = btn.getAttribute('data-aba');
          abas.querySelectorAll('[data-aba]').forEach(function (b) {
            b.setAttribute('aria-selected', b === btn);
          });
          abas.querySelectorAll('[data-painel]').forEach(function (p) {
            p.hidden = p.getAttribute('data-painel') !== i;
          });
        });
      });
    });
    document.querySelectorAll('.estrelas button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        estado.notas[s.id] = parseInt(btn.getAttribute('data-nota'), 10);
        salvar(); renderSecao();
      });
    });
    document.querySelectorAll('.quiz').forEach(function (quiz) {
      var id = quiz.getAttribute('data-quiz');
      var selecionada = null;
      var responder = quiz.querySelector('.quiz-responder');
      quiz.querySelectorAll('.alternativa').forEach(function (alt) {
        alt.addEventListener('click', function () {
          if (estado.quiz[id]) return;
          selecionada = alt.getAttribute('data-letra');
          quiz.querySelectorAll('.alternativa').forEach(function (a) {
            a.classList.toggle('selecionada', a === alt);
          });
          if (responder) responder.disabled = false;
        });
      });
      if (responder) responder.addEventListener('click', function () {
        if (!selecionada) return;
        estado.quiz[id] = selecionada; salvar(); renderSecao();
      });
      var refazer = quiz.querySelector('.quiz-refazer');
      if (refazer) refazer.addEventListener('click', function () {
        delete estado.quiz[id]; salvar(); renderSecao();
      });
    });
  }
  function destacar(termo) {
    var corpo = document.querySelector('.corpo');
    if (!corpo || !termo) return;
    var alvo = termo.toLowerCase();
    var walker = document.createTreeWalker(corpo, NodeFilter.SHOW_TEXT);
    var nos = [];
    while (walker.nextNode()) nos.push(walker.currentNode);
    nos.forEach(function (no) {
      var idx = no.nodeValue.toLowerCase().indexOf(alvo);
      if (idx < 0) return;
      var antes = no.nodeValue.slice(0, idx), meio = no.nodeValue.slice(idx, idx + termo.length),
          depois = no.nodeValue.slice(idx + termo.length);
      var frag = document.createDocumentFragment();
      frag.appendChild(document.createTextNode(antes));
      var mark = document.createElement('mark'); mark.textContent = meio;
      frag.appendChild(mark);
      frag.appendChild(document.createTextNode(depois));
      no.parentNode.replaceChild(frag, no);
    });
    var primeiro = corpo.querySelector('mark');
    if (primeiro) primeiro.scrollIntoView({ block: 'center' });
  }

  function irPara(i, manterTermo) {
    atual = Math.max(0, Math.min(secoes.length - 1, i));
    if (!manterTermo) termoBusca = '';
    estado.ultima = secoes[atual].id; salvar();
    var destino = hashTema(temaAtual, secoes[atual].id);
    if (location.hash !== destino) {
      try { history.replaceState(null, '', destino); }
      catch (e) { location.hash = destino; }
    }
    renderSecao(); renderMenu();
    window.scrollTo({ top: 0 });
  }

  /* ---------- menu mobile / abas ---------- */
  var menu = document.getElementById('menu');
  var fundo = document.getElementById('menu-fundo');
  function abrirMenu() {
    menu.classList.add('aberto'); fundo.hidden = false;
    document.getElementById('btn-menu').setAttribute('aria-expanded', 'true');
  }
  function fecharMenu() {
    menu.classList.remove('aberto'); fundo.hidden = true;
    document.getElementById('btn-menu').setAttribute('aria-expanded', 'false');
  }
  document.getElementById('btn-menu').addEventListener('click', abrirMenu);
  document.getElementById('btn-fechar-menu').addEventListener('click', fecharMenu);
  fundo.addEventListener('click', fecharMenu);
  document.getElementById('aba-modulos').addEventListener('click', function () { trocarAba(true); });
  document.getElementById('aba-marcacoes').addEventListener('click', function () { trocarAba(false); });
  function trocarAba(modulos) {
    document.getElementById('aba-modulos').setAttribute('aria-selected', modulos);
    document.getElementById('aba-marcacoes').setAttribute('aria-selected', !modulos);
    document.getElementById('menu-lista').hidden = !modulos;
    document.getElementById('menu-marcacoes').hidden = modulos;
  }

  /* ---------- busca ---------- */
  var buscaFundo = document.getElementById('busca-fundo');
  var buscaInput = document.getElementById('busca-input');
  var buscaResultados = document.getElementById('busca-resultados');
  function textoSecao(s) {
    return s.blocos.map(function (b) {
      if (b.t === 'cartoes') return b.cartoes.map(function (c) { return c.titulo + ' ' + textoPlano(c.html); }).join(' ');
      if (b.t === 'abas') return b.abas.map(function (a) { return a.titulo + ' ' + textoPlano(a.html); }).join(' ');
      if (b.t === 'quiz') return textoPlano(b.enunciado) + ' ' +
        b.alternativas.map(function (a) { return textoPlano(a.html); }).join(' ');
      if (b.t === 'ul') return b.items.map(textoPlano).join(' ');
      return (b.titulo || '') + ' ' + textoPlano(b.html || '');
    }).join(' ');
  }
  var indice = [];
  ORDEM.forEach(function (id) {
    if (!TEMAS[id]) return;
    TEMAS[id].secoes.forEach(function (s, i) {
      indice.push({ temaId: id, tema: TEMAS[id], secao: s, i: i, texto: textoSecao(s) });
    });
  });
  function buscar() {
    var termo = buscaInput.value.trim().toLowerCase();
    if (termo.length < 2) {
      buscaResultados.innerHTML = '<p class="busca-vazia">Digite pelo menos 2 letras para buscar em todas as disciplinas.</p>';
      return;
    }
    var achados = [];
    indice.forEach(function (item) {
      var pos = item.texto.toLowerCase().indexOf(termo);
      if (pos < 0) return;
      var ini = Math.max(0, pos - 60);
      achados.push({ item: item,
        trecho: (ini ? '…' : '') + item.texto.slice(ini, pos + termo.length + 90) + '…' });
    });
    buscaResultados.innerHTML = achados.length
      ? achados.slice(0, 40).map(function (a, k) {
          return '<button type="button" class="resultado" data-achado="' + k + '"><strong>' +
            esc(a.item.tema.disciplina) + ' · ' + esc(a.item.tema.tema) + ' · ' + esc(a.item.secao.titulo) + '</strong><span>' +
            esc(a.trecho) + '</span></button>';
        }).join('')
      : '<p class="busca-vazia">Nada encontrado para “' + esc(buscaInput.value.trim()) + '”.</p>';
    buscaResultados.querySelectorAll('.resultado').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var a = achados[parseInt(btn.getAttribute('data-achado'), 10)];
        termoBusca = buscaInput.value.trim();
        fecharBusca();
        abrirTema(a.item.temaId, a.item.i, true);
      });
    });
  }
  function abrirBusca() {
    buscaFundo.hidden = false; buscaInput.value = ''; buscar();
    setTimeout(function () { buscaInput.focus(); }, 30);
  }
  function fecharBusca() { buscaFundo.hidden = true; }
  document.getElementById('btn-busca').addEventListener('click', abrirBusca);
  document.getElementById('btn-fechar-busca').addEventListener('click', fecharBusca);
  buscaInput.addEventListener('input', buscar);
  buscaFundo.addEventListener('click', function (e) { if (e.target === buscaFundo) fecharBusca(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { fecharBusca(); fecharMenu(); }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); abrirBusca(); }
  });

  /* ---------- paginas iniciais: curso e disciplina ---------- */
  function progressoDisciplina(disc) {
    var feitas = 0, total = 0;
    disc.temas.forEach(function (id) {
      var p = progressoTema(id); feitas += p.feitas; total += p.total;
    });
    return { feitas: feitas, total: total, pct: total ? Math.round(feitas / total * 100) : 0 };
  }
  function mostrarSemMenu() {
    temaAtual = null; TEMA = null; secoes = [];
    document.getElementById('menu').hidden = true;
    document.getElementById('btn-menu').style.visibility = 'hidden';
    document.querySelector('.layout').classList.add('sem-menu');
    window.scrollTo({ top: 0 });
  }
  function barraGeral(pct) {
    document.getElementById('progresso-barra').style.width = pct + '%';
    document.getElementById('progresso').setAttribute('aria-valuenow', pct);
  }
  function renderCurso() {
    mostrarSemMenu();
    document.getElementById('brand-disciplina').textContent = 'Engenharia de Software';
    document.getElementById('brand-tema').textContent = 'Estacio local · cópia offline';
    document.title = 'Engenharia de Software · Estacio local';
    var totalFeitas = 0, totalSecoes = 0;
    var cartoes = DISCIPLINAS.map(function (disc) {
      var p = progressoDisciplina(disc);
      totalFeitas += p.feitas; totalSecoes += p.total;
      return '<article class="tema-cartao">' +
        '<img src="' + esc(disc.capa) + '" alt="" loading="lazy">' +
        '<div class="tema-corpo"><p class="eyebrow">Disciplina · ' + disc.temas.length + ' temas · ' +
        p.total + ' seções</p><h3>' + esc(disc.nome) + '</h3><p>' + esc(disc.descricao) + '</p>' +
        '<div class="tema-progresso"><span>' + (p.feitas
          ? p.feitas + ' de ' + p.total + ' seções concluídas (' + p.pct + '%)'
          : 'Ainda não iniciada') + '</span>' +
        '<div class="mini-barra"><div style="width:' + p.pct + '%"></div></div></div>' +
        '<a class="btn btn-primario" href="#/' + disc.id + '">' +
        (p.feitas && p.pct < 100 ? 'Continuar →' : p.pct === 100 ? 'Revisar →' : 'Acessar disciplina →') +
        '</a></div></article>';
    }).join('');
    var pctGeral = totalSecoes ? Math.round(totalFeitas / totalSecoes * 100) : 0;
    document.getElementById('conteudo').innerHTML =
      '<section class="hero"><img src="imagens/capa.jpg" alt="">' +
      '<div class="hero-corpo"><p class="eyebrow">Engenharia de Software · Estácio (cópia local)</p>' +
      '<h1>Suas disciplinas</h1>' +
      '<p>Cópia local navegável para estudo offline: conteúdo integral, imagens, ' +
      'questões com gabarito e progresso salvo neste navegador.</p>' +
      '<p class="autor">Progresso geral: ' + totalFeitas + ' de ' + totalSecoes +
      ' seções (' + pctGeral + '%)</p></div></section>' +
      '<div class="temas-grade">' + cartoes + '</div>';
    barraGeral(pctGeral);
  }
  function renderDisciplina(disc) {
    mostrarSemMenu();
    document.getElementById('brand-disciplina').textContent = disc.nome;
    document.getElementById('brand-tema').textContent = 'Todos os temas · cópia local offline';
    document.title = disc.nome + ' · Estacio local';
    var cartoes = disc.temas.map(function (id) {
      var t = TEMAS[id]; if (!t) return '';
      var p = progressoTema(id);
      var numero = t.tema.split(' - ')[0];
      var titulo = t.tema.replace(/^Tema \d+ - /, '');
      return '<article class="tema-cartao">' +
        (t.capa ? '<img src="' + esc(t.capa) + '" alt="" loading="lazy">' : '<div class="tema-sem-capa"></div>') +
        '<div class="tema-corpo"><p class="eyebrow">' + esc(numero) + ' · ' + p.total + ' seções</p>' +
        '<h3>' + esc(titulo) + '</h3>' +
        (t.subtitulo ? '<p>' + esc(t.subtitulo) + '</p>' : '') +
        (t.autor ? '<p class="tema-autor">' + esc(t.autor) + '</p>' : '') +
        '<div class="tema-progresso"><span>' + (p.feitas
          ? p.feitas + ' de ' + p.total + ' seções concluídas (' + p.pct + '%)'
          : 'Ainda não iniciado') + '</span>' +
        '<div class="mini-barra"><div style="width:' + p.pct + '%"></div></div></div>' +
        '<a class="btn btn-primario" href="' + hashTema(id) + '">' +
        (p.feitas && p.pct < 100 ? 'Continuar →' : p.pct === 100 ? 'Revisar →' : 'Acessar conteúdo →') +
        '</a></div></article>';
    }).join('');
    var p = progressoDisciplina(disc);
    document.getElementById('conteudo').innerHTML =
      '<section class="hero"><img src="' + esc(disc.capa) + '" alt="">' +
      '<div class="hero-corpo"><p class="eyebrow">Engenharia de Software · Estácio (cópia local)</p>' +
      '<h1>' + esc(disc.nome) + '</h1><p>' + esc(disc.descricao) + '</p>' +
      '<p class="autor">Progresso: ' + p.feitas + ' de ' + p.total + ' seções (' + p.pct + '%)</p>' +
      '<a class="btn btn-primario" href="#/">← Todas as disciplinas</a></div></section>' +
      '<div class="temas-grade">' + cartoes + '</div>';
    barraGeral(p.pct);
  }
  function renderHome() { renderCurso(); }

  function abrirTema(id, secaoIdx, manterTermo) {
    if (!TEMAS[id]) { renderHome(); return; }
    temaAtual = id; TEMA = TEMAS[id]; secoes = TEMA.secoes;
    estado = lerEstado(id);
    document.getElementById('menu').hidden = false;
    document.getElementById('btn-menu').style.visibility = '';
    document.querySelector('.layout').classList.remove('sem-menu');
    document.getElementById('brand-disciplina').textContent = TEMA.disciplina;
    document.getElementById('brand-tema').textContent = TEMA.tema;
    document.getElementById('menu-tema').innerHTML =
      '<a href="#/' + disciplinaDe(id).id + '" class="menu-voltar">← Todos os temas</a><br>' + esc(TEMA.tema);
    var inicial = 0;
    if (typeof secaoIdx === 'number') inicial = secaoIdx;
    else if (estado.ultima) {
      var porUltima = secoes.findIndex(function (x) { return x.id === estado.ultima; });
      if (porUltima >= 0) inicial = porUltima;
    }
    irPara(inicial, manterTermo);
  }

  function rotear() {
    var partes = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (!partes.length) { renderCurso(); return; }
    var disc = DISCIPLINAS.filter(function (d) { return d.id === partes[0]; })[0];
    if (disc && !partes[1]) { renderDisciplina(disc); return; }
    var temaId = null, secaoId = null;
    if (disc && partes[1]) {
      temaId = disc.prefixo + partes[1];
      secaoId = partes[2];
    } else if (TEMAS[partes[0]]) {
      /* compatibilidade: #/tema-0N[/secao] = Big Data */
      temaId = partes[0]; secaoId = partes[1];
    }
    if (temaId && TEMAS[temaId]) {
      var idx;
      if (secaoId) {
        idx = TEMAS[temaId].secoes.findIndex(function (x) { return x.id === secaoId; });
        if (idx < 0) idx = undefined;
      }
      if (temaId === temaAtual && typeof idx === 'number' && idx !== atual) irPara(idx);
      else if (temaId !== temaAtual) abrirTema(temaId, idx);
      return;
    }
    /* compatibilidade com links do piloto: #/<secao-do-tema-02> */
    var legado = TEMAS['tema-02'].secoes.findIndex(function (x) { return x.id === partes[0]; });
    if (legado >= 0) { abrirTema('tema-02', legado); return; }
    renderCurso();
  }

  document.getElementById('brand-disciplina').textContent = 'Engenharia de Software';
  document.querySelector('.brand').addEventListener('click', function () {
    if (location.hash !== '#/') location.hash = '#/';
    else renderCurso();
  });
  document.querySelector('.brand').style.cursor = 'pointer';
  rotear();
  window.addEventListener('hashchange', rotear);
})();
