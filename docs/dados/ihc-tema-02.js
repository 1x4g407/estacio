window.TEMAS = window.TEMAS || {};
window.TEMAS["ihc-tema-02"] = {
 "disciplina": "Engenharia de Usabilidade",
 "tema": "Tema 2 - Desenvolvimento de Interface Humano-Computador",
 "subtitulo": "A compreensão dos processos, as principais técnicas de desenvolvimento de interface humano-computador e sua aplicação em sistemas de software são conhecimentos essenciais para os profissionais de desenvolvimento de sistemas, especialmente na Web.",
 "autor": "Claudia Cappelli",
 "online": "",
 "capa": "imagens/ihc-tema-02/capa.jpg",
 "secoes": [
  {
   "id": "itens-iniciais",
   "modulo": "Itens iniciais",
   "titulo": "Introdução",
   "blocos": [
    {
     "t": "callout",
     "titulo": "Sobre este material",
     "html": "Material gerado dos PDFs da pasta falta construir/02. A numeração dos arquivos-fonte foi preservada: há dois arquivos \"Tema 2\" (Ergonomia e Desenvolvimento de IHC) e um \"Tema 4\" (Avaliação de IHC); não havia Tema 1 nem Tema 3 na pasta, então nada foi inventado para completá-los. A ordem de leitura adotada é Ergonomia, Desenvolvimento e Avaliação."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "p",
     "html": "Descrever os elementos a serem definidos em um projeto de design de interface humano-computador."
    },
    {
     "t": "p",
     "html": "Descrever técnicas de concepção e modelagem de interface humano-computador."
    },
    {
     "t": "p",
     "html": "Reconhecer o processo de design de interface humano-computador."
    },
    {
     "t": "p",
     "html": "Definir princípios e diretrizes para o design de interfaces humano-computador."
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "A interface de um software pode, de fato, determinar seu sucesso ou fracasso. É muito difícil encontrar um software de sucesso cuja interface não tenha boas características de usabilidade. O design de uma interface tem que respeitar diversos critérios para que o software tenha aceitação por parte dos usuários. Por mais funcionalidades que o software implemente e por melhores que sejam, se a interface não é boa, ele poderá até mesmo deixar de ser utilizado."
    },
    {
     "t": "p",
     "html": "Toda essa visão sobre a interface tem momento adequado para ser pensada durante o processo de desenvolvimento de um software. Em geral, temos o que podemos chamar de fase de projeto de interface. Saber identificar que características de usabilidade são importantes para aquele software e como aplicá-las é importante para que o design da interface saia o mais ajustado possível às necessidades do usuário."
    },
    {
     "t": "p",
     "html": "Entenderemos como projetar o design de uma interface respeitando as necessidades de todos os envolvidos e as capacidades técnicas das ferramentas disponíveis para construção do software. Veremos as técnicas de concepção e de modelagem dessas interfaces assim como os processos para sua implementação. Por fim, apresentaremos e discutiremos princípios e diretrizes da área de design de interface em IHC."
    },
    {
     "t": "p",
     "html": "O ponto mais importante neste conteúdo é que teremos uma visão geral de todas as partes do processo de desenvolvimento de software que envolvem o desenvolvimento de interfaces. O desenvolvimento de interfaces é muito abrangente e por isso possui vários desdobramentos."
    },
    {
     "t": "p",
     "html": "Neste vídeo será mostrada a importância do assunto e em seguida será tratado brevemente cada um dos módulos."
    }
   ]
  },
  {
   "id": "caracteristicas-do-projeto-de-design-ihc",
   "modulo": "Módulo 1 · Projeto de design de interface humano-computador",
   "titulo": "Características do projeto de design IHC",
   "blocos": [
    {
     "t": "p",
     "html": "O design de interfaces humano-computador (IHC) visa criar sistemas interativos que atendam às necessidades dos usuários através de um modelo conceitual detalhado. Isso inclui estruturar tarefas, projetar interações e considerar elementos essenciais como a parte visual, usabilidade, arquitetura da informação, navegação e transição de telas. Com o usuário como foco central, conceitos de ergonomia, usabilidade e engenharia semiótica são fundamentais para garantir uma experiência satisfatória."
    },
    {
     "t": "p",
     "html": "Neste vídeo serão apresentadas as características do projeto de design de interfaces humano-computador."
    },
    {
     "t": "p",
     "html": "O projeto de design da interface humano-computador (IHC) visa elaborar um modelo conceitual de entidades e atributos do domínio e do sistema, estruturar as tarefas e projetar as interações e a interface de um sistema interativo que apoie os objetivos do usuário. Tem como objetivo especificar como será a interação entre o usuário e o sistema. Para isso, precisamos não só entender o problema do usuário, mas também como este executa suas atividades e quais são suas necessidades que devem ser atendidas com o uso do sistema."
    },
    {
     "t": "p",
     "html": "O projeto de design de interface se preocupa com muitos elementos, entre eles:"
    },
    {
     "t": "p",
     "html": "Parte visual Usabilidade Arquitetura da informação Navegação Transição de telas Tudo deve ser pensado e planejado para que a experiência dos usuários seja de satisfação durante o uso do sistema. Vem daí a ideia de experiência do usuário ou UX."
    },
    {
     "t": "p",
     "html": "No projeto de design da interface, o usuário é o centro das atenções no desenvolvimento do sistema."
    },
    {
     "t": "p",
     "html": "Para desenvolvermos bem um projeto de design de uma interface, alguns conceitos precisam estar bem sólidos."
    },
    {
     "t": "p",
     "html": "Alguns desses, como os conceitos de usabilidade, engenharia semiótica, interação e de interface, são objeto de estudo da ergonomia em IHC."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 1",
     "enunciado": "No contexto de design de interfaces humano-computador (IHC), qual das seguintes opções melhor descreve os focos principais que devem ser considerados durante o projeto de design da interface?",
     "alternativas": [
      {
       "letra": "A",
       "html": "A parte visual e a usabilidade são os únicos aspectos importantes; a arquitetura da informação e a navegação são secundárias e raramente consideradas."
      },
      {
       "letra": "B",
       "html": "O design de interface IHC deve focar exclusivamente a transição de telas e navegação, minimizando a importância da parte visual e da experiência do usuário."
      },
      {
       "letra": "C",
       "html": "No projeto de design IHC, a experiência do usuário é fundamental, envolvendo a parte visual, usabilidade, arquitetura da informação, navegação e transição de telas."
      },
      {
       "letra": "D",
       "html": "A experiência do usuário é considerada apenas após o desenvolvimento do sistema, com foco principal na funcionalidade do sistema em vez da interação do usuário."
      },
      {
       "letra": "E",
       "html": "O projeto IHC deve limitar seu escopo à engenharia semiótica e interação, sem necessidade de considerar a experiência do usuário ou a arquitetura da informação."
      }
     ],
     "correta": "C",
     "explicacao": "No design de interfaces humano-computador, uma abordagem integrada, incluindo a parte visual, usabilidade, arquitetura da informação, navegação e transições de telas é crucial para a criação de uma experiência do usuário satisfatória. Ao integrar todos esses aspectos, o sistema torna-se funcional, agradável e eficaz para o usuário."
    }
   ]
  },
  {
   "id": "affordance",
   "modulo": "Módulo 1 · Projeto de design de interface humano-computador",
   "titulo": "Affordance",
   "blocos": [
    {
     "t": "p",
     "html": "O conceito de affordance, introduzido por Norman (1998), refere-se às características perceptíveis de um software que indicam aos usuários as operações possíveis e como realizá-las."
    },
    {
     "t": "p",
     "html": "Essencial para o design de interfaces humano-computador (IHC), affordance facilita o reconhecimento e o uso intuitivo de um objeto sem explicações prévias, baseando-se frequentemente em padrões para reduzir a carga cognitiva."
    },
    {
     "t": "p",
     "html": "Neste vídeo serão apresentadas e exemplificadas as características perceptíveis para o usuário e os tipos de affordance."
    },
    {
     "t": "p",
     "html": "O affordance é um termo em inglês sem tradução no português, significando o conjunto de características do software perceptíveis pelo usuário, as quais indicam que tipos de operações podem ser realizadas com o sistema interativo, bem como as formas de realizá-las manipulando a interface."
    },
    {
     "t": "p",
     "html": "O affordance é um termo em inglês sem tradução no português, significando o conjunto de características do software perceptíveis pelo usuário, as quais indicam que tipos de operações podem ser realizadas com o sistema interativo, bem como as formas de realizá-las manipulando a interface."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p5_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Na área de IHC, segundo Norman (1998), a<br>affordance de um objeto é exatamente o<br>conjunto das características capazes de<br>mostrar aos usuários as operações que eles<br>podem fazer com ele."
    },
    {
     "t": "p",
     "html": "Affordance é a capacidade que um objeto tem de ser reconhecido e utilizado exatamente para o que foi projetado, mas sem a necessidade de uma explicação prévia."
    },
    {
     "t": "p",
     "html": "Em geral, todo esse conhecimento é baseado em padrões. Padrões são úteis, pois somos capazes de reduzir a carga cognitiva dos usuários quando interagem com um determinado elemento."
    },
    {
     "t": "p",
     "html": "Para entender um pouco melhor, vejamos os quatro tipos existentes de affordance com exemplos a seguir!"
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p5_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Explícito"
    },
    {
     "t": "p",
     "html": "Objeto acompanhado de um texto indicando exatamente o que o usuário deve fazer."
    },
    {
     "t": "p",
     "html": "Exemplo: um botão de “Compre com 1 clique”."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p5_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Convencional/padrão"
    },
    {
     "t": "p",
     "html": "Baseado em experiências anteriores do usuário ou em informações que são conhecidas pela maioria dos usuários."
    },
    {
     "t": "p",
     "html": "Exemplo: um link sublinhado com a cor azul."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p5_4.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Oculto/escondido"
    },
    {
     "t": "p",
     "html": "É utilizado para diminuir a complexidade de uma interface, porém pode tornar a interface difícil de usar se o usuário não estiver acostumado."
    },
    {
     "t": "p",
     "html": "Exemplo: menu dropdown, que só mostra seu conteúdo quando passamos o mouse por cima de um item do menu."
    },
    {
     "t": "h3",
     "html": "Metafórico"
    },
    {
     "t": "p",
     "html": "Utiliza objetos do mundo real como metáforas para ajudar no entendimento da interface. A intenção é ajudar a comunicar ideias abstratas sem muitas instruções."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p6_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo: ícones de aplicativos em telas de smartphones."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 2",
     "enunciado": "Estudamos o conceito de affordance. Abaixo, listamos algumas definições para esse conceito fundamental em IHC. Assinale a alternativa correta:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Busca melhorar a interação humano-computador."
      },
      {
       "letra": "B",
       "html": "Trata dos objetivos e metas que o software deve atingir."
      },
      {
       "letra": "C",
       "html": "Affordance diz respeito à redução de erros do usuário."
      },
      {
       "letra": "D",
       "html": "Indica que tipos de operações podem ser realizadas com o sistema interativo."
      },
      {
       "letra": "E",
       "html": "Sinônimo do conceito de comunicabilidade."
      }
     ],
     "correta": "D",
     "explicacao": "Trata-se do conjunto de características do software perceptíveis pelo usuário que indicam que tipos de operações podem ser realizadas com o sistema interativo, bem como as formas de realizá-las manipulando a interface."
    }
   ]
  },
  {
   "id": "comunicabilidade",
   "modulo": "Módulo 1 · Projeto de design de interface humano-computador",
   "titulo": "Comunicabilidade",
   "blocos": [
    {
     "t": "p",
     "html": "A comunicabilidade é a propriedade de uma interface que permite transmitir, de forma eficaz e eficiente, as finalidades e a lógica do design do sistema ao usuário. Proposto pela engenharia semiótica, esse conceito é essencial para remover barreiras de interação e facilitar o uso intuitivo e produtivo do sistema interativo."
    },
    {
     "t": "p",
     "html": "Neste vídeo serão apresentados e exemplificados o conceito e as intenções de comunicabilidade."
    },
    {
     "t": "p",
     "html": "É a propriedade de transmitir ao usuário, de forma eficaz e eficiente, as finalidades da interação com a interface."
    },
    {
     "t": "p",
     "html": "Os sistemas que têm essa característica expressam bem a intenção e a lógica do design do sistema, permitem aos usuários expressar sua intenção de uso e respondem com modelos de comunicação adequados ao contexto de uso. A intenção do designer deve ser sempre remover as barreiras da interface que impedem o usuário de interagir, tornando o uso fácil e comunicando ao usuário as suas concepções e intenções ao conceber o sistema interativo."
    },
    {
     "t": "p",
     "html": "O conceito de comunicabilidade foi proposto pela engenharia semiótica (elemento que também é objeto da área de ergonomia em IHC)."
    },
    {
     "t": "h3",
     "html": "Engenharia semiótica"
    },
    {
     "t": "p",
     "html": "Vê a interação humano-computador (IHC) como uma comunicação mediada por computador entre designers e usuários em tempo de interação. O sistema fala em nome de seus criadores em vários tipos de conversas especificados em tempo de design. Essas conversas comunicam aos designers a compreensão de quem são os usuários, o que eles sabem que os usuários querem ou precisam fazer, quais as suas formas preferidas e por quê. A mensagem dos designers para os usuários inclui até mesmo os idiomas interativos que os usuários terão para se comunicar com o sistema a fim de atingir seus objetivos específicos. Então, o processo é, na verdade, uma comunicação sobre a comunicação, ou metacomunicação."
    },
    {
     "t": "p",
     "html": "A comunicabilidade diz respeito à capacidade da interface de comunicar ao usuário a lógica do design, as intenções do designer e os princípios de interação resultantes das decisões tomadas durante todo o processo de design."
    },
    {
     "t": "p",
     "html": "Se um usuário é capaz de compreender a lógica utilizada na concepção do sistema interativo, terá maiores chances de fazer um uso criativo, eficiente e produtivo dele."
    },
    {
     "t": "p",
     "html": "(PRATES; BARBOSA, 2007) O entendimento dessa lógica de design permite que os usuários usem melhor o sistema."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Não precisamos saber como funcionam os recursos de estilos de formatação ou numeração automática de um editor de texto para utilizá-lo, mas se sabemos isso certamente podemos usar esse software de forma mais eficiente e obter menos erros."
    },
    {
     "t": "p",
     "html": "Segundo Prates et al. (2000), a intenção é que o usuário saiba:"
    },
    {
     "t": "h3",
     "html": "Para que serve o sistema."
    },
    {
     "t": "h3",
     "html": "Qual a vantagem de utilizá-lo."
    },
    {
     "t": "h3",
     "html": "Como ele funciona."
    },
    {
     "t": "h3",
     "html": "Quais são os princípios gerais de"
    },
    {
     "t": "h3",
     "html": "interação com o sistema."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 3",
     "enunciado": "Qual das seguintes opções melhor descreve o conceito de comunicabilidade em uma interface humanocomputador (IHC) e seus objetivos principais?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Comunicabilidade é a capacidade de uma interface de limitar as funcionalidades acessíveis ao usuário, tornando a interface mais simples, mas menos funcional."
      },
      {
       "letra": "B",
       "html": "Comunicabilidade é a habilidade de uma interface de ocultar a lógica do design do usuário, garantindo que ele possa usar o sistema sem compreender suas intenções subjacentes."
      },
      {
       "letra": "C",
       "html": "Comunicabilidade refere-se à capacidade da interface de comunicar ao usuário a lógica do design, as intenções do designer e os princípios de interação."
      },
      {
       "letra": "D",
       "html": "Comunicabilidade é a propriedade de uma interface de focar exclusivamente a estética visual, sem considerar a lógica do design ou a experiência do usuário."
      },
      {
       "letra": "E",
       "html": "Comunicabilidade é a habilidade de uma interface de responder apenas a comandos predefinidos, sem permitir flexibilidade na interação do usuário."
      }
     ],
     "correta": "C",
     "explicacao": "A comunicabilidade é fundamental para garantir que os usuários compreendam a lógica do design e as intenções do designer, facilitando uma interação mais eficiente, criativa e produtiva com o sistema. Assim, os usuários podem utilizar o sistema de maneira mais eficiente e criativa."
    }
   ]
  },
  {
   "id": "fases-de-um-projeto-de-interface-humano-computador",
   "modulo": "Módulo 1 · Projeto de design de interface humano-computador",
   "titulo": "Fases de um projeto de interface humano-computador",
   "blocos": [
    {
     "t": "p",
     "html": "Segundo Rogers, Sharp e Preece (2013), as fases de um projeto de IHC são fundamentais para garantir que o sistema atenda às necessidades reais dos usuários e suporte todos os requisitos de negócio. O processo começa com a compreensão dos processos de trabalho dos usuários e suas necessidades."
    },
    {
     "t": "p",
     "html": "Neste vídeo serão apresentadas as fases de um projeto de interface humano-computador."
    },
    {
     "t": "p",
     "html": "Segundo Rogers, Sharp e Preece (2013), as fases de um projeto de IHC são principalmente:"
    },
    {
     "t": "p",
     "html": "Identificar as necessidades e definir os requisitos Nesta atividade, deverão ser entendidos os processos de trabalho dos usuários, verificadas as suas reais necessidades perante o uso do sistema para apoio aos seus processos de trabalho e listados todos os requisitos de negócio que esse sistema deverá suportar."
    },
    {
     "t": "p",
     "html": "Desenvolver designs alternativos Nesta atividade, devem ser explorados vários aspectos com relação ao visual e à usabilidade do software. Cenários de interação devem ser criados para serem avaliados e escolhidos pelos usuários."
    },
    {
     "t": "p",
     "html": "Construir versões interativas dos designs Nesta atividade, são desenvolvidos protótipos que permitem ao usuário vivenciar a visão da interface em um software próprio para prototipação. Isso ajuda muito a esclarecer os requisitos da interface."
    },
    {
     "t": "p",
     "html": "Avaliar o design Nesta atividade, as alternativas de design apresentadas nos protótipos são avaliadas e ranqueadas mediante critérios definidos previamente, como: aparência, quantidade de requisitos satisfeitos, usabilidade, entre outros."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 4",
     "enunciado": "Quais são as fases principais de um projeto de interface humano-computador (IHC) segundo Rogers, Sharp e Preece (2013), e quais atividades são realizadas em cada fase?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Coleta de requisitos, desenvolvimento de protótipos, testes de usabilidade e implementação final."
      },
      {
       "letra": "B",
       "html": "Planejamento inicial, desenvolvimento de software, testes de aceitação e manutenção contínua."
      },
      {
       "letra": "C",
       "html": "Entendimento dos processos de trabalho dos usuários, criação de cenários de interação, desenvolvimento de protótipos e avaliação das alternativas de design."
      },
      {
       "letra": "D",
       "html": "Identificação das necessidades dos stakeholders, desenvolvimento do backend, integração de sistemas e suporte técnico."
      },
      {
       "letra": "E",
       "html": "Coleta de feedback dos usuários, implementação direta, monitoramento pós-lançamento e atualizações periódicas."
      }
     ],
     "correta": "C",
     "explicacao": "Segundo Rogers, Sharp e Preece (2013), cada uma dessas fases é fundamental no desenvolvimento de uma interface eficaz e centrada no usuário. Além disso, são essenciais para garantir que o sistema atenda às necessidades dos usuários e suporte eficientemente seus processos de trabalho."
    }
   ]
  },
  {
   "id": "definindo-as-representacoes-do-projeto",
   "modulo": "Módulo 1 · Projeto de design de interface humano-computador",
   "titulo": "Definindo as representações do projeto",
   "blocos": [
    {
     "t": "p",
     "html": "No processo de levantamento de requisitos para o design de interfaces humano-computador (IHC), é essencial utilizar representações claras e estruturadas para registrar, organizar, refinar e analisar os dados coletados. Entre as principais representações estão os perfis de usuário, personas, cenários de uso e modelos de tarefas."
    },
    {
     "t": "p",
     "html": "Confira este vídeo no qual serão apresentados os conceitos básicos, o perfil de usuário, as personas, os cenários de análise e os modelos de tarefas."
    },
    {
     "t": "p",
     "html": "Para registro das informações coletadas no processo de levantamento de requisitos precisamos de representações."
    },
    {
     "t": "p",
     "html": "Aqui falaremos sobre diversas representações e modelos utilizados para registrar, organizar, refinar e analisar os dados coletados, entre eles: perfil de usuário, personas, cenários de análise ou de problema e modelos de tarefas."
    },
    {
     "t": "h3",
     "html": "Perfil do usuário"
    },
    {
     "t": "p",
     "html": "Consiste em uma representação detalhada das características e necessidades de um usuário típico de um sistema ou produto, visando conhecer o grau de domínio desse usuário em relação à área de atuação do sistema e em relação às tarefas que ele deverá realizar ao utilizar o sistema."
    },
    {
     "t": "p",
     "html": "A intenção desse levantamento de informações sobre cada usuário é poder categorizar os mesmos grupos de usuários, com base em semelhanças, verificando principalmente quais usuários poderão realizar determinadas tarefas no sistema."
    },
    {
     "t": "p",
     "html": "A definição do perfil do usuário é importante, pois é para ele que o sistema será construído."
    },
    {
     "t": "h3",
     "html": "Personas"
    },
    {
     "t": "p",
     "html": "É um termo que representa um grupo hipotético de usuários."
    },
    {
     "t": "p",
     "html": "Personas são definidas, principalmente, por seus objetivos de atividade no sistema em geral."
    },
    {
     "t": "p",
     "html": "Uma boa prática citada por muitos autores é termos poucas personas para um sistema. Muitas delas em paralelo geram muitos conjuntos e isso pode complicar muito as funcionalidades do sistema, pois vamos ter que “agradar” muitos pontos de vista diferentes."
    },
    {
     "t": "p",
     "html": "Confira a seguir os elementos que uma persona deve ter."
    },
    {
     "t": "h3",
     "html": "Identidade"
    },
    {
     "t": "h3",
     "html": "Status"
    },
    {
     "t": "p",
     "html": "Nome, idade, avatar (foto) e dados demográficos."
    },
    {
     "t": "p",
     "html": "Categoria como stakeholder, usuário primário, administrador ou outras."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "h3",
     "html": "Habilidades"
    },
    {
     "t": "p",
     "html": "Objetivos definidos com relação ao sistema."
    },
    {
     "t": "p",
     "html": "Competências e habilidades especificadas."
    },
    {
     "t": "h3",
     "html": "Tarefas"
    },
    {
     "t": "h3",
     "html": "Relacionamentos"
    },
    {
     "t": "p",
     "html": "Tarefas que realiza normalmente e a frequência de realização."
    },
    {
     "t": "p",
     "html": "Indicação das outras personas com quem se relaciona."
    },
    {
     "t": "p",
     "html": "O importante é que todos na equipe tenham a mesma visão sobre quais são os tipos de usuários do sistema e que possam entender como irão atuar nele. Cada projeto deve possuir seu próprio elenco de personas."
    },
    {
     "t": "p",
     "html": "Cada elenco de personas possui ao menos uma persona primária que é foco principal do design."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p11_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo de cartões de personas."
    },
    {
     "t": "h3",
     "html": "Cenários"
    },
    {
     "t": "p",
     "html": "Trata-se de uma história sobre pessoas executando atividades a fim de realizar algo ou atingir um objetivo. É uma narrativa que inclui contexto sobre uma situação de uso de um sistema."
    },
    {
     "t": "p",
     "html": "Os cenários podem ser utilizados para descrever como algo acontece, com bastante riqueza de detalhes, de modo que promova o melhor entendimento sobre a situação. Entretanto, o mais importante é que os cenários descrevam o comportamento dos atores (personas)."
    },
    {
     "t": "p",
     "html": "Em geral, um cenário possui um enredo que inclui sequências de ações e eventos: o que os usuários fazem, o que acontece com eles, que mudanças ocorrem no ambiente, entre outras coisas. Tem sempre um ator principal e um objetivo principal. Tem também um título que descreve brevemente a situação."
    },
    {
     "t": "p",
     "html": "Vejamos os elementos característicos de um cenário!"
    },
    {
     "t": "h3",
     "html": "Ambiente"
    },
    {
     "t": "h3",
     "html": "Atores"
    },
    {
     "t": "p",
     "html": "Detalhes da situação."
    },
    {
     "t": "p",
     "html": "Pessoas que interagem no cenário."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "h3",
     "html": "Planejamento"
    },
    {
     "t": "p",
     "html": "O que motiva as ações dos atores."
    },
    {
     "t": "p",
     "html": "Atividades que transformam o objetivo em comportamento."
    },
    {
     "t": "h3",
     "html": "Ações"
    },
    {
     "t": "h3",
     "html": "Eventos"
    },
    {
     "t": "p",
     "html": "Comportamentos."
    },
    {
     "t": "p",
     "html": "Ações externas ou reações internas."
    },
    {
     "t": "h3",
     "html": "Avaliação"
    },
    {
     "t": "p",
     "html": "Interpretação da situação."
    },
    {
     "t": "p",
     "html": "Os cenários podem incluir exceções, ou seja, eventos que acontecem raramente."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Sérgio, professor de computação de uma universidade, precisa utilizar o sistema dessa universidade para cadastrar as notas dos alunos no final do semestre. Como ele é novo na universidade, está fazendo isso pela primeira vez. Antes de iniciar, ele precisa corrigir as provas e ter uma nota única por aluno. No sistema só é permitido um lançamento por bimestre. Ele precisa também descrever se o aluno está tendo algum problema de aprendizagem ou não. Ele recebeu um treinamento nesse sistema assim que foi admitido na universidade. Ele teve que fazer todas as configurações para seu perfil, que é sem privilégios de administração no sistema. Sua disciplina e os alunos já estavam cadastrados no sistema pelo administrador da secretaria. No entanto, durante as aulas do primeiro semestre, teve a notícia da suspensão das aulas presenciais por uma semana por causa de uma olimpíada de matemática que iria acontecer na universidade e muitos dos alunos de computação estavam inscritos. Com isso, teve que adiar as provas e o calendário de suas aulas. Como o calendário era diferente para cada disciplina, afetada ou não pela olimpíada, cada professor ficou responsável por essa alteração. Para realizar essa ação, ele vai na função de calendário, vai até o mês atual e atualiza datas e horários das suas aulas em função das datas que recebeu das olimpíadas. Os alunos de computação podem estar participando e, portanto, com essa alteração passam a ter a visão das mudanças de suas aulas presenciais."
    },
    {
     "t": "h3",
     "html": "Análise de tarefas"
    },
    {
     "t": "p",
     "html": "Esta análise é utilizada para se ter um entendimento melhor sobre qual é o trabalho dos usuários. Nesse tipo de análise, o trabalho não é apenas elencar tarefas, mas entender como o sistema irá afetar esse trabalho realizado."
    },
    {
     "t": "p",
     "html": "Passo 2 Passo 1"
    },
    {
     "t": "p",
     "html": "Num segundo passo, para cada<br>objetivo, devemos elaborar uma lista<br>das ações realizadas para alcançar esse<br>objetivo."
    },
    {
     "t": "p",
     "html": "Um dos primeiros passos numa análise de tarefas é coletarmos o conjunto de objetivos das pessoas."
    },
    {
     "t": "p",
     "html": "Existem alguns métodos para realizar análise de tarefas utilizados em IHC, como a Análise Hierárquica de Tarefas (HTA – Hierarchical Task Analysis), o GOMS (Goals, Operators, Methods, and Selection) e o ConcurTaskTrees (CTT)."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 5",
     "enunciado": "Personas representam um grupo hipotético de usuários. São definidas principalmente por seus objetivos de atividade no sistema em geral. Elas têm algumas características que devem ser definidas. Assinale a alternativa que contenha a lista correta com essas características.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Identidade; status; objetivos; habilidades; tarefas; relacionamentos."
      },
      {
       "letra": "B",
       "html": "Status; objetivos; habilidades; tarefas; relacionamentos, metas."
      },
      {
       "letra": "C",
       "html": "Tarefas; relacionamentos; identidade; objetivos."
      },
      {
       "letra": "D",
       "html": "Identidade; status; comunicabilidade; habilidades."
      },
      {
       "letra": "E",
       "html": "Identidade; comunicabilidade; objetivos; habilidades; metas; relacionamentos."
      }
     ],
     "correta": "A",
     "explicacao": "Uma persona deve ter: (i) identidade – a persona deve ter nome, idade, uma avatar (foto) e dados demográficos; (ii) status – a persona deve ter uma categoria como stakeholder, usuário primário, administrador ou outras; (iii) objetivos – a persona deve ter seus objetivos definidos com relação ao sistema; (iv) habilidades – a persona deve ter especificadas suas habilidades e competências específicas; (v) tarefas – a persona deve ter definidas as tarefas que realiza normalmente, com qual frequência; (vi) relacionamentos – a persona deve ter elencado as outras personas com quem se relaciona."
    }
   ]
  },
  {
   "id": "requisitos-em-ihc",
   "modulo": "Módulo 2 · Concepção e modelagem de interface humano-computador",
   "titulo": "Requisitos em IHC",
   "blocos": [
    {
     "t": "p",
     "html": "No processo de desenvolvimento de software, o levantamento de requisitos é uma fase crucial em que se compreendem os processos de trabalho dos usuários e suas necessidades. Durante essa fase, analistas se reúnem com clientes e stakeholders para coletar informações detalhadas sobre as funcionalidades desejadas para o sistema. O objetivo é alinhar expectativas e assegurar um entendimento claro entre usuários e desenvolvedores, formalizando esses requisitos em um documento acordado."
    },
    {
     "t": "p",
     "html": "Confira neste vídeo, por meio de exemplos, o que é o levantamento de requisitos e entenda sua importância."
    },
    {
     "t": "p",
     "html": "No processo de desenvolvimento de software, existe uma fase inicial chamada de levantamento de requisitos. É nessa fase que entendemos o funcionamento dos processos de trabalho dos usuários e suas necessidades para o sistema."
    },
    {
     "t": "p",
     "html": "Nessa fase, o analista se reúne com os clientes e outros stakeholders com o objetivo de coletar informações sobre o que desejam para o sistema. O levantamento de requisitos é a fase em que se definem todas as funcionalidades que o sistema vai ter e, como é muito importante, costuma-se assinar um documento contendo todos os requisitos do software, como um acordo entre o usuário e o desenvolvedor."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "O objetivo é alinhar as expectativas do cliente e de quem está desenvolvendo o software. Outro benefício de termos esse documento é o controle do projeto. Caso tenhamos alguma alteração, ele deve ser ajustado e acordado novamente."
    },
    {
     "t": "p",
     "html": "Existem diversas técnicas para o levantamento de requisitos e, nestas, algumas práticas são bem interessantes para IHC."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 1",
     "enunciado": "Qual é a importância do levantamento de requisitos no desenvolvimento de software, especialmente em projetos de interface humano-computador (IHC)?",
     "alternativas": [
      {
       "letra": "A",
       "html": "O levantamento de requisitos é um processo secundário que pode ser feito após o desenvolvimento do software."
      },
      {
       "letra": "B",
       "html": "Documentar os requisitos é uma prática obsoleta sem benefícios para o alinhamento entre cliente e desenvolvedor."
      },
      {
       "letra": "C",
       "html": "O levantamento de requisitos é crucial para entender as necessidades dos usuários, alinhar expectativas e controlar o projeto."
      },
      {
       "letra": "D",
       "html": "A fase de levantamento de requisitos é focada apenas na definição de prazos e orçamentos, sem influenciar funcionalidades ou experiência do usuário."
      },
      {
       "letra": "E",
       "html": "As técnicas de levantamento de requisitos são irrelevantes para projetos de IHC, pois a experiência do usuário pode ser ajustada durante a fase de testes do software."
      }
     ],
     "correta": "C",
     "explicacao": "O levantamento de requisitos é um processo essencial para garantir que o sistema atenda às necessidades dos usuários e stakeholders. E a documentação dos requisitos permite um alinhamento claro das expectativas e facilita o controle de alterações durante o projeto."
    }
   ]
  },
  {
   "id": "tecnicas-de-levantamento-de-requisitos-em-ihc",
   "modulo": "Módulo 2 · Concepção e modelagem de interface humano-computador",
   "titulo": "Técnicas de levantamento de requisitos em IHC",
   "blocos": [
    {
     "t": "p",
     "html": "O levantamento de requisitos é uma etapa fundamental para o desenvolvimento de software, na qual analistas coletam informações dos usuários e stakeholders sobre as funcionalidades desejadas. Isso alinha expectativas e formaliza um acordo por meio de um documento, facilitando o controle do projeto e ajustes futuros. Algumas técnicas específicas de IHC são usadas para garantir a eficiência desse processo."
    },
    {
     "t": "p",
     "html": "Assista a este vídeo e conheça as diversas técnicas de levantamento de requisitos: entrevistas; grupos de foco; questionários; brainstorming; classificação de cartões; estudos de campo; investigação conceitual; storyboard; protótipo/maquete."
    },
    {
     "t": "p",
     "html": "Agora falaremos sobre algumas técnicas usadas para identificação das necessidades do usuário dentro da concepção de IHC. A intenção dessas técnicas é tornar o projeto de interface humano-computador mais eficiente."
    },
    {
     "t": "p",
     "html": "Na fase de levantamento de requisitos, é importante usarmos técnicas adequadas. Essas técnicas podem ser caracterizadas quanto ao seu objetivo, suas vantagens e o nível de esforço necessário para sua aplicação."
    },
    {
     "t": "p",
     "html": "Confira a seguir as técnicas mais utilizadas para levantar os requisitos dos usuários!"
    },
    {
     "t": "h3",
     "html": "Entrevistas"
    },
    {
     "t": "p",
     "html": "É uma conversa guiada por um roteiro de perguntas, na qual um entrevistador busca obter informação de um entrevistado."
    },
    {
     "t": "h3",
     "html": "Sobre as perguntas"
    },
    {
     "t": "h3",
     "html": "Sobre as entrevistas"
    },
    {
     "t": "p",
     "html": "As perguntas podem ser abertas (exploratórias) ou fechadas (já se conhece as respostas prováveis)."
    },
    {
     "t": "p",
     "html": "As entrevistas podem ser estruturadas (roteiro seguido fielmente) ou não estruturadas (perguntas flexíveis)."
    },
    {
     "t": "p",
     "html": "Deve ser elaborado um roteiro previamente, que pode ser em formato de perguntas ou tópicos para lembrar os assuntos a serem vistos. Uma entrevista costuma seguir o seguinte roteiro:"
    },
    {
     "t": "h3",
     "html": "Grupos de foco"
    },
    {
     "t": "p",
     "html": "É um grupo com diversas pessoas reunidas numa espécie de entrevista coletiva, guiada por um moderador."
    },
    {
     "t": "p",
     "html": "Apresentação."
    },
    {
     "t": "p",
     "html": "Perguntas de fácil resposta."
    },
    {
     "t": "p",
     "html": "Perguntas mais extensas e complexas (parte principal)."
    },
    {
     "t": "p",
     "html": "Conclusão."
    },
    {
     "t": "p",
     "html": "Costuma ser uma boa prática, pois fornece muitas informações em pouco tempo e envolve múltiplos pontos de vista. O moderador é muito importante para garantir que todos participem e para evitar conflitos."
    },
    {
     "t": "h3",
     "html": "Questionários"
    },
    {
     "t": "p",
     "html": "É um formulário com perguntas que os usuários e demais participantes devem responder para fornecer os dados necessários em uma pesquisa."
    },
    {
     "t": "p",
     "html": "Os questionários permitem coletar dados de muitas pessoas, até mesmo geograficamente dispersas. Podem conter perguntas abertas e fechadas, mas as perguntas fechadas são mais comuns, pois são de preenchimento rápido e de fácil análise."
    },
    {
     "t": "p",
     "html": "As pessoas podem responder questionários a seu tempo e do seu local. Um dos inconvenientes é que o entrevistador não terá como tirar dúvidas sobre as perguntas. Além disso, devem conter instruções muito claras, dado que não haverá a presença do entrevistador para tirar dúvidas."
    },
    {
     "t": "h3",
     "html": "Brainstorming"
    },
    {
     "t": "p",
     "html": "É utilizado para coletar informações sobre as características que os usuários querem em um produto. Serve para qualquer produto. Seu resultado é uma lista priorizada de necessidades dos usuários."
    },
    {
     "t": "p",
     "html": "Diferente de um grupo de foco, uma sessão de<br>brainstorming busca levantar de forma bastante<br>livre um conjunto grande e abrangente de<br>opiniões dos participantes em torno de um<br>tema. A sessão começa com uma pergunta<br>resumo do objetivo e segue detalhando<br>características do produto, de necessidades e<br>desejos dos usuários, e também pode ser<br>dividida em duas etapas."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p17_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Deve haver um moderador responsável por fazer perguntas e para esclarecer o que ficou definido no final. Para organizar as informações de um brainstorm, é recomendado o uso da técnica de diagrama de afinidade. Essa técnica organiza ideias de acordo com seus relacionamentos naturais."
    },
    {
     "t": "p",
     "html": "Seus passos são:"
    },
    {
     "t": "p",
     "html": "Liste os dados coletados no brainstorm."
    },
    {
     "t": "p",
     "html": "1."
    },
    {
     "t": "p",
     "html": "Coloque todos os dados em uma área que seja visível a todos."
    },
    {
     "t": "p",
     "html": "2."
    },
    {
     "t": "p",
     "html": "Agrupe os dados, contendo características em comum."
    },
    {
     "t": "p",
     "html": "3."
    },
    {
     "t": "p",
     "html": "Dê um nome para cada grupo."
    },
    {
     "t": "p",
     "html": "4."
    },
    {
     "t": "p",
     "html": "Se precisar, agrupe os grupos em grupos maiores."
    },
    {
     "t": "p",
     "html": "5."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p18_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo de diagrama de afinidade."
    },
    {
     "t": "h3",
     "html": "Classificação de cartões (card sorting)"
    },
    {
     "t": "p",
     "html": "É utilizada para guiar o projeto da arquitetura de informação de um produto. Essa técnica pode ser utilizada para:"
    },
    {
     "t": "p",
     "html": "Explorar como as pessoas pensam sobre alguns pontos."
    },
    {
     "t": "p",
     "html": "Descobrir categorias de informação para saber o que pode ser agrupado."
    },
    {
     "t": "p",
     "html": "Coletar listas de palavras utilizadas no contexto."
    },
    {
     "t": "p",
     "html": "É uma técnica que não depende de tecnologia. Consiste em escrever as categorias em papel e espalhá-las em uma área para visualmente fazer a classificação."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p18_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo de card sorting."
    },
    {
     "t": "h3",
     "html": "Estudos de campo"
    },
    {
     "t": "p",
     "html": "Inclui um conjunto de atividades relacionadas com usabilidade (investigação contextual, entrevistas no ambiente do usuário e observações simples)."
    },
    {
     "t": "p",
     "html": "Durante um estudo de campo, são visitados os ambientes onde ocorrem os processos em que o usuário participa. Trata-se de uma investigação da realidade dos usuários, e não de suposições. O objetivo é tornar explícitos os processos do ambiente do usuário."
    },
    {
     "t": "h3",
     "html": "Investigação contextual"
    },
    {
     "t": "p",
     "html": "Tem como objetivo explicitar todos os aspectos da prática do trabalho do usuário."
    },
    {
     "t": "p",
     "html": "A investigação contextual ocorre no local onde o usuário trabalha, de forma que se possa observar o usuário enquanto ele trabalha e conversar com ele sobre o seu trabalho."
    },
    {
     "t": "h3",
     "html": "Storyboard"
    },
    {
     "t": "p",
     "html": "Técnica que detalha cenários do sistema por meio de uma sequência de desenhos. Os desenhos também podem ser feitos em papel e colocados em uma área visível aos outros membros das sessões de discussão."
    },
    {
     "t": "p",
     "html": "Por meio dessa exposição, os desenhos podem ser avaliados e discutidos entre os usuários e designers e devem estar baseados em princípios de usabilidade."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p19_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo de storyboard."
    },
    {
     "t": "h3",
     "html": "Protótipo/maquete"
    },
    {
     "t": "p",
     "html": "É uma concretização do projeto de interface que permite aos usuários e envolvidos interagirem com ele e explorarem sua aderência às suas necessidades. É um modelo, uma representação do que pode ser o produto."
    },
    {
     "t": "p",
     "html": "São usados para simular e testar interações e para demonstrar requisitos de layout das interfaces."
    },
    {
     "t": "p",
     "html": "Para sua elaboração podemos seguir os seguintes passos:"
    },
    {
     "t": "p",
     "html": "Passo 1 Elaboração das estruturas gráficas das telas."
    },
    {
     "t": "p",
     "html": "Passo 2 Definição das navegações entre as telas."
    },
    {
     "t": "p",
     "html": "Passo 3 Alocação dos componentes nas telas."
    },
    {
     "t": "p",
     "html": "Passo 4 Verificação de combinação de cores e outros elementos gráficos."
    },
    {
     "t": "p",
     "html": "Passo 5 Verificação do atendimento de necessidades gerais do usuário quanto às interfaces."
    },
    {
     "t": "p",
     "html": "Esse tipo de técnica pode ser usada em papel ou em softwares que são próprios para isso. Os protótipos podem ter baixa e alta fidelidade."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p20_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p20_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Protótipo de baixa fidelidade Protótipo de alta fidelidade"
    },
    {
     "t": "p",
     "html": "É aquele que não se parece muito com o<br>produto, mesmo assim é útil porque é<br>simples, de rápida produção, barato e fácil de<br>ser modificado para novos testes. Em geral,<br>são os mais utilizados porque são<br>descartáveis e servem para acelerar o<br>processo de levantamento de requisitos."
    },
    {
     "t": "p",
     "html": "É aquele que utiliza ferramentas com<br>linguagens mais rápidas de<br>desenvolvimento, e com isso já mostra<br>ao usuário como vai ficar o produto mais<br>próximo da realidade. Este é útil e mais<br>utilizado quando queremos vender<br>ideias ou testar questões mais técnicas."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 2",
     "enunciado": "Quais das seguintes técnicas são usadas para levantamento de requisitos em projetos de interface humanocomputador (IHC)?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Entrevistas, grupos de foco e questionários são técnicas usadas para levantamento de requisitos em IHC. Todas requerem a presença do moderador durante a coleta de dados."
      },
      {
       "letra": "B",
       "html": "Brainstorming e card sorting são técnicas que ajudam a explorar a arquitetura de informação e priorizar necessidades dos usuários, sem exigir a presença constante de um facilitador."
      },
      {
       "letra": "C",
       "html": "Estudos de campo e investigação contextual ocorrem no ambiente do usuário, permitindo uma compreensão prática das atividades e necessidades, e incluem entrevistas e observações."
      },
      {
       "letra": "D",
       "html": "Storyboard e protótipos são técnicas visuais usadas para representar cenários de uso e testar interações. Protótipos de baixa fidelidade são rápidos e baratos, enquanto os de alta fidelidade são mais detalhados."
      },
      {
       "letra": "E",
       "html": "Entrevistas, grupos de foco, questionários, brainstorming, card sorting, estudos de campo, investigação contextual, storyboard e protótipos são todas as técnicas usadas para levantamento de requisitos em IHC."
      }
     ],
     "correta": "E",
     "explicacao": "Essas técnicas podem ser caracterizadas quanto ao seu objetivo, suas vantagens e o nível de esforço necessário para sua aplicação, cada uma com suas características específicas para garantir uma compreensão abrangente das necessidades dos usuários."
    }
   ]
  },
  {
   "id": "tecnicas-de-modelagem-de-interface",
   "modulo": "Módulo 2 · Concepção e modelagem de interface humano-computador",
   "titulo": "Técnicas de modelagem de interface",
   "blocos": [
    {
     "t": "p",
     "html": "As técnicas de bridge e design centrado no usuário são fundamentais para definir elementos concretos a partir de conceitos abstratos no design de IHC."
    },
    {
     "t": "p",
     "html": "A técnica de bridge transforma fluxos de trabalho dos usuários em objetos de tarefas, testados para garantir correspondência com as atividades reais."
    },
    {
     "t": "p",
     "html": "Já o design centrado no usuário é uma abordagem iterativa que especifica o contexto de uso, requisitos, cria a solução de design e realiza testes de usabilidade para garantir qualidade."
    },
    {
     "t": "p",
     "html": "Confira neste vídeo o que são as técnicas de bridge e de design centrado no usuário, com exemplos de cada uma."
    },
    {
     "t": "p",
     "html": "Essas técnicas são um conjunto de etapas e atividades para a definição de elementos concretos, partindo de elementos abstratos."
    },
    {
     "t": "p",
     "html": "As principais são: bridge e design centrado no usuário."
    },
    {
     "t": "p",
     "html": "A técnica de bridge trata da criação de tarefas de modelos de interação. É baseada numa sequência de sessões com várias pessoas envolvidas no projeto, com a intenção de criar “pontes” entre os requisitos dos usuários e da organização. Em geral, os usuários apresentam seu fluxo de trabalho, que são transformados em objetos de tarefas (caixas de diálogo e caixas de mensagens). Esses objetos, por sua vez, são testados pelos usuários participantes para verificar se atendem e correspondem às atividades que fazem atualmente e que serão transferidas para o sistema."
    },
    {
     "t": "p",
     "html": "Já a técnica de design centrado no usuário é uma abordagem iterativa que foca especificamente no uso do sistema. Essa técnica pressupõe que os designers irão prever como será o uso do sistema e com isso farão testes de validade desse uso."
    },
    {
     "t": "h3",
     "html": "Iterativa"
    },
    {
     "t": "p",
     "html": "A iteração se refere à repetição, a ciclos, e compreende a execução desses ciclos ou das etapas em uma rotina maior."
    },
    {
     "t": "p",
     "html": "Em geral, cada iteração nessa abordagem segue basicamente quatro etapas:"
    },
    {
     "t": "p",
     "html": "Etapa 1 Especificação do contexto de uso onde são definidas as personas, os seus objetivos com o uso do produto e em que condições vão utilizá-lo."
    },
    {
     "t": "p",
     "html": "Etapa 2 Especificação dos requisitos que deverão ser atendidos pelo sistema."
    },
    {
     "t": "p",
     "html": "Etapa 3 Criação da solução de design da interface."
    },
    {
     "t": "p",
     "html": "Etapa 4 Avaliação quanto à qualidade por meio de testes de usabilidade."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 3",
     "enunciado": "A técnica de modelagem design centrado no usuário possui quatro etapas principais. Indique qual das opções a seguir é uma dessas etapas.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Definição da arquitetura do sistema."
      },
      {
       "letra": "B",
       "html": "Especificação dos requisitos do sistema."
      },
      {
       "letra": "C",
       "html": "Coordenação do projeto de desenvolvimento."
      },
      {
       "letra": "D",
       "html": "Implementação do código do sistema."
      },
      {
       "letra": "E",
       "html": "Planejamento do lançamento do produto."
      }
     ],
     "correta": "B",
     "explicacao": "As etapas do design centrado no usuário incluem a especificação do contexto de uso, a especificação dos requisitos, a criação da solução de design da interface e a avaliação da qualidade por meio de testes de usabilidade. A especificação dos requisitos do sistema é uma dessas etapas, enquanto as outras opções não fazem parte desse processo específico."
    }
   ]
  },
  {
   "id": "tecnicas-para-analise-e-modelagem-de-tarefas",
   "modulo": "Módulo 2 · Concepção e modelagem de interface humano-computador",
   "titulo": "Técnicas para análise e modelagem de tarefas",
   "blocos": [
    {
     "t": "p",
     "html": "No campo de IHC, técnicas como análise hierárquica de tarefas (HTA), GOMS (goals, operators, methods and selection rules, em inglês) e ConcurTaskTrees (CTT) são essenciais para análise e modelagem de tarefas."
    },
    {
     "t": "p",
     "html": "A HTA decompõe objetivos complexos em subobjetivos e operações, facilitando a identificação de problemas e soluções. O GOMS descreve tarefas em termos de objetivos, operadores, métodos e regras de seleção, baseando-se no conhecimento do usuário sobre as ações. Já o CTT apoia a avaliação do design da interface, explicitando a hierarquia entre tarefas do usuário, sistema, interativas e abstratas, garantindo uma compreensão clara das relações e dependências entre elas."
    },
    {
     "t": "p",
     "html": "Assista a este vídeo e conheça algumas técnicas para análise e modelagem de tarefas, entre elas: análise hierárquica de tarefas, GOMS e CTT."
    },
    {
     "t": "p",
     "html": "Já citamos algumas técnicas para análise e modelagem de tarefas utilizadas em IHC, dentre elas a análise hierárquica de tarefas (HTA – hierarchical task analysis), o GOMS (goals, operators, methods and selection) e o ConcurTaskTrees (CTT)."
    },
    {
     "t": "p",
     "html": "Falaremos aqui um pouco mais sobre cada uma delas."
    },
    {
     "t": "h3",
     "html": "Análise hierárquica de tarefas"
    },
    {
     "t": "p",
     "html": "Foi desenvolvida para entender as competências e habilidades necessárias em tarefas complexas e não repetitivas. Ajuda a relacionar o que as pessoas fazem, por que fazem, e quais as consequências caso não o façam corretamente. Uma tarefa é qualquer parte do trabalho que precisa ser realizada."
    },
    {
     "t": "p",
     "html": "Em HTA, tarefa se aproxima do conceito de atividade."
    },
    {
     "t": "p",
     "html": "A definição das tarefas começa pelo estabelecimento dos objetivos das pessoas. Um objetivo é um estado final que se quer atingir."
    },
    {
     "t": "p",
     "html": "Vejamos o HTA em síntese!"
    },
    {
     "t": "p",
     "html": "A HTA examina os objetivos de alto nível e os decompõe em subobjetivos, buscando identificar quais subobjetivos são mais difíceis de atingir (ou que geram mais erros)."
    },
    {
     "t": "p",
     "html": "Os subobjetivos de um objetivo e as relações entre eles são estabelecidos em um plano."
    },
    {
     "t": "p",
     "html": "Um plano define os subobjetivos necessários para alcançar um outro objetivo maior."
    },
    {
     "t": "p",
     "html": "No plano, cada subobjetivo é alcançado por uma operação, que é a unidade fundamental em HTA."
    },
    {
     "t": "p",
     "html": "Uma operação é especificada pelas circunstâncias nas quais o objetivo é ativado (input ou entrada), pelas atividades ou ações (actions) que contribuem para atingi-lo e pelas condições que indicam o seu atingimento (feedback)."
    },
    {
     "t": "p",
     "html": "Uma ação pode ser entendida como uma instrução para fazer algo sob certas circunstâncias, o input como estados e o feedback como testes ou avaliação do estado final."
    },
    {
     "t": "p",
     "html": "Dessa maneira, a análise visa identificar principalmente como um sistema possibilita ou impede as pessoas de alcançarem seus objetivos. Essa análise permite ainda identificar problemas potenciais de cada ação, bem como elaborar recomendações para evitá-los."
    },
    {
     "t": "p",
     "html": "Em geral, a análise hierárquica de tarefas consiste nos seguintes passos:"
    },
    {
     "t": "p",
     "html": "1"
    },
    {
     "t": "h3",
     "html": "1º"
    },
    {
     "t": "p",
     "html": "Definir os objetivos."
    },
    {
     "t": "p",
     "html": "2"
    },
    {
     "t": "h3",
     "html": "2º"
    },
    {
     "t": "p",
     "html": "Obter consenso."
    },
    {
     "t": "p",
     "html": "3"
    },
    {
     "t": "h3",
     "html": "3º"
    },
    {
     "t": "p",
     "html": "Identificar as fontes de informação."
    },
    {
     "t": "p",
     "html": "4"
    },
    {
     "t": "h3",
     "html": "4º"
    },
    {
     "t": "p",
     "html": "Criar uma tabela ou diagrama de decomposição dos objetivos."
    },
    {
     "t": "p",
     "html": "5"
    },
    {
     "t": "h3",
     "html": "5º"
    },
    {
     "t": "p",
     "html": "Validar a decomposição com os envolvidos."
    },
    {
     "t": "p",
     "html": "6"
    },
    {
     "t": "h3",
     "html": "6º"
    },
    {
     "t": "p",
     "html": "Identificar as operações a serem realizadas."
    },
    {
     "t": "p",
     "html": "7"
    },
    {
     "t": "h3",
     "html": "7º"
    },
    {
     "t": "p",
     "html": "Testar o desempenho de uso do sistema."
    },
    {
     "t": "h3",
     "html": "GOMS (goals, operators, methods, and selection rules)"
    },
    {
     "t": "p",
     "html": "Esta técnica descreve uma tarefa e o conhecimento do usuário sobre como realizar essa tarefa em termos de objetivos (goals), operadores (operators), métodos (methods) e regras de seleção (selection rules)."
    },
    {
     "t": "p",
     "html": "Os objetivos são as ações que o usuário quer realizar. Os operadores permitem que essas ações aconteçam como seleção de menus e o clique de um botão, por exemplo."
    },
    {
     "t": "p",
     "html": "Os métodos são as sequências de subobjetivos e operadores que fazem com que o usuário atinja seus objetivos."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Quando há mais do que um método para atingir um mesmo objetivo, temos então as regras de seleção, que serão as tomadas de decisão dos usuários sobre qual método utilizar."
    },
    {
     "t": "p",
     "html": "O GOMS trabalha com o conhecimento que uma pessoa tem sobre os processos que executa. É mais utilizado quando os usuários executam tarefas sobre as quais já têm bastante conhecimento."
    },
    {
     "t": "h3",
     "html": "CTT (ConcurTaskTrees)"
    },
    {
     "t": "p",
     "html": "As árvores de tarefas concorrentes servem para apoiar a avaliação do design da interface."
    },
    {
     "t": "p",
     "html": "Vejamos com quais tarefas o CTT trabalha!"
    },
    {
     "t": "h3",
     "html": "Tarefas do usuário"
    },
    {
     "t": "h3",
     "html": "Tarefas do sistema"
    },
    {
     "t": "p",
     "html": "Realizadas fora do sistema."
    },
    {
     "t": "p",
     "html": "Sem interação com o usuário."
    },
    {
     "t": "h3",
     "html": "Tarefas interativas"
    },
    {
     "t": "h3",
     "html": "Tarefas abstratas"
    },
    {
     "t": "p",
     "html": "Com diálogos usuário-sistema."
    },
    {
     "t": "p",
     "html": "Composição de tarefas."
    },
    {
     "t": "p",
     "html": "A maior contribuição dessa técnica é explicitar a hierarquia entre as tarefas a serem executadas para atingimento dos objetivos dos usuários."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Para marcar a tarefa A como realizada, as tarefas B e C devem ter sido realizadas também. A vantagem dessa técnica é que nela há a possibilidade do registro explícito das relações entre as tarefas."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 4",
     "enunciado": "O estudo de técnicas para análise e modelagem de tarefas em IHC é essencial para compreender e otimizar a interação dos usuários com sistemas complexos. Entre as técnicas mais utilizadas, estão a análise hierárquica de tarefas (HTA), o GOMS e o ConcurTaskTrees (CTT). Qual das afirmações a seguir descreve corretamente um dos aspectos fundamentais da técnica GOMS?",
     "alternativas": [
      {
       "letra": "A",
       "html": "GOMS descreve tarefas e ações através de subobjetivos."
      },
      {
       "letra": "B",
       "html": "GOMS descreve tarefas usando objetivos e operadores."
      },
      {
       "letra": "C",
       "html": "GOMS usa diagramas para decompor objetivos de uso."
      },
      {
       "letra": "D",
       "html": "GOMS foca tarefas do sistema e interativas."
      },
      {
       "letra": "E",
       "html": "GOMS explicita a hierarquia das tarefas de uso."
      }
     ],
     "correta": "B",
     "explicacao": "A técnica GOMS é utilizada para descrever tarefas e o conhecimento do usuário sobre como realizá-las, focando os objetivos (goals) pretendidos pelo usuário; operadores (operators) que permitem essas ações; métodos (methods), ou seja, sequências de subobjetivos e operadores; e regras de seleção (selection rules) para decidir qual método utilizar quando há mais de um disponível. Esta técnica é recomendada quando os usuários já possuem um bom conhecimento sobre os processos que executam."
    }
   ]
  },
  {
   "id": "design",
   "modulo": "Módulo 3 · Processo de design de interface humano-computador",
   "titulo": "Design",
   "blocos": [
    {
     "t": "p",
     "html": "O design de interface humano-computador (IHC) inclui a criação de sistemas interativos que ajudem os usuários a alcançarem seus objetivos de maneira eficiente. Esse processo é iterativo, permitindo refinamentos constantes baseados na análise da situação atual, na concepção de intervenções e na avaliação de suas melhorias."
    },
    {
     "t": "p",
     "html": "É preciso envolver os usuários desde o início para entender suas necessidades e desenvolver soluções eficazes. Diferentes modelos de design, como o ciclo de vida simplificado e o design contextual, guiam essas atividades para garantir uma experiência de usuário satisfatória."
    },
    {
     "t": "p",
     "html": "Neste vídeo serão apresentados o conceito de design de interface e os processos de design de interface humano-computador."
    },
    {
     "t": "p",
     "html": "Um sistema interativo tem o propósito de apoiar os usuários a alcançarem seus objetivos. Para isso, são desenvolvidos projetos de interface."
    },
    {
     "t": "p",
     "html": "Agora entenderemos quais são os processos que podem ser utilizados para o desenvolvimento desses projetos, mas antes aprenderemos um pouco mais sobre design de interface."
    },
    {
     "t": "p",
     "html": "Toda vez que inserimos um novo artefato em um contexto, estamos fazendo uma intervenção nesse contexto. Isso pode ter influências positivas ou negativas."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Sair de um apartamento alugado para um próprio tem muitos aspectos positivos − mais conforto, satisfação e facilidades −, mas também tem outras interferências não tão satisfatórias, como custos de impostos e taxas de condomínio, seguros, entre outros. Portanto, para qualquer interferência que venhamos a fazer, devemos analisar prós e contras. Assim é também o processo de design."
    },
    {
     "t": "p",
     "html": "Quando analisamos um cenário, podemos encontrar problemas, características desagradáveis ou algo que podemos melhorar."
    },
    {
     "t": "p",
     "html": "Confira a seguir os pontos de atuação da atividade de design!"
    },
    {
     "t": "h3",
     "html": "Análise"
    },
    {
     "t": "h3",
     "html": "Síntese"
    },
    {
     "t": "p",
     "html": "Na análise, de forma abrangente, da situação atual."
    },
    {
     "t": "p",
     "html": "Na síntese de uma intervenção para melhoria."
    },
    {
     "t": "h3",
     "html": "Avaliação"
    },
    {
     "t": "p",
     "html": "Na avaliação da nova situação para identificar as melhorias com a intervenção."
    },
    {
     "t": "p",
     "html": "A análise da situação atual depende de diversos fatores, por exemplo, o domínio, os objetivos dos usuários, o tempo, os recursos, entre outros. Ela aponta as necessidades e as oportunidades de melhoria para as quais será projetada uma intervenção."
    },
    {
     "t": "p",
     "html": "A diferença entre a situação atual e a situação desejada é a motivação principal para projetarmos uma intervenção. Por fim, esta deve ser analisada para verificar se surtiu os efeitos esperados."
    },
    {
     "t": "h3",
     "html": "Os processos de design"
    },
    {
     "t": "p",
     "html": "Cada processo de design tem atividades diferentes, mas, em geral, todos definem: como executar cada atividade; a sequência em que elas devem ser executadas; quais podem se repetir, e por quais motivos; e os artefatos usados e produzidos em cada uma delas."
    },
    {
     "t": "p",
     "html": "Segundo Barbosa et al. (2010), uma característica básica dos processos de design de IHC é a execução das atividades de forma iterativa, permitindo refinamentos sucessivos da situação atual e da proposta de intervenção. Dessa forma, o designer pode aprender mais sobre o problema a ser resolvido e sobre a solução que irá definir."
    },
    {
     "t": "p",
     "html": "Os processos de design de IHC começam analisando a situação atual. Quando se tem conhecimento suficiente sobre isso, ele vai para a fase seguinte, concebendo, modelando e construindo a intervenção. Enquanto projeta uma intervenção, pode precisar revisitar a situação atual. Assim, ele volta à atividade anterior para ampliar, refinar ou reformular sua interpretação, numa nova iteração."
    },
    {
     "t": "p",
     "html": "Tendo uma proposta de intervenção em mãos, o designer passa para o processo de avaliá-la. Durante essa avaliação, ele pode perceber que ainda precisa rever sua análise ou sua proposta de intervenção. Esse processo iterativo se repete quantas vezes forem necessárias, até o designer obter uma intervenção satisfatória."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "É muito importante envolver os usuários durante todas essas atividades para que participem das decisões. Quanto mais cedo os usuários forem envolvidos no processo de design, mais cedo será possível aprender sobre suas necessidades e, assim, gerar a solução, bem como identificar e corrigir problemas."
    },
    {
     "t": "p",
     "html": "Os processos de design de IHC propostos na literatura são: modelo de ciclo de vida simplificado, ciclo de vida estrela, engenharia de usabilidade de Nielsen, engenharia de usabilidade de Mayhew, design contextual, design baseado em cenários, design dirigido por objetivos, design centrado na comunicação."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 1",
     "enunciado": "Qual é uma característica básica dos processos de design de IHC (interação humano-computador) segundo Barbosa et al. (2010)?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Execução das atividades de forma linear, sem repetições."
      },
      {
       "letra": "B",
       "html": "Execução das atividades de forma iterativa, permitindo refinamentos sucessivos.."
      },
      {
       "letra": "C",
       "html": "Exclusão dos usuários durante a fase de avaliação, evitando contraditórios desnecessários."
      },
      {
       "letra": "D",
       "html": "Foco exclusivo na análise da situação atual, sem considerar a intervenção."
      },
      {
       "letra": "E",
       "html": "Execução das atividades a partir de um plano fixo sem modificações."
      }
     ],
     "correta": "B",
     "explicacao": "Uma característica básica dos processos de design de IHC, segundo Barbosa et al. (2010), é a execução das atividades de forma iterativa, permitindo refinamentos sucessivos da situação atual e da proposta de intervenção. Esse processo iterativo é fundamental para o designer aprender mais sobre o problema e a solução, garantindo que a intervenção atenda às necessidades dos usuários. Incluir os usuários em todas as etapas do processo é essencial para compreender suas necessidades e gerar soluções eficazes."
    }
   ]
  },
  {
   "id": "modelos-de-ciclo-de-vida",
   "modulo": "Módulo 3 · Processo de design de interface humano-computador",
   "titulo": "Modelos de ciclo de vida",
   "blocos": [
    {
     "t": "p",
     "html": "O modelo de ciclo de vida simplificado, proposto por Preece, Sharp e Rogers (2013), e o ciclo de vida estrela, de Hix e Hartson, são abordagens essenciais no design centrado no usuário."
    },
    {
     "t": "p",
     "html": "O ciclo simplificado foca a iteração constante entre design e avaliação, criando versões interativas que simulam a interface. Já o ciclo estrela organiza o processo em seis atividades interligadas pela avaliação contínua, permitindo ao designer começar por qualquer atividade e garantindo que a solução final atenda às necessidades dos usuários."
    },
    {
     "t": "p",
     "html": "Neste vídeo será apresentado o conceito do modelo do ciclo de vida e o ciclo de vida estrela."
    },
    {
     "t": "h3",
     "html": "Ciclo de vida simplificado"
    },
    {
     "t": "p",
     "html": "Preece, Sharp e Rogers (2002, 2007) organizaram um processo simples, que mostra a importância do design centrado no usuário. Nesse modelo, durante o (re)design da interação e da interface, o designer explora diferentes ideias para elaborar uma solução para as necessidades e os requisitos definidos na atividade de análise."
    },
    {
     "t": "p",
     "html": "O resultado dessa atividade de design pode ser registrado em descrições textuais da interação (cenários), esboços de interface (desenhos de tela) ou em qualquer modelo ou representação da interface e da interação usuário-sistema. O designer constrói versões interativas das propostas de solução que simulem o funcionamento da interface. A iteração entre as atividades ocorre quantas vezes for necessária, limitada apenas pelo orçamento, tempo e recursos disponíveis."
    },
    {
     "t": "p",
     "html": "Idealmente, o processo de design é concluído com uma avaliação de que a solução de IHC atende às necessidades e aos requisitos identificados. O produto é uma especificação da interação e da interface. Veja na imagem a seguir um fluxo do funcionamento desse processo."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p30_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Modelo simples de processo de design de IHC."
    },
    {
     "t": "h3",
     "html": "Ciclo de vida estrela"
    },
    {
     "t": "p",
     "html": "É um processo composto por seis atividades, segundo Hix e Hartson (1993):"
    },
    {
     "t": "p",
     "html": "Análise de tarefas, usuários e funções: fazemos o levantamento das necessidades dos usuários."
    },
    {
     "t": "p",
     "html": "Especificação de requisitos: entendemos os problemas que precisamos resolver."
    },
    {
     "t": "p",
     "html": "Projeto conceitual e especificação do design: concebemos a solução."
    },
    {
     "t": "p",
     "html": "Prototipação: elaboramos as versões de interações possíveis."
    },
    {
     "t": "p",
     "html": "Implementação: desenvolvemos a solução escolhida."
    },
    {
     "t": "p",
     "html": "Avaliação: verificamos se os dados coletados na atividade de análise e os requisitos especificados estão de acordo com as necessidades dos usuários e se não existem erros de usabilidade no sistema."
    },
    {
     "t": "p",
     "html": "Nesse tipo de processo, o designer pode iniciar o trabalho pela atividade que preferir, dependendo da necessidade do projeto. A única exigência é que, após concluir cada uma delas, ele deve avaliar os resultados obtidos para verificar se está no caminho correto."
    },
    {
     "t": "p",
     "html": "Como mostra a imagem a seguir, todas as atividades estão interligadas pela atividade de avaliação, ou seja, o que quer que se faça, ao concluir uma atividade e antes de iniciar outra, sempre é necessária uma avaliação."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p31_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Ciclo de vida em estrela."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 2",
     "enunciado": "Nielsen (1993) propôs um conjunto de atividades para o ciclo de vida de produtos. Qual atividade que faz parte desse conjunto?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Realizar um estudo de viabilidade."
      },
      {
       "letra": "B",
       "html": "Realizar uma análise competitiva."
      },
      {
       "letra": "C",
       "html": "Definir as metas de usabilidade."
      },
      {
       "letra": "D",
       "html": "Adotar o design participativo."
      },
      {
       "letra": "E",
       "html": "Fazer protótipos interativos."
      }
     ],
     "correta": "C",
     "explicacao": "As atividades propostas por Nielsen (1993) para o ciclo de vida de produtos incluem definir as metas de usabilidade, essenciais para garantir que o produto final atenda às necessidades dos usuários. As outras opções, como realizar estudos de viabilidade e análises competitivas, embora importantes, não são especificadas como atividades principais no ciclo de vida de produtos segundo o autor."
    }
   ]
  },
  {
   "id": "engenharia-de-usabilidade",
   "modulo": "Módulo 3 · Processo de design de interface humano-computador",
   "titulo": "Engenharia de usabilidade",
   "blocos": [
    {
     "t": "p",
     "html": "A engenharia de usabilidade de Nielsen (1993) inclui um conjunto abrangente de atividades ao longo do ciclo de vida do produto, desde a compreensão das necessidades dos usuários até a produção de protótipos e avaliação iterativa."
    },
    {
     "t": "p",
     "html": "Já a engenharia de usabilidade de Mayhew (1999) organiza atividades em três fases principais: análise de requisitos, design e desenvolvimento, e instalação."
    },
    {
     "t": "p",
     "html": "Ambas as abordagens visam garantir que o produto final seja usável e atenda às necessidades dos usuários, embora com estruturas de processo distintas."
    },
    {
     "t": "p",
     "html": "Neste vídeo serão apresentados dois tipos de engenharia de usabilidade: a de Nielsen e a de Mayhey."
    },
    {
     "t": "h3",
     "html": "Engenharia de usabilidade de Nielsen"
    },
    {
     "t": "p",
     "html": "Segundo Nielsen (1993), é um conjunto de atividades que ocorrem durante todo o ciclo de vida do produto. Vejamos o conjunto de atividades proposto nesse processo!"
    },
    {
     "t": "p",
     "html": "Conhecer seu usuário Compreender suas necessidades e suas tarefas, assim como entender porque cada uma existe e se de fato fazem sentido."
    },
    {
     "t": "p",
     "html": "Realizar uma análise competitiva Examinar produtos prontos com funcionalidades semelhantes ou complementares à intenção. Além da comparação, identifica o que funciona e o que não funciona no ambiente."
    },
    {
     "t": "p",
     "html": "Definir as metas de usabilidade Definir e avaliar os fatores de qualidade de uso priorizados no projeto, além de estabelecer a faixa de valor aceitável para cada um."
    },
    {
     "t": "p",
     "html": "Fazer designs paralelos Elaborar diferentes alternativas de design para o projeto. Ao final dessa etapa, as soluções alternativas são analisadas e um design consolidado é elaborado."
    },
    {
     "t": "p",
     "html": "Adotar o design participativo Fazer discussões com os usuários envolvidos. Nessa fase está previsto que a equipe de design terá acesso permanente a um conjunto de usuários representativos."
    },
    {
     "t": "p",
     "html": "Fazer o design coordenado da interface Produzir os elementos de interface propriamente ditos, mas também toda a documentação, o sistema de ajuda e os tutoriais produzidos sobre o sistema."
    },
    {
     "t": "p",
     "html": "Aplicar diretrizes e análise heurística Seguir as diretrizes para o design das interfaces e, a cada interface projetada, fazer uma avaliação heurística para verificar se as diretrizes estão sendo seguidas."
    },
    {
     "t": "p",
     "html": "Fazer protótipos Produzir protótipos dos sistemas finais antes de iniciar a implementação da interface com o usuário, para que sejam avaliados com usuários e modificados caso haja problemas."
    },
    {
     "t": "p",
     "html": "Realizar testes empíricos Prioritariamente, observar os usuários ao utilizarem os protótipos para realizar certas tarefas."
    },
    {
     "t": "p",
     "html": "Praticar o design iterativo Corrigir os problemas e repetir o processo a cada iteração de design e avaliação, até o alcance das metas."
    },
    {
     "t": "h3",
     "html": "Engenharia de usabilidade de Mayhew"
    },
    {
     "t": "p",
     "html": "Outro ciclo de vida para a engenharia de usabilidade foi proposto por Deborah Mayhew (1999). Esse ciclo reúne e organiza diferentes atividades em IHC."
    },
    {
     "t": "p",
     "html": "Análise de requisitos São definidas as metas de usabilidade dos usuários."
    },
    {
     "t": "p",
     "html": "Design, avaliação e desenvolvimento É concebida a solução de IHC que atenda às metas de usabilidade estabelecidas na fase anterior."
    },
    {
     "t": "p",
     "html": "Instalação São coletadas opiniões dos usuários depois de algum tempo de uso. A intenção é melhorar o sistema em versões futuras."
    },
    {
     "t": "p",
     "html": "Veja como fica o esquema do ciclo de vida para a engenharia de usabilidade."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p34_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Ciclo de vida para a engenharia de usabilidade."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 3",
     "enunciado": "Quais são as principais diferenças entre os ciclos de vida de engenharia de usabilidade propostos por Nielsen (1993) e Mayhew (1999)?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Nielsen foca apenas a análise inicial de necessidades e a produção de protótipos, enquanto Mayhew se concentra na coleta de opiniões dos usuários após a implementação."
      },
      {
       "letra": "B",
       "html": "Nielsen propõe atividades contínuas durante todo o ciclo de vida do produto, enquanto Mayhew organiza atividades em fases distintas."
      },
      {
       "letra": "C",
       "html": "Nielsen se preocupa apenas com a produção de elementos de interface e documentação, enquanto Mayhew enfatiza a avaliação heurística e a correção de problemas."
      },
      {
       "letra": "D",
       "html": "Mayhew propõe a produção de protótipos antes da implementação, enquanto Nielsen se concentra em discutir com usuários e avaliar fatores de qualidade de uso."
      },
      {
       "letra": "E",
       "html": "Nielsen e Mayhew têm abordagens idênticas, ambas focando exclusivamente a análise de requisitos e a coleta de opiniões após a instalação."
      }
     ],
     "correta": "B",
     "explicacao": "Nielsen propõe atividades que ocorrem durante todo o ciclo de vida do produto, enquanto Mayhew organiza as atividades em fases distintas e estruturadas, coletando opiniões dos usuários após algum tempo de uso para melhorar versões futuras do sistema."
    }
   ]
  },
  {
   "id": "tipos-de-design",
   "modulo": "Módulo 3 · Processo de design de interface humano-computador",
   "titulo": "Tipos de design",
   "blocos": [
    {
     "t": "p",
     "html": "Cada um dos processos de design de IHC (como design contextual, design baseado em cenários, design dirigido por objetivos e design centrado na comunicação) aborda a criação de interfaces de maneira única."
    },
    {
     "t": "p",
     "html": "O design contextual foca a compreensão do contexto de uso, enquanto o design baseado em cenários utiliza narrativas para explorar soluções."
    },
    {
     "t": "p",
     "html": "O design dirigido por objetivos incentiva a criatividade tecnológica, e o design centrado na comunicação se baseia na engenharia semiótica para facilitar a interação entre usuário e sistema."
    },
    {
     "t": "p",
     "html": "Todos visam criar soluções eficazes e centradas no usuário."
    },
    {
     "t": "p",
     "html": "Neste vídeo serão apresentados os diferentes tipos de design."
    },
    {
     "t": "h3",
     "html": "Design contextual"
    },
    {
     "t": "p",
     "html": "O objetivo desse processo é compreender as necessidades dos usuários por meio de uma investigação detalhada do contexto de uso. Isso é fundamental para o designer elaborar uma solução adequada."
    },
    {
     "t": "p",
     "html": "Veja a seguir as principais atividades do design contextual."
    },
    {
     "t": "p",
     "html": "Investigação contextual Busca-se conhecer os usuários e sua forma de trabalho."
    },
    {
     "t": "p",
     "html": "Modelagem do trabalho É registrado e compartilhado com a equipe o que se aprendeu na investigação contextual."
    },
    {
     "t": "p",
     "html": "Consolidação São organizados os perfis, o reprojeto do trabalho caso necessário, o projeto do ambiente do usuário onde se tem as informações de contexto, a prototipação e o teste com usuários."
    },
    {
     "t": "h3",
     "html": "Design baseado em cenários"
    },
    {
     "t": "p",
     "html": "Este processo utiliza diferentes tipos de cenários durante todas as atividades envolvidas na criação da solução."
    },
    {
     "t": "p",
     "html": "Um cenário, como já vimos anteriormente, é uma história sobre pessoas executando uma atividade. Ao escrever, ler e revisar cenários, a equipe de design e os usuários têm a oportunidade de discutir e analisar como as atividades dos usuários são afetadas pelo sistema que será desenvolvido. Assim, podemos dizer que os cenários são uma ferramenta útil e barata para gerar e avaliar diversas ideias durante as atividades de design."
    },
    {
     "t": "p",
     "html": "Nesse tipo de processo de desenvolvimento de um projeto de IHC, a equipe de design explora ideias para a solução elaborando três tipos de cenários:"
    },
    {
     "t": "h3",
     "html": "De atividade"
    },
    {
     "t": "h3",
     "html": "De informação"
    },
    {
     "t": "h3",
     "html": "De interação"
    },
    {
     "t": "p",
     "html": "Um cenário de atividade é uma narrativa sobre as tarefas típicas e críticas que os usuários vão executar com ajuda do sistema."
    },
    {
     "t": "p",
     "html": "Um cenário de informação é uma elaboração de um cenário de atividade que descreve as informações fornecidas pelo sistema ao usuário durante a interação."
    },
    {
     "t": "p",
     "html": "Um cenário de interação especifica em detalhes as ações do usuário e as respectivas respostas (feedback) do sistema necessárias para executar as tarefas apoiadas pelo sistema."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-02/fig-p36_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Atividades do design baseado em cenários."
    },
    {
     "t": "h3",
     "html": "Design dirigido por objetivos"
    },
    {
     "t": "p",
     "html": "É um processo que incentiva o designer a explorar as tecnologias para oferecer aos usuários soluções mais criativas, inovadoras e eficientes a fim de alcançarem seus objetivos."
    },
    {
     "t": "p",
     "html": "É dividido em seis fases, que veremos com detalhes a seguir."
    },
    {
     "t": "p",
     "html": "Pesquisa O designer, em geral, está interessado em conhecer o usuário, o domínio do sistema e o contexto de uso."
    },
    {
     "t": "p",
     "html": "Modelagem O designer organiza e registra o conhecimento adquirido na fase de pesquisa mediante a elaboração de modelos do usuário, domínio e contexto de uso."
    },
    {
     "t": "p",
     "html": "Definição de requisitos O designer interpreta as informações coletadas e estruturadas nos modelos para definir os requisitos do usuário, do negócio e técnicos."
    },
    {
     "t": "p",
     "html": "Projeto conceitual O designer concebe uma solução de interação e um esboço de interface pouco detalhado; sua preocupação está na concepção da estrutura e no comportamento da interface."
    },
    {
     "t": "p",
     "html": "Refinamento O foco é detalhar a solução de interface, definindo todas as características dos elementos dela, tais como tamanho, cores e ícones."
    },
    {
     "t": "p",
     "html": "Coerência O designer busca manter a coerência da solução proposta enquanto acomoda as limitações técnicas imprevistas."
    },
    {
     "t": "h3",
     "html": "Design centrado na comunicação"
    },
    {
     "t": "p",
     "html": "Segundo Barbosa et al. (2010), é baseado na engenharia semiótica. Entende a interação humano-computador como um processo de comunicação entre o usuário e o designer do sistema, através da sua interface."
    },
    {
     "t": "p",
     "html": "Quando o usuário tem acesso a essa metacomunicação, acredita-se que ele tenha melhores condições de aprender e usar o sistema de forma produtiva, eficiente e criativa."
    },
    {
     "t": "p",
     "html": "Seu principal objetivo é elaborar uma solução de IHC que transmita a metacomunicação do designer para se construir um sistema com alta comunicabilidade. Para isso, o designer é orientado a se posicionar como um dos interlocutores das conversas que ocorrem durante a interação."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 4",
     "enunciado": "Quais são os principais tipos de design em projetos de interface humano-computador (IHC) e suas características distintivas?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Design contextual foca o contexto de uso dos usuários; design baseado em cenários usa narrativas; design dirigido por objetivos cria soluções criativas; design centrado na comunicação foca a metacomunicação."
      },
      {
       "letra": "B",
       "html": "Design contextual foca a tecnologia usada; design baseado em cenários usa histórias; design dirigido por objetivos explora feedback; design centrado na comunicação usa gráficos e animações."
      },
      {
       "letra": "C",
       "html": "Design contextual foca a usabilidade; design baseado em cenários usa interações; design dirigido por objetivos melhora eficiência; design centrado na comunicação foca a estética."
      },
      {
       "letra": "D",
       "html": "Design contextual usa protótipos; design baseado em cenários foca os detalhes técnicos; design dirigido por objetivos analisa dados de uso; design centrado na comunicação foca as cores."
      },
      {
       "letra": "E",
       "html": "Design contextual foca a eficiência; design baseado em cenários usa feedback; design dirigido por objetivos prioriza estética; design centrado na comunicação melhora desempenho."
      }
     ],
     "correta": "A",
     "explicacao": "A alternativa descreve corretamente os diferentes tipos de design em projetos de interface humanocomputador (IHC) e suas características distintivas. Cada tipo de design tem um enfoque específico que contribui para a criação de uma interface eficaz e centrada no usuário."
    }
   ]
  },
  {
   "id": "principios-e-diretrizes-de-design-ihc-parte-i",
   "modulo": "Módulo 4 · Princípios e diretrizes",
   "titulo": "Princípios e diretrizes de design IHC: parte I",
   "blocos": [
    {
     "t": "p",
     "html": "Os princípios e diretrizes de design de interface humano-computador, como os propostos por Norman (1998), Nielsen (1993) e Shneiderman (1998), são fundamentais para criar sistemas eficazes e centrados no usuário."
    },
    {
     "t": "p",
     "html": "Diretrizes como correspondência com as expectativas dos usuários e simplicidade nas estruturas das tarefas garantem que as interfaces sejam intuitivas e fáceis de usar. Essas diretrizes ajudam a alinhar as ações do usuário com os resultados esperados, utilizando linguagem familiar e metáforas, além de simplificar e automatizar tarefas para promover uma experiência eficiente e satisfatória."
    },
    {
     "t": "p",
     "html": "Confira neste vídeo os princípios e diretrizes de design de interface humano-computador, com ênfase nas seguintes diretrizes: correspondência com as expectativas dos usuários e simplicidade nas estruturas das tarefas."
    },
    {
     "t": "p",
     "html": "Existem diversos princípios, diretrizes e heurísticas na área de IHC. Os mais conhecidos são os de Norman (1988) e de Nielsen (1993) e as regras de ouro de Shneiderman (1998). A existência deles não substitui os processos de análise, design e avaliação. De toda forma, esses princípios e diretrizes podem ser usados como apoio aos processos de design."
    },
    {
     "t": "p",
     "html": "Algumas das diretrizes são desenvolvidas especificamente para determinados ambientes ou dispositivos. Alguns servem muitas vezes para definir padrões ou assegurar um determinado comportamento, mesmo sendo genéricas e não contextualizadas. Cabe ao designer considerar se e quais diretrizes são adequadas à sua situação de design, e como elas devem se manifestar na solução."
    },
    {
     "t": "p",
     "html": "Os princípios e as diretrizes mais utilizados falam dos seguintes temas:"
    },
    {
     "t": "p",
     "html": "Correspondência com as expectativas dos usuários."
    },
    {
     "t": "p",
     "html": "Simplicidade nas estruturas das tarefas."
    },
    {
     "t": "p",
     "html": "Equilíbrio entre controle e liberdade do usuário."
    },
    {
     "t": "p",
     "html": "Consistência e padronização."
    },
    {
     "t": "p",
     "html": "Promoção da eficiência do usuário."
    },
    {
     "t": "p",
     "html": "Antecipação das necessidades do usuário."
    },
    {
     "t": "p",
     "html": "Visibilidade e reconhecimento."
    },
    {
     "t": "p",
     "html": "Conteúdo relevante e expressão adequada."
    },
    {
     "t": "p",
     "html": "Projeto para erros."
    },
    {
     "t": "p",
     "html": "Sendo assim, abordaremos em seguida alguns dos principais pontos de extrema importância no tocante à qualidade de interface."
    },
    {
     "t": "h3",
     "html": "Correspondência com as expectativas dos usuários"
    },
    {
     "t": "p",
     "html": "Esta diretriz trata de verificar se os usuários conseguem estabelecer relações principalmente entre ações e seus efeitos no sistema. Por exemplo, ao projetar um sistema de comércio eletrônico, devemos examinar como as pessoas fazem suas compras em lojas físicas. Precisamos fazer com o que o sistema permita ao usuário executar todas as ações que executa na loja."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Em uma loja física, não nos identificamos ao entrar na loja e olhar os produtos, somente fazemos isso quando decidimos comprar e precisamos pagar. Então, um sistema que implementa um processo de comprar não deveria exigir que o usuário se identificasse para entrar."
    },
    {
     "t": "p",
     "html": "O designer também deve projetar a interface utilizando o idioma do usuário, com palavras, expressões e conceitos que lhe são familiares. Também é recomendado o uso de metáforas, que criam imagens na mente."
    },
    {
     "t": "h3",
     "html": "Simplicidade nas estruturas das tarefas"
    },
    {
     "t": "p",
     "html": "Outra recomendação muito interessante é simplificar a estrutura das tarefas."
    },
    {
     "t": "p",
     "html": "Para isso, os designers devem seguir quatro abordagens:"
    },
    {
     "t": "p",
     "html": "Abordagem 1 Manter a tarefa, mas fornecendo diversas formas de apoio para que os usuários consigam aprender e realizá-la."
    },
    {
     "t": "p",
     "html": "Abordagem 2 Usar tecnologia para tornar visível o que seria invisível, melhorando o feedback e a capacidade de o usuário se manter no controle da tarefa."
    },
    {
     "t": "p",
     "html": "Abordagem 3 Automatizar a tarefa ou parte dela, mantendo-a igual."
    },
    {
     "t": "p",
     "html": "Abordagem 4 Modificar a natureza da tarefa."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 1",
     "enunciado": "Quais são os princípios e diretrizes de design de interface humano-computador (IHC) destacados e suas características principais?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Correspondência com as expectativas dos usuários inclui usar termos técnicos, e simplicidade nas tarefas exige automatização completa."
      },
      {
       "letra": "B",
       "html": "Correspondência com as expectativas dos usuários requer ações e efeitos previsíveis, e simplicidade nas tarefas implica manter tarefas e fornecer suporte."
      },
      {
       "letra": "C",
       "html": "Correspondência com as expectativas dos usuários foca a inovação constante, e simplicidade nas tarefas implica alterar completamente as tarefas."
      },
      {
       "letra": "D",
       "html": "Correspondência com as expectativas dos usuários ignora metáforas, e simplicidade nas tarefas implica deixar as tarefas visíveis."
      },
      {
       "letra": "E",
       "html": "Correspondência com as expectativas dos usuários requer controle absoluto, e simplicidade nas tarefas implica eliminar tarefas."
      }
     ],
     "correta": "B",
     "explicacao": "O princípio de correspondência com as expectativas dos usuários requer que as ações no sistema correspondam ao esperado pelo usuário, utilizando uma linguagem e metáforas familiares. E a simplicidade nas estruturas das tarefas implica manter as tarefas e fornecer formas de apoio para a sua realização, usar tecnologia para melhorar o feedback, automatizar tarefas quando possível e modificar a natureza das tarefas quando necessário."
    }
   ]
  },
  {
   "id": "principios-e-diretrizes-de-design-ihc-parte-ii",
   "modulo": "Módulo 4 · Princípios e diretrizes",
   "titulo": "Princípios e diretrizes de design IHC: parte II",
   "blocos": [
    {
     "t": "p",
     "html": "Os princípios e diretrizes de design de interface humano-computador (como o equilíbrio entre controle e liberdade do usuário, promoção da eficiência, antecipação das necessidades, visibilidade e reconhecimento, e conteúdo relevante e expressão adequada) são essenciais para a criação de interfaces intuitivas e eficazes."
    },
    {
     "t": "p",
     "html": "Eles ajudam a garantir que as interfaces sejam fáceis de usar, atendam às expectativas dos usuários, promovam a eficiência e ofereçam uma experiência agradável e produtiva, adaptando-se às necessidades e habilidades dos usuários de forma eficiente e elegante."
    },
    {
     "t": "p",
     "html": "Assista a este vídeo e saiba mais sobre os seguintes princípios e diretrizes de design de interface humanocomputador: equilíbrio entre controle e liberdade do usuário, promoção da eficiência do usuário, antecipação das necessidades do usuário, visibilidade, reconhecimento, conteúdo relevante e expressão adequada."
    },
    {
     "t": "h3",
     "html": "Equilíbrio entre controle e liberdade do usuário"
    },
    {
     "t": "p",
     "html": "O usuário deve estar no controle. Para isso, é necessário tentar reduzir o número de opções ou decisões que ele precisa tomar a cada instante."
    },
    {
     "t": "p",
     "html": "Os usuários não devem ficar presos em um caminho de interação único para realizar uma atividade. Sempre deve ser fornecido a eles um caminho alternativo."
    },
    {
     "t": "p",
     "html": "Mas é importante ressaltar que o usuário pode ter mais ou menos liberdade de acordo com seu perfil. Usuários sem muita experiência podem precisar de mais assistência e menos alternativas, enquanto os mais experientes podem ter mais alternativas."
    },
    {
     "t": "p",
     "html": "Shneiderman (1998) recomenda permitir que o usuário tenha controle total da interação. Também é importante que eles possam cancelar ou desfazer suas ações, pois isso reduz o medo de errar e evita a necessidade de apresentar diversos diálogos pedindo confirmação das ações dos usuários."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Usar diálogos de confirmação em excesso e de forma indiscriminada não apenas aumenta o tempo de realização das tarefas, mas também pode tornar a comunicação ineficiente, pois muitos usuários acabam prosseguindo a interação sem mesmo ler o conteúdo desses diálogos."
    },
    {
     "t": "p",
     "html": "Para aumentar o controle do usuário, o sistema também deve permitir que trabalhem de modo flexível, podendo o usuário configurar o sistema."
    },
    {
     "t": "h3",
     "html": "Promoção da eficiência do usuário"
    },
    {
     "t": "p",
     "html": "Uma diretriz importante e bastante recomendada é considerar a eficiência do usuário antes da eficiência do sistema."
    },
    {
     "t": "p",
     "html": "Nessa diretriz, recomenda-se manter o usuário ocupado, porque sempre há perda de produtividade quando ele precisa esperar."
    },
    {
     "t": "p",
     "html": "Sendo assim, é primordial que o projeto de software entenda que o sistema deve ser sensível às ações do usuário e deve interrompê-lo o mínimo possível. Um bom exemplo disso é que precisamos prever mecanismos para que o usuário nunca perca seu trabalho em caso de erro, seja este por uma falha na transmissão de rede, por um problema no fornecimento de energia para o computador ou por qualquer outra razão."
    },
    {
     "t": "p",
     "html": "Devemos ter também mecanismos que permitam ao sistema “lembrar-se” de todas as ações do usuário antes do problema ocorrer. O sistema deve ser capaz de saber: se esse é o primeiro acesso; onde o usuário está no sistema; para onde ele está indo; o que o usuário tem feito durante a sessão de uso atual; onde ele estava quando deixou o sistema na última sessão; e outras informações semelhantes que permitam diminuir o trabalho do usuário e melhorar sua experiência de uso do sistema."
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "A ideia principal é fornecer atalhos e aceleradores. Teclas de atalho e comandos ocultos são úteis a usuários experientes e não prejudicam a interação dos usuários novatos."
    },
    {
     "t": "h3",
     "html": "Antecipação das necessidades do usuário"
    },
    {
     "t": "p",
     "html": "A intenção desta diretriz é fazer com que o designer pense em como prever o que os usuários querem e precisam, em vez de esperar que estes busquem ou coletem informações."
    },
    {
     "t": "p",
     "html": "Para isso, o sistema deve fornecer ao usuário todas as informações e ferramentas necessárias para cada passo do processo."
    },
    {
     "t": "p",
     "html": "O software deve, portanto, tomar iniciativa e fornecer informações adicionais úteis — que tiverem relação com a pergunta —, em vez de apenas responder precisamente a uma pergunta do usuário."
    },
    {
     "t": "p",
     "html": "Além disso, o software deve ser observador e se lembrar de quais ações o usuário realiza em sequência, para tentar antever o próximo passo a cada momento."
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "A antecipação das necessidades do usuário também trata, por exemplo, do preenchimento de campos automaticamente. É uma boa prática de design para campos que tenham valores default (padrão) que estes já venham preenchidos."
    },
    {
     "t": "h3",
     "html": "Visibilidade e reconhecimento"
    },
    {
     "t": "p",
     "html": "Nesta diretriz, são tratadas as ações que devem estar explícitas para o usuário. Antes de executar uma ação, é necessário tornar visível para os usuários o que é possível realizar e como as ações devem ser feitas."
    },
    {
     "t": "p",
     "html": "Nesse sentido, a interface não deve oferecer opções que não estejam disponíveis ou não façam sentido em um determinado momento da interação."
    },
    {
     "t": "p",
     "html": "Outro ponto importante é que, depois de uma ação realizada, o sistema deve mostrar ao usuário o novo estado, reconhecendo que a ação foi realizada e que a situação mudou."
    },
    {
     "t": "p",
     "html": "O sistema não deve exigir que o usuário memorize muitas informações ou comandos durante a interação, devido à limitação humana do processamento de informação na memória de curto prazo."
    },
    {
     "t": "h3",
     "html": "Recomendação"
    },
    {
     "t": "p",
     "html": "Muitas vezes, o usuário pode não perceber a resposta do sistema, tamanha sua sutileza. Recomenda-se que comandos mais incisivos sejam aplicados. É necessário, ainda, que o sistema mantenha claro para o usuário o caminho que ele percorreu. Mapas mentais de caminhos não devem ser de responsabilidade do usuário."
    },
    {
     "t": "h3",
     "html": "Conteúdo relevante e expressão adequada"
    },
    {
     "t": "p",
     "html": "Esta diretriz segue a ideia de que “menos é mais”. Isso está fortemente relacionado à simplicidade da interface."
    },
    {
     "t": "p",
     "html": "A máxima da relação ou relevância afirma que tudo o que for dito deve ter relação clara com os tópicos da conversa."
    },
    {
     "t": "p",
     "html": "A intenção é evitar a prolixidade e ambiguidade, buscar a concisão e ordenar adequadamente a conversa. Por isso, todos os diálogos devem ter somente as informações necessárias."
    },
    {
     "t": "h3",
     "html": "Recomendação"
    },
    {
     "t": "p",
     "html": "As mensagens de instrução devem ser concisas e informativas, assim como os rótulos e menus devem ser claros e livres de ambiguidade. Além do conteúdo, o designer deve se certificar de que o texto também seja legível."
    },
    {
     "t": "p",
     "html": "Os designers gráficos são os principais responsáveis pela identidade visual do sistema, incluindo o layout — que define a disposição espacial dos elementos de interface — e a escolha de fontes, formas, cores, texturas, imagens e outros símbolos."
    },
    {
     "t": "p",
     "html": "Alguns pontos importantes apontados por essa diretriz são: elegância e simplicidade; escala, contraste e proporção; organização e visual; imagens."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 2",
     "enunciado": "O conceito de antecipação das necessidades do usuário é fundamental no design de interface humanocomputador. Ele tem como objetivo tornar o sistema mais eficiente e intuitivo, prevendo as ações e informações necessárias durante a interação. Com base nisso, assinale a alternativa correta que descreve o conceito de antecipação das necessidades do usuário.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Cuidar dos erros de interface a partir da análise dos dados."
      },
      {
       "letra": "B",
       "html": "Analisar o entendimento dos usuários sobre as ferramentas adjacentes aos sistemas."
      },
      {
       "letra": "C",
       "html": "Prever e fornecer proativamente o que o usuário quer e precisa."
      },
      {
       "letra": "D",
       "html": "Validar os protótipos construídos a partir das vontades dos usuários."
      },
      {
       "letra": "E",
       "html": "Garantir a comunicabilidade do sistema."
      }
     ],
     "correta": "C",
     "explicacao": "A antecipação das necessidades do usuário envolve a previsão das ações e informações que os usuários precisarão ao longo do uso do sistema, fornecendo-as de maneira proativa. Isso inclui, por exemplo, o preenchimento automático de campos e a apresentação de sugestões baseadas em ações anteriores, melhorando a eficiência e a experiência do usuário ao evitar a necessidade de buscar ou solicitar informações adicionais."
    }
   ]
  },
  {
   "id": "integracao-entre-ihc-e-engenharia-de-software",
   "modulo": "Módulo 4 · Princípios e diretrizes",
   "titulo": "Integração entre IHC e engenharia de software",
   "blocos": [
    {
     "t": "p",
     "html": "A integração entre interface humano-computador (IHC) e engenharia de software (ES) é fundamental para desenvolver sistemas interativos eficientes. IHC foca a usabilidade e a interação, enquanto ES se concentra no funcionamento interno."
    },
    {
     "t": "p",
     "html": "Métodos ágeis, como eXtreme Programming e Scrum, podem incorporar IHC para melhorar a experiência do usuário. Isso inclui envolver designers de IHC nas decisões, equilibrar cronogramas para garantir qualidade de uso, e realizar avaliações contínuas da interface e do contexto de uso."
    },
    {
     "t": "p",
     "html": "Essa integração garante que tanto a funcionalidade quanto a usabilidade sejam otimizadas."
    },
    {
     "t": "p",
     "html": "Assista a este vídeo e saiba mais sobre a integração entre interface humano-computador e engenharia de software."
    },
    {
     "t": "p",
     "html": "As áreas de IHC e ES possuem, em alguns pontos, diferentes perspectivas sobre o que é importante em um sistema interativo ou sobre como desenvolvê-lo."
    },
    {
     "t": "p",
     "html": "IHC Engenharia de software"
    },
    {
     "t": "p",
     "html": "Na perspectiva do desenvolvimento de<br>interface humano-computador, o<br>objetivo principal é construir um<br>sistema fidedigno que tenha a<br>capacidade de processar<br>adequadamente os dados de entrada e<br>os dados de saída transmitidos por meio<br>de uma interface bem definida."
    },
    {
     "t": "p",
     "html": "Sistema interativo é um artefato que tem<br>uma interface que recebe dados, processa e<br>retorna dados de saída. O que mais importa é<br>o que ocorre dentro do sistema. Tudo que<br>ocorre na fronteira ou fora dele, inclusive a<br>própria interface, acaba recebendo pouca<br>atenção."
    },
    {
     "t": "p",
     "html": "As diferentes perspectivas de IHC e ES sobre o desenvolvimento de sistemas interativos deram origem a métodos, técnicas e processos próprios de cada área."
    },
    {
     "t": "p",
     "html": "Atualmente, pesquisadores têm investigado a integração de métodos e técnicas entre IHC e ES. As principais abordagens de integração são:"
    },
    {
     "t": "p",
     "html": "Definição de características de um processo de desenvolvimento que se preocupa com a qualidade de uso."
    },
    {
     "t": "p",
     "html": "Definição de processos de IHC paralelos que devem ser incorporados aos processos propostos pela ES."
    },
    {
     "t": "p",
     "html": "Indicação de pontos em processos propostos pela ES nos quais atividades e métodos de IHC podem ser inseridos."
    },
    {
     "t": "h3",
     "html": "Métodos ágeis em IHC"
    },
    {
     "t": "p",
     "html": "Métodos ágeis de desenvolvimento, como eXtreme programming e Scrum, podem ser interessantes em IHC, porque buscam colaborar com o cliente mediante pequenos ciclos de desenvolvimento de forma iterativa e incremental, para corrigir o rumo do processo. Porém, raramente as comunidades de métodos ágeis mencionam os usuários ou interface com usuário como um todo, muitas vezes negligenciando a experiência de uso."
    },
    {
     "t": "h3",
     "html": "eXtreme programming"
    },
    {
     "t": "p",
     "html": "Programação extrema (do inglês eXtreme Programming), ou simplesmente XP, é considerada uma metodologia ágil, pois se ajusta bem a pequenas e médias programações em desenvolvimento de software com requisitos vagos e em constante mudança. Para isso, adota a estratégia de constante acompanhamento e realização de vários pequenos ajustes durante o desenvolvimento de software.mundo."
    },
    {
     "t": "h3",
     "html": "Saiba mais"
    },
    {
     "t": "p",
     "html": "O Scrum (pron. [skrʌm]) é um framework de gerenciamento de projetos, da organização ao desenvolvimento ágil de produtos complexos e adaptativos com o mais alto valor possível, por meio de várias técnicas. É usado desde o início de 1990 e atualmente é utilizado em mais de 60% dos projetos ágeis em todo o mundo. Este framework não é um processo linear, em vez disso, é um conjunto de conceitos e técnicas dentro do qual você pode empregar vários outros processos ou técnicas."
    },
    {
     "t": "p",
     "html": "Algumas sugestões que podem integrar IHC em métodos ágeis:"
    },
    {
     "t": "p",
     "html": "Responsabilizar o designer de IHC pelas decisões relacionadas à qualidade de uso."
    },
    {
     "t": "p",
     "html": "Deve-se equilibrar no cronograma do projeto o tempo para entregar um sistema e o tempo gasto para se ter qualidade de uso dele."
    },
    {
     "t": "p",
     "html": "Buscar informações sobre o contexto de uso, e não apenas consultar os usuários e clientes sobre seus requisitos."
    },
    {
     "t": "p",
     "html": "Realizar uma análise da situação atual do contexto de uso e não só dos casos de uso (use cases) amplamente utilizados em métodos ágeis."
    },
    {
     "t": "p",
     "html": "Consultar o designer de IHC na priorização das funcionalidades que serão desenvolvidas."
    },
    {
     "t": "p",
     "html": "Realizar avaliações de IHC durante diferentes estágios do ciclo de desenvolvimento."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 3",
     "enunciado": "A diretriz de correspondência com as expectativas dos usuários faz algumas recomendações de usos de alguns elementos. Assinale a alternativa que contém uma das recomendações feitas nessa diretriz:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Uso de metáforas."
      },
      {
       "letra": "B",
       "html": "Uso de comandos diretos."
      },
      {
       "letra": "C",
       "html": "Uso de menus."
      },
      {
       "letra": "D",
       "html": "Uso de títulos destacados."
      },
      {
       "letra": "E",
       "html": "Uso de textos explicativos."
      }
     ],
     "correta": "A",
     "explicacao": "A diretriz de correspondência com as expectativas dos usuários recomenda o uso de metáforas, pois ajudam os usuários a entenderem a interface de maneira intuitiva. Elas criam imagens mentais, facilitando a associação entre as ações que o usuário já conhece do mundo real e as que ele deve realizar no sistema. Isso torna a navegação e a interação mais naturais e previsíveis, aumentando a satisfação e a eficiência do usuário. Por exemplo, o ícone de uma lixeira para a função de excluir itens é uma metáfora comum que ajuda os usuários a entenderem rapidamente a funcionalidade."
    }
   ]
  },
  {
   "id": "consideracoes-finais",
   "modulo": "Conclusão",
   "titulo": "Considerações finais",
   "blocos": [
    {
     "t": "p",
     "html": "Conceitos de affordance e comunicabilidade: aplicação no projeto; fases do projeto e produtos gerados."
    },
    {
     "t": "p",
     "html": "Tipos de representação: perfil de usuário; personas; cenários; tarefas; conceito de requisitos de forma geral."
    },
    {
     "t": "p",
     "html": "Técnicas de concepção e modelagem: realização de entrevistas; montagem de grupos focais; aplicação de questionários; classificação de cartões; elaboração de storyboards; reuniões de brainstorming; situações de levantamento de requisitos de design para cada técnica."
    },
    {
     "t": "p",
     "html": "Tipos de processo de design de interface e suas fases: ciclo de vida simplificado; ciclo de vida estrela; engenharias de usabilidade de Nielsen e Mayhew; design dirigido por objetivos; design contextual; design baseado em cenários; design centrado na comunicabilidade."
    },
    {
     "t": "p",
     "html": "Princípios e diretrizes para o design: boas práticas para modelagem de uma interface."
    }
   ]
  },
  {
   "id": "explore",
   "modulo": "Conclusão",
   "titulo": "Explore +",
   "blocos": [
    {
     "t": "p",
     "html": "Para saber mais sobre os assuntos tratados neste material, leia:"
    },
    {
     "t": "p",
     "html": "Recursos para um bom design, elaborado pela Professora Lucia Vilela Leite Filgueiras."
    },
    {
     "t": "p",
     "html": "Fatores impactantes nos projetos de interface com o usuário de software de dispositivos móveis, da UNIP."
    },
    {
     "t": "p",
     "html": "Pesquise na internet:"
    },
    {
     "t": "p",
     "html": "Os slides da Universidade Federal do Piauí, disponibilizados na plataforma slide share, sobre o conceito de design e seus processos."
    },
    {
     "t": "p",
     "html": "O site do professor Walter de Abreu Cybis no LabIUtil da Universidade Federal de Santa Catarina (UFSC)."
    }
   ]
  },
  {
   "id": "referencias",
   "modulo": "Conclusão",
   "titulo": "Referências",
   "blocos": [
    {
     "t": "p",
     "html": "BARBOSA, S. D. J.; SILVA, B. S. Interação humano-computador. Rio de Janeiro: Campus -Elsevier, 2010."
    },
    {
     "t": "p",
     "html": "CARVALHO, C. R. M. et al. Unindo IHC e negócios através do uso de personas: Um estudo de caso no mercado de aplicativos móveis. In: BRAZILIAN SYMPOSIUM ON HUMAN FACTORSIN COMPUTING SYSTEMS, 10.; LATIN AMERICAN CONFERENCE ON HUMAN-COMPUTER INTERACTION, 5. Brazilian Computer Society, 2011, p. 100-104."
    },
    {
     "t": "p",
     "html": "HACKOS, J. T.; REDISH, J. C. User and task analysis for interface design. New York: John Wiley &amp; Sons, 1998."
    },
    {
     "t": "p",
     "html": "HIX, D.; HARTSON, H. Developing user interfaces: ensuring usability through product and process. New York: John Wiley &amp; Sons, 1993."
    },
    {
     "t": "p",
     "html": "MAYHEW, D. The usability engineering lifecycle: a practitioner’s handbook for user interface design. San Francisco: Morgan Kaufmann, 1999."
    },
    {
     "t": "p",
     "html": "NIELSEN, J. Usability engineering. San Francisco: Morgan Kaufmann, 1993."
    },
    {
     "t": "p",
     "html": "NORMAN, D. A. The design of everyday things. New York: Basic Books, 1998."
    },
    {
     "t": "p",
     "html": "PRATES, R. O.; BARBOSA, S. D. J.; SOUZA, C. S. de. A case study for evaluating interface design through communicability. In: ACM INTERNATIONAL CONFERENCE ON DESIGNING INTERACTIVESYSTEMS, DIS 2000. Proceedings […]. 2000, p. 308–317."
    },
    {
     "t": "p",
     "html": "PRATES, R. O.; BARBOSA, S. D. J. Introdução à teoria e prática da Interação Humano-Computador fundamentada na Engenharia Semiótica. In: KOWALTOWSKI, T.; BREITMAN, K. (orgs.). Atualizações em informática 2007. XXVII Congresso da Sociedade Brasileira de Computação, JAI/SBC, 2007."
    },
    {
     "t": "p",
     "html": "PREECE, J.; SHARP, H.; ROGERS, Y. Interaction design: beyond human-computer interaction. New York: John Wiley &amp; Sons, 2002."
    },
    {
     "t": "p",
     "html": "PREECE, J.; SHARP, H.; ROGERS, Y. Interaction design: beyond human-computer interaction. New York: John Wiley &amp; Sons, 2007."
    },
    {
     "t": "p",
     "html": "ROGERS, Y.; SHARP, H.; PREECE, J. Design de interação. Porto Alegre: Bookman, 2013."
    },
    {
     "t": "p",
     "html": "SANTOS, F. G. Engenharia de usabilidade. Rio de Janeiro: Estácio, 2016."
    },
    {
     "t": "p",
     "html": "SHNEIDERMAN, B. Designing the user interface: strategies for effective human-computer interaction. 3. ed. Boston: Addison-Weslley, 1998."
    }
   ]
  }
 ]
};
