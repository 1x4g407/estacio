window.TEMAS = window.TEMAS || {};
window.TEMAS["tema-04"] = {
 "disciplina": "Tópicos de Big Data em Python",
 "tema": "Tema 4 - Princípios de Desenvolvimento de Spark com Python",
 "subtitulo": "Conceitos e princípios de desenvolvimento do framework Apache Spark na linguagem Python.",
 "autor": "Prof. Sérgio Assunção Monteiro",
 "online": "https://conteudo.ensineme.com.br/ti/02729?brand=estacio",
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
     "html": "O conhecimento teórico e prático das tecnologias de Big Data, entre as quais se destaca o framework Apache Spark, é uma necessidade para o profissional de tecnologia da informação que deseja ter domínio do assunto e, certamente, um diferencial de posicionamento em uma das áreas que mais cresce atualmente no mercado mundial."
    },
    {
     "t": "h3",
     "html": "Preparação"
    },
    {
     "t": "p",
     "html": "Para rodar os exemplos, você vai precisar criar uma conta no Google para utilizar o Google Colab."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "ul",
     "items": [
      "Reconhecer os conceitos do framework Apache Spark.",
      "Descrever a interface PySpark em Python para o Apache Spark.",
      "Aplicar operações de MapReduce com PySpark.",
      "Aplicar transformações com PySpark."
     ]
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "O crescente volume de dados é uma consequência da demanda por serviços que abrangem diversos segmentos da sociedade. Esse cenário apresenta enormes oportunidades e desafios computacionais. Para atender à necessidade de trabalhar com toda essa complexidade de dados, foram desenvolvidas técnicas de computação distribuída, que utilizam arquiteturas elaboradas para otimizar os recursos computacionais e viabilizar a execução das operações sob o ponto de vista econômico. Uma dessas técnicas de programação distribuída de maior sucesso prático foi o MapReduce. Ela foi implementada em alguns programas, com a obtenção de resultados muito promissores, mas ficou consolidada no framework Hadoop. Com o passar do tempo, foram observadas algumas limitações do Hadoop, que impulsionaram o desenvolvimento de outros projetos de programação distribuída e culminaram na criação do Spark, pela Apache Foundation. Neste conteúdo, vamos conhecer os conceitos fundamentais do framework Apache Spark e compreender as razões de ter sido tão bem-sucedido para resolver problemas reais. Além disso, vamos desenvolver diversos exemplos práticos que nos ajudarão a consolidar os conceitos e concretizar o potencial de aplicação do Spark."
    }
   ]
  },
  {
   "id": "introducao-e-contextualizacao",
   "modulo": "Módulo 1 · Conceitos do framework Apache Spark",
   "titulo": "Introdução e Contextualização",
   "blocos": [
    {
     "t": "p",
     "html": "Com a consolidação e evolução das tecnologias para aplicações de Big Data, houve a necessidade de ferramentas computacionais robustas e eficientes de processamento distribuído, capazes de tolerar falhas. Nesse contexto, o primeiro framework que foi um caso de sucesso foi o Hadoop, inicialmente desenvolvido pela Apache Foundation. Com o tempo, o Hadoop apresentou limitações para atender às crescentes demandas, e o próximo framework a se tornar um caso de sucesso foi o Spark. O Apache Spark é um framework de código aberto de computação distribuída para uso geral, usado para aplicações de Big Data. O Spark é muito mais eficiente do que o Hadoop para gerenciar e processar tarefas devido à utilização de cache de memória e algoritmo de processamento otimizado. Ele fornece APIs de desenvolvimento para as linguagens de programação Python, Java, Scala e R. Além disso, o Spark fornece recursos para o desenvolvimento de aplicações de aprendizado de máquina, SQL, análise gráfica e bibliotecas de streaming."
    },
    {
     "t": "p",
     "html": "O principal objetivo do Apache Spark é trabalhar com grandes volumes de dados gerados em tempo real."
    },
    {
     "t": "p",
     "html": "Essa tecnologia de computação em cluster é baseada no modelo MapReduce do Hadoop. Seu elemento fundamental para obter uma eficiência superior à do Hadoop é a sua estratégia de uso de memória chamada de clustering. O Spark foi iniciado em 2009 na Universidade da Califórnia, Berkeley. Em 2010, o código foi aberto sob uma licença BSD – Berkeley Software Distribution. Em 2013, o projeto foi adquirido pela Fundação de Software Apache e, em 2014, o Spark foi promovido a um projeto Apache de importante relevância. Logo no início, os desenvolvedores trabalhavam no Hadoop e, diante de suas limitações, perceberam a necessidade de melhorar os seguintes aspectos:"
    },
    {
     "t": "ul",
     "items": [
      "Aumentar a velocidade no processamento das consultas aos dados.",
      "Aumentar a eficiência do processamento em memória.",
      "Aumentar a eficiência de tolerância às falhas."
     ]
    },
    {
     "t": "p",
     "html": "Desse modo, o Spark se estabeleceu como um framework que tem como benefícios os seguintes itens:"
    },
    {
     "t": "p",
     "html": "Velocidade",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Produz um alto desempenho para processamento de dados em lote e em fluxo (streaming).",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Fácil de usar",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Além de oferecer APIs para programação em Java, Scala, Python, R e SQL, o Spark também disponibiliza componentes de aplicação como Hive, Pig, Sqoop, HBase.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Bibliotecas com diversas finalidades",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Essas bibliotecas incluem SQL, funcionalidades para aprendizado de máquina, algoritmos de grafos e Spark Streaming. Custo"
    },
    {
     "t": "p",
     "html": "O Spark é um framework de código aberto, portanto, sua licença é gratuita, assim como é o caso do Hadoop."
    },
    {
     "t": "p",
     "html": "No entanto, para que o Spark seja utilizado na prática, são necessários equipamentos que, obviamente, têm custos associados a eles. No caso do Hadoop, seu funcionamento é baseado nas operações de uso de discos, os quais, portanto, devem ser rápidos. Já o Spark pode trabalhar com discos comuns, porém, precisa de uma grande quantidade de memória RAM, o que implica que a sua infraestrutura de hardware é mais cara do que a do Hadoop."
    }
   ]
  },
  {
   "id": "aplicacoes-do-spark",
   "modulo": "Módulo 1 · Conceitos do framework Apache Spark",
   "titulo": "Aplicações do Spark",
   "blocos": [
    {
     "t": "p",
     "html": "O Spark é um framework voltado para aplicações de Big Data, que obteve sucesso reconhecido na prática, principalmente por ser muito mais veloz do que o Hadoop. Agora, vamos analisar cenários que são adequados e inadequados para o uso do Spark."
    },
    {
     "t": "h3",
     "html": "Cenários adequados para usar o Spark"
    },
    {
     "t": "p",
     "html": "Agora, vamos analisar cenários que são adequados e inadequados para o uso do Spark."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Integração de dados",
       "html": "Consiste nos processos de extrair, transformar e carregar os dados –Extract Transform Load (ETL). Trata-se de uma situação rotineira em que é necessário realizar um tratamento dos dados antes de incorporá-los às bases de dados da organização. É comum que os dados originais não sejam consistentes e, por isso, o Spark pode ser usado para reduzir o custo e o tempo necessários para esse processo ETL."
      },
      {
       "t": "cartao",
       "titulo": "Processamento de fluxo",
       "html": "Fazer o processamento de dados gerados em tempo real é um desafio, como, por exemplo, analisar os arquivos de log de um site acessado por diversos usuários simultaneamente. O Spark pode fazer o processamento desses fluxos de dados e identificar potenciais operações fraudulentas."
      },
      {
       "t": "cartao",
       "titulo": "Aprendizado de máquina",
       "html": "Os modelos de aprendizado de máquina funcionam melhor quando são treinados por grande volume e variedade de dados. É um cenário adequado para utilizar o Spark, pois ele é capaz de armazenar dados na memória e executar consultas eficientemente."
      },
      {
       "t": "cartao",
       "titulo": "Análise interativa",
       "html": "Uma das características do Spark é a capacidade de gerar respostas rapidamente. Portanto, em vez de executar consultas predefinidas, podemos lidar com os dados de maneira interativa."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Cenários inadequados para usar o Spark"
    },
    {
     "t": "p",
     "html": "Existem algumas situações em que o uso do Spark é inadequado, sendo melhor, portanto, utilizar outra ferramenta de Big Data. Podemos conferir a seguir alguns casos em que é preferível usar outra tecnologia em vez do Spark:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Gerenciamento de cluster",
       "html": "Fazer o ajuste e a manutenção do Spark é uma tarefa complexa. Essa dificuldade tem um grande impacto para garantir o alto desempenho do Spark para tratar de grandes volumes de dados, que é uma situação típica para aplicações de ciência de dados."
      },
      {
       "t": "cartao",
       "titulo": "Ambiente com limitação dos recursos computacionais",
       "html": "A principal causa para o alto desempenho de processamento de Spark é a utilização intensa da memória do cluster. Então, se o cluster ou as máquinas virtuais tiverem pouca capacidade de computação, o Spark não será uma escolha adequada. Em vez dele, pode-se utilizar o Apache Hadoop, por exemplo."
      }
     ]
    },
    {
     "t": "p",
     "html": "Se o Spark não for bem configurado, é muito provável que ocorram falhas de jobs com erros de falta de memória. Questões que devem ser tratadas explicitamente em uma boa configuração envolvem o tratamento de alocação de memória fixa ou dinâmica, quantos núcleos do cluster é permitido que o Spark use, qual a quantidade de memória que cada executor pode utilizar e quantas partições o Spark deve usar ao embaralhar os dados. Portanto, para utilizar o melhor do potencial do Spark, é necessário um conhecimento sólido da sua arquitetura para fazer todas essas configurações."
    }
   ]
  },
  {
   "id": "arquitetura-do-spark",
   "modulo": "Módulo 1 · Conceitos do framework Apache Spark",
   "titulo": "Arquitetura do Spark",
   "blocos": [
    {
     "t": "p",
     "html": "A arquitetura do Spark é baseada no modelo mestre-escravo com camadas e componentes bem definidos e fracamente acoplados. Além disso, ela também possui integração com várias bibliotecas. A arquitetura do Spark é baseada em duas abstrações:"
    },
    {
     "t": "ul",
     "items": [
      "Conjunto de dados distribuídos resilientes (do inglês Resilient Dataset Distribution – RDD).",
      "Gráfico Acíclico Dirigido (do inglês Directed Acyclic Graph – DAG)."
     ]
    },
    {
     "t": "p",
     "html": "Vamos analisar essas abstrações e, em seguida, detalhar os principais elementos da arquitetura do Spark e seus componentes."
    },
    {
     "t": "h3",
     "html": "Conjunto de dados distribuídos resiliente (RDD)"
    },
    {
     "t": "p",
     "html": "Os conjuntos de dados distribuídos resilientes, mais comumente referenciados por sua sigla em inglês RDD, são grupos de itens de dados que podem ser armazenados na memória dos nós trabalhadores. Resiliente significa que os dados são recuperados em caso de falha. Distribuído quer dizer que os dados são alocados a nós diferentes. Conjunto de dados (datasets) significa que os dados são organizados em grupos. Os RDDs suportam dois tipos de operações:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Transformações Ações",
       "html": "São operações como mapa, filtro, junção e São operações, tais como redução, contagem e união, que são executadas em um RDD e geram primeiro ou último, que retornam um valor após um novo RDD contendo o resultado. a execução de um cálculo em um RDD."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Grafo Acíclico Dirigido (DAG)"
    },
    {
     "t": "p",
     "html": "Grafo é um modelo matemático formado por nós e arestas, em que as arestas com setas são as ligações entre os nós do grafo. Na figura a seguir, apresentamos um exemplo de um grafo dirigido acíclico."
    },
    {
     "t": "fig",
     "src": "imagens/tema-04/fig-p6_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo de grafo dirigido acíclico",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Os nós do grafo são os círculos com rótulos “a”, “b”, “c” e “d”. As arestas são os pares ordenados dados por (a,b),(b,c),(a,c) e (c,d). No caso do Spark, o grafo acíclico direcionado, mais conhecido por sua sigla em inglês DAG, executa uma sequência de operações nos dados. Cada nó do grafo é uma partição RDD, e a aresta representa uma transformação sobre os dados. O grafo representa um mapa de navegação enquanto as propriedades de “direcionado” e “acíclico” fazem referência ao modo como a navegação é feita."
    },
    {
     "t": "h3",
     "html": "Detalhamento da Arquitetura do Spark"
    },
    {
     "t": "p",
     "html": "A arquitetura do Spark é composta por três componentes principais: o Driver Program, o Cluster Manager e os Executors. Na figura a seguir, podemos visualizar para a arquitetura básica do Spark."
    },
    {
     "t": "fig",
     "src": "imagens/tema-04/fig-p6_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Arquitetura do Spark",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Elementos estruturais da Arquitetura do Spark"
    },
    {
     "t": "p",
     "html": "Agora, vamos ver com mais detalhes os elementos estruturais da arquitetura do Spark e aprender mais sobre o fluxo de execução de uma aplicação. <em>Driver Program</em>"
    },
    {
     "t": "p",
     "html": "É o responsável por converter uma aplicação de usuário em unidades de execução menores chamadas de tarefas. Em seguida, essas tarefas são programadas, ou agendadas, para serem aplicadas com um gerenciador de cluster (Cluster Manager) nos executores. Cabe também ao Driver Program executar a aplicação Spark e retornar o status ou o resultado para o usuário. Para executar em um cluster, o SparkContext se conecta ao gerenciador de cluster e, em seguida, efetua as seguintes tarefas:",
     "destaque": true
    },
    {
     "t": "ul",
     "items": [
      "Adquire executores em nós do cluster.",
      "Envia o código da aplicação para os executores, o qual pode ser definido por arquivos JAR ou Python passados para o SparkContext.",
      "SparkContext envia tarefas para que sejam processadas pelos executores."
     ]
    },
    {
     "t": "p",
     "html": "<em>Cluster Manager</em> ou <em>gerenciador de cluster</em>",
     "destaque": true
    },
    {
     "t": "p",
     "html": "É um componente opcional que somente é necessário se o Spark for executado de maneira distribuída. Ele é responsável por administrar as máquinas que serão utilizadas como workers. Os gerenciadores de cluster podem ser classificados em três tipos:",
     "destaque": true
    },
    {
     "t": "ul",
     "items": [
      "Independente (standalone): Trata-se de um gerenciador de cluster simples que facilita a configuração de um cluster.",
      "Apache Mesos: É um gerenciador geral de cluster que também pode executar Hadoop MapReduce.",
      "Hadoop YARN: É o gerenciador de recursos no Hadoop."
     ]
    },
    {
     "t": "p",
     "html": "Além desses três casos, há o suporte experimental para Kubernetes, que são uma plataforma de código aberto para fornecer infraestrutura centrada em contêineres.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "<em>Worker Nodes</em> (nós de trabalho)",
     "destaque": true
    },
    {
     "t": "p",
     "html": "<em>Worker Nodes</em> (nós de trabalho): trata-se de máquinas que executarão as tarefas enviadas pelo Driver Program. Se o Spark for executado no modo local, a máquina desempenhará tanto o papel de Driver Program como de Worker. Portanto, os workers são nós escravos e sua função é executar o código do aplicativo no cluster. Além disso, os Workers são compostos por:",
     "destaque": true
    },
    {
     "t": "ul",
     "items": [
      "Executor (Executores): São processos de nós de trabalho encarregados de executar tarefas individuais em determinado trabalho do Spark. O ciclo de vida deles começa no início de uma aplicação Spark. São executados durante toda a vida útil da aplicação. Depois de executar a tarefa, enviam os resultados ao Driver Program. Também fornecem armazenamento na memória para RDDs que são armazenados em cache por programas do usuário por meio do gerenciador de blocos (Block Manager).",
      "Tasks (Tarefas): As unidades de trabalho que são enviadas a um executor."
     ]
    },
    {
     "t": "h3",
     "html": "Fluxo de execução da aplicação"
    },
    {
     "t": "p",
     "html": "Agora que já conhecemos os papéis dos elementos estruturais da arquitetura do Spark, vamos analisar o ciclo de vida de uma aplicação no Spark. O fluxo de execução de uma aplicação tem os passos a seguir:"
    },
    {
     "t": "ul",
     "items": [
      "Quando uma aplicação inicia, o Driver Program converte o seu fluxo em um grafo acíclico direcionado (DAG) e cria uma instância de um SparkContext.",
      "O Driver Program solicita recursos para o gerenciador do cluster (Cluster Manager) para iniciar os executores.",
      "O gerenciador de cluster ativa os executores.",
      "O processo do Driver Program é executado por meio da aplicação do usuário. Dependendo das ações e transformações sobre os RDDs, as tarefas são enviadas aos executores.",
      "Os executores executam as tarefas e salvam os resultados.",
      "Se algum Worker Node falhar, suas tarefas serão enviadas para outros executores para serem processadas novamente."
     ]
    }
   ]
  },
  {
   "id": "ecossistema-do-spark",
   "modulo": "Módulo 1 · Conceitos do framework Apache Spark",
   "titulo": "Ecossistema do Spark",
   "blocos": [
    {
     "t": "p",
     "html": "O ecossistema do Spark é formado pelos recursos de linguagem de programação, permitindo que os projetos sejam programados em diferentes linguagens e por diferentes tipos de componentes totalmente integrados à plataforma. De maneira resumida, o Spark é uma ferramenta computacional voltada para aplicações de Big Data, em que podemos fazer o agendamento, a distribuição e o monitoramentos de várias aplicações distribuídas. As linguagens de programação que podemos utilizar para desenvolver projetos no Spark são:"
    },
    {
     "t": "p",
     "html": "Scala",
     "destaque": true
    },
    {
     "t": "p",
     "html": "O framework do Spark foi desenvolvido em Scala. Isso implica que a programação em Scala para Spark possui algumas vantagens, como ter acesso aos recursos mais recentes, antes que estejam disponíveis em outras linguagens de programação.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Python",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Possui diversas bibliotecas adequadas para aplicações de ciência de dados e aprendizado de máquina.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Linguagem R",
     "destaque": true
    },
    {
     "t": "p",
     "html": "A linguagem de programação R também é utilizada em contextos de ciência de dados e aprendizado de máquina."
    },
    {
     "t": "p",
     "html": "Java",
     "destaque": true
    },
    {
     "t": "p",
     "html": "É uma linguagem especialmente interessante para desenvolver projetos relacionados ao Hadoop.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Agora vamos analisar os componentes do Spark. Esses componentes têm como objetivo facilitar o desenvolvimento de projetos com finalidades específicas, como os de aprendizado de máquina. Os principais componentes do ecossistema do Spark são (CHELLAPPAN; GANESAN, 2018):"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Spark Core",
       "html": "Esse componente contém a funcionalidade básica do Spark, sendo que todas as demais bibliotecas são construídas sobre ele. Suporta RDD como sua representação de dados. Entre suas atribuições estão: agendamento de tarefas, recuperação de falhas, gerenciamento de memória e distribuição de trabalhos entre nós de trabalho (Worker Nodes)."
      },
      {
       "t": "cartao",
       "titulo": "Spark SQL",
       "html": "Fornece suporte para dados estruturados e permite consultar os dados com a linguagem SQL. Além disso, oferece suporte para representação dos dados por meio de datasets e dataframes."
      },
      {
       "t": "cartao",
       "titulo": "Spark Streaming",
       "html": "Oferece suporte ao processamento escalonável e com tolerância a falhas de dados de streaming. É usado para processar dados que são transmitidos em tempo real. Por exemplo, ocorre quando pesquisamos por um produto na internet e, imediatamente, começamos a receber anúncios sobre ele nas plataformas de mídia social. Outras aplicações do Spark Streaming incluem análise de sensores de Internet das Coisas (IoT), aplicações no processamento de log de redes, detecção de intrusão e detecção de fraude, anúncios e campanhas on-line, finanças e gerenciamento da cadeia de suprimentos."
      },
      {
       "t": "cartao",
       "titulo": "MLlib",
       "html": "É uma biblioteca de aprendizado de máquina que contém diversos algoritmos de aprendizado de máquina, tais como correlações e testes de hipóteses, classificação e regressão, agrupamento e análise de componentes principais."
      },
      {
       "t": "cartao",
       "titulo": "GraphX",
       "html": "É uma biblioteca usada para manipular e realizar cálculos paralelos aos grafos. Por meio dela, podemos visualizar dados na forma de grafo, além de fornecer vários operadores para manipulação de grafos e combiná-los com RDDs."
      }
     ]
    }
   ]
  },
  {
   "id": "instalacao-do-spark",
   "modulo": "Módulo 1 · Conceitos do framework Apache Spark",
   "titulo": "Instalação do Spark",
   "blocos": [
    {
     "t": "p",
     "html": "Para aprendermos a instalar o Spark, vamos trabalhar com o ambiente Google Colab. Para isso, teremos de realizar a sequência de passos a seguir:"
    },
    {
     "t": "ul",
     "items": [
      " <em>Instalar o Java 8.</em> <em>Instalar o Apache Spark com Hadoop.</em>",
      "",
      " <em>Instalar o Findspark.</em>",
      " <em>Configurar as variáveis de ambiente.</em> <em>Testar a instalação.</em>",
      ""
     ]
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Para trabalhar com o ambiente Google Colab, é preciso possuir uma conta Google."
    },
    {
     "t": "h3",
     "html": "Instalar o Java 8"
    },
    {
     "t": "p",
     "html": "O Apache Spark tem como pré-requisito que o Java 8 esteja instalado. Como utilizaremos o Google Colab, então, precisamos criar uma célula de código e executar o comando a seguir:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "!apt-get install openjdk-8-jdk-headless -qq &gt; /dev/null"
    },
    {
     "t": "h3",
     "html": "Instalar o Apache Spark com Hadoop"
    },
    {
     "t": "p",
     "html": "Agora vamos instalar o Apache Spark com o Hadoop. Para isso, precisamos executar o comando a seguir:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "!wget -q https://downloads.apache.org/spark/spark-3.1.2/spark-3.1.2-bin-hadoop3.2.tgz"
    },
    {
     "t": "p",
     "html": "Isso significa que fizemos o download do arquivo abaixo, da versão 3.1.2 do Spark e 3.2 do Hadoop. <em>spark-3.1.2-bin-hadoop3.2.tgz</em> Para escolher outras versões, basta acessarmos a página do Spark no site da Fundação Apache: <em>downloads.apache.org/spark</em> O próximo passo é descompactar o arquivo, abrindo outra célula de comando e executando a linha abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "!tar xf spark-3.1.2-bin-hadoop3.2.tgz"
    },
    {
     "t": "h3",
     "html": "Instalar o fi ndspark"
    },
    {
     "t": "p",
     "html": "Um pouco adiante, vamos precisar utilizar o pacote PySpark que é essencial para o desenvolvimento das nossas aplicações, mas ele não está no caminho do sistema por padrão (sys.path). Então, precisamos resolver isso adicionando o PySpark ao “sys.path” em tempo de execução por meio do FindSpark. O FindSpark torna o PySpark uma biblioteca regular. Para instalarmos o FindSpark, basta executarmos o comando abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "!pip install -q findspark"
    },
    {
     "t": "h3",
     "html": "Instalar o pyspark"
    },
    {
     "t": "p",
     "html": "O PySpark é uma interface do Python para o Apache Spark. Nós vamos estudá-lo com mais detalhes posteriormente, mas, neste momento, precisamos saber que ele é muito importante para os nossos programas no Spark e, para instalá-lo, basta executar a linha de comando abaixo em uma célula do Google Colab:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "!pip install -q pyspark"
    },
    {
     "t": "h3",
     "html": "Con fi gurar as variáveis de ambiente"
    },
    {
     "t": "p",
     "html": "Depois de baixar, instalar e configurar os arquivos, pacotes e variáveis de ambiente, precisamos verificar se o Spark está funcionando corretamente. Para isso, vamos realizar os seguintes passos:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "import os\nos.environ[&#x27;JAVA_HOME&#x27;] = &#x27;/usr/lib/jvm/java-8-openjdk-amd64&#x27;\nos.environ[&#x27;SPARK_HOME&#x27;] = &#x27;/content/spark-3.1.2-bin-hadoop3.2&#x27;"
    },
    {
     "t": "p",
     "html": "Na primeira linha do código, importamos o pacote “os”, que é uma interface para o sistema operacional. No caso do nosso programa, associamos as variáveis de ambiente aos caminhos em que o Java e o Spark estão instalados no Google Colab. Outro ponto de atenção está relacionado aos nomes dos arquivos. Eles precisam fazer referência às versões que baixamos, caso contrário, a configuração estará errada."
    },
    {
     "t": "h3",
     "html": "Testar a instalação"
    },
    {
     "t": "p",
     "html": "Nesse passo, teremos de configurar as variáveis de ambiente JAVA_HOME e SPARK_HOME, pois o Spark precisa acessar os recursos delas para funcionar. Para isso, precisamos escrever os comandos abaixo em uma célula de código e executá-lo:"
    },
    {
     "t": "ul",
     "items": [
      "Iniciar o FindSpark",
      "Criar uma seção no Spark",
      "Ler e exibir dados"
     ]
    },
    {
     "t": "h3",
     "html": "Iniciar o FindSpark"
    },
    {
     "t": "p",
     "html": "Para iniciar o FindSpark e, posteriormente, utilizar o PySpark, precisamos escrever e executar o programa abaixo em uma célula de código do Google Colab:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "import findspark\nfindspark.init()"
    },
    {
     "t": "p",
     "html": "Na primeira linha, importamos o FindSpark e, na segunda, nós o iniciamos para habilitar a utilização do PySpark."
    },
    {
     "t": "h3",
     "html": "Criar uma seção no Spark"
    },
    {
     "t": "p",
     "html": "Agora vamos criar uma seção do Spark que nos permite trabalhar com RDD, Dataframe e DataSet. Para isso, precisamos escrever o código abaixo em uma célula de código do Google Colab e, em seguida, executá-lo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "from pyspark.sql import SparkSession\nspark = SparkSession.builder.master(&#x27;local[*]&#x27;).getOrCreate()"
    },
    {
     "t": "p",
     "html": "Na segunda linha, usamos o método getOrCreate para criar uma seção no Spark ou, simplesmente, obter uma seção, caso já exista. Ainda em relação à seção do Spark, precisamos analisar o master. Existem dois casos possíveis:"
    },
    {
     "t": "ul",
     "items": [
      "Execução no cluster: Precisamos usar um nome como yarn ou mesos como um argumento para master, dependendo da configuração do cluster.",
      "Execução no modo autônomo: Devemos usar <em>local [parâmetro]</em> , sendo que parâmetro deve ser um valor inteiro maior que 0, pois representa quantas partições devem ser criadas ao usar RDD, DataFrame e Dataset. O valor ideal de parâmetro deve ser o número de núcleos de CPU que temos à disposição."
     ]
    },
    {
     "t": "h3",
     "html": "Ler e exibir dados"
    },
    {
     "t": "p",
     "html": "Depois de criar a seção do Spark, vamos utilizá-lo para acessarmos dados. Vamos utilizar os dados que já estão disponíveis no Google Colab, no caso, um dataset sobre residências na Califórnia. Para ver esses dados, basta acessar um símbolo de diretório no lado esquerdo do Google Colab. Na figura abaixo, podemos ver os detalhes desse processo."
    },
    {
     "t": "fig",
     "src": "imagens/tema-04/fig-p12_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Dados do Google Colab",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Agora criamos outra célula de código, implementando e executando o comando abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "dataset = spark.read.csv(&#x27;/content/sample_data/\ncalifornia_housing_test.csv&#x27;,inferSchema=True, header =True)"
    },
    {
     "t": "p",
     "html": "Assim, temos os dados do arquivo “california_housing_test.csv” disponíveis na variável “dataset”. Para visualizar a estrutura desses dados, basta executarmos a linha abaixo em uma célula de código do Google Colab:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "dataset.printSchema()"
    },
    {
     "t": "p",
     "html": "Cuja saída é dada por:"
    },
    {
     "t": "p",
     "html": "root <em>|</em> <em>--</em> <em>longitude: double (nullable = true)</em> <em>|</em> <em>--</em> <em>latitude: double (nullable = true)</em> <em>|</em> <em>--</em> <em>housing_median_age: double (nullable = true)</em> <em>|</em> <em>--</em> <em>total_rooms: double (nullable = true)</em> <em>|</em> <em>--</em> <em>total_bedrooms: double (nullable = true)</em> <em>|</em> <em>--</em> <em>population: double (nullable = true)</em> <em>|</em> <em>--</em> <em>households: double (nullable = true)</em> <em>|</em> <em>--</em> <em>median_income: double (nullable = true)</em> <em>|</em> <em>--</em> <em>median_house_value: double (nullable = true)</em>"
    },
    {
     "t": "p",
     "html": "Com isso, executamos o nosso exemplo completo do Spark no Google Colab."
    },
    {
     "t": "h3",
     "html": "Fechar a seção no Spark"
    },
    {
     "t": "p",
     "html": "Para concluir, devemos fechar a seção do Spark escrevendo o código abaixo em uma célula de código do Google Colab e, em seguida, executá-lo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "spark.stop()"
    },
    {
     "t": "h3",
     "html": "Visão geral dos conceitos do Spark"
    },
    {
     "t": "p",
     "html": "Neste vídeo, apresentaremos os principais conceitos sobre o Spark e sua arquitetura."
    }
   ]
  },
  {
   "id": "modulo-1-vem",
   "modulo": "Módulo 1 · Conceitos do framework Apache Spark",
   "titulo": "Vem que eu te explico!",
   "blocos": [
    {
     "t": "p",
     "html": "Os vídeos a seguir abordam os assuntos mais relevantes do conteúdo que você acabou de estudar."
    },
    {
     "t": "h3",
     "html": "Aplicações do Spark"
    },
    {
     "t": "h3",
     "html": "Arquitetura do Spark"
    }
   ]
  },
  {
   "id": "modulo-1-quiz",
   "modulo": "Módulo 1 · Conceitos do framework Apache Spark",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "As aplicações de Big Data são dinâmicas e, cada vez, mais comuns. Então, é necessário utilizar recursos computacionais que auxiliem na criação de aplicações eficientes para atender a essa demanda, tais como frameworks e plataformas de desenvolvimento. O Spark é um framework de alto desempenho usado com sucesso exatamente para esse tipo de situação. Nesse sentido, selecione a opção correta a respeito do Spark em relação aos cenários de aplicação:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Para que o Spark possa ser utilizado de modo a obter alto desempenho, é necessário fazer e manter configurações de diversos parâmetros."
      },
      {
       "letra": "B",
       "html": "As aplicações de Big Data são caracterizadas por seu dinamismo que envolve volume, variedade e velocidade sobre a geração e tratamento dos dados, situações essas que são tratadas automaticamente pelo Spark."
      },
      {
       "letra": "C",
       "html": "O Spark é uma tecnologia de programação distribuída que utiliza os recursos da rede da melhor forma possível sem a necessidade de nenhum tratamento específico."
      },
      {
       "letra": "D",
       "html": "Apesar de ser aplicado com sucesso para Big Data, o Spark não é adequado para projetos de aprendizado de máquina, devido a características específicas."
      },
      {
       "letra": "E",
       "html": "O Spark é uma ferramenta ideal para aplicações do tipo ETL, por outro lado não é adequado para operações analíticas em tempo real."
      }
     ],
     "correta": "A",
     "explicacao": "O Spark é um framework para aplicações de Big Data que possui alto desempenho e, por isso, é a principal tecnologia atualmente para essa aplicação. Ele pode ser utilizado para aplicações de Internet das Coisas, Redes Sociais, portais de notícias e em muitas outras situações similares. No entanto, a sua configuração é um desafio, pois é necessário um profundo conhecimento da plataforma e da aplicação para configurar os parâmetros adequadamente."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "A arquitetura do Spark é projetada em modelo hierárquico com entidades com responsabilidades bem definidas. Essas entidades relacionam-se entre si para gerenciar etapas do ciclo de vida dos processos. A forma como o processo é executado é essencial para a obtenção do alto desempenho do Spark. Nesse sentido, selecione a opção correta a respeito da arquitetura do Spark:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Uma das abstrações da arquitetura do Spark é o conjunto de dados de distribuição resiliente, ou RDD, que viabiliza a execução paralela dos processos com tolerância a falhas."
      },
      {
       "letra": "B",
       "html": "A arquitetura do Spark é baseada no modelo mestre-escravo onde o mestre-componente Executor realiza o papel do mestre e o Worker Node desempenha o papel do escravo."
      },
      {
       "letra": "C",
       "html": "O Spark Context é o componente da arquitetura do Spark responsável por controlar a execução das tarefas."
      },
      {
       "letra": "D",
       "html": "O Cluster Manager é o componente da arquitetura do Spark que faz a transformação das aplicações em tarefas."
      },
      {
       "letra": "E",
       "html": "A arquitetura do Spark é formada por componentes que separam os processos em blocos que são tratados como tarefas pelo Spark Context."
      }
     ],
     "correta": "A",
     "explicacao": "As abstrações fundamentais da arquitetura do Spark são o conjunto de dados de distribuição resiliente, ou RDD, e o grafo acíclico dirigido, DAG. O RDD é um conjunto de dados que é tolerante a falhas e pode ser executado em paralelo, sendo que todos os dados particionados em um RDD são distribuídos e imutáveis. E o DAG é a forma como as operações sobre os dados são executadas."
    }
   ]
  },
  {
   "id": "introducao-e-contextualizacao-2",
   "modulo": "Módulo 2 · Utilização do PySpark",
   "titulo": "Introdução e Contextualização",
   "blocos": [
    {
     "t": "p",
     "html": "O Apache Spark foi desenvolvido na linguagem de programação Scala. Isso significa que desenvolver aplicações em Scala no Spark é vantajoso, embora também seja possível desenvolver aplicações com outras linguagens de programação, como, por exemplo, o Python. Para podermos desenvolver com o Python no Spark, precisamos utilizar o PySpark."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "O PySpark é uma biblioteca Spark para executar programas Python usando recursos do Apache Spark, ou seja, trata-se de uma API Python para Apache Spark. Como já vimos, o Apache Spark é um framework aplicado para o processamento de dados distribuídos de alto desempenho. Algumas das principais aplicações do PySpark é o desenvolvimento de soluções de ciência de dados e aprendizado de máquina. Isso ocorre porque o Python possui diversas bibliotecas voltadas para esse tipo de aplicação, e o ambiente do Spark favorece essas aplicações por causa da eficiência do processamento de grandes volumes de dados. Entre as principais vantagens do PySpark estão: 1. Ter um mecanismo de processamento distribuído em memória de uso geral que permite processar dados com eficiência de maneira distribuída. 2. As aplicações executadas no PySpark são muito mais eficientes do que os sistemas tradicionais. 3. Muito eficiente para pipelines de ingestão de dados. 4. Pode processar dados HDFS do Hadoop e muitos outros sistemas de arquivos. 5. Pode ser usado para processar dados em tempo real. 6. O PySpark possui bibliotecas de grafos e para aprendizado de máquina."
    }
   ]
  },
  {
   "id": "utilizacao-do-pyspark",
   "modulo": "Módulo 2 · Utilização do PySpark",
   "titulo": "Utilização do PySpark",
   "blocos": [
    {
     "t": "p",
     "html": "O primeiro passo para utilizar o Spark é conectar-se a um cluster. Para haver essa conexão, devemos criar uma instância da classe SparkContext. O construtor dessa classe possui alguns argumentos que permitem especificar os atributos do cluster ao qual estamos nos conectando. Durante esse processo, vamos utilizar um computador, chamado mestre, que faz o gerenciamento da divisão dos dados e dos cálculos. O mestre é conectado aos demais computadores do cluster, que são chamados de trabalhadores. O mestre envia os dados e cálculos para execução dos trabalhadores, os quais enviam seus resultados de volta ao mestre. Para utilizarmos o PySpark, precisamos fazer a instalação do Spark e de suas dependências, além de configurarmos as variáveis de ambiente. Nós já fizemos esses passos na seção “Instalação do Spark”. Agora, precisamos realizar os seguintes passos:"
    },
    {
     "t": "ul",
     "items": [
      "Conectar-se a um cluster Spark do PySpark.",
      "Realizar operações com Spark DataFrames."
     ]
    },
    {
     "t": "h3",
     "html": "Conectar-se a um cluster Spark do PySpark"
    },
    {
     "t": "p",
     "html": "Para nos conectarmos a um cluster Spark do PySpark, precisamos criar uma instância da classe SparkContext. Para isso, devemos executar estas etapas:"
    },
    {
     "t": "ul",
     "items": [
      "Importar a biblioteca pyspark.",
      "Instanciar um objeto SparkContext."
     ]
    },
    {
     "t": "p",
     "html": "Apresentamos abaixo o código que faz exatamente a sequência de passos anterior:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "from pyspark import SparkContext\nspark_contexto = SparkContext()\nprint(spark_contexto)\nprint(spark_contexto.version)"
    },
    {
     "t": "p",
     "html": "Na primeira linha, fazemos a importação do PySpark. Na segunda linha, instanciamos o objeto SparkContext. Na terceira linha, imprimimos informações sobre o objeto “spark_contexto”. Na quarta linha, imprimimos a versão do objeto “spark_contexto”. Abaixo, mostramos a saída do programa:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "3.1.2"
    },
    {
     "t": "h3",
     "html": "Realizar Operações com Spark DataFrames"
    },
    {
     "t": "p",
     "html": "A principal estrutura de dados do Spark é o RDD -Resilient Distributed Dataset. Essa estrutura permite que o Spark seja muito eficiente, fazendo a divisão dos dados em vários nós no cluster. Para simular o uso dos RDDs, vamos utilizar a abstração Spark DataFrame construída sobre RDDs. <em>O Spark DataFrame tem um comportamento similar a uma tabela SQL com variáveis nas colunas e registros</em> <em>nas linhas</em>. Além disso, os DataFrames são mais otimizados para operações complexas do que os RDDs. Quando trabalhamos diretamente com os RDDs, fica sob a nossa responsabilidade realizar operações de modo eficiente, enquanto o DataFrame já faz esse processo otimizado automaticamente. Já realizamos o primeiro passo para trabalhar com o Spark DataFrames, que foi a criação do SparkContext para estabelecermos uma conexão com o cluster. Agora, precisamos criar um SparkSession, que é a interface com essa conexão. Para isso, vamos executar o código abaixo para criar uma seção no Spark (SparkSession):"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "from pyspark.sql import SparkSession\nspark = SparkSession.builder.getOrCreate() # Create my_spark\nprint(spark) # Print my_spark"
    },
    {
     "t": "p",
     "html": "Na primeira linha, importamos o SparkSession a partir do pyspark.sql. Na segunda linha, criamos uma seção do Spark. Na terceira linha, imprimimos o objeto Spark. A saída do programa é dada por:"
    },
    {
     "t": "p",
     "html": "Essa saída nos oferece informações de que a seção foi instanciada com sucesso. Agora, vamos ler os dados de um arquivo disponível no diretório “sample_data” do Google Colab. No nosso caso, utilizamos o arquivo “california_housing_test.csv”. A seguir, podemos analisar o código de leitura dos dados do arquivo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "dataset = spark.read.csv(&#x27;/content/sample_data/\ncalifornia_housing_test.csv&#x27;,inferSchema=True, header =True)"
    },
    {
     "t": "p",
     "html": "Para visualizarmos os dados de “dataset”, executamos o código a seguir, que vai exibir o cabeçalho das colunas e o conteúdo da primeira linha:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "dataset.head()"
    },
    {
     "t": "p",
     "html": "Esse código produz a seguinte saída:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "Row(longitude=-122.05, latitude=37.37, housing_median_age=27.0, total_rooms=3885.0,\ntotal_bedrooms=661.0, population=1537.0, households=606.0, median_income=6.6085,\nmedian_house_value=344700.0)"
    },
    {
     "t": "p",
     "html": "Para obtermos a quantidade de linhas no dataset, basta executarmos o código abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "dataset.count()"
    },
    {
     "t": "p",
     "html": "Esse código produz a saída: <em>3000</em> Agora vamos criar uma tabela SQL temporária com os dados do “dataset”. Para isso, devemos executar o código abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "dataset.createOrReplaceTempView(&#x27;tabela_temporaria&#x27;)\nprint(spark.catalog.listTables())"
    },
    {
     "t": "p",
     "html": "A segunda linha imprime as tabelas no catálogo. A saída da execução é dada por:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "[Table(name=&#x27;tabela_temporaria&#x27;, database=None, description=None,\ntableType=&#x27;TEMPORARY&#x27;, isTemporary=True)]"
    },
    {
     "t": "p",
     "html": "O próximo passo consiste em fazer uma consulta SQL. Para isso, vamos selecionar apenas três registros com os dados referentes às colunas “longitude” e “latitude”, executando o seguinte código:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "query = &#x27;FROM tabela_temporaria SELECT longitude, latitude LIMIT 3&#x27;\nsaida = spark.sql(query)\nsaida.show()"
    },
    {
     "t": "p",
     "html": "<em>O resultado desse código é :</em> <em>+---------+--------+</em> <em>|longitude|latitude|</em> <em>+---------+--------+</em> <em>|</em> <em>-</em> <em>122.05| 37.37|</em> <em>|</em> <em>-</em> <em>118.3| 34.26|</em> <em>|</em> <em>-</em> <em>117.81| 33.78|</em> <em>+---------+--------+</em>"
    }
   ]
  },
  {
   "id": "utilizacao-do-pyspark-com-o-pacote-pandas",
   "modulo": "Módulo 2 · Utilização do PySpark",
   "titulo": "Utilização do PySpark com o pacote Pandas",
   "blocos": [
    {
     "t": "p",
     "html": "Um dos pacotes mais importantes do Python para manipulações de dados é o Pandas, que possui funções voltadas para manipulações básicas de dados até limpeza e análise exploratória dos dados. Em especial, para aplicações de Big Data, o Pandas facilita o estudo estatístico para identificarmos padrões e descobrirmos conhecimento por meio de funcionalidades, a fim de obtermos valores máximos e mínimos de um conjunto de dados, correlações entre colunas, média, desvio-padrão e outros recursos úteis no estudo da relevância estatística dos dados."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "O Pandas facilita trabalharmos com dados relacionais de várias estruturas de dados e operações que nos ajudam a manipular dados numéricos e séries temporais. Ele foi construído sobre a biblioteca Numpy –talvez a biblioteca mais importante do Python para aplicações de ciência de dados. As estruturas e funcionalidades do Pandas foram construídas para otimizar o desempenho e a produtividade para os desenvolvedores. Em nosso estudo, temos especial interesse no Pandas DataFrame. Trata-se de uma estrutura de dados tabular bidimensional que pode mudar o tamanho durante a execução –desde que queiramos que isso ocorra. Essa estrutura de dados também pode ser heterogênea, ou seja, os dados podem ser de tipos diferentes. As linhas e as colunas do DataFrame são rotuladas. Portanto, o Pandas DataFrame consiste em três componentes principais: <em>dados, linhas e colunas</em>. Com o Pandas, também podemos fazer a limpeza de dados por meio da exclusão de linhas, seja porque os dados não são relevantes seja por conterem valores errados, como valores vazios ou nulos. A seguir, vamos estudar como o Pandas se relaciona com as aplicações do PySpark. Em especial, vamos usar o Pandas para trabalhar com SQL e DataFrame do Spark."
    },
    {
     "t": "h3",
     "html": "Converter Spark SQL para Pandas"
    },
    {
     "t": "p",
     "html": "Ainda na sequência do exemplo que já havíamos iniciado, queremos obter a localização de residências com a maior quantidade de quartos. Portanto, o resultado da consulta deve apresentar a latitude e longitude do bloco residencial com a maior quantidade de quartos. A primeira parte da nossa solução vai ser dividida nos seguintes passos:"
    },
    {
     "t": "ul",
     "items": [
      "Implementar a consulta SQL na tabela “tabela_temporaria” que já carregamos no Spark para retornar a quantidade máxima de quartos.",
      "Executar a consulta SQL no Spark e, assim, obter um DataFrame do Spark.",
      "Converter o resultado da etapa anterior para um DataFrame do Pandas.",
      "Imprimir o resultado da consulta.",
      "Converter o valor do DataFrame para um valor inteiro."
     ]
    },
    {
     "t": "p",
     "html": "Abaixo, podemos ver o código da nossa solução que reproduz exatamente os passos que descrevemos:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "query1 = &#x27;SELECT MAX(total_rooms) as maximo_quartos FROM tabela_temporaria&#x27;\nq_maximo_quartos = spark.sql(query1)\npd_maximo_quartos = q_maximo_quartos.toPandas()\nprint(&#x27;A quantidade máxima de quartos é: {}&#x27;.format(pd_maximo_quartos[&#x27;maximo_quartos&#x27;]))\nqtd_maximo_quartos = int(pd_maximo_quartos.loc[0,&#x27;maximo_quartos&#x27;])"
    },
    {
     "t": "p",
     "html": "Na última linha do código, tivemos de fazer algumas manipulações para acessar o valor que queremos converter para inteiro. Isso foi necessária porque o retorno é um DataFrame. Depois de executar o programa, obtemos a saída abaixo: A quantidade máxima de quartos é: 0 304 5 0.0 Name: maximo_quartos, dtype: float 6 4 Devemos notar que, na primeira linha da saída, aparecem os valores “0” e “304 5 0.0”, que são, respectivamente, a localização do elemento e o valor dentro do DataFrame. Na linha de baixo, aparece o campo “Name” com o rótulo “máximo_quartos”, nome que associamos ao retorno do SQL. Agora, vamos continuar a solução, que consiste em obter a localização do bloco residencial com a maior quantidade de quartos. Para isso, vamos implementar os seguintes passos:"
    },
    {
     "t": "ul",
     "items": [
      "Implementar a consulta SQL para retornar a latitude e longitude da residência com a quantidade máxima de quartos que obtivemos na execução do programa anterior.",
      "Executar o SQL no Spark e obter o resultado no DataFrame do Spark.",
      "Converter o DataFrame do Spark para o DataFrame do Pandas.",
      "Exibir o resultado."
     ]
    },
    {
     "t": "p",
     "html": "Abaixo, apresentamos o nosso código:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "query2 = &#x27;SELECT longitude, latitude FROM tabela_temporaria WHERE total_rooms = &#x27;+str(qtd\n_maximo_quartos)\nlocalizacao_maximo_quartos = spark.sql(query2)\npd_localizacao_maximo_quartos = localizacao_maximo_quartos.toPandas()\nprint(pd_localizacao_maximo_quartos.head())"
    },
    {
     "t": "p",
     "html": "Logo no início do código, na consulta SQL, convertemos a variável “qtd_maximo_quartos” para String e, em seguida, fizemos a concatenação dela. Outro ponto que precisamos observar é a conversão do DataFrame do Spark para o DataFrame do Pandas através da função “toPandas”. Por fim, na última linha, exibimos o resultado através da função “head” do Pandas DataFrame. A saída do programa é: longitude latitude 0 -117.2 33. 5 8 No caso, havia apenas um bloco residencial com “304 5 0” quartos. O “0” que aparece na segunda linha da saída se refere ao número do registro que, no Python, a indexação de listas e vetores começa na posição zero."
    },
    {
     "t": "h3",
     "html": "Converter Pandas DataFrame para Spark DataFrame"
    },
    {
     "t": "p",
     "html": "Agora, vamos estudar um exemplo que converte um DataFrame do Pandas para um DataFrame no Spark. O nosso exemplo é composto dos seguintes passos:"
    },
    {
     "t": "ul",
     "items": [
      "Geração de dados aleatórios que seguem a distribuição normal com média e desvio-padrão que nós fornecemos. Usamos a biblioteca Numpy para gerar os dados e a Pandas para organizá-los em um DataFrame.",
      "Converter o DataFrame do Pandas para um DataFrame do Spark.",
      "Imprimir a lista de tabelas no catálogo do Spark.",
      "Adicionar a tabela temporária no catálogo do Spark.",
      "Examinar as tabelas no catálogo do Spark novamente."
     ]
    },
    {
     "t": "p",
     "html": "Abaixo, apresentamos o código:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "import pandas as pd\nimport numpy as np\nmedia = 0\ndesvio_padrao=0.1\npd_temporario = pd.DataFrame(np.random.normal(media,desvio_padrao,100))\nspark_temporario = spark.createDataFrame(pd_temporario)\nprint(spark.catalog.listTables())\nspark_temporario.createOrReplaceTempView(&#x27;nova_tabela_temporaria&#x27;)\nprint(spark.catalog.listTables())"
    },
    {
     "t": "p",
     "html": "Demos o nome para a tabela do Spark de “nova_tabela_temporaria”. O primeiro print produz a seguinte saída: <em>[</em> <em>Table(name=&#x27;tabela_temporaria&#x27;, database=None, description=None, tableType=&#x27;TEMPORARY&#x27;,</em> <em>isTemporary=True), Table(name=&#x27;temp&#x27;, database=None, description=None, tableType=&#x27;TEMPORARY&#x27;,</em> <em>isTemporary=True)]</em> São listadas apenas as tabelas que já estavam no catálogo. Depois de executar a função “createOrReplaceTempView”, obtemos a seguinte saída: <em>[</em> <em>Table(name=&#x27;nova_tabela_temporaria&#x27;, database=None, description=None, tableType=&#x27;TEMPORARY&#x27;,</em> <em>isTemporary=True), Table(name=&#x27;tabela_temporaria&#x27;, database=None, description=None,</em> <em>tableType=&#x27;TEMPORARY&#x27;, isTemporary=True), Table(name=&#x27;temp&#x27;, database=None, description=None,</em> <em>tableType=&#x27;TEMPORARY&#x27;, isTemporary=True)]</em> Essa saída inclui informações sobre a última tabela que criamos. Para concluir, precisamos fechar a seção usando o seguinte código:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "spark.stop()"
    }
   ]
  },
  {
   "id": "dicas",
   "modulo": "Módulo 2 · Utilização do PySpark",
   "titulo": "Dicas",
   "blocos": [
    {
     "t": "p",
     "html": "O fato de termos usado o Google Colab para desenvolver nosso projeto facilita bastante o processo, pois é mais fácil realizarmos testes e ajustes sem a necessidade de fazer muitas configurações. Uma boa prática de programação nesse tipo de ambiente é usar uma célula de código para executar as sequências que apresentamos, pois, se houver algum problema, é mais fácil detectar e corrigir. Uma fonte de erros comum é não observar a indentação que, para a maioria das linguagens, não seria problema, mas, no caso do Python, a indentação faz parte da sintaxe para delimitação de blocos lógicos. Quando rodarmos os exemplos, não podemos nos esquecer de instalar os pacotes e as dependências, exatamente como foi apresentado."
    },
    {
     "t": "h3",
     "html": "Utilização do PySpark"
    },
    {
     "t": "p",
     "html": "Neste vídeo, apresentamos os conceitos fundamentais do PySpark e alguns exemplos práticos."
    }
   ]
  },
  {
   "id": "modulo-2-vem",
   "modulo": "Módulo 2 · Utilização do PySpark",
   "titulo": "Vem que eu te explico!",
   "blocos": [
    {
     "t": "p",
     "html": "Os vídeos a seguir abordam os assuntos mais relevantes do conteúdo que você acabou de estudar."
    },
    {
     "t": "h3",
     "html": "Utilização do PySpark"
    },
    {
     "t": "h3",
     "html": "Utilização do PySpark com o pacote Pandas"
    }
   ]
  },
  {
   "id": "modulo-2-quiz",
   "modulo": "Módulo 2 · Utilização do PySpark",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Uma das vantagens de trabalhar com o Spark é que ele oferece suporte para diversas linguagens de programação. Uma dessas linguagens é o Python, que pode ser acessado pela AP PySpark. Essa API possui diversas características que precisam ser compreendidas para desenvolver aplicações de qualidade do Python no Spark. Nesse sentido, selecione a opção correta sobre as características do PySpark:",
     "alternativas": [
      {
       "letra": "A",
       "html": "O PySpark interage com os RDDs exclusivamente por meio de consultas SQL."
      },
      {
       "letra": "B",
       "html": "Uma das vantagens de utilizar o PySpark é que não é necessário fazer a instalação de dependências."
      },
      {
       "letra": "C",
       "html": "Um dos limitantes do PySpark é que a única maneira disponível para interagir com os RDDs do Spark é por meio de listas."
      },
      {
       "letra": "D",
       "html": "Para utilizar o PySpark, é necessário fazer apenas a instalação das dependências e importar o pacote PySpark."
      },
      {
       "letra": "E",
       "html": "Os nós de execução de um processo com o Pyspark são abstratos, ou seja, não são acessíveis diretamente."
      }
     ],
     "correta": "E",
     "explicacao": "O PySpark é uma API do Spark para utilizarmos Python, a fim de desenvolvermos soluções. Nesse sentido, as regras de gerenciamento dos processos são as do Spark, em que não é possível endereçar um nó de processamento individualmente."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "A linguagem de programação Python é utilizada em diversos contextos de aplicação. Em especial, ela é uma referência para aplicações de Ciência de Dados e de Aprendizado de Máquina que, por sua vez, tem no domínio do Big Data o cenário ideal para aplicação. É possível desenvolver aplicações no Spark com Python por meio da API PySpark. Nesse sentido, selecione a opção correta a respeito da programação Python no Spark:",
     "alternativas": [
      {
       "letra": "A",
       "html": "O único modo de manipular dados com os DataFrames é por meio do uso da indexação, similar ao que ocorre com uma matriz."
      },
      {
       "letra": "B",
       "html": "Uma das principais características do Spark é o alto desempenho da manipulação dos dados obtido por meio do uso direto dos RDDs com o PySpark."
      },
      {
       "letra": "C",
       "html": "Os DataFrames facilitam o processo de manipulação dos dados por meio de estruturas similares a planilhas, mas que precisam ser convertidas em RDDs no final da aplicação."
      },
      {
       "letra": "D",
       "html": "Os DataFrames são um recurso do Python que permitem trabalhar com dados heterogêneos que facilita a manipulação de RDDs."
      },
      {
       "letra": "E",
       "html": "A estrutura de dados DataFrame é exclusiva do pacote Pandas do Python, assim como o RDD é um componente exclusivo do Spark."
      }
     ],
     "correta": "D",
     "explicacao": "Os DataFrames são estruturas de dados do Python que pertencem à biblioteca Pandas, muito utilizada para manipular dados heterogêneos, situação recorrente para aplicações de Big Data. Com a utilização do PySpark, é possível fazer a interação entre DataFrames e RDDs e, assim, utilizar diversas funcionalidades que facilitam o processo de desenvolvimento de uma solução."
    }
   ]
  },
  {
   "id": "introducao-e-contextualizacao-3",
   "modulo": "Módulo 3 · Operações de MapReduce com PySpark",
   "titulo": "Introdução e Contextualização",
   "blocos": [
    {
     "t": "p",
     "html": "Atualmente, usamos diversas aplicações distribuídas em nosso dia a dia. Alguns exemplos são serviços na internet, computação móvel e Internet das Coisas. Com a popularização da internet, as aplicações distribuídas ganharam protagonismo, pois começaram a surgir diversas demandas que não precisavam, nem podiam passar por uma abordagem sequencial. Desse modo, houve a necessidade de aplicar técnicas de processamento distribuído. A ideia básica do processamento distribuído é aplicar uma técnica muito conhecida para resolver problemas de computação: <em>dividir para conquistar</em>."
    },
    {
     "t": "p",
     "html": "Divisão Na etapa de divisão, os blocos de dados são separados em pequenas partes gerenciáveis. Conquista Em seguida, vem a etapa da conquista, na qual são realizados cálculos sobre esses dados até que sejam totalmente processados, atingindo, assim, o objetivo da aplicação."
    },
    {
     "t": "p",
     "html": "Esse cenário é uma descrição do paradigma MapReduce, introduzido pela empresa Google por volta de 2004 (HAMSTRA; KARAU; ZAHARIA; KONWINSKI; WENDELL, 201 5). A parte de divisão é chamada de ação <em>Mapeamento</em>, e a recombinação é chamada de ação <em>Redução</em>."
    },
    {
     "t": "p",
     "html": "O MapReduce é uma estratégia de computação com capacidade de processar grandes conjuntos de dados, de maneira distribuída, em várias máquinas."
    },
    {
     "t": "p",
     "html": "A sua essência é mapear um conjunto de dados de entrada em uma coleção de pares (chave, valor) e, em seguida, reduzir todos os pares com a mesma chave. Essa forma de processamento é muito eficiente para aplicações distribuídas, pois quase todos os dados podem ser mapeados em pares (chave, valor). Importante ressaltar que chaves e valores podem ser de qualquer tipo: strings, inteiros, tipos abstratos e até os próprios pares (chave, valor). Um exemplo clássico para utilização de MapReduce é a contagem da frequência de palavras em um texto grande. Essa estratégia pode ser utilizada para fazer classificações e pesquisas distribuídas, aprendizado de máquina e em muitas outras situações práticas que apenas confirmam a importância dessa técnica utilizada pelo Spark."
    }
   ]
  },
  {
   "id": "paradigma-mapreduce",
   "modulo": "Módulo 3 · Operações de MapReduce com PySpark",
   "titulo": "Paradigma MapReduce",
   "blocos": [
    {
     "t": "p",
     "html": "Como vimos, o MapReduce pode ser usado para contar a quantidade de palavras em um arquivo. A ideia é bem simples: a entrada de dados do sistema é um arquivo texto que pode conter palavras repetidas e, no final, o algoritmo produz uma lista com as palavras e a quantidade de vezes que elas apareceram. Na figura abaixo, podemos ver um exemplo de como o MapReduce trabalha no exemplo de contagem de palavras."
    },
    {
     "t": "fig",
     "src": "imagens/tema-04/fig-p26_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo de MapReduce Elaborado por: Sergio Assunção Monteiro",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Analisando o esquema, observamos algumas etapas distintas:"
    },
    {
     "t": "p",
     "html": "Entrada de dados",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Consiste no conjunto de dados que vamos fornecer para o programa. No caso do exemplo, é um arquivo texto com palavras que podem estar repetidas. De modo geral, a entrada de dados de programação distribuída é composta por elementos em uma lista que podem ser tratados de maneira independente ao longo das fases de processamento até que o processo conclua.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Separação",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Os dados são separados em listas, que serão processadas de modo independente.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Mapeamento",
     "destaque": true
    },
    {
     "t": "p",
     "html": "A ideia dessa etapa é aplicar uma função a cada elemento de uma lista e coletar o resultado. Em nosso exemplo, o objetivo é mapear cada palavra no arquivo de entrada em um par chave e valor, considerando que a chave é a palavra e que o número de ocorrências é o valor.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Embaralhamento",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Essa etapa agrupa todos os valores intermediários que possuem a mesma chave de saída. Em nosso exemplo, cada retângulo é composto pelas mesmas palavras."
    },
    {
     "t": "p",
     "html": "Redução",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Precisamos apenas contar o número de valores com a mesma chave. Essa etapa é muito eficiente devido ao processamento das etapas anteriores, pois é um simples processo de contagem."
    },
    {
     "t": "p",
     "html": "Final",
     "destaque": true
    },
    {
     "t": "p",
     "html": "O processo apresenta as palavras com as suas respectivas frequências de repetição. A seguir, vamos analisar alguns exemplos práticos de implementações de MapReduce com o PySpark.",
     "destaque": true
    }
   ]
  },
  {
   "id": "exemplos-praticos",
   "modulo": "Módulo 3 · Operações de MapReduce com PySpark",
   "titulo": "Exemplos Práticos",
   "blocos": [
    {
     "t": "p",
     "html": "Depois de termos conhecido os aspectos teóricos do paradigma MapReduce para programação distribuída, vamos estudar alguns exemplos práticos. Cada um desses exemplos corresponde a uma unidade lógica que deve ser executada em uma célula do Google Colab. Antes de implementar o exemplo, precisamos instanciar uma seção. Para isso, precisamos escrever o código abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "from pyspark import SparkContext\nspark_contexto = SparkContext()"
    },
    {
     "t": "h3",
     "html": "Exemplo 1 - Vetores"
    },
    {
     "t": "p",
     "html": "O objetivo desse exemplo é receber um vetor numérico e, para cada elemento do vetor, aplicar a seguinte função matemática:"
    },
    {
     "t": "p",
     "html": "Para criar o vetor, vamos utilizar o pacote Numpy, importado pelo seguinte código:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "import numpy as np"
    },
    {
     "t": "p",
     "html": "Em seguida, entramos com os dados do vetor, conforme o código abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "vetor = np.array([10, 20, 30, 40, 50])"
    },
    {
     "t": "p",
     "html": "Agora vamos criar um RDD por meio de um SparkContext com o seguinte código:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "paralelo = spark_contexto.parallelize(vetor)"
    },
    {
     "t": "p",
     "html": "O código a seguir nos ajuda a fazer uma rápida verificação do conteúdo da variável “paralelo”:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "print(paralelo)"
    },
    {
     "t": "p",
     "html": "Que produz a seguinte saída: <em>ParallelCollectionRDD</em> <em>[</em> <em>3</em> <em>]</em> <em>at readRDDFromFile at PythonRDD.scala:274</em> Essa saída indica que criamos o RDD com sucesso. Logo, o vetor já está no Spark e podemos aplicar o Mapeamento. Para isso, vamos usar o código abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "mapa = paralelo.map(lambda x : x**2+x)"
    },
    {
     "t": "p",
     "html": "lambda x : x**2+x é uma função lambda que corresponde à função matemática que queremos aplicar aos elementos da entrada de dados. O código paralelo.map faz o mapeamento da função para cada elemento da entrada. Nosso próximo passo é coletar os dados, ou seja, verificar o resultado. Fazemos isso usando o código abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "mapa.collect()"
    },
    {
     "t": "p",
     "html": "Esse código produz exatamente a saída que queremos, sendo ela: <em>[</em> <em>110, 420, 930, 1640, 2550</em> <em>]</em>"
    },
    {
     "t": "h3",
     "html": "Exemplo 2 - Listas"
    },
    {
     "t": "p",
     "html": "Nesse exemplo, o objetivo é contar a frequência das palavras de uma lista. Então, o primeiro passo é entrar com uma lista de palavras, conforme o código abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "paralelo = spark_contexto.parallelize([&#x27;distribuida&#x27;, &#x27;distribuida&#x27;, &#x27;spark&#x27;, &#x27;rdd&#x27;,\n&#x27;spark&#x27;,&#x27;spark&#x27;])"
    },
    {
     "t": "p",
     "html": "Com isso, a variável “paralelo” faz referência ao RDD. O próximo passo é implementar uma função lambda que simplesmente associa o número “1” a uma palavra. O código fica exatamente assim:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "funcao_lambda = lambda x:(x,1)"
    },
    {
     "t": "p",
     "html": "Ou seja, a função recebe uma variável “x” e vai produzir o par (x, 1). Em seguida, vamos aplicar o MapReduce, mas primeiro vamos analisar o código a seguir:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "from operator import add\nmapa = paralelo.map(funcao_lambda).reduceByKey(add).collect()"
    },
    {
     "t": "p",
     "html": "Na primeira linha, importamos o operador “add” que será usado para somar as ocorrências das palavras mapeadas. Já na segunda linha, muitas coisas estão ocorrendo:"
    },
    {
     "t": "ul",
     "items": [
      "Fazemos o mapeamento dos dados da variável “paralelo” para a função lambda, ou seja, para cada palavra criamos um par (palavra, 1).",
      "Em seguida, aplicamos a redução com a função “reduceKey”, que soma as ocorrências e as agrupa pela chave, no caso, pelas palavras.",
      "Na etapa final, dada pela função “collect”, fazemos a coleta dos dados em uma lista que chamamos de “mapa”."
     ]
    },
    {
     "t": "p",
     "html": "Para visualizarmos o resultado, usamos o código abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "for (w, c) in mapa:\nprint(&#x27;{}: {}&#x27;.format(w, c))"
    },
    {
     "t": "p",
     "html": "Esse código percorre a lista “mapa” e imprime cada par formado pela palavra e sua respectiva ocorrência. Abaixo, apresentamos a saída: <em>distribuida: 2</em> <em>spark: 3</em> <em>rdd: 1</em> Para concluir, precisamos fechar a seção com o seguinte código:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "spark_contexto.stop()"
    },
    {
     "t": "h3",
     "html": "Operações de MapReduce com PySpark"
    },
    {
     "t": "p",
     "html": "No vídeo a seguir, apresentaremos os conceitos do paradigma MapReduce no PySpark com exemplos práticos."
    }
   ]
  },
  {
   "id": "modulo-3-vem",
   "modulo": "Módulo 3 · Operações de MapReduce com PySpark",
   "titulo": "Vem que eu te explico!",
   "blocos": [
    {
     "t": "p",
     "html": "Os vídeos a seguir abordam os assuntos mais relevantes do conteúdo que você acabou de estudar."
    },
    {
     "t": "h3",
     "html": "Paradigma MapReduce"
    },
    {
     "t": "h3",
     "html": "Aspectos de Programação Funcional"
    }
   ]
  },
  {
   "id": "modulo-3-quiz",
   "modulo": "Módulo 3 · Operações de MapReduce com PySpark",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "A computação distribuída é naturalmente aplicada para Big Data. Isso ocorre devido às características próprias dos projetos com grandes volumes de dados e todas as complexidades envolvidas. Algumas dessas complexidades se referem à velocidade com que os dados são gerados e processados. Nesse sentido, selecione a opção correta a respeito da computação distribuída no contexto do Spark:",
     "alternativas": [
      {
       "letra": "A",
       "html": "O Spark utiliza a técnica de dividir para conquistar para processar grandes volumes de dados, assim obtém um alto desempenho."
      },
      {
       "letra": "B",
       "html": "Para processar grandes volumes de dados, o Spark utiliza o MapReduce, que faz a separação dos dados em diversas etapas até que eles possam ser processados e recombinados para concluir a solução do problema."
      },
      {
       "letra": "C",
       "html": "A fase de redução consiste na separação dos dados que, posteriormente, são mapeados com as funções que realizarão operações sobre eles."
      },
      {
       "letra": "D",
       "html": "O Spark faz o processamento dos dados que estão agrupados em RDDs por meio da utilização eficiente do armazenamento híbrido."
      },
      {
       "letra": "E",
       "html": "Para que o Spark possa aplicar um processamento eficiente, é necessário que os dados sejam homogêneos, desse modo, eles podem ser particionados em pares chave e valor e, em seguida, tratados na fase de redução."
      }
     ],
     "correta": "B",
     "explicacao": "O MapReduce é uma técnica fundamental na computação distribuída em que os dados são submetidos a duas etapas: a de mapeamento e a de redução. Na fase de mapeamento, são gerados pares chave e valor que, em seguida, são agrupados e processados completando a etapa de Redução. Essa técnica é utilizada pelo Spark e por outros frameworks, como o Hadoop, por exemplo."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "O MapReduce é uma técnica clássica de computação distribuída. Ela é utilizada por vários frameworks, inclusive pelo Spark. O MapReduce, apesar de clássico, é uma técnica muito eficiente para processamento distribuído e é composta por diversas etapas. Nesse sentido, selecione a opção correta a respeito das etapas do MapReduce:",
     "alternativas": [
      {
       "letra": "A",
       "html": "A fase de entrada de dados consiste no tratamento dos dados de modo a evitar que as próximas etapas sejam sobrecarregadas com a detecção de inconsistências nos dados que poderia levar a dificuldades do processamento."
      },
      {
       "letra": "B",
       "html": "A etapa de mapeamento é a parte mais importante do MapReduce, pois direciona como os dados serão separados e, posteriormente, agrupados para obter o resultado."
      },
      {
       "letra": "C",
       "html": "Na fase de embaralhamento, os pares de dados com a mesma chave são agrupados para serem processados posteriormente pela etapa de redução."
      },
      {
       "letra": "D",
       "html": "Quando o processamento dos dados se aproxima da fase final, passam pela etapa de redução que consiste na contagem de ocorrências de cada par com a mesma chave."
      },
      {
       "letra": "E",
       "html": "Na fase de separação, os dados são separados em grupos de pares com a mesma chave que serão processados pela etapa seguinte de redução."
      }
     ],
     "correta": "C",
     "explicacao": "A técnica MapReduce é composta pelas etapas de entrada dos dados, separação, mapeamento, embaralhamento, redução e final. Cada uma dessas etapas é responsável pela computação dos dados, de modo a potencializar a obtenção do processamento distribuído. A ideia básica consiste em separar os dados em pares chave e valor e, em seguida, agrupá-los de tal modo que o processamento de cada etapa seja eficiente. No caso específico da fase de embaralhamento, os pares são agrupados pelos dados com a mesma chave."
    }
   ]
  },
  {
   "id": "introducao-e-contextualizacao-4",
   "modulo": "Módulo 4 · Transformações com PySpark",
   "titulo": "Introdução e Contextualização",
   "blocos": [
    {
     "t": "p",
     "html": "A estrutura de dados fundamental do Apache Spark é o RDD – conjunto de dados distribuídos resilientes. Como já vimos, o alto desempenho do Spark está diretamente vinculado ao funcionamento do RDD. Os dados no Spark RDD são particionados logicamente entre diversos servidores, para que possam ser calculados em diferentes nós do cluster. Devido à importância do RDD, vamos analisar algumas das suas principais características:"
    },
    {
     "t": "p",
     "html": "Computação em memória",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Podemos armazenar dados no Spark RDD. Esse armazenamento independe do volume dos dados. Isso significa que podemos operar com dados informações na memória de acesso rápido."
    },
    {
     "t": "p",
     "html": "Avaliações preguiçosas",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Significa que, ao chamar alguma operação no Spark, o processamento não inicia de imediato. Para que uma execução inicie, é necessário realizar uma ação. Logo que essa ação ocorre, os dados dentro do RDD não podem ser transformados ou disponibilizados."
    },
    {
     "t": "p",
     "html": "Tolerância a falhas",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Os Spark RDDs rastreiam informações para reconstruir, automaticamente, dados perdidos em caso de falha."
    },
    {
     "t": "p",
     "html": "Imutabilidade",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Isso significa que os RDDs não se modificam ao longo do tempo. Essa propriedade garante a consistência dos dados, quando executamos outras operações. Devido ao fato de não podermos fazer alterações no RDD depois de criado, significa que ele só pode ser transformado em novos RDDs. Para isso, aplicamos os processos de transformação que detalharemos mais adiante.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Particionamento",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Todos os conjuntos de dados são particionados logicamente e distribuídos entre os nós do cluster. O objetivo desse particionamento é otimizar o processamento de modo a obtermos paralelismo."
    },
    {
     "t": "p",
     "html": "Persistência",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Existem duas opções de armazenamento dos dados, persistência em memória RAM ou disco. A melhor opção para otimizar desempenho é armazenar os dados na memória RAM devido à sua alta velocidade de acesso. Além disso, temos a possibilidade de extrai-los diretamente da memória. Isso faz com que os RDDs sejam úteis para cálculos rápidos. Portanto, podemos realizar várias operações nos mesmos dados e reutilizá-los. Operações de granulação grossa",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Significa que podemos realizar uma operação em todo o cluster de uma vez por meio de mapas ou filtros."
    },
    {
     "t": "p",
     "html": "Fixação de localização",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Os RDDs têm a capacidade de definir a preferência de posicionamento para computar partições, para que a tarefa fique perto dos dados o máximo possível e, assim, acelere a computação."
    },
    {
     "t": "p",
     "html": "O Spark possui um conjunto de operações que podem ser executadas em RDD. Uma operação, basicamente, é um método que pode ser aplicado em um RDD para realizar determinada tarefa. O RDD suporta dois tipos de operações:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Transformação",
       "html": "São as operações aplicadas ao RDD para criar um RDD."
      },
      {
       "t": "cartao",
       "titulo": "Ações",
       "html": "São as operações aplicadas ao RDD com o objetivo de o Spark realizar cálculos e enviar os resultados de volta ao Driver Program."
      }
     ]
    },
    {
     "t": "p",
     "html": "Por padrão, todas as transformações no RDD são “preguiçosas” –do inglês lazy. Isso quer dizer que os cálculos no RDD não serão feitos até que apliquemos uma ação. Como vimos, uma das propriedades dos RDDs é a imutabilidade. Embora não sejamos capazes de alterar o RDD, podemos transformá-lo, ou seja, podemos criar outro RDD e aplicar uma ação."
    }
   ]
  },
  {
   "id": "transformacoes",
   "modulo": "Módulo 4 · Transformações com PySpark",
   "titulo": "Transformações",
   "blocos": [
    {
     "t": "p",
     "html": "As transformações do Spark RDD são funções que recebem um RDD como entrada e produzem um ou mais RDDs como saída. Eles não modificam o RDD de entrada, pois os RDDs são imutáveis. A ideia é transformar um conjunto de dados de entrada no conjunto que queremos obter. Por definição, elas são operações preguiçosas (lazy evaluations), ou seja, os novos RDDs são criados apenas depois da execução de uma operação classificada como ação. Portanto, a transformação cria um conjunto de dados a partir de um existente. Ainda sobre o processo preguiçoso das transformações, quando aplicamos uma transformação em qualquer RDD, ela não será executada de imediato. O Spark vai criar um DAG (Grafo Dirigido Acíclico), com as seguintes informações: operação aplicada, a RDD origem e a função usada para a transformação. Apenas quando aplicarmos uma ação, serão realizados os cálculos sobre o RDD. Existem dois tipos de transformações: transformação estreita e transformação ampla. A seguir, vamos analisar cada uma dessas transformações."
    },
    {
     "t": "h3",
     "html": "Transformações estreitas"
    },
    {
     "t": "p",
     "html": "São transformações resultantes da aplicação de funções de mapeamento e de filtragem. Os dados se originam de uma única partição. Essa característica é chamada de autossuficiência. Portanto, as partições de um RDD de saída possuem registros que se originam de uma única partição no RDD pai. Além disso, o Spark utiliza apenas um subconjunto de partições para obter o resultado. O Spark agrupa as transformações estreitas como um estágio conhecido como pipelining. A ideia do pipelining é fazer um processamento com a maior quantidade de operações em uma única partição de dados. Como exemplos de funções de transformações estreitas, podemos citar:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "map() flatMap()",
       "html": "É usada para aplicar a transformação em cada Faz o nivelamento das colunas do conjunto de elemento de uma fonte de dados e retorna um dados resultante depois de aplicar a função em novo conjunto de dados. Os dados podem ser cada elemento e retorna um novo conjunto de RDD, DataFrame ou Dataset. dados."
      },
      {
       "t": "cartao",
       "titulo": "mapPartitions(): sample()",
       "html": "É parecida com a função map(). No caso, Retorna um subconjunto aleatório dos dados de executa a função de transformação em cada entrada. partição de dados."
      },
      {
       "t": "cartao",
       "titulo": "filter union()",
       "html": "Faz uma filtragem dos registros de uma fonte Retorna a união de dois conjuntos de dados de de dados. entrada."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Transformações amplas"
    },
    {
     "t": "p",
     "html": "Em alguns casos, os dados necessários para realizar os cálculos com os registros em uma única partição podem estar em muitas partições. Nessas situações, é necessário realizar movimentos de dados entre as partições para executar as transformações. Por isso, são chamadas de transformações amplas. Elas também são conhecidas como transformações aleatórias, pois podem depender de uma mistura aleatória. Como exemplos de funções de transformações amplas, podemos citar:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Intersection()",
       "html": "Retorna a interseção de dois RDDs."
      },
      {
       "t": "cartao",
       "titulo": "distinct()",
       "html": "Retorna um novo RDD com os elementos distintos de um RDD de origem."
      },
      {
       "t": "cartao",
       "titulo": "groupByKey()",
       "html": "É aplicada sobre um conjunto de dados de pares (K, V) – K representa a chave (Key) e V representa o valor (Value) - e retorna um conjunto de dados de pares agrupados pelas chaves."
      },
      {
       "t": "cartao",
       "titulo": "reduceByKey()",
       "html": "Também opera sobre um conjunto de dados de pares (K, V) e retorna um conjunto de dados de pares (K, V) em que os valores para cada chave são agregados, usando a função redução que deve ser do tipo (V, V) = &gt; V."
      },
      {
       "t": "cartao",
       "titulo": "sortByKey()",
       "html": "Opera sobre um conjunto de dados de pares (K, V) e retorna um conjunto de dados de pares (K, V) ordenados por K."
      },
      {
       "t": "cartao",
       "titulo": "join()",
       "html": "Combina os campos de duas fontes de dados usando valores comuns."
      },
      {
       "t": "cartao",
       "titulo": "coalesce()",
       "html": "Utiliza uma partição existente para que menos dados sejam misturados. Usando isso, podemos diminuir o número de partições."
      }
     ]
    }
   ]
  },
  {
   "id": "acoes",
   "modulo": "Módulo 4 · Transformações com PySpark",
   "titulo": "Ações",
   "blocos": [
    {
     "t": "p",
     "html": "Uma ação no Spark retorna o resultado dos cálculos no RDD. Para realizar o processamento, uma ação utiliza o DAG para carregar os dados no RDD original, realizar todas as transformações intermediárias e retornar os resultados para o Driver Program ou gravá-los no sistema de arquivos. Ou seja, as ações são operações sobre os RDDs que produzem valores e não RDD. Alguns exemplos de ações são:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "first():",
       "html": "Retorna o primeiro elemento no RDD."
      },
      {
       "t": "cartao",
       "titulo": "take()",
       "html": "Retorna um vetor com os primeiros n elementos do conjunto de dados, sendo que n é um parâmetro da função."
      },
      {
       "t": "cartao",
       "titulo": "reduce()",
       "html": "Faz a agregação dos elementos de um conjunto de dados por meio de funções."
      },
      {
       "t": "cartao",
       "titulo": "collect():",
       "html": "Retorna os elementos do conjunto de dados como um vetor."
      },
      {
       "t": "cartao",
       "titulo": "count()",
       "html": "Retorna a quantidade de elementos no RDD."
      }
     ]
    }
   ]
  },
  {
   "id": "um-exemplo-pratico",
   "modulo": "Módulo 4 · Transformações com PySpark",
   "titulo": "Um exemplo prático",
   "blocos": [
    {
     "t": "p",
     "html": "Agora, vamos desenvolver um exemplo que envolve as operações de transformações e de ações. O primeiro passo é instanciar um SparkContext, utilizando o código abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "from pyspark import SparkContext\nspark_contexto = SparkContext()"
    },
    {
     "t": "p",
     "html": "Agora vamos fornecer uma lista de entrada e transformá-la em um RDD:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "lista = [1, 2, 3, 4, 5, 3]\nlista_rdd = spark_contexto.parallelize(lista)"
    },
    {
     "t": "p",
     "html": "Em seguida, vamos executar a ação de contar os elementos do RDD. Para isso, devemos implementar o seguinte código:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "lista_rdd.count()"
    },
    {
     "t": "p",
     "html": "Essa ação vai produzir na saída o valor: 6. Agora, vamos criar uma função lambda que recebe um número como parâmetro e retorna um par formador pelo número do parâmetro e pelo mesmo número multiplicado por 10. Abaixo, apresentamos o código:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "par_ordenado = lambda numero: (numero, numero*10)"
    },
    {
     "t": "p",
     "html": "Nesse próximo passo, vamos aplicar a transformação “flatMap” com a ação “collect” da função lambda para a “lista_rdd”:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "lista_rdd.flatMap(par_ordenado).collect()"
    },
    {
     "t": "p",
     "html": "Esse código vai produzir a saída: <em>[</em> <em>1, 10, 2, 20, 3, 30, 4, 40, 5, 50, 3, 30</em> <em>]</em> Agora, vamos aplicar a transformação “map” com a ação “collect” da função lambda para a “lista_rdd”:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "lista_rdd.map(par_ordenado).collect()"
    },
    {
     "t": "p",
     "html": "Que vai produzir a saída: <em>[(</em> <em>1, 10</em> <em>)</em> <em>,</em> <em>(</em> <em>2, 20</em> <em>)</em> <em>,</em> <em>(</em> <em>3, 30</em> <em>)</em> <em>,</em> <em>(</em> <em>4, 40</em> <em>)</em> <em>,</em> <em>(</em> <em>5, 50</em> <em>)</em> <em>,</em> <em>(</em> <em>3, 30</em> <em>)]</em> Para concluir, precisamos fechar a seção com o código abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "spark_contexto.stop()"
    },
    {
     "t": "h3",
     "html": "Transformações com PySpark"
    },
    {
     "t": "p",
     "html": "Neste vídeo apresentamos os conceitos sobre Transformações com PySpark."
    }
   ]
  },
  {
   "id": "modulo-4-vem",
   "modulo": "Módulo 4 · Transformações com PySpark",
   "titulo": "Vem que eu te explico!",
   "blocos": [
    {
     "t": "p",
     "html": "Os vídeos a seguir abordam os assuntos mais relevantes do conteúdo que você acabou de estudar."
    },
    {
     "t": "h3",
     "html": "Transformações"
    },
    {
     "t": "h3",
     "html": "Ações"
    }
   ]
  },
  {
   "id": "modulo-4-quiz",
   "modulo": "Módulo 4 · Transformações com PySpark",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "O Apache Spark é um framework de código aberto aplicado para projetos de Big Data. Atualmente, é o mais bem-sucedido framework para Big Data. Isso ocorre por várias características estruturais para armazenar e processar os dados. Em relação ao armazenamento de dados, o Spark utiliza o RDD. Nesse sentido, selecione a opção correta a respeito do RDD do Spark:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Uma das limitações da utilização dos RDDs é que somente é possível realizar operações parciais nos clusters, sendo necessário fazer o particionamento dos dados para obter o resultado."
      },
      {
       "letra": "B",
       "html": "Os dados disponíveis nos RDDs são acessados sequencialmente de modo a otimizar a tolerância a falhas e garantir a consistência dos resultados."
      },
      {
       "letra": "C",
       "html": "Devido ao grande de volume de dados que uma aplicação pode trabalhar, o Spark faz uma organização eficiente dos dados por meio de uma combinação dos dados entre as memórias primária e secundária."
      },
      {
       "letra": "D",
       "html": "Os RDDs são caracterizados como estruturas de dados dinâmicas que podem sofrer alterações ao longo do processamento de modo a otimizar o desempenho da aplicação."
      },
      {
       "letra": "E",
       "html": "Uma das características do Spark é o processamento preguiçoso que, ao iniciar, indisponibiliza os dados do RDD para outras aplicações."
      }
     ],
     "correta": "E",
     "explicacao": "O RDD é a unidade estrutural fundamental do Spark e é por meio dela que as operações podem ser executadas. Entre suas características estão a computação em memória, as avaliações preguiçosas, a tolerância a falhas, a imutabilidade, o particionamento e a persistência, entre outras. Cada uma delas fornece recursos para que o Spark utilize os dados de modo a otimizar o processamento e garantir a consistência deles ao longo da execução do processo."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "As aplicações de Big Data demandam técnicas específicas de tratamento. Além do grande volume e da variedade de dados, existem questões associadas à periodicidade com que esses dados são gerados e à expectativa de tempo que devem ser processados. Nesse sentido, o Spark utiliza duas categorias de operações que se complementam para processar os dados: as transformações e as ações. Selecione a opção correta a respeito das categorias transformações e ações do Spark:",
     "alternativas": [
      {
       "letra": "A",
       "html": "As transformações não executam o processamento de imediato, apenas criam novos conjuntos de dados a partir dos que já existem."
      },
      {
       "letra": "B",
       "html": "Para otimizar o processamento dos dados, o Spark aplica ações, que são responsáveis por criar grupos de pares de chave e valor que serão processados posteriormente pelas transformações."
      },
      {
       "letra": "C",
       "html": "As transformações modificam os dados dos RDDs de modo a fazer um pré-processamento que reduz a quantidade de operações necessárias quando as ações forem aplicadas."
      },
      {
       "letra": "D",
       "html": "As transformações estreitas são responsáveis por modificar pequenas partições dos dados que irão impactar na redução de operações quando forem aplicadas as ações."
      },
      {
       "letra": "E",
       "html": "As transformações e ações podem ser executadas simultaneamente ao longo do processamento de RDDs com o objetivo de otimizar o tempo de execução de um processo no Spark."
      }
     ],
     "correta": "A",
     "explicacao": "As operações do Spark para processamento de dados são classificadas em transformações e ações. Ambas são essenciais no ciclo de vida de processamento e têm responsabilidades distintas com o objetivo de otimizar o tempo de processamento dos dados. No caso das transformações, elas não executam o processamento imediato dos dados, mas criam dados a partir de RDDs existentes que serão utilizados posteriormente pelas ações. Esse processo é chamado de processamento preguiçoso."
    }
   ]
  },
  {
   "id": "conclusao",
   "modulo": "Conclusão",
   "titulo": "Considerações finais",
   "blocos": [
    {
     "t": "p",
     "html": "Ao longo do texto, estudamos sobre o framework Spark. Vimos que o conhecimento dos conceitos do Spark é fundamental para entendermos o seu alto desempenho para operar com aplicações de Big Data. Estudamos aspectos práticos do Spark por meio do PySpark, uma API do Spark que viabiliza o desenvolvimento de projetos na linguagem de programação Python. Vimos, ainda, aplicações de MapReduce para manipularmos conjuntos de dados por meio de programação distribuída. As aplicações de Big Data estão espalhadas por diversas áreas da sociedade e, as que ainda não estão mapeadas, farão parte desse ecossistema, pois a integração é uma necessidade. Uma das consequências diretas da análise desse cenário é que há muitas oportunidades para desenvolver aplicações para atender a essa demanda. Portanto, investir no conhecimento dessa área é uma ótima escolha que pode criar muitas oportunidades de desenvolvimento profissional."
    },
    {
     "t": "callout",
     "titulo": "Podcast",
     "html": "Neste podcast, apresentaremos os principais fundamentos de desenvolvimento de Spark com Python."
    },
    {
     "t": "callout",
     "titulo": "Explore +",
     "html": "Para aprofundar os seus conhecimentos no conteúdo estudado: Acesse o site oficial do Spark e aprenda mais sobre a arquitetura e os componentes do ecossistema dele. Acesse o site oficial do Pandas com PySpark, no qual você vai encontrar diversos exemplos práticos que vão ajudá-lo a solidificar os conceitos."
    },
    {
     "t": "h3",
     "html": "Referências"
    },
    {
     "t": "p",
     "html": "<em>Practical Apache Spark:</em> CHELLAPPAN, S.; GANESAN, D. Using the Scala API. Apress, 2018.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "CLUSTER Mode Overview. Consultado na Internet em: 10 out. 2021."
    },
    {
     "t": "p",
     "html": "GOOGLE Colab. Consultado na Internet em: 10 out. 2021."
    },
    {
     "t": "p",
     "html": "HAMSTRA, M.; KARAU, H.; ZAHARIA, M.; KONWINSKI, A.; WENDELL, P.: Data Analytics. OReilly Media, 201 5. <em>Learning Spark:</em> Lightning-Fast Big"
    }
   ]
  }
 ],
 "capa": "imagens/tema-04/fig-p6_1.jpg"
};
