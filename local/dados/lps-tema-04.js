window.TEMAS = window.TEMAS || {};
window.TEMAS["lps-tema-04"] = {
 "disciplina": "Linhas de Produtos de Software",
 "tema": "Tema 4 - Engenharia do Domínio",
 "subtitulo": "Identificação, documentação e produção na engenharia de domínio da semelhança e da variabilidade para um conjunto de aplicações de linha de produto.",
 "autor": "Prof. Sylvio Souza",
 "online": "https://conteudo.ensineme.com.br/ti/04833?brand=estacio",
 "secoes": [
  {
   "id": "itens-iniciais",
   "modulo": "Itens iniciais",
   "titulo": "Introdução",
   "blocos": [
    {
     "t": "h3",
     "html": "Propósito"
    },
    {
     "t": "p",
     "html": "O processo de engenharia de domínio objetiva distinguir, produzir, registrar e difundir conjuntos de componentes que sejam utilizáveis em softwares, existentes ou futuros, e que tenham em comum determinado domínio."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "ul",
     "items": [
      "Reconhecer as atividades de gerenciamento de produtos em LPS.",
      "Definir a variabilidade dos requisitos em LPS.",
      "Reconhecer as atividades específicas na realização de domínio em LPS.",
      "Reconhecer as atividades de testes de domínio em LPS."
     ]
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "A engenharia de domínio tem o propósito de definir as semelhanças e variabilidades da linha de produto de software (LPS) para que a definição e a construção de artefatos reutilizáveis que atendam as variabilidades possam ser realizadas. Para isso, é necessária a definição do tipo de software (o domínio) a ser construído por meio da linha de produto. As etapas de identificação, construção e validação da engenharia de domínio são compostas por quatro atividades que podem ser realizadas em ordem aleatória. Isso significa que, a qualquer momento da etapa da construção da engenharia de domínio, o engenheiro de software poderá voltar a outras etapas para realizar melhorias constantes. Não deixe de assistir ao vídeo antes de continuar!"
    }
   ]
  },
  {
   "id": "gestao-de-produtos-e-engenharias-de-requisitos",
   "modulo": "Módulo 1 · Gestão de produto",
   "titulo": "Gestão de produtos e engenharias de requisitos",
   "blocos": [
    {
     "t": "h3",
     "html": "Interação do roteiro de produto com as engenharias de requisitos de domínio e de aplicação"
    },
    {
     "t": "p",
     "html": "Confira agora a importância do roteiro de produto e a sua interação com as engenharias de requisitos de domínio e de aplicação."
    },
    {
     "t": "h3",
     "html": "Roteiro de produto"
    },
    {
     "t": "p",
     "html": "Na LPS, o gerenciamento de produto é o subprocesso da engenharia de domínio para controlar o desenvolvimento, produção e marketing da linha de produto de software e seus aplicativos, tendo, dessa forma, influência na engenharia de requisitos, projeto, realização e teste."
    },
    {
     "t": "p",
     "html": "O roteiro de produto é o principal resultado do gerenciamento de produtos com relação à estrutura da linha de produto de software."
    },
    {
     "t": "p",
     "html": "O <em>roteiro de produto</em> descreve a linha de produtos até onde é previsível em determinado momento. Define os principais recursos comuns e variáveis de todos os aplicativos da linha de produtos e um cronograma para entrega de aplicativos específicos aos clientes ou ao mercado. As características definidas no roteiro de produto afetam diretamente as engenharias de requisitos de domínio e de aplicação, e ambas devem seguir as características especificadas no roteiro."
    },
    {
     "t": "h3",
     "html": "Engenharia de requisitos de domínio"
    },
    {
     "t": "p",
     "html": "O roteiro de produto especificado no subprocesso de gerenciamento de produto descreve o escopo da engenharia de requisitos de domínio. O roteiro implementa a estratégia da empresa para fornecer aos clientes o que eles precisam no momento apropriado. O cronograma de lançamento de aplicativos é resultado de raciocínio estratégico e estimativa de esforço realizado em conjunto por gerentes de produto e desenvolvedores. Além do roteiro, o gerenciamento de produtos fornece uma lista de artefatos existentes, os quais podem embasar a derivação dos requisitos de domínio. Por exemplo, o gerenciamento de produtos pode fornecer um conjunto de produtos ou aplicativos desenvolvidos anteriormente que sejam relevantes para a definição de requisitos para a linha de produtos. Esses artefatos podem ser usados como base para o desenvolvimento de artefatos de domínio. A gestão de produtos tem que reagir a vários desenvolvimentos no mercado durante o ciclo de vida da linha de produtos:"
    },
    {
     "t": "ul",
     "items": [
      "Mudança nas necessidades dos clientes",
      "Aparecimento de novas tecnologias",
      "Concorrentes chegando com novos recursos",
      "Mudanças na demanda e preços"
     ]
    },
    {
     "t": "p",
     "html": "Adaptações do roteiro do produto são necessárias, como a introdução de novos recursos ou a eliminação de aplicativos desatualizados do portfólio de produtos. Portanto, a interação entre gerenciamento de produtos e planejamento de engenharia de requisitos de domínio é uma tarefa contínua."
    },
    {
     "t": "h3",
     "html": "Engenharia de requisitos de aplicação"
    },
    {
     "t": "p",
     "html": "O gerenciamento de produtos especifica quais aplicativos devem ser derivados na engenharia de requisitos de aplicação, prescrevendo qual aplicativo deve possuir recursos comuns e variáveis. Em um estado estável da vida útil da linha de produtos, muitos desses recursos já são contabilizados pelos artefatos de requisitos produzidos na engenharia de requisitos de domínio."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "A engenharia de aplicação explora a variabilidade disponível de requisitos de domínio para derivar artefatos de requisitos de aplicativos de acordo com os recursos prescritos pelo gerenciamento de produtos. Em determinadas situações (por exemplo, desenvolvimento de aplicativos específicos do cliente, aplicativos pilotos etc.), os recursos determinados pelo gerenciamento de produtos devem ser realizados pela engenharia de aplicação. Mais tarde, com os desenvolvimentos bem-sucedidos, podem ser propagados para a engenharia de domínio. A engenharia de requisitos de aplicação pode fornecer feedback ao gerenciamento de produtos em termos de sugestões para recursos (características ou aspectos) adicionais ou alterados (Seta 4 da imagem a seguir) que resultam de novas percepções obtidas no processo de engenharia de requisitos."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p4_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Fluxo de informações entre gerenciamento de produtos e a engenharia de requisitos de domínio e da aplicação. (Figura 9 -2 POHL, 2005, p. 165).",
     "destaque": true
    }
   ]
  },
  {
   "id": "atividades-de-gerenciamento-de-produtos",
   "modulo": "Módulo 1 · Gestão de produto",
   "titulo": "Atividades de gerenciamento de produtos",
   "blocos": [
    {
     "t": "h3",
     "html": "Gerenciamento de portfólio"
    },
    {
     "t": "p",
     "html": "Confira agora os principais aspectos sobre gerenciamento do portfóilio. O gerenciamento de portfólio é um processo de decisão dinâmico, pelo qual a lista de projetos ativos existentes de uma empresa (novos produtos e evolução dos existentes) é constantemente atualizada e revisada, visando decidir a quantidade de recursos que deve ser alocada para cada projeto."
    },
    {
     "t": "h3",
     "html": "Tipo de negócios de TI"
    },
    {
     "t": "p",
     "html": "Os tipos de produtos (bens, serviços ou soluções) oferecidos por diferentes empresas de TI apresentam uma grande diversidade. Existem quatro tipos principais de negócios, que podem ser determinados com base em dois aspectos:"
    },
    {
     "t": "ul",
     "items": [
      "O tempo que os clientes precisam para tomar uma decisão de compra.",
      "A vinculação do cliente pela decisão de compra."
     ]
    },
    {
     "t": "p",
     "html": "Vejamos os quatro tipos de negócios:"
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p5_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Principais tipos de negócios na indústria de TI.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Confira a seguir como esses tipos de negócios podem ser caracterizados:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Negócio de produtos",
       "html": "Um produto ou serviço pré-fabricado é oferecido ao mercado. O cliente pode permanecer anônimo. A decisão de compra geralmente é rápida e não está ligada a outras decisões de compra. O desenvolvimento e venda de software padrão como o MS Office é um exemplo amplo de negócio de produtos."
      },
      {
       "t": "cartao",
       "titulo": "Negócio de soluções",
       "html": "Um produto ou serviço específico é oferecido a um cliente individual, sendo executado ou instalado no local. A decisão de compra não está ligada a outras decisões de compra. O desenvolvimento e a venda de soluções autônomas específicas para o cliente, como o software para uma usina ou um sistema de distribuição postal, são exemplos de negócio de soluções."
      },
      {
       "t": "cartao",
       "titulo": "Negócio de sistema",
       "html": "Um conjunto pré-fabricado de produtos e serviços inespecíficos e relacionados é oferecido ao mercado. A decisão de compra de um produto está ligada às decisões de compra de outros produtos. O desenvolvimento e venda de um sistema de software composto por um sistema operacional e vários aplicativos de software integrados é um exemplo de negócio de sistema."
      },
      {
       "t": "cartao",
       "titulo": "Negócio de componentes de serviço",
       "html": "Um produto ou serviço pré-fabricado, mas individualizado, é oferecido a um cliente individual. A decisão de compra está ligada a outras decisões de compra do mesmo cliente. Um exemplo é o desenvolvimento e venda de módulos adicionais que fornecem funcionalidades extras para softwares já em uso."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Ciclo de vida do produto"
    },
    {
     "t": "p",
     "html": "O ciclo de vida do produto descreve uma progressão idealizada das curvas de lucro e vendas de um produto. De acordo com este ciclo de vida, cada produto progride através de uma sequência de estágios: introdução, crescimento, maturidade, saturação e degeneração. As vendas e o lucro podem ser descritos como uma função dos estágios do ciclo de vida, veja:"
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p6_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Diagrama de ciclo de vida do produto.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Agora vejamos cada etapa do ciclo de vida do produto:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Introdução",
       "html": "Produto desconhecido do mercado. Volume de vendas baixo, despesas elevadas, por exemplo, para configurar canais de distribuição e aumentar a popularidade do produto. Lucro negativo."
      },
      {
       "t": "cartao",
       "titulo": "Crescimento",
       "html": "Produto se torna mais conhecido no mercado, vendas e lucro aumentam rapidamente. Normalmente, alguns concorrentes entram no mercado nesta fase."
      },
      {
       "t": "cartao",
       "titulo": "Maturidade",
       "html": "Rápido aumento das vendas diminui. Preços diminuem para ganhar quota de mercado adicional. Lucro cai lentamente."
      },
      {
       "t": "cartao",
       "titulo": "Saturação",
       "html": "Vendas ao máximo. Normalmente caracterizada por forte competição na participação de mercado. Lucros ainda mais em declínio."
      },
      {
       "t": "cartao",
       "titulo": "Degeneração",
       "html": "Produto é cada vez mais substituído por novos produtos. Demanda e vendas diminuem acentuadamente. Lucro também continua a diminuir. Produto deve ser retirado do mercado ou relançado."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Avaliação do portfólio e interdependências de produtos"
    },
    {
     "t": "p",
     "html": "Confira agora os principais aspectos sobre este tópico."
    },
    {
     "t": "h3",
     "html": "Avaliação do portfólio"
    },
    {
     "t": "p",
     "html": "Um portfólio de produtos equilibrado contém uma combinação de produtos em diferentes estágios do ciclo de vida. Produtos em estágio de crescimento ou maturidade são necessários, pois geram altos lucros, mas ainda demandam investimentos até atingirem o estágio de saturação. Produtos em fase de saturação geram lucros que podem ser reinvestidos em produtos em fase de introdução ou crescimento. Os produtos na fase de introdução garantem vendas e lucros futuros. O portfólio de crescimento de mercado/ participação de mercado do <em>Boston Consulting Group</em> (<em>BCG</em>) atribui os produtos ou grupos de produtos com base no crescimento de mercado e na participação de mercado em quatro categorias principais, cada uma representando determinado estágio no ciclo de vida do produto."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p7_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Matriz de portfólio de produtos do Boston Consulting Group.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Para cada produto, a estratégia-padrão pode ser derivada devido à posição do produto na matriz:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Interrogação (question marks)",
       "html": "Produtos com alto crescimento e baixa participação de mercado. Produtos em fase de introdução ou crescimento inicial são atribuídos a essa posição na matriz de portfólio de produtos. A estratégia padrão é investir nesses produtos para alcançar uma alta participação no mercado em crescimento para que o produto passe de <em>ponto de interrogação</em> para <em>estrela</em>. Como os recursos são escassos, pode não ser possível investir em todos os <em>pontos de interrogação</em>. Deve-se analisar quais produtos têm maior potencial. Os pontos de interrogação podem não chegar ao quadrante das estrelas, acabando como cães pobres."
      },
      {
       "t": "cartao",
       "titulo": "Estrela",
       "html": "Caracterizada por um alto crescimento de mercado e uma alta participação de mercado. Geralmente está no estágio final de crescimento ou maturidade. Para proteger a alta participação de mercado e o crescimento, o crescente volume de vendas deve ser reinvestido nesses produtos."
      },
      {
       "t": "cartao",
       "titulo": "Vaca-leiteira",
       "html": "Produtos com alta participação de mercado, mas baixo crescimento. Geralmente se aplicam ao estágio de saturação, no qual o volume de vendas é máximo. Como o crescimento do mercado é baixo e não se espera que volte a subir, a estratégia padrão para produtos de vacas-leiteiras é reduzir os investimentos na medida necessária para manter esses produtos no quadrante de vacas-leiteiras pelo maior tempo possível. São os produtos que geram lucros para a empresa."
      },
      {
       "t": "cartao",
       "titulo": "Cão pobre",
       "html": "Baixo crescimento e baixa participação de mercado. Produtos em fase de saturação tardia ou degeneração ocupam este quadrante. Recomenda-se a eliminação do produto."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Interdependências de produtos"
    },
    {
     "t": "p",
     "html": "O portfólio de produtos deve ser projetado de forma que o gerenciamento dos seus produtos produza efeitos sinérgicos. Os tipos de produtos no portfólio de produtos de uma empresa ou unidade de negócios geralmente estão relacionados. Existem vários tipos de interdependências pelas quais os produtos de um portfólio de produtos podem estar relacionados:"
    },
    {
     "t": "p",
     "html": "1",
     "destaque": true
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Interdependência de aquisição",
       "html": "Colocados juntos quando são vendidos ou fazem parte de uma promoção de vendas comum. 2"
      },
      {
       "t": "cartao",
       "titulo": "Interdependência de uso",
       "html": "Usados de forma complementar. Fornecem solução para determinado campo de problemas. 3"
      },
      {
       "t": "cartao",
       "titulo": "Interdependência da demanda",
       "html": "Comprados durante o mesmo processo de compra. 4"
      },
      {
       "t": "cartao",
       "titulo": "Interdependência de seleção",
       "html": "Podem substituir uns aos outros. Oferecem soluções alternativas de compra. 5"
      },
      {
       "t": "cartao",
       "titulo": "Interdependência de engenharia",
       "html": "Originários do mesmo processo de engenharia."
      }
     ]
    },
    {
     "t": "p",
     "html": "Os efeitos causados pelas diferentes interdependências devem ser considerados quando novos produtos são adicionados ou removidos do portfólio de produtos:"
    },
    {
     "t": "p",
     "html": "Adicionado Veri fi car se há a interdependência de uso com outros produtos. Esses produtos também devem ser adicionados ao portfólio. Removido Garantir (se ainda com demanda) que existam soluções alternativas (interdependência de seleção ao produto excluído)."
    },
    {
     "t": "p",
     "html": "As interdependências também podem ser projetadas proativamente em novos produtos. Por exemplo, recursos complementares entre diferentes produtos causam uma interdependência de uso e induzem os clientes a comprar uma combinação de produtos em vez de um único produto."
    }
   ]
  },
  {
   "id": "modulo-1-quiz",
   "modulo": "Módulo 1 · Gestão de produto",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "O gerenciamento de produto envolve planejar, organizar, executar e controlar todas as tarefas que visam à concepção, produção e comercialização bem-sucedidas dos produtos oferecidos por uma empresa. Na ELPS, o gerenciamento de produto é o subprocesso da engenharia de domínio para controlar o desenvolvimento, produção e marketing da linha de produto de software e seus aplicativos. Em relação ao roteiro de produto, é correto afirmar que",
     "alternativas": [
      {
       "letra": "A",
       "html": "não define um cronograma para entrega de aplicativos específicos aos clientes ou ao mercado."
      },
      {
       "letra": "B",
       "html": "descreve a linha de produtos de forma perene."
      },
      {
       "letra": "C",
       "html": "define os principais recursos variáveis, mas não os comuns, de todos os aplicativos da linha de produtos."
      },
      {
       "letra": "D",
       "html": "é o principal resultado do gerenciamento de produtos."
      },
      {
       "letra": "E",
       "html": "as características definidas no roteiro do produto afetam diretamente a engenharia de requisitos de domínio, sem afetar a engenharia de aplicação."
      }
     ],
     "correta": "D",
     "explicacao": "O roteiro de produto é o principal resultado do gerenciamento de produtos. Ele define um cronograma para entrega de aplicativos específicos aos clientes ou ao mercado, e descreve a linha de produtos até o momento possível de ser previsto, definindo os principais recursos variáveis, e os comuns, de todos os aplicativos da linha de produtos. As características definidas no roteiro de produto afetam diretamente a engenharia de requisitos de domínio e a engenharia de requisitos de aplicação."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Um <em>produto</em> é tudo aquilo capaz de satisfazer um desejo ou uma necessidade. O mais importante é o serviço que ele presta. O produto não é somente o que o engenheiro diz dele, mas o que está envolvido na sua concepção, embalagem, distribuição, preço qualidade e garantia. Em relação a ELPS, é correto afirmar que",
     "alternativas": [
      {
       "letra": "A",
       "html": "produtos complexos consistem em uma série de bens, mas não serviços, e são chamados de soluções."
      },
      {
       "letra": "B",
       "html": "os tipos de produtos oferecidos nem sempre estão relacionados com o tipo de negócio da empresa."
      },
      {
       "letra": "C",
       "html": "produtos são bens ou serviços oferecidos no mercado, com funções e características que os tornam adequados às necessidades concretas dos clientes."
      },
      {
       "letra": "D",
       "html": "produtos complexos representados por diversos serviços são chamados de soluções."
      },
      {
       "letra": "E",
       "html": "o tipo de negócio da empresa define quais serviços podem ser oferecidos. Quanto aos produtos, dependem unicamente do mercado."
      }
     ],
     "correta": "C",
     "explicacao": "Produtos complexos que consistem em uma série de bens e de serviços são chamados de soluções. Os tipos de produtos e de serviços oferecidos sempre estão relacionados ao tipo de negócio da empresa. Produtos são bens ou serviços oferecidos no mercado, com funções e características que o tornam adequados às necessidades concretas dos clientes."
    }
   ]
  },
  {
   "id": "conceitos-sobre-variabilidade",
   "modulo": "Módulo 2 · Engenharia de requisitos",
   "titulo": "Conceitos sobre variabilidade",
   "blocos": [
    {
     "t": "h3",
     "html": "Gerenciamento de variabilidade"
    },
    {
     "t": "p",
     "html": "O gerenciamento de variabilidade significa definir e explorar a variabilidade ao longo dos diferentes estágios do ciclo de vida de uma LPS."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p11_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Foco da modelagem de variabilidade no ESLP framework.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Todo subprocesso da engenharia de aplicação deve relacionar a variabilidade introduzida pelos subprocessos correspondentes da engenharia de domínio para refinar a variabilidade encontrada em fases mais iniciais do desenvolvimento. Essa correlação deve ser realizada de forma bastante segura, garantindo que os requisitos variáveis sejam corretamente construídos. Essa atividade é conhecida como resolução de variabilidade e, o momento em que é executada, de tempo de ligação da variabilidade."
    },
    {
     "t": "h3",
     "html": "Mundo real - Sujeito e objeto de variabilidade"
    },
    {
     "t": "p",
     "html": "Um bom exercício para o leitor, com o intuito de perceber melhor o conceito de variabilidade, é tentar perceber no mundo real coisas que apresentem propriedades variáveis, como os exemplos supracitados."
    },
    {
     "t": "h3",
     "html": "Sujeito da variabilidade - SV"
    },
    {
     "t": "p",
     "html": "Para um melhor entendimento do conceito de variabilidade, três perguntas podem ser feitas:"
    },
    {
     "t": "p",
     "html": "O que varia?",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Esta pergunta nos leva diretamente ao conceito de SV (SV). O SV representa algum item do mundo real ou uma propriedade desse item que varia de alguma forma. Como exemplos de SV podemos ter as cores de uma casa, o tipo de material de uma porta, as formas de uma cadeira etc. Por que varia?",
     "destaque": true
    },
    {
     "t": "p",
     "html": "As variações podem ser devido a uma série de condições. Podem ser devido ao gosto do cliente, ao clima da região, às leis do país etc."
    },
    {
     "t": "p",
     "html": "A terceira pergunta vem logo na seguência!"
    },
    {
     "t": "h3",
     "html": "Objeto da variabilidade - OV"
    },
    {
     "t": "p",
     "html": "A terceira pergunta é:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Como varia?",
       "html": "Esta pergunta nos leva ao conceito de OV. Por exemplo, as cores de uma casa podem ser verde, amarela ou azul; o tipo de material de uma porta pode ser madeira, ferro ou alumínio; e a as formas de uma cadeira podem variar entre o clássico e o moderno."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Ponto de variação - PV"
    },
    {
     "t": "p",
     "html": "Um ponto de variação (PV) -também denominado VP -variation point, é o correspondente, na ELPS, ao conceito de SV do mundo real. Essa definição se aplica a todos os tipos de artefatos do desenvolvimento, desde os requisitos até os testes, passando pela arquitetura, pelo projeto e pelo código."
    },
    {
     "t": "h3",
     "html": "Variante - V"
    },
    {
     "t": "p",
     "html": "Uma V corresponde ao conceito OV do mundo real. Essa definição também se aplica a todos os tipos de artefatos do desenvolvimento, desde os requisitos até os testes. Uma V identifica uma única opção de um PV. Como exemplo de mapeamento de SV para PV e de OV para V utilizaremos o SV “cor”. Na imagem a seguir, a esse SV temos associados os objetos de variabilidade cores, que podem ser muitas: verde, branco, amarelo, vermelho, azul, marrom etc. Quando pensamos em uma indústria automobilística, imaginamos que os carros produzidos possam ser de diferentes cores. Supondo que a indústria deseje somente fabricar carros com as cores vermelho e verde, teremos a correspondência ilustrada na figura entre os conceitos."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p12_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Relação entre variabilidade no mundo real e em um modelo do mundo real.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "De fi nindo pontos de variação e variantes"
    },
    {
     "t": "p",
     "html": "O <em>primeiro passo</em> é identificar o item do mundo real que varia – SV. Vamos usar como exemplo o desenvolvimento de um software de automação de residências. Os engenheiros podem identificar diferentes maneiras de comunicação entre os componentes do software:"
    },
    {
     "t": "p",
     "html": "LAN cabeada, LAN sem fio, bluetooth etc. O que eles fizeram, neste caso, foi identificar o SV “tipo de rede”. O <em>segundo passo</em> é definir o PV dentro da linha de produto de software, etapa necessária porque há uma diferença entre as variações do mundo real (SV) e suas correspondentes na LPS (PV). No caso do software de automação de residências, o SV “tipo de rede” identificado no primeiro passo resulta no PV “sistema de comunicação do software de automação residencial”. Esse PV indica que o sistema deverá oferecer suporte para múltiplas formas de comunicação entre os componentes, sem, contudo, identificar quais. Por fim, o <em>terceiro passo</em> é a definição das Vs. Essa definição é baseada nos objetos de variabilidade do mundo real, correspondentes ao SV inicial. No caso em tela, do software de automação de residências, pode ser resolvido por questões técnicas e mercadológicas em que somente interessam dois tipos de comunicação:"
    },
    {
     "t": "ul",
     "items": [
      "LAN sem fio",
      "Bluetooth"
     ]
    },
    {
     "t": "p",
     "html": "Estas duas opções seriam as Vs do PV “sistema de comunicação do software de automação residencial”, definido no passo dois."
    }
   ]
  },
  {
   "id": "inter-relacoes-da-engenharia-de-requisitos-de-do",
   "modulo": "Módulo 2 · Engenharia de requisitos",
   "titulo": "Inter-relações da engenharia de requisitos de domínio",
   "blocos": [
    {
     "t": "p",
     "html": "Confira agora os principais aspectos sobre este tópico."
    },
    {
     "t": "h3",
     "html": "Aspectos básicos"
    },
    {
     "t": "p",
     "html": "Os principais objetivos da engenharia de requisitos de domínio são o desenvolvimento de requisitos de domínio comuns e variáveis e sua documentação precisa. Uma questão específica para a engenharia de requisitos de domínio é identificar e documentar explicitamente a variabilidade externa. A engenharia de requisitos de domínio deve aderir à especificação dos principais recursos da LPS fornecidos pelo gerenciamento de produtos. Com base nesses recursos, ele cria requisitos comuns e variáveis detalhados suficientemente para orientar o projeto de domínio (e, portanto, também a realização e o teste). Além disso, a engenharia de domínio fornece a entrada para o subprocesso de engenharia de requisitos de aplicativos, que se preocupa com a criação de artefatos de requisitos específicos de aplicativos. Veja:"
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p14_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Subprocessos e artefatos relacionados com a engenharia de requisitos de domínio.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Como vimos, a engenharia de requisitos de domínio se relaciona com os subprocessos e artefatos, e a seguir podemos ver suas inter-relações com esses subprocessos::"
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p14_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Fluxo de informações entre engenharia de requisitos de domínio e outros subprocessos.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Gerenciamento de produtos"
    },
    {
     "t": "p",
     "html": "A principal entrada para o processo de engenharia de requisitos de domínio é o roteiro do produto do gerenciamento de produtos, visto no módulo 1. O roteiro inclui um conjunto inicial de produtos pretendidos para a LP, com suas semelhanças e variabilidades pretendidas, define a LP em relação às aplicações previstas e um cronograma para o lançamento de produtos comercializáveis. Além disso, o gerenciamento de produtos identifica artefatos existentes que foram desenvolvidos em projetos anteriores e que devem ser considerados ao definir os requisitos de domínio (segundo item da seta 1 da imagem anterior). Recebe, também, feedback da engenharia de requisitos do domínio a partir de análises de produtos existentes, necessidades, etc, para sugestões de alterações, refinamentos e acréscimos de características nos produtos (seta 2 da imagem anterior)."
    },
    {
     "t": "h3",
     "html": "Design de domínio"
    },
    {
     "t": "p",
     "html": "A engenharia de requisitos de domínio fornece ao design de domínio todos os requisitos de domínio definidos, incluindo uniformidade e variabilidade, bem como a definição da variabilidade da linha de produto no modelo de variabilidade ortogonal. O modelo de variabilidade define pelo menos a variabilidade externa, mas também pode especificar parte da variabilidade interna da LP. A inter-relação pode ser representada por uma espiral alternada entre requisitos (visão do problema) e arquitetura (visão da solução), que ao mesmo tempo progride de grosseiro para detalhado. Enquanto a arquitetura de referência toma forma cada vez mais, surge também a necessidade de requisitos mais detalhados (seta 4 da imagem anterior)"
    },
    {
     "t": "h3",
     "html": "Engenharia de requisitos de aplicação"
    },
    {
     "t": "p",
     "html": "A engenharia de requisitos de domínio fornece os artefatos de requisitos comuns e variáveis predefinidos no modelo de variabilidade ortogonal para aplicações e engenharia. Por outro lado, a engenharia de requisitos de aplicação fornece feedback para a engenharia de requisitos de domínio em termos de solicitações de requisitos adicionais e alternativos (<em>Seta 6 da imagem</em>)."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p15_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Seta 6 da imagem",
       "html": "Fluxo de informações entre engenharia de requisitos de domínio e outros subprocessos."
      }
     ]
    }
   ]
  },
  {
   "id": "engenharia-de-requisitos-de-dominio-utilizando-a",
   "modulo": "Módulo 2 · Engenharia de requisitos",
   "titulo": "Engenharia de requisitos de domínio utilizando a variabilidade",
   "blocos": [
    {
     "t": "h2",
     "html": "Engenharia de requisitos de domínio utilizando a"
    },
    {
     "t": "h3",
     "html": "Desa fi os da engenharia de requisitos de domínio"
    },
    {
     "t": "p",
     "html": "Confira agora a notação para uso do modelo ortogonal de variabilidade (MOV) e as atividades tradicionais e específicas da engenharia de requisitos de domínio."
    },
    {
     "t": "h3",
     "html": "Notação para uso do modelo ortogonal de variabilidade (MOV)"
    },
    {
     "t": "p",
     "html": "Observe a notação para a variabilidade:"
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p16_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Notação gráfica para modelo de variabilidade.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Na imagem a seguir, o caso de uso “Abrir porta da Frente” inclui dois outros: “Destravar porta pelo teclado” e “Destravar porta com digital”. O modelo de variabilidade define o PV “Trava de porta” com duas Vs, como escolhas alternativas default (1..1 =&gt; uma e somente uma pode ser escolhida): “teclado” e “digital”. Cada V é relacionada ao caso de uso respectivo por meio de uma dependência de artefato."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p16_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Rastreabilidade entre artefato e variantes.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Atividades da engenharia de requisitos tradicional"
    },
    {
     "t": "p",
     "html": "A engenharia de requisitos de domínio deve levar em conta a variabilidade da LP. Isso implica tarefas adicionais que não existem na engenharia de requisitos tradicional. Conheça agora a lista das <em>atividades</em> <em>tradicionais</em>:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Elicitação",
       "html": "Almeja entender as necessidades e restrições dos usuários para o sistema. O processo revela necessidades, requisitos e restrições de diferentes fontes (ex.: clientes ou especialistas de domínio, documentação do usuário, legislação e padrões)."
      },
      {
       "t": "cartao",
       "titulo": "Documentação",
       "html": "Objetiva registrar de maneira estruturada os requisitos elicitados. A especificação final de requisitos é a base para fases posteriores de desenvolvimento ou mudanças no produto."
      },
      {
       "t": "cartao",
       "titulo": "Negociação",
       "html": "Procura alcançar um consenso suficiente entre as diferentes partes interessadas em relação aos requisitos elicitados e/ou documentados."
      },
      {
       "t": "cartao",
       "titulo": "Validação e verificação",
       "html": "Busca provar que os requisitos do sistema são claros, completos, corretos e compreensíveis."
      },
      {
       "t": "cartao",
       "titulo": "Gerenciamento",
       "html": "Objetiva manter os requisitos continuamente ao longo do desenvolvimento e do ciclo de vida do sistema, garantindo que uma especificação de requisitos consistente e atualizada esteja sempre disponível."
      },
      {
       "t": "cartao",
       "titulo": "Especificação",
       "html": "Busca alcançar uma compreensão tão completa quanto possível dos requisitos do sistema."
      },
      {
       "t": "cartao",
       "titulo": "Representação",
       "html": "Trata de diferentes tipos de representações usadas para documentar requisitos."
      },
      {
       "t": "cartao",
       "titulo": "Acordo",
       "html": "Cuida da conciliação de opiniões conflitantes."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Atividades especí fi cas da engenharia de requisitos de domínio"
    },
    {
     "t": "p",
     "html": "A variabilidade necessária deve ser documentada no MOV para permitir sua comunicação com outros subprocessos, como design de domínio ou teste de domínio. Isso implica a realização de atividades específicas, tais como:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Análise de similaridades",
       "html": "Identifica quais requisitos são comuns a todas as aplicações da LPS."
      },
      {
       "t": "cartao",
       "titulo": "Análise de variabilidade",
       "html": "Identifica os requisitos que diferem entre as aplicações da LPS, determinando precisamente as diferenças."
      },
      {
       "t": "cartao",
       "titulo": "Modelagem de variabilidade",
       "html": "Modela os pontos de variação, as variantes e seus relacionamentos."
      }
     ]
    },
    {
     "t": "p",
     "html": "Além da identificação e modelagem da variabilidade, a engenharia de requisitos de domínio deve estabelecer consistência entre os diferentes artefatos de requisitos e suas documentações. A incorporação de diferentes pontos de vista facilita a comunicação da semelhança e variabilidade da LP para diferentes partes interessadas. Exemplos de artefatos de requisitos são objetivos, recursos, cenários, casos de uso, modelos de dados etc."
    },
    {
     "t": "h3",
     "html": "De fi nindo requisitos comuns"
    },
    {
     "t": "p",
     "html": "A análise de similaridade deve ser realizada para identificar os requisitos atualmente comuns a todas as aplicações da LPS. Isso é feito em duas etapas: Esses passos são executados interativamente, buscando revisão e detalhamento, lembrando que os requisitos variáveis e similares são modelados juntos nos mesmos artefatos. Além disso, duas questões importantes merecem consideração:"
    },
    {
     "t": "ul",
     "items": [
      "Requisitos comuns são a base de toda a LPS.",
      "Requisitos comuns podem se tornar variáveis."
     ]
    },
    {
     "t": "h3",
     "html": "De fi nindo requisitos variáveis"
    },
    {
     "t": "p",
     "html": "Os requisitos variáveis são identificados durante a análise da variabilidade e envolvem a modelagem da variabilidade utilizando o modelo ortogonal de variabilidade (<em>MOV</em>), sempre documentando-os de forma precisa e adequada, em quatro passos:"
    },
    {
     "t": "ul",
     "items": [
      "Identificar o conjunto inicial dos requisitos variáveis.",
      "Desenvolver o MOV.",
      "Documentar os requisitos em detalhes em uma notação adequada.",
      "Relacionar cada elemento variável (pontos de variação e variantes) com os artefatos de requisitos (casos de uso, diagrama de classes etc.)."
     ]
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "MOV",
       "html": "Linguagem para definir a variabilidade de uma linha de produto de software de forma ortogonal, proporcionando uma visão transversal da variabilidade para todos os artefatos da linha de produtos."
      }
     ]
    }
   ]
  },
  {
   "id": "analises-de-similaridade-e-de-variabilidade",
   "modulo": "Módulo 2 · Engenharia de requisitos",
   "titulo": "Análises de similaridade e de variabilidade",
   "blocos": [
    {
     "t": "h3",
     "html": "Análise de similaridade"
    },
    {
     "t": "p",
     "html": "Requisitos comuns formam a base de qualquer LPS. É importante ter muitos requisitos similares e a menor quantidade possível de requisitos variáveis. Quanto maior for a base de similaridade, menor o esforço com a flexibilidade da LPS. Requisitos comuns a todas as aplicações previstas na LPS são bons candidatos a requisitos comuns. Uma maneira de executar a análise de similaridade é por meio do uso de uma matriz de requisitos de aplicação. Veja na tabela: <em>Requisitos de aplicação</em> <em>App.1</em> <em>App.2</em> <em>App.3</em> <em>App.4</em>"
    },
    {
     "t": "p",
     "html": "R1 mandatório mandatório mandatório mandatório",
     "destaque": true
    },
    {
     "t": "p",
     "html": "R2 - mandatório mandatório",
     "destaque": true
    },
    {
     "t": "p",
     "html": "R3 mandatório - -",
     "destaque": true
    },
    {
     "t": "p",
     "html": "......",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Tabela: Matriz de requisitos de aplicação. Tabela 10 -1 POHL, 2005, p. 202..........",
     "destaque": true
    },
    {
     "t": "p",
     "html": "A matriz da imagem anterior mostra que o requisito R1 é mandatório para todas as aplicações da LPS, sendo assim um forte candidato a requisito comum. Já os requisitos R2 e R3 são mandatórios em apenas algumas aplicações, não sendo, portanto, considerados comuns. Duas outras abordagens podem ser utilizadas. Uma análise mais sofisticada de similaridade pode ser obtida aplicando o esquema de <em>análise baseada em prioridade</em>. Esse tipo de análise é baseado em um conjunto de requisitos em que cada um é classificado por diferentes stakeholders de acordo com determinado esquema. Os requisitos comuns abrangem pelo menos o conjunto de todos os requisitos básicos que cada aplicativo para o domínio previsto deve atender. Os requisitos comuns podem ser:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Básicos",
       "html": "Toda aplicação da linha precisa realizar."
      },
      {
       "t": "cartao",
       "titulo": "De alta prioridade",
       "html": "Um grande grupo de stakeholders o encara assim e não é rejeitado por ninguém."
      },
      {
       "t": "cartao",
       "titulo": "Estratégicos",
       "html": "Requisitos básicos previsíveis que devem ser implementados como similaridades para manter um conjunto estável de artefatos comuns."
      }
     ]
    },
    {
     "t": "p",
     "html": "Como exemplo no sistema de automação residencial, de acordo com as opiniões dos diversos stakeholders:"
    },
    {
     "t": "ul",
     "items": [
      "Controle de calor é um forte candidato para um requisito comum básico.",
      "Habilidade de controle de acesso para a residência é relatado pela maioria como um requisito comum de alta prioridade.",
      "Comunicação via wireless é reportada como sendo uma necessidade básica em um futuro próximo, devendo, portanto, ser considerada um requisito comum estratégico."
     ]
    },
    {
     "t": "p",
     "html": "Uma abordagem mais geral do que a identificação de <em>análise baseada em prioridade</em> de requisitos comuns é o uso de <em>listas de verificação</em>. Cada item da lista de verificação representa uma categoria de requisitos que devem ser considerados candidatos a requisitos comuns. As necessidades básicas, os requisitos de alta prioridade e os requisitos estratégicos são exemplos de tais categorias. Além disso, as seguintes categorias gerais devem ser consideradas: Requisitos prescritos por leis e padrões nacionais ou internacionais, e pelos padrões organizacionais."
    },
    {
     "t": "h3",
     "html": "Análise de variabilidade"
    },
    {
     "t": "p",
     "html": "O objetivo da análise de variabilidade é identificar a variabilidade dos requisitos e definir os <em>pontos de</em> <em>variação</em> (<em>PVs</em>) e suas variantes relacionados a esses requisitos. Na ELPS não há necessidade estrita de harmonizar diferentes requisitos que se originam de necessidades contrastantes do cliente ou da necessidade de dar suporte a diferentes sistemas legados, por exemplo. Requisitos que diferem uns dos outros indicam a necessidade de introduzir variabilidade. No entanto, nem para toda diferença é definido um ponto de variação. Se um ponto de variação deve ser introduzido, precisa de consideração cuidadosa, pois pode, por exemplo, ter uma influência significativa na arquitetura de referências."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Diferentes exigências dos clientes em relação ao sistema de segurança levam à introdução de um ponto de variação “segurança doméstica por” com as variantes “detecção de movimento e vigilância por câmera”. Cada aplicação da LP pode ser personalizada para fornecer detecção de movimento ou vigilância por câmera. Para extrair as informações de variabilidade necessárias, os requisitos para todas as aplicações da LP devem ser examinados. A identificação da variabilidade começa com a análise de requisitos de alto nível. Os requisitos que são exclusivos de um subconjunto de aplicativos e aqueles que têm características diferentes em diferentes aplicativos são identificados. O resultado da análise de variabilidade são os pontos de variação e variantes definidos. A análise de variabilidade é baseada nas mesmas técnicas de análise de similaridades:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Matriz de requisitos de aplicação",
       "html": "Requisitos mandatórios apenas para um pequeno conjunto de aplicações são candidatos fortes a requisitos variáveis."
      },
      {
       "t": "cartao",
       "titulo": "Análise baseada em prioridade",
       "html": "Requisitos com alta prioridade para alguns clientes e com baixa prioridade para outros, possivelmente, devem ser variantes."
      },
      {
       "t": "cartao",
       "titulo": "Listas de verificação",
       "html": "Normalmente, as diferenças na estrutura, funcionalidade, comportamento ou qualidade entre diferentes aplicativos é um candidato à variabilidade de requisitos. Uma lista de verificação ajuda a identificar essas diferenças. Pode conter, por exemplo, diferentes atributos de qualidade, com relação à segurança, proteção ou confiabilidade; diferentes requisitos de interface, para permitir a troca de informações com distintos sistemas legados (como o controle de aquecimento legado); diferentes requisitos em relação à interface de usuário do sistema; diferentes restrições de design; diferentes bancos de dados, tipos de rede ou sistemas operacionais."
      }
     ]
    }
   ]
  },
  {
   "id": "definindo-a-variabilidade-dos-requisitos",
   "modulo": "Módulo 2 · Engenharia de requisitos",
   "titulo": "Definindo a variabilidade dos requisitos",
   "blocos": [
    {
     "t": "h2",
     "html": "De fi nindo a variabilidade dos requisitos"
    },
    {
     "t": "p",
     "html": "Confira agora os principais aspectos sobre este tópico."
    },
    {
     "t": "h3",
     "html": "Variabilidade interna e externa"
    },
    {
     "t": "p",
     "html": "Os clientes podem perceber as necessidades de variabilidade em um produto de maneira individualizada, percebendo apenas aquelas que satisfaçam às suas necessidades de usuário. Por outro lado, muitas variabilidades “escondidas” dos clientes são percebidas pelos engenheiros de LPS. Essas duas possibilidades de perceber a variabilidade –visível ou não para os clientes –dão origem à classificação de variabilidade quanto à sua visibilidade em interna e externa. A <em>variabilidade externa</em> é aquela que o cliente percebe e tem o poder de escolher as Vs de que necessita. Como exemplo, podemos citar o caso da escolha da maneira de identificação em um sistema de automação residencial: digitação de senha, cartão magnético ou leitor de digital. Vejamos:"
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p21_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Quantidade de variabilidade em diferentes níveis de abstração.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Já como exemplo de <em>variabilidade interna</em> pode ser citada a V “protocolo de comunicação” do mesmo sistema de automação residencial. Os instaladores, a partir de medições da qualidade da rede, podem decidir entre o protocolo que privilegia a velocidade de transferência de dados e o que privilegia a correção dos dados."
    },
    {
     "t": "h3",
     "html": "Pontos de variação e variantes"
    },
    {
     "t": "p",
     "html": "Definir a variabilidade dos requisitos de domínio é um pré-requisito para o entendimento suficiente e a comunicação sobre a variabilidade de uma LP. O MOV permite definir a variabilidade em diferentes artefatos de desenvolvimento e como a variabilidade deve ser documentada nos diversos artefatos de requisitos usando o MOV. Para definir a variabilidade de requisitos da LP de software, o engenheiro de requisitos de domínio deve:"
    },
    {
     "t": "ul",
     "items": [
      "Definir cuidadosamente o conjunto correto de PVs e variantes.",
      "Determinar suas dependências.",
      "Definir junto aos gerentes de produto qual parte da variabilidade da LP será oferecida ao cliente como variabilidade externa."
     ]
    },
    {
     "t": "p",
     "html": "Pode não ficar claro qual variante deve estar relacionada à qual PV. Os requisitos documentados geralmente não declaram isso explicitamente. Ao considerar o assunto de variabilidade comum das variantes, normalmente podem ser identificados PV apropriados."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Se o App1 de automação residencial tem o requisito &quot;A porta da frente deve ser protegida com um teclado.&quot;, e o App2 tem o requisito &quot;O sistema deve fornecer autorização baseada em impressões digitais.&quot;, um exame mais minucioso mostra que esses requisitos se referem ao mesmo assunto de variabilidade, que é o mecanismo de identificação utilizado."
    },
    {
     "t": "h3",
     "html": "Dependências de variabilidade"
    },
    {
     "t": "p",
     "html": "Os tipos de dependências de variabilidade entre um PV e suas variantes e as escolhas alternativas definidas determinam as combinações permitidas de variantes para cada aplicação de linha de produto. A dependência de variabilidade apropriada e/ou escolha alternativa pode ser clara a partir das fontes de requisitos disponíveis, como prospectos de produtos. Não estando disponíveis diretamente, as partes interessadas relevantes devem ser envolvidas para identificar as dependências de variabilidade apropriadas e escolhas alternativas. A variabilidade pode ter uma forte influência na arquitetura de referência. Projetar uma arquitetura de referência que suporte uma ampla gama de variantes opcionais que diferem significativamente de qualidade pode ser impossível. Por isso, arquitetos de software devem estar envolvidos na definição da variabilidade dos requisitos."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Uma brochura do sistema de segurança residencial informa que o app é sempre fornecido com o recurso &quot;alarme acústico&quot;. Mas o cliente pode optar pela “funcionalidade de informações policiais” (que permite que o sistema informe à polícia em caso de tentativa de assalto). Temos aqui o PV “ativação de alarme” com a variante obrigatória “alarme acústico” e a variante opcional “informações policiais”."
    },
    {
     "t": "h3",
     "html": "Adaptação da variabilidade da linha de produto com base nas decisões de gerenciamento de produto"
    },
    {
     "t": "p",
     "html": "É o gerenciamento de produto que toma as decisões finais sobre a variabilidade nos artefatos de requisitos de domínio. Cabe a ele decidir:"
    },
    {
     "t": "ul",
     "items": [
      "Se um PV identificado e definido (no subprocesso de engenharia de requisitos de domínio) deve ou não fazer parte da LP, ou mesmo se um novo PV deve ser adicionado.",
      "Se as variantes identificadas e definidas devem fazer parte da LP ou não, ou ainda se uma nova variante deve ser adicionada.",
      "Se as restrições e dependências de variabilidade definidas estão corretas, ou se elas precisam ser adaptadas e como.",
      "Se um PV é categorizado como variabilidade de linha de produto externa ou como variabilidade de linha de produto interna. Os engenheiros de requisitos de domínio precisam adaptar os artefatos de requisitos afetados por mudanças ou adaptações das definições de variabilidade no MOV feito pelo gerenciamento de produtos."
     ]
    }
   ]
  },
  {
   "id": "modulo-2-quiz",
   "modulo": "Módulo 2 · Engenharia de requisitos",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Os principais objetivos da engenharia de requisitos de domínio são o desenvolvimento de requisitos de domínio comuns e variáveis e sua documentação precisa. Assinale a alternativa que representa uma característica da ELPS:",
     "alternativas": [
      {
       "letra": "A",
       "html": "A engenharia de requisitos de domínio é um processo contínuo de definição proativa dos requisitos para todas as aplicações previsíveis de uma LPS."
      },
      {
       "letra": "B",
       "html": "Descreve a linha de produtos de forma momentânea."
      },
      {
       "letra": "C",
       "html": "Identificar e documentar explicitamente a variabilidade externa não faz parte das suas atividades."
      },
      {
       "letra": "D",
       "html": "Pode ou não aderir à especificação dos principais recursos da LP fornecidos pelo gerenciamento de produtos."
      },
      {
       "letra": "E",
       "html": "Recebe a saída do subprocesso de engenharia de requisitos de aplicativos."
      }
     ],
     "correta": "A",
     "explicacao": "A engenharia de requisitos de domínio é um processo contínuo que visa definir proativamente os requisitos para todas as aplicações previsíveis de uma LPS, descrevendo a linha de produtos de forma perene, identificando e documentando explicitamente a variabilidade externa, aderindo à especificação dos principais recursos da LP fornecidos pelo gerenciamento de produtos e fornecendo a entrada para o subprocesso de engenharia de requisitos de aplicativos, que se preocupa com a criação de artefatos de requisitos específicos de aplicativos."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "A engenharia de requisitos de domínio se relaciona com outros subprocessos e artefatos da ELPS. Assinale a alternativa que apresenta inter-relações existentes:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Informa para o gerenciamento de produtos o mapa de produtos."
      },
      {
       "letra": "B",
       "html": "Recebe do gerenciamento de produtos a lista de artefatos existentes."
      },
      {
       "letra": "C",
       "html": "Requisita o modelo de variabilidade para o design de domínio."
      },
      {
       "letra": "D",
       "html": "Informa para o gerenciamento de produtos os artefatos comuns e variáveis."
      },
      {
       "letra": "E",
       "html": "Envia para o design de domínio requisitos detalhados e revisados."
      }
     ],
     "correta": "B",
     "explicacao": "O fluxo de informações entre engenharia de requisitos de domínio e outros subprocessos é o seguinte: recebe do gerenciamento de produtos o mapa de produtos e a lista de artefatos existentes; informa para o gerenciamento de produtos sugestões para características adicionais e alteradas; informa para o design de domínio o modelo de variabilidade e os artefatos de requisitos comuns e variáveis; e recebe do design de domínio requisição de requisitos detalhados e revisados."
    }
   ]
  },
  {
   "id": "design-de-dominio",
   "modulo": "Módulo 3 · Projeto e realização de domínio",
   "titulo": "Design de domínio",
   "blocos": [
    {
     "t": "h3",
     "html": "Design de domínio: Interações, atividades e requisitos de qualidade"
    },
    {
     "t": "p",
     "html": "Confira as interações com outros subprocessos, as atividades tradicionais e os requisitos de qualidade."
    },
    {
     "t": "h3",
     "html": "Interações com outros subprocessos"
    },
    {
     "t": "p",
     "html": "As interações mais importantes do design de domínio são com os subprocessos de engenharia de requisitos de domínio, realização de domínio e design de aplicações, veja:"
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p25_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Subprocessos e artefatos relacionados ao design de domínio.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Agora veja o fluxo de processos entre os subprocessos:"
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p25_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Fluxo de processos entre o design de domínio e outros subprocessos. O design de domínio recebe da engenharia de requisitos de domínio o modelo de variabilidade e os artefatos comuns e variáveis, e solicita detalhamento e revisão dos requisitos para aquele subprocesso (setas 1 e 2 da imagem anterior). A entrada da engenharia de requisitos de domínio é usada para determinar as soluções técnicas escolhidas na arquitetura de referência.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "O MOV define a base para a variabilidade na arquitetura de referência. É adaptado no design de domínio resolvendo parte da variabilidade e adicionando variabilidade interna.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "O design de domínio fornece a arquitetura de referência para a realização de domínio, além de uma seleção de artefatos de domínio reutilizáveis que a realização de domínio deve construir (seta 3 imagem anterior), recebendo da realização de domínio os problemas na realização dos artefatos de domínio. A arquitetura de referência inclui uma estrutura variável que é a base das estruturas de todos os aplicativos e fornece a textura de componentes e interfaces."
    },
    {
     "t": "p",
     "html": "Em relação ao design de aplicação, o design de domínio envia o mesmo que é enviado para a realização de domínio (seta 5 da imagem anterior) e recebe solicitação para alteração do projeto e artefatos de projeto para serem integrados na plataforma (<em>seta 6 da imagem</em>)."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p26_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Seta 6 da imagem",
       "html": "Fluxo de processos entre o design de domínio e outros subprocessos."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Atividades tradicionais"
    },
    {
     "t": "p",
     "html": "A atividade de design de domínio de software simples mais importante é definir uma arquitetura, a qual determina a forma como o sistema será construído. Os requisitos, incluindo sua variabilidade, devem ser mapeados para soluções técnicas a serem utilizadas durante a realização do sistema. A arquitetura determina a estruturação do software em partes e seus relacionamentos e as regras comuns a serem aplicadas (textura). As seguintes atividades de suporte devem ser realizadas:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Abstração",
       "html": "Agrupa informações do sistema em abstrações considerando apenas determinados aspectos. Isso reduz a complexidade do projeto. Abstrações separadas lidam com diferentes aspectos dos sistemas."
      },
      {
       "t": "cartao",
       "titulo": "Prototipagem",
       "html": "Produz implementações rápidas, abrangendo aspectos importantes do sistema. O objetivo é executar o protótipo para medir como os sistemas reais se comportam."
      },
      {
       "t": "cartao",
       "titulo": "Modelagem",
       "html": "Relaciona abstrações entre si para permitir o raciocínio sobre elas."
      },
      {
       "t": "cartao",
       "titulo": "Simulação",
       "html": "Executa certos modelos para medir certos aspectos do sistema. Muitas vezes há uma teoria de execução de software disponível que permite traduzir os resultados da medição em propriedades reais do sistema."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Requisitos de qualidade"
    },
    {
     "t": "p",
     "html": "Muitos requisitos não se referem às funcionalidades, mas a questões relacionadas à qualidade dos sistemas, como desempenho, segurança, proteção e usabilidade. Essas preocupações são abordadas apenas em partes específicas da estrutura ou da textura, por meio de componentes e interfaces separados que tratam do requisito em questão, ou na determinação de certos aspectos que se aplicam a todos os componentes. Certos requisitos de qualidade surgem apenas da ELPS, e os mais importantes são:"
    },
    {
     "t": "p",
     "html": "1",
     "destaque": true
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Suporte à variabilidade",
       "html": "É crucial para o projeto de domínio. O arquiteto determina quais mecanismos de configuração usar e onde eles devem ser aplicados. O trabalho de projeto e realização de aplicativos depende da escolha do mecanismo. 2"
      },
      {
       "t": "cartao",
       "titulo": "Flexibilidade",
       "html": "É uma qualidade da arquitetura que permite mudanças fáceis. Como nem todas as aplicações futuras podem ser previstas, a arquitetura precisa ter formas de lidar com isso, mantendo sua alta qualidade para continuar utilizável pela linha de produtos. A arquitetura deve estar pronta para acomodar novos aplicativos na linha de produtos com requisitos inesperados. 3"
      },
      {
       "t": "cartao",
       "titulo": "Evolução",
       "html": "É a qualidade de poder fazer evoluir a arquitetura de acordo com as mudanças de possíveis futuros requisitos. Enquanto a flexibilidade exige apenas que novos sistemas possam ser acomodados, a evolução lida com mudanças na própria arquitetura. No entanto, os aplicativos existentes na LP ainda precisam estar em conformidade com a arquitetura; em caso contrário, a arquitetura pode se deteriorar. 4"
      },
      {
       "t": "cartao",
       "titulo": "Manutenibilidade",
       "html": "É a qualidade de ser capaz de incorporar mudanças nas aplicações entregues. À medida que a linha de produtos evolui e cresce, erros são corrigidos, sistemas na linha de produtos devem ser adaptados e a manutenção deve ser suportada adequadamente."
      }
     ]
    }
   ]
  },
  {
   "id": "design-de-dominio-variabilidade-e-similaridade",
   "modulo": "Módulo 3 · Projeto e realização de domínio",
   "titulo": "Design de domínio: variabilidade e similaridade",
   "blocos": [
    {
     "t": "h3",
     "html": "Priorização de requisitos"
    },
    {
     "t": "p",
     "html": "A priorização de requisitos é estabelecida durante a engenharia de requisitos de domínio. A flexibilidade do projeto, a capacidade de evolução e a capacidade de manutenção normalmente têm a mais alta prioridade. Por exemplo, a decisão de usar uma arquitetura baseada em componentes em camadas é inspirada por esses requisitos."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Quando o desempenho é uma questão comum importante, deve resultar em padrões comuns para criação e interação de processos, por exemplo, e em diretrizes comuns para uso de recursos. Se a usabilidade é um requisito comum importante, é necessário ter subsistemas específicos para lidar com a interação do usuário. Essas soluções comuns são aplicáveis se seus problemas forem importantes para um grande grupo de aplicativos a serem considerados, mesmo que os requisitos correspondentes envolvam variabilidade."
    },
    {
     "t": "h3",
     "html": "Mapeamento entre design e requisitos"
    },
    {
     "t": "p",
     "html": "Há várias razões que tornam o relacionamento de rastreabilidade entre requisitos e arquitetura algo complexo. Uma boa estratégia é que a relação de rastreabilidade seja um mapeamento de poucos para poucos, em que “poucos” seja deliberadamente uma palavra vaga, e que certamente depende das circunstâncias. No entanto, a rastreabilidade só é utilizável quando compreensível. As razões para adiar um mapeamento simples de um para um são:"
    },
    {
     "t": "ul",
     "items": [
      "Interação dos requisitos.",
      "Requisitos da linha de produtos, como flexibilidade e adaptabilidade.",
      "Opções de tecnologia.",
      "Disponibilidade de recursos de desenvolvimento (pessoas, ferramentas etc.).",
      "Preparação para o futuro."
     ]
    },
    {
     "t": "p",
     "html": "A variação nos requisitos geralmente resulta em variação no projeto e/ou realização. O arquiteto analisa primeiro a semelhança da variação, reduzindo a variação ao mínimo para facilitar a flexibilidade e a capacidade de evolução. Exceto por essa variabilidade externa, originada da variabilidade dos requisitos, o projeto também leva em consideração a variabilidade interna adicional, que é introduzida pela solução técnica. As diferenças nos requisitos de qualidade podem levar a diferenças nos dispositivos de hardware ou na funcionalidade básica do software, como protocolos usados ou acesso a banco de dados. Isso resulta em variação em vários lugares do software. A semelhança é capturada na textura e nos frameworks. A variação é capturada em multiplicidades e componentes de plug-in. A imagem a seguir mostra a rastreabilidade entre requisitos comuns e variáveis e ativos de arquitetura. Os links de rastreamento permitem, por exemplo, estimar o impacto das mudanças no decorrer de um processo de gerenciamento de mudanças. Devido às escolhas iniciais de projeto sobre os requisitos de qualidade, a variabilidade restante é frequentemente distribuída, por exemplo, porque vários subsistemas e camadas estão envolvidos."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p29_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Links de rastreabilidade entre requisitos comuns e variáveis e ativos de arquitetura.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Deve-se evitar a duplicação das mesmas informações, visto não ser uma boa prática ter os parâmetros de um único ponto de variação distribuídos em vários locais da aplicação. Uma solução possível é armazenar os parâmetros em um único local, e permitir que outras partes do aplicativo acessem esse local para obter suas informações. Mudanças futuras na tecnologia encontram seu caminho na variabilidade da arquitetura. É comum saber que certa tecnologia se tornará disponível ou mudará com vários anos de antecedência. Muitas vezes fica claro onde a nova tecnologia deve se encaixar. Pontos de variação para o futuro são criados e as variantes são projetadas apenas quando a tecnologia se torna disponível. Veja agora duas variantes (teclado e íris) relativas ao PV “Autenticação”. Observe que os três pontos ao lado indicam a possibilidade do surgimento de novas variantes."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p29_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Requisitos esperados no futuro na autenticação do sistema de automação residencial.",
     "destaque": true
    }
   ]
  },
  {
   "id": "projeto-e-validacao-da-arquitetura-de-referencia",
   "modulo": "Módulo 3 · Projeto e realização de domínio",
   "titulo": "Projeto e validação da arquitetura de referência",
   "blocos": [
    {
     "t": "h3",
     "html": "Design de domínio: Projeto e validação da arquitetura de referência"
    },
    {
     "t": "p",
     "html": "Confira agora os principais aspectos sobre este tópico."
    },
    {
     "t": "h3",
     "html": "Estruturas (framework) de componentes"
    },
    {
     "t": "p",
     "html": "A arquitetura de referência normalmente consiste em um grande número de componentes que podem ser conectados por meio de interfaces. As estruturas de componentes restringem o número de configurações de componentes. A configuração não pode ser totalmente deixada para os desenvolvedores de aplicativos, pois configurações indesejadas podem ocorrer, levando a aplicativos inutilizáveis ou com mau desempenho. Um framework fornece uma estrutura comum de componentes e interfaces, indicando locais predefinidos onde componentes de plug-in podem ser adicionados. Os componentes podem ser específicos do aplicativo ou projetados como um componente de domínio reutilizável nos casos em que sejam usados por muitos aplicativos."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p30_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo de framework de componentes para o sistema de automação residencial.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "A diversidade de requisitos de qualidade faz a arquitetura de referência determinar muitas estruturas para suportar. Cada estrutura exige que sejam fornecidos vários componentes de plug-in. Os interesses relacionados aos componentes podem ser projetados independentemente. Um direcionamento para aumentar o número de componentes plug-in reside na possibilidade do surgimento de novos interesses, que demandam uma normalmente difícil adaptação da estrutura. Por outro lado, um direcionamento para reduzir componentes se apoia no fato de que grupos de componentes de plug-in que sempre mudam juntos devem permanecer juntos."
    },
    {
     "t": "h3",
     "html": "Uso de componentes plug-in especí fi cos do aplicativo"
    },
    {
     "t": "p",
     "html": "A arquitetura de referência determina quais ativos de software reutilizáveis estão na LPS. Isso abrange a semelhança entre os aplicativos e as variantes que são escolhidas com frequência. Ao usar muitas dessas variantes preparadas, a engenharia de aplicação pode ser muito eficiente. No entanto, pode haver casos em que os ativos reutilizáveis não são aplicáveis, por exemplo, devido a requisitos muito específicos. Nesse caso, o arquiteto do aplicativo define variantes específicas do aplicativo em locais onde isso é permitido pela arquitetura de referência. O arquiteto de domínio deve se preparar para a possibilidade de tais variantes específicas do aplicativo."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Na automação residencial, os requisitos que têm um PV para o suporte de diferentes tipos de fechaduras e variantes são as fechaduras distintas (algumas manuais e outras eletrônicas). Ou seja, um ou mais pontos de variação para fechaduras são definidos pela arquitetura de referência. Se uma fechadura eletrônica é escolhida, um terminal e um banco de dados de chaves são necessários, cada um com sua própria variabilidade, o que implica na definição de uma interface que o software da fechadura da porta deve fornecer. Ou seja, as variantes devem ser desenvolvidas para cada aplicação separadamente e não"
    },
    {
     "t": "p",
     "html": "fazem parte da arquitetura de referência. Isso pode colocar muito esforço na engenharia de aplicativos, o que dificulta a customização em massa. Portanto, a arquitetura deve conter componentes genéricos e reutilizáveis que não diferenciam os diferentes tipos de fechaduras. Nas aplicações com as variantes de fechaduras, terminais e bases de dados podem ser concebidas independentemente como componentes específicos de variantes."
    },
    {
     "t": "h3",
     "html": "Uso de aspectos"
    },
    {
     "t": "p",
     "html": "O arquiteto de domínio introduz os aspectos (features) a problemas recorrentes de realização, reduzindo assim o esforço de realização e melhorando a uniformidade sobre o projeto completo. Aspectos fornecem soluções para várias preocupações de arquitetura, como manutenibilidade. A textura contém, por exemplo, diretrizes de realização e a regra para separar os aspectos. O arquiteto pode exigir interfaces separadas para determinados aspectos, a serem fornecidas ou exigidas por cada componente. Embora isso se aplique a qualquer preocupação arquitetônica, certamente vale para as regras relativas à variabilidade. Um tratamento comum da variabilidade facilita a configuração subsequente do aplicativo, uma vez que apenas alguns mecanismos reconhecidos de ligação à variabilidade são usados. A seguir vemos um componente e as interfaces que ele provê para determinados aspectos (configuração, inicialização e recuperação, autoteste e teste de campo) e as interfaces que ele utiliza para outros aspectos (login, acesso a dados, manipulação de erros e de processo)."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p31_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Componente e interfaces fornecidas e utilizadas de acordo com o aspecto considerado.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Validação da arquitetura"
    },
    {
     "t": "p",
     "html": "A textura arquitetural resolve situações específicas que podem ocorrer durante o projeto, realização e codificação. Ela consiste em regras de codificação e mecanismos gerais, como estilos e padrões de projeto. No caso ELPS, a textura deve estar presente em todas as aplicações, sendo definida uma vez para todos os aplicativos. Ou seja, é parte da semelhança na arquitetura. Uma maneira comum de lidar com a variabilidade também é fornecida pela textura. Dentro da estrutura, pode haver uso generalizado de certos padrões. Veja novamente a imagem a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p32_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo de framework de componentes para o sistema de automação residencial.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "No framework anterior temos um controlador de alto nível cercado de gerenciadores específicos, cada um controlando um único tipo de dispositivo de hardware ou software. O dispositivo específico é implementado por meio de um componente plug-in. Além disso, o uso de registro dos componentes do plug-in faz parte da textura."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "A arquitetura do aplicativo deve ser consistente com a arquitetura de referência, e por isso deve ser validada (verificar a estrutura e a textura). Somente depois que a arquitetura do aplicativo for validada, pode ser usada para construir o aplicativo. O arquiteto de domínio verifica se os componentes de plug-in recém-fornecidos atendem às regras estruturais dos componentes de plug-in virtuais fornecidos pela arquitetura de referência. Eles devem carregar a interface correta, estar presentes no subsistema correto e seguir as regras da textura."
    }
   ]
  },
  {
   "id": "realizacao-de-dominio-inter-relacoes-e-atividade",
   "modulo": "Módulo 3 · Projeto e realização de domínio",
   "titulo": "Realização de domínio: Inter-relações e atividades tradicionais",
   "blocos": [
    {
     "t": "h2",
     "html": "Realização de domínio: Inter-relações e atividades"
    },
    {
     "t": "p",
     "html": "Confira agora os principais aspectos sobre este tópico."
    },
    {
     "t": "h3",
     "html": "Inter-relações"
    },
    {
     "t": "p",
     "html": "Observe os subprocessos e artefatos intimamente relacionados ao subprocesso de realização de domínio destacados abaixo:"
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p33_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Subprocessos e artefatos relacionados com a realização de domínio.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "As principais relações de realização de domínio são com design de domínio, teste de domínio e realização de aplicativo. Os relacionamentos com os subprocessos vizinhos mais importantes são apresentados nesta imagem:"
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p33_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Fluxo de informações entre a realização de domínio e outros subprocessos.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Veja agora algumas considerações sobre esse fluxo de informações:"
    },
    {
     "t": "ul",
     "items": [
      "A <em>realização de domínio</em> projeta e implementa os artefatos reutilizáveis correspondentes, fornecendo ao projeto de domínio problemas na realização de artefatos de domínio projetados e implementados de acordo com a arquitetura (seta 2 da imagem).",
      "O <em>teste de domínio</em> recebe da realização de domínio componentes e interfaces reutilizáveis prontos para teste, bem como descrições de interface em testes de domínio que servem como referências de teste para o projeto de testes de componentes (seta 3 da imagem).",
      "O <em>teste</em> de domínio relata os resultados do teste, que informam se o objeto em teste passou ou falhou, e relatórios de problemas que descrevem de que forma o objeto em teste falhou. Se o teste de domínio detectar defeitos nas descrições da interface, esses defeitos também serão relatados à realização de domínio (seta 4 da imagem).",
      "A <em>realização de aplicação</em> recebe da realização de domínio os componentes e interfaces reutilizáveis projetados, implementados e prontos para reutilização (após terem passado nos testes realizados no teste de domínio) para a realização de aplicação, e também suporte de configuração para montar os aplicativos específicos (seta 5 da imagem).",
      "A <em>realização de aplicação</em> fornece feedback por meio de solicitações para adição ou alteração na realização (funcionalidade ou qualidade que deveria ser fornecida pelos artefatos de domínio, mas não realizada suficientemente bem ou não realizada pelos componentes reutilizáveis), o que inicia uma evolução da linha de produtos de software e fornece artefatos de realização que podem ser incorporados à linha de produtos (seta 6 da imagem)."
     ]
    },
    {
     "t": "h3",
     "html": "Quais são as atividades tradicionais de realização?"
    },
    {
     "t": "p",
     "html": "A mais importante atividade de realização é a construção de um sistema de acordo com a arquitetura de referência. A arquitetura de referência determina a decomposição de um aplicativo em artefatos de software, como componentes e interfaces. O projeto detalhado fornece projetos para cada um deles e, após a validação, são implementados. As seguintes atividades pertencem à realização:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Design de interface",
       "html": "Interfaces são projetadas em estreita cooperação com todos os desenvolvedores de componentes que as fornecem ou exigem."
      },
      {
       "t": "cartao",
       "titulo": "Design de componentes",
       "html": "Componentes são projetados para fornecer a funcionalidade das interfaces fornecidas usando a funcionalidade das interfaces necessárias."
      },
      {
       "t": "cartao",
       "titulo": "Implementação da interface",
       "html": "Após o design da interface, sua implementação geralmente é bastante direta."
      },
      {
       "t": "cartao",
       "titulo": "Implementação de componentes",
       "html": "Após o desenho dos componentes, eles são implementados em linguagem de programação."
      },
      {
       "t": "cartao",
       "titulo": "Compilação",
       "html": "Todos os componentes devem ser compilados em bibliotecas objeto."
      }
     ]
    }
   ]
  },
  {
   "id": "realizacao-de-dominio-atividades-especificas",
   "modulo": "Módulo 3 · Projeto e realização de domínio",
   "titulo": "Realização de domínio – Atividades específicas",
   "blocos": [
    {
     "t": "h2",
     "html": "Realização de domínio – Atividades especí fi cas"
    },
    {
     "t": "h3",
     "html": "Realização de interfaces"
    },
    {
     "t": "p",
     "html": "Como uma mesma interface é válida para vários componentes, lidam com aspectos comuns dos componentes. A variabilidade torna necessário, por um lado, abstrair as diferenças no fornecimento de componentes e, por outro, oferecer funções que exponham certas informações relacionadas à variabilidade na interface. Por exemplo, para determinar a variante necessária em tempo de execução."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Uma interface é um contrato entre um componente provedor de alguma funcionalidade e o componente usuário dessa funcionalidade. Tanto o componente provedor quanto o usuário podem apresentar variabilidade (variantes), mas a interface deve ser invariável. Ela deve ter funções que permitam o acesso à variabilidade implementada nos componentes. Uma interface proporciona elementos que são abstrações dos detalhes internos dos componentes: funções, constantes, tipos, exceções, eventos, classes etc. O nível de abstração da interface deve ser tal que não seja tão alto a ponto de dificultar o perfeito entendimento do que a funcionalidade deve fazer, mas nem tão baixo que impeça que a interface possa ser utilizada para diversas variantes."
    },
    {
     "t": "h3",
     "html": "Realização de componentes variáveis"
    },
    {
     "t": "p",
     "html": "É possível que a variabilidade em uma LPS tenha que ser implementada em componentes não apenas variáveis, mas reutilizáveis. Os componentes reutilizáveis devem apresentar alta robustez. O contexto de uso do componente não é conhecido em tempo de desenvolvimento, assim, somente suposições podem ser feitas. Robustez significa que o componente interage corretamente em muitas circunstâncias, independentemente do recurso utilizado e da ordem e tempo entre as chamadas. Não significa que o componente deve funcionar sempre, em qualquer contexto, mas que, quando não for possível atender à requisição, uma mensagem de erro adequada deve ser disparada."
    },
    {
     "t": "h3",
     "html": "Distribuição da variabilidade sobre os componentes"
    },
    {
     "t": "p",
     "html": "O design do componente é limitado pelas interfaces fornecidas e exigidas. A arquitetura de referência determina a maior parte da variabilidade, que ocorre principalmente por meio de diferentes configurações. Em muitos casos, realizam-se diversas variantes do componente, em que cada uma combina certas variantes."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Um equilíbrio deve ser encontrado entre o esforço para construir componentes separados e a facilidade de compreensão da variabilidade interna dos componentes. As duas escolhas extremas geralmente são evitadas, pois ambas exigem muito esforço para construir. Ter um único componente contendo todas as variantes pode incorporar muita variabilidade internamente, o que aumenta a complexidade e é difícil de realizar. Ter um componente separado para cada variante introduz um grande número de componentes, que exigem muito esforço de desenvolvimento e manutenção. Ambos os extremos só funcionam se a variabilidade for limitada."
    },
    {
     "t": "h3",
     "html": "Realizando a con fi guração"
    },
    {
     "t": "p",
     "html": "A variabilidade do componente é vinculada durante a realização de aplicação, e a realização de domínio deve preparar para isso. Uma coleção de parâmetros de configuração deve ser determinada e ser hábil para selecionar a variante do componente certa. Muitos mecanismos podem ser utilizados para lidar com os parâmetros de configuração, tais como parâmetros de compilação, macros e arquivos de parâmetros. Como existem muitos parâmetros que pertencem a uma única aplicação, os parâmetros devem estar relacionados aos pontos de variação e variantes no MOV."
    },
    {
     "t": "p",
     "html": "Isso é crucial para a seleção das variantes corretas. Um ponto de variação pode ter impacto em vários componentes, e a seleção e a configuração dos componentes são baseadas nas variantes fornecidas.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Um componente é independente de configuração quando não precisa de muito de seu ambiente para funcionar corretamente. O nível de independência de configuração de um componente ou interface depende do papel que desempenha na arquitetura de referência. Isso significa que ele deve ser projetado de tal forma que assegure precisamente a funcionalidade especificada em suas interfaces fornecidas e use precisamente o que está especificado em suas interfaces necessárias. Ele não deve colocar nenhuma restrição adicional nas funções que podem ser chamadas por meio de sua interface fornecida. Dois aspectos importantes suportam a independência de configuração: nível de detalhe e nível de abstração. O nível de detalhe está relacionado à granularidade das funções expostas na interface. O nível de abstração está relacionado aos tipos de dados expostos na interface."
    }
   ]
  },
  {
   "id": "modulo-3-quiz",
   "modulo": "Módulo 3 · Projeto e realização de domínio",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Arquitetura de referência embasa os objetivos do subprocesso de realização de domínio, que são fornecer o projeto detalhado e a implementação de ativos de software reutilizáveis. Neste contexto, é correto afirmar que",
     "alternativas": [
      {
       "letra": "A",
       "html": "artefatos como desenhos de fios, tabelas de banco de dados, protocolos e formatos de fluxo de dados não são produtos da realização de domínio."
      },
      {
       "letra": "B",
       "html": "os ativos de software reutilizáveis são principalmente componentes e interfaces reutilizáveis."
      },
      {
       "letra": "C",
       "html": "as principais relações de realização de domínio são com design de domínio, teste de domínio e design de aplicativo."
      },
      {
       "letra": "D",
       "html": "a arquitetura de referência contém as regras de codificação a serem seguidas pelo subprocesso de realização de aplicação."
      },
      {
       "letra": "E",
       "html": "as principais relações de realização de domínio são com design de domínio, teste de domínio e teste de aplicativo."
      }
     ],
     "correta": "B",
     "explicacao": "Os ativos de software reutilizáveis são principalmente componentes e interfaces reutilizáveis, mas artefatos como desenhos de fios, tabelas de banco de dados, protocolos e formatos de fluxo de dados também são produtos da realização de domínio. As principais relações da realização de domínio são com design de domínio, teste de domínio e a realização de aplicativo. A textura arquitetural contém as regras de codificação a serem seguidas para a implementação dos artefatos."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "O objetivo do subprocesso de design de domínio mais importante é definir a arquitetura, a qual determina a forma como o sistema será construído. Os requisitos, incluindo sua variabilidade, devem ser mapeados para soluções técnicas a serem utilizadas durante a realização do sistema. No contexto do design de domínio, é correto afirmar que",
     "alternativas": [
      {
       "letra": "A",
       "html": "a arquitetura determina a estruturação do software em partes e seus relacionamentos."
      },
      {
       "letra": "B",
       "html": "a atividade de abstração produz implementações rápidas, abrangendo aspectos importantes do sistema."
      },
      {
       "letra": "C",
       "html": "a atividade de prototipagem relaciona abstrações entre si para permitir o raciocínio sobre elas."
      },
      {
       "letra": "D",
       "html": "na simulação busca-se reduzir a complexidade do projeto."
      },
      {
       "letra": "E",
       "html": "as interações mais importantes do design de domínio são com os subprocessos de engenharia de requisitos de domínio, realização de domínio e realização de aplicações."
      }
     ],
     "correta": "A",
     "explicacao": "A arquitetura determina a estruturação do software em partes e seus relacionamentos. A atividade de abstração agrupa informações do sistema em abstrações considerando apenas determinados aspectos. A atividade de prototipagem produz implementações rápidas, abrangendo aspectos importantes do sistema. Na simulação, modelos são executados para medir certos aspectos do sistema. As interações mais importantes do design de domínio são com os subprocessos de engenharia de requisitos de domínio, realização de domínio e design de aplicações."
    }
   ]
  },
  {
   "id": "teste-de-software-x-subprocessos",
   "modulo": "Módulo 4 · Teste de domínio",
   "titulo": "Teste de software X subprocessos",
   "blocos": [
    {
     "t": "h3",
     "html": "Relações do teste de software com outros subprocessos"
    },
    {
     "t": "p",
     "html": "Entenda agora os conceitos de subprocessos e artefatos relacionados ao teste de domínio."
    },
    {
     "t": "h3",
     "html": "Subprocessos e artefatos relacionados ao teste de domínio"
    },
    {
     "t": "p",
     "html": "O foco principal do teste de domínio é a validação dos artefatos de realização. A definição de casos de teste é baseada nas entradas oriundas da engenharia de requisitos de domínio, do design de domínio e da realização de domínio, e visa estabelecer um processo de teste geral eficiente. É importante testar cedo e frequentemente. Veja abaixo os subprocessos e artefatos intimamente relacionados ao subprocesso de teste de domínio:"
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p38_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Subprocessos e artefatos relacionados ao teste de domínio.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Lidar adequadamente com a separação entre engenharia de domínio, engenharia de aplicação e a presença de variabilidade são o principal desafio para o teste de domínio. A variabilidade da linha de produtos e sua relação com os artefatos de domínio são documentadas no MOV durante a engenharia de domínio. No teste de domínio, o MOV é usado para derivar artefatos de teste para os artefatos de domínio. Artefatos variáveis pertencentes a apenas uma ou algumas aplicações e componentes necessários apenas para uma aplicação específica não são realizados na engenharia de domínio, mas projetados durante a engenharia de aplicação. Variantes para as quais nenhuma realização está disponível na engenharia de domínio são conhecidas como &quot;variantes ausentes”, e normalmente são difíceis de testar."
    },
    {
     "t": "h3",
     "html": "Relação com a engenharia de requisitos de domínio"
    },
    {
     "t": "p",
     "html": "A engenharia de requisitos de domínio envia para o teste de domínio os artefatos de requisitos de domínio, que contêm as especificações de requisitos de domínio comuns e variáveis, e o MOV, que define a variabilidade da LPS (seta 1 da imagem a seguir). O teste de domínio usa os artefatos de requisitos de domínio para desenvolver testes de sistema."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p39_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Fluxo de processos entre o design de domínio e outros subprocessos.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Como a plataforma contém apenas um conjunto de componentes fracamente acoplados, mas nenhum aplicativo completo, o engenheiro de teste só pode realizar testes de sistema nas partes que atendem aos requisitos comuns e não são afetadas pela variabilidade da LPS. Pode acontecer dos requisitos não estarem claramente declarados ou existirem dependências indesejadas entre eles que impeçam a criação de testes. Tais defeitos de requisitos são reportados à engenharia de requisitos de domínio (seta 2 imagem anterior) para que os defeitos nos artefatos de requisitos possam ser corrigidos. Consequentemente, o teste de domínio contribui para a validação dos requisitos de domínio e, portanto, para a garantia geral de qualidade da linha de produtos de software."
    },
    {
     "t": "h3",
     "html": "Inter-relação com design de domínio"
    },
    {
     "t": "p",
     "html": "O subprocesso design de domínio fornece a arquitetura de referência, usada para validar as interações entre os componentes, e a seleção de artefatos de software reutilizáveis, que indica quais realizações de componentes fazem parte da plataforma e define o escopo dos testes de integração de domínio (seta 3 imagem anterior). O teste de integração retorna para o design de domínio uma lista com defeitos em artefatos de design, que contêm artefatos incompletos ou ambíguos, nos quais o teste não é possível (seta 4 imagem anterior)."
    },
    {
     "t": "h3",
     "html": "Inter-relação com realização de domínio"
    },
    {
     "t": "p",
     "html": "O subprocesso envia descrições de interface e os componentes e interfaces implementados e prontos para teste (seta 5 da imagem anterior). O teste de domínio usa essas descrições para o teste de unidade e fornece os resultados do teste (incluindo aceitação ou rejeição), relatórios de problemas correspondentes e os defeitos nas descrições de interface detectados no teste de domínio (seta 6 da imagem anterior)."
    },
    {
     "t": "h3",
     "html": "Inter-relação com o teste de aplicativos"
    },
    {
     "t": "p",
     "html": "O subprocesso recebe artefatos de testes de domínio (seta 7 da imagem anterior) que podem ser executados novamente no teste de aplicativos. Como outros artefatos de domínio, os casos de teste de domínio podem conter variabilidade. O teste de aplicativo retorna defeitos em artefatos de teste de domínio, bem como artefatos de teste a serem integrados aos artefatos de domínio (seta 8 da imagem anterior). Os artefatos de teste são desenvolvidos no teste de aplicativos, por exemplo, para testar recursos específicos do aplicativo."
    }
   ]
  },
  {
   "id": "teste-de-software-de-dominio-e-de-aplicacao",
   "modulo": "Módulo 4 · Teste de domínio",
   "titulo": "Teste de software, de domínio e de aplicação",
   "blocos": [
    {
     "t": "h3",
     "html": "Teste de software"
    },
    {
     "t": "p",
     "html": "É o processo de descoberta de defeitos em sistemas de software, sendo também um processo de garantia de qualidade. Os defeitos detectados nos testes são reportados à equipe de desenvolvimento responsável. Os testes de software normalmente são categorizados em níveis. Um nível de teste é definido pela granularidade dos itens a serem testados (itens de teste) e os requisitos usados como referência de teste:"
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p40_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Modelo de dependência de teste.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Um nível de teste é definido pela granularidade dos itens a serem testados (itens de teste) e os requisitos usados como referência de teste. Veja:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Teste de unidade",
       "html": "Valida o comportamento de um componente, método ou classe."
      },
      {
       "t": "cartao",
       "titulo": "Teste de integração",
       "html": "Valida o comportamento de dois ou mais componentes que juntos formam uma configuração específica na arquitetura."
      },
      {
       "t": "cartao",
       "titulo": "Teste do sistema",
       "html": "Valida o comportamento de um sistema inteiro em relação à especificação do comportamento desejado do sistema."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Teste de domínio e de aplicação"
    },
    {
     "t": "p",
     "html": "O teste de domínio lida com componentes reutilizáveis, enquanto o teste de aplicação lida com aplicativos completos. Ambos os processos de teste devem cooperar para reduzir a complexidade e estabelecer sinergias. O teste de domínio descobre a evidência de defeitos em artefatos de domínio e cria artefatos de teste reutilizáveis para teste de aplicação. O teste de domínio abrange as mesmas atividades que o teste de software de sistema único, mas também tem que lidar com a variabilidade e o fato de não haver um sistema executável."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "No sistema de automação residencial, o teste de domínio valida a funcionalidade de controle de porta. Engloba funções como verificar o status e abrir e fechar uma porta. O teste de aplicativos reutiliza artefatos de teste de domínio para descobrir defeitos nos aplicativos da linha de produtos. Apesar dos testes realizados em testes de domínio, cada aplicativo deve ser testado extensivamente. Artefatos comuns podem ter interdependências com artefatos variáveis, que precisam ser testados novamente."
    }
   ]
  },
  {
   "id": "teste-de-variabilidade-e-criterios-para-estrateg",
   "modulo": "Módulo 4 · Teste de domínio",
   "titulo": "Teste de variabilidade e critérios para estratégias de teste",
   "blocos": [
    {
     "t": "h3",
     "html": "Teste de variabilidade"
    },
    {
     "t": "p",
     "html": "Confira agora os principais aspectos sobre teste de variabilidade."
    },
    {
     "t": "p",
     "html": "A imagem a seguir mostra uma parte do <em>modelo V</em>, que é um processo de desenvolvimento comumente usado em engenharia de sistema único. O ramo esquerdo do &quot;V&quot; mostra as diferentes etapas de desenvolvimento e o ramo direito mostra os artefatos de desenvolvimento considerando os diferentes níveis de teste. Os tijolos cinza representam unidades ou componentes de software comuns e os brancos indicam variabilidade. As reticências pretas indicam casos de teste que cobrem algumas partes do item de teste específico."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p41_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Níveis de testes e a complexidade devido à variabilidade.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "As técnicas utilizadas para o <em>teste de unidade</em> de domínio dependem da realização da variabilidade. A unidade deve ser construída com cada variante definida uma vez e cada construção é testada como na engenharia de sistema único. As unidades a serem testadas podem incorporar variabilidade. Em relação ao <em>teste de integração</em> de domínio, a variabilidade influencia os componentes e as interações dos componentes de três maneiras. A variabilidade pode ocorrer dentro de um componente, na forma como os componentes interagem, ou o próprio componente pode realizar uma variante. A variabilidade para <em>testes de sistema</em> é definida em artefatos de requisitos de domínio. Eles são as referências de teste para teste do sistema."
    },
    {
     "t": "h3",
     "html": "Estratégias de testes da linha de produtos"
    },
    {
     "t": "p",
     "html": "Confira agora os principais aspectos sobre este tópico."
    },
    {
     "t": "h3",
     "html": "Estratégia de força bruta (EFB)"
    },
    {
     "t": "p",
     "html": "Visa assegurar a qualidade dos artefatos de domínio e de todas as aplicações realizando um extenso teste de domínio. Isso inclui testes em todos os níveis (unidade, integração e sistema) para todas as configurações possíveis. Como a EFB considera todas as aplicações possíveis, nenhum teste de aplicação é feito (imagem a seguir). Apresenta um processo de realização de domínio mais longo, que inclui a implementação de todos os componentes."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p42_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Estratégia da força bruta.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Devido ao alto número de configurações possíveis, não é utilizável na prática. Uma LP com apenas dez pontos de variação, cada um com três variantes possíveis, leva a 359.049 configurações ou aplicações possíveis, tornando impraticável sua aplicação. A única vantagem é a validação antecipada."
    },
    {
     "t": "h3",
     "html": "Estratégia de aplicação pura (EAP)"
    },
    {
     "t": "p",
     "html": "Estratégia oposta à <em>EFB</em>, pois negligencia testes de domínio, realizando apenas testes de aplicação. O time de desenvolvimento verifica se um defeito é específico de uma aplicação ou pertence a um artefato de domínio. A <em>EAP</em> (imagem a seguir) também não é adequada para aplicação, apresentando desempenho ruim com uma alta sobrecarga (artefatos de teste são desenvolvidos para cada aplicação) e nenhuma validação antecipada (ausência de artefatos de teste de domínio –nada é testado até que esteja construído)."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p43_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Estratégia da força bruta.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Estratégia de aplicativo de amostra (EAA)"
    },
    {
     "t": "p",
     "html": "Alcança uma validação antecipada a um custo razoável e visa garantir uma qualidade suficiente dos artefatos de domínio. Usa uma ou algumas aplicações de amostra para testar os artefatos de domínio e cria um aplicativo de amostra. Todos os componentes comuns e variantes são testados no contexto das variantes selecionadas do (s) aplicativo (s) de amostra. Como nem todos os aplicativos possíveis são testados, o teste de aplicativos também deve ser realizado (parte direita da imagem a seguir). A aplicação pode reutilizar alguns artefatos de teste produzidos em testes de domínio. Um sistema representativo criado com o aplicativo de amostra pode ser testado."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p43_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Estratégia de aplicação de amostra. O aplicativo de amostra permite a validação antecipada dos artefatos de domínio e também a validação das semelhanças de toda a linha de produtos. Além disso, garante que a derivação de uma aplicação é possível e que os mecanismos de vinculação funcionem corretamente.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Estratégia de similaridade e reutilização (ESR)"
    },
    {
     "t": "p",
     "html": "Distribui atividades de teste entre engenharia de domínio e engenharia de aplicação, e facilita a reutilização sistemática de artefatos de teste. O teste de domínio se aplica aos artefatos de domínio disponíveis (normalmente comuns –seta à esquerda da imagem a seguir) e visa testar partes comuns e preparar artefatos de teste para partes variáveis (artefatos de teste devem incluir definições de variabilidade - seta à direita da imagem a seguir), estabelecendo assim um repositório de artefatos de teste. O teste de aplicativos reutiliza os artefatos de teste para partes comuns e os artefatos de teste de domínio variável predefinidos para testar aplicativos específicos."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-04/fig-p44_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Estratégia da similaridade e reutilização.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Comparação das estratégias"
    },
    {
     "t": "p",
     "html": "A e não são recomendadas, e a <em>EAA</em> e <em>ESR</em> são abordagens razoáveis; surge então a questão de <em>EFB</em> <em>EAP</em> quando usar qual estratégia. O EAA funciona muito bem em todos os critérios, exceto nos critérios de tempo e sobrecarga. O tempo total para criar artefatos de teste é insatisfatório, pois não produz artefatos de teste variáveis e não estabelece uma reutilização sistemática de artefatos de domínio. A sobrecarga decorre do esforço adicional para criar o aplicativo de amostra."
    },
    {
     "t": "p",
     "html": "É indicada no caso de existir previsão de mercado ou um ou mais clientes, pois as aplicações pretendidas podem ser usadas como amostras para que não haja overhead.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "A sobrecarga é a principal razão para usar o ESR em qualquer outro caso. Nenhuma sobrecarga é produzida com esta estratégia. Além disso, artefatos de teste para todas as combinações possíveis de variantes podem ser derivados do teste de artefatos que inclui variabilidade. Contudo, a combinação de ambas mantém os pontos fortes. A composição impõe a criação de artefatos de teste reutilizáveis no teste de domínio e a reutilização desses artefatos no teste de aplicativos, gerando bom resultado para o critério de tempo. Além disso, uma validação antecipada é realizada com fragmentos de um aplicativo de amostra, significando que nenhum aplicativo completo é construído, mas partes grandes o suficiente para realizar os testes. Isso implica uma sobrecarga significativamente menor do que a sobrecarga do SAS. Veja agora um <em>resumo das estratégias</em>: <em>Variantes</em> <em>Validação</em> <em>Esforço de</em> <em>Hora</em> <em>Sobrecarga</em> <em>ausentes</em> <em>antecipada</em> <em>aprendizagem</em> <em>de criar</em>"
    },
    {
     "t": "p",
     "html": "(BFS)) - -",
     "destaque": true
    },
    {
     "t": "p",
     "html": "(PAS)) + 0 -",
     "destaque": true
    },
    {
     "t": "p",
     "html": "0 +",
     "destaque": true
    },
    {
     "t": "p",
     "html": "SAS - + -",
     "destaque": true
    },
    {
     "t": "p",
     "html": "0 +",
     "destaque": true
    },
    {
     "t": "p",
     "html": "CRS/td&gt; + + -",
     "destaque": true
    },
    {
     "t": "p",
     "html": "+ +",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Combinado 0 - +",
     "destaque": true
    },
    {
     "t": "p",
     "html": "+ + SAS/CRS",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Tabela: Comparativo das estratégias de teste. POHL, 2005, p. 281.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Planejamento de teste de domínio"
    },
    {
     "t": "p",
     "html": "+ 0 0",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Para realizar a atividade de planejamento de teste, as especificações dos itens de teste devem estar disponíveis. Para fazer um cronograma é importante saber quando os itens especificados estarão disponíveis para teste. Na ELPS, o planejamento de teste se baseia nos requisitos de domínio, na arquitetura de referência, nos artefatos de projeto detalhados e, principalmente, no MOV da linha de produto."
    },
    {
     "t": "p",
     "html": "O roteiro de produto determina o cronograma quando as aplicações da linha de produtos devem ser concluídas. Portanto, é relevante para o cronograma de testes."
    },
    {
     "t": "p",
     "html": "A primeira etapa do planejamento de teste é selecionar a estratégia de teste. Pode ser o EAA, o ERS ou uma estratégia composta. Dependendo da estratégia selecionada, os recursos são alocados e os casos de teste são definidos e priorizados. Para completar o planejamento de testes, deve-se definir o suporte da ferramenta. A atividade de especificação de teste de domínio visa criar, em duas etapas, casos de teste reutilizáveis."
    },
    {
     "t": "ul",
     "items": [
      "São criados casos de teste lógicos, que carecem de detalhes concretos como dados, elementos GUI etc.",
      "Os casos de teste lógicos são refinados para testes detalhados, em que a informação faltante é definida."
     ]
    }
   ]
  },
  {
   "id": "modulo-4-quiz",
   "modulo": "Módulo 4 · Teste de domínio",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "A validação dos artefatos de realização é o foco principal do teste de domínio. Os casos de testes são definidos baseados nas entradas oriundas da engenharia de requisitos de domínio, do design de domínio e da realização de domínio. Neste contexto, é correto afirmar que",
     "alternativas": [
      {
       "letra": "A",
       "html": "variantes ausentes são as variantes que não precisam ser implementadas em nenhuma aplicação."
      },
      {
       "letra": "B",
       "html": "a variabilidade da linha de produtos e sua relação com os artefatos de domínio são documentadas no MOV durante a engenharia de aplicação."
      },
      {
       "letra": "C",
       "html": "artefatos variáveis pertencentes a apenas uma ou algumas aplicações e componentes que são necessários apenas para uma aplicação específica são realizados na engenharia de domínio"
      },
      {
       "letra": "D",
       "html": "lidar adequadamente com a separação entre engenharia de domínio, engenharia de aplicação e a presença de variabilidade são o principal desafio para o teste de domínio."
      },
      {
       "letra": "E",
       "html": "variantes ausentes são fáceis de serem testadas por aparecerem em poucas aplicações."
      }
     ],
     "correta": "D",
     "explicacao": "Lidar adequadamente com a separação entre engenharia de domínio, engenharia de aplicação e a presença de variabilidade são o principal desafio para o teste de domínio. Variantes ausentes são as variantes para as quais nenhuma realização está disponível na engenharia de domínio, sendo, normalmente, difíceis de testar. A variabilidade da linha de produtos e sua relação com os artefatos de domínio são documentadas no MOV durante a engenharia de domínio. Artefatos variáveis pertencentes a apenas uma ou algumas aplicações e componentes necessários apenas para uma aplicação específica não são realizados na engenharia de domínio, mas projetados durante a engenharia de aplicação."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Teste de software é o processo de descoberta de defeitos em sistemas de software, sendo também um processo de garantia de qualidade. Deve ser realizado antes da entrega de um aplicativo, não incluindo depuração ou correção de bugs. No contexto do teste de software, é correto afirmar que",
     "alternativas": [
      {
       "letra": "A",
       "html": "os defeitos detectados nos testes são reportados à equipe de analistas de requisitos."
      },
      {
       "letra": "B",
       "html": "o teste pode ser positivo (quando não existe problema) ou negativo (a correção do teste encerra o problema)."
      },
      {
       "letra": "C",
       "html": "um defeito em um software é sempre uma diferença entre um requisito, que define o comportamento desejado, e a expectativa que o usuário tem do requisito, mesmo que ele seja implementado corretamente."
      },
      {
       "letra": "D",
       "html": "o teste de unidade valida o comportamento de um sistema como um todo, entendendo-o como se fosse uma unidade. Geralmente é executado pelo programador da unidade, que testa cada método, procedimento ou função."
      },
      {
       "letra": "E",
       "html": "permite que as partes interessadas determinem a qualidade do software e inclui revisões de todos os requisitos e especificações de projeto, de código, procedimentos de aceitação etc."
      }
     ],
     "correta": "E",
     "explicacao": "Os defeitos detectados nos testes são reportados à equipe de desenvolvimento responsável. O teste pode ser positivo, quando a correção do teste encerra o problema, ou negativo, quando a correção do teste exige mais testes. Um defeito em um software é uma diferença entre um requisito, que define o comportamento desejado, e sua realização no programa. O teste de unidade valida o comportamento de componente, sendo geralmente executado pelo programador da unidade. O teste permite que as partes interessadas determinem a qualidade do software e inclui revisões de todos os requisitos e especificações de projeto, de código, procedimentos de aceitação etc."
    }
   ]
  },
  {
   "id": "conclusao",
   "modulo": "Conclusão",
   "titulo": "Considerações finais",
   "blocos": [
    {
     "t": "h2",
     "html": "Considerações fi nais"
    },
    {
     "t": "p",
     "html": "O desenvolvimento de artefatos com características de variabilidade e o reaproveitamento em aplicações diversas da mesma linha de produtos se fundamentam na correta documentação da variabilidade. A ELPS enxerga a variabilidade como uma propriedade essencial dos artefatos de domínio, sendo a modelagem de variabilidade usada para capturar a variabilidade dos requisitos de domínio, arquitetura, componentes e testes. Vimos neste contúdo a importância das semelhanças e variabilidades da linha de produto de software (LPS) na definição e na construção de artefatos reutilizáveis que atendam às variabilidades. Para isso, mostramos ser necessária a definição do tipo de software (o domínio) a ser construído por meio da linha de produto. Vimos ainda as etapas da engenharia de domínio que incluem a engenharia de requisitos, o projeto de domínio, a realização de domínio e o teste de domínio. Destacamos que, durante o desenvolvimento dessas etapas, também é recomendada a documentação das variabilidades nos diferentes artefatos. Agora você tem condições de reconhecer os princípios da variabilidade da LPS, bem como documentar a variabilidade de uma LPS em artefatos de requisitos, de projeto, de realização e de testes."
    },
    {
     "t": "callout",
     "titulo": "Podcast",
     "html": "Para encerrar, ouça um resumo dos principais aspectos abordados neste conteúdo."
    },
    {
     "t": "callout",
     "titulo": "Explore +",
     "html": "Sedimente seu aprendizado lendo <em>Proposta de elaboração de linha de produtos de software utilizando</em> <em>desenvolvimento orientado a modelos</em>, de Igor da Costa Quitério e Jandira Guenka Palma, facilmente encontrado na internet. Complemente seus estudos lendo <em>Avaliação experimental da abordagem SMarty para gerenciamento de</em> <em>variabilidade em linhas de produto de software baseadas em UML</em>, de Anderson da Silva Marcolino, na página da Universidade Estadual de Maringá (PR). Complemente seus estudos lendo <em>Avaliação experimental da abordagem SMarty para gerenciamento de</em> <em>variabilidade em linhas de produto de software baseadas em UML</em>, de Anderson da Silva Marcolino, na página da Universidade Estadual de Maringá (PR)."
    },
    {
     "t": "h3",
     "html": "Referências"
    },
    {
     "t": "p",
     "html": "CLEMENTS, Paul; NORTHROP, Linda. <em>Software product lines:</em> practices and patterns [book review]. Software, IEEE, 131 –132, 2002."
    },
    {
     "t": "p",
     "html": "DA SILVA, F. A. P. et al. <em>Linhas de produtos de software:</em> uma tendência da indústria<em>.</em> [s.l. ] Sociedade Brasileira de Computação, 2011. POHL, Klaus; BOCKLE, Günter; LINDEN, Frank van der. <em>Software product line engineering:</em> foundations, principles, and techniques. Springer. Essen, Germany, 2005."
    },
    {
     "t": "p",
     "html": "SEI, Software Engineering Institute. <em>A framework for software product line practice</em>, version 5.0. 2016."
    }
   ]
  }
 ],
 "capa": "imagens/lps-tema-04/fig-p4_2.jpg"
};
