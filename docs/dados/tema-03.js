window.TEMAS = window.TEMAS || {};
window.TEMAS["tema-03"] = {
 "disciplina": "Tópicos de Big Data em Python",
 "tema": "Tema 3 - Hadoop e Armazenamento de Dados",
 "subtitulo": "Arquitetura do Hadoop, seu ecossistema e suas soluções; comparação entre sistema de arquivos distribuídos do Hadoop (HDFS) e sistema de gerência de banco de dados relacionais (RDBMS); conceitos de data lake.",
 "autor": "Prof. Sérgio Assunção Monteiro",
 "online": "https://conteudo.ensineme.com.br/ti/02508?brand=estacio",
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
     "html": "Compreender a tecnologia Hadoop e os aspectos fundamentais do seu ecossistema cria oportunidades concretas para o profissional de tecnologia da informação gerenciar uma infraestrutura complexa e desenvolver aplicações para uma das áreas que mais cresce na atualidade: Big Data."
    },
    {
     "t": "h3",
     "html": "Preparação"
    },
    {
     "t": "p",
     "html": "Para reproduzir os exemplos que apresentaremos ao longo deste material, você vai precisar do sistema operacional Windows e dos programas PyCharm e Java 8 instalados em seu computador. Além disso, também precisará do Hadoop."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "ul",
     "items": [
      "Analisar a arquitetura do Hadoop",
      "Comparar os sistemas HDFS e RDBMS",
      "Reconhecer conceitos de Data Lake"
     ]
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "As aplicações de Big Data estão em praticamente todos os setores da sociedade moderna: educação, economia, serviços comerciais e públicos, entretenimento e muitas outras áreas. Esses sistemas combinam características relacionadas ao volume, à variedade e à velocidade de crescimento e processamento dos dados, o que torna os processos de desenvolvimento e gerenciamento um grande desafio. Nesse cenário de oportunidades e desafios, foi desenvolvido pela Apache Foundation o framework Hadoop, uma biblioteca de software que permite o processamento distribuído de grandes conjuntos de dados por meio de clusters de computadores usando modelos de programação simples. As primeiras aplicações do Hadoop ocorreram em empresas de internet que naturalmente possuem diversos problemas de Big Data; devido ao seu sucesso, ele foi aplicado em muitas outras áreas. Ao longo deste conteúdo, estudaremos os conceitos relacionados à tecnologia do Hadoop e trataremos dos aspectos de sua arquitetura e de seu ecossistema. Além disso, desenvolveremos alguns exemplos práticos que nos ajudarão a entender o funcionamento do Hadoop e, assim, adquirir uma visão mais clara sobre suas aplicações e limitações."
    }
   ]
  },
  {
   "id": "introducao-e-contextualizacao",
   "modulo": "Módulo 1 · Arquitetura do Hadoop",
   "titulo": "Introdução e contextualização",
   "blocos": [
    {
     "t": "p",
     "html": "Atualmente, muitas aplicações envolvem grandes volumes de dados, como as transações financeiras on-line, a produção e o compartilhamento de conteúdo nas redes sociais e os estudos nas áreas da biologia genética. Esses são apenas alguns exemplos que nos ajudam a ilustrar como situações semelhantes a essas estão inseridas no nosso cotidiano. Essas aplicações fazem parte do que conhecemos como Big Data. Esse termo da língua inglesa foi incorporada ao nosso dia a dia para descrever um conjunto de tecnologias que gerencia aplicações complexas associadas à expressão <em>5Vs</em>, que descreve as características fundamentais das aplicações de Big Data (ISHWARAPPA; ANURADHA, 2015):"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Volume",
       "html": "Trata da quantidade de dados gerada e coletada pelas aplicações. Normalmente, uma aplicação é classificada como Big Data quando trabalha com um volume de dados da ordem de Petabytes (PB), sendo que um 1 PB corresponde a 1.024 Terabytes."
      },
      {
       "t": "cartao",
       "titulo": "Variedade",
       "html": "Os dados são encontrados em diversos formatos, podendo ser estruturados e não estruturados. É bastante comum trabalhar nesse tipo de aplicação com dados disponíveis em tabelas, arquivos texto e JSON, por exemplo."
      },
      {
       "t": "cartao",
       "titulo": "Velocidade",
       "html": "Essa característica está relacionada tanto com a velocidade com a qual os dados são gerados quanto com a que são processados."
      },
      {
       "t": "cartao",
       "titulo": "Veracidade",
       "html": "Trata da questão fundamental da qualidade dos dados. Em especial, nesse tipo de aplicação, com tantas variáveis para se controlar, é muito importante aplicar técnicas e usar ferramentas para garantir a integridade e a qualidade dos dados e evitar processamentos desnecessários."
      },
      {
       "t": "cartao",
       "titulo": "Valor",
       "html": "Essa característica está relacionada à recompensa que se espera obter ao trabalhar com aplicações de Big Data. Dados em grandes volumes são muito úteis em estudos estatísticos para descobrir padrões e adquirir conhecimento."
      }
     ]
    },
    {
     "t": "p",
     "html": "As tecnologias que compõem as aplicações de Big Data são modernas e ainda estão se expandindo. Isso ocorre no caso concreto da popularização da computação em nuvem e da internet das coisas, que aumentam ainda mais a abrangência de Big Data. Para que possamos lidar com toda a complexidade que envolve as aplicações de Big Data, precisamos de uma tecnologia que gerencie todos esses recursos computacionais de hardware e software. Uma das tecnologias que obteve mais sucesso com essa finalidade é o framework Hadoop, nosso foco neste conteúdo."
    }
   ]
  },
  {
   "id": "a-arquitetura-hadoop",
   "modulo": "Módulo 1 · Arquitetura do Hadoop",
   "titulo": "A arquitetura Hadoop",
   "blocos": [
    {
     "t": "p",
     "html": "O Hadoop é uma tecnologia de framework de software livre desenvolvida pela Apache Foundation, sendo aplicado no armazenamento e no processamento de dados de grandes volumes, ou seja, em Big Data. Além da distribuição livre da Apache, o Hadoop possui outras distribuições, como:"
    },
    {
     "t": "ul",
     "items": [
      "Cloudera;",
      "Hortonworks;",
      "MapR;",
      "IBM;",
      "Microsoft Azure;",
      "Amazon Web Services Elastic MapReduce Hadoop Distribution."
     ]
    },
    {
     "t": "p",
     "html": "Todos esses fornecedores têm suas soluções baseadas no Hadoop Apache, fator que analisaremos mais adiante."
    },
    {
     "t": "p",
     "html": "[...] a tecnologia Hadoop possui um sistema de cluster que funciona basicamente como uma arquitetura mestre-escravo. Essa estrutura permite armazenar e processar grandes volumes de dados em paralelo."
    },
    {
     "t": "p",
     "html": "(WHITE, 2015, n.p.)"
    },
    {
     "t": "p",
     "html": "As grandes empresas da internet, como Facebook, Yahoo, Google, Twitter e LinkedIn, entre outras, usam o Hadoop pela natureza de suas aplicações, ou seja, pelos diferentes tipos de dados. Esses dados podem ser:"
    },
    {
     "t": "ul",
     "items": [
      "Estruturados, como tabelas e planilhas;"
     ]
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p4_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "ul",
     "items": [
      "Não estruturados, como logs, corpo de e-mails e texto de blogs;",
      "Semiestruturados, como metadados de arquivos de mídia, XML e HTML."
     ]
    },
    {
     "t": "callout",
     "titulo": "Resumindo",
     "html": "Essas aplicações possuem todas as características dos 5Vs de aplicações de Big Data. Isso ajudou bastante na divulgação e no aperfeiçoamento do framework Hadoop ao longo dos anos. Além disso, muitas organizações de grande porte, de modo geral, como empresas governamentais e prestadores de serviços financeiros e de saúde, por exemplo, também utilizam o Hadoop. A arquitetura do Hadoop é formada por quatros componentes principais:"
    },
    {
     "t": "ul",
     "items": [
      "MapReduce (modelo de programação paralela)",
      "HDFS (sistema de arquivos distribuídos do Hadoop)",
      "YARN (Yet Another Resource Negociator)",
      "Utilitários comuns do Hadoop (Hadoop Common)"
     ]
    },
    {
     "t": "p",
     "html": "A imagem a seguir apresenta uma visão geral da arquitetura do Hadoop."
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p5_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Visão geral da arquitetura do Hadoop",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Ainda sobre a arquitetura do Hadoop, quando usamos o termo “cluster”, estamos nos referindo a um único nó do tipo mestre (master) com vários nós escravos (slave). O nó mestre inclui rastreador de trabalhos (job tracker), rastreador de tarefas (task trackers), Name Node e Data Node. Os nós escravos, por sua vez, possuem DataNode e Task Tracker. Vamos analisar esses componentes com mais detalhes."
    },
    {
     "t": "h3",
     "html": "MapReduce"
    },
    {
     "t": "p",
     "html": "Para realizar o processamento paralelo dos dados, o Hadoop utiliza um mecanismo chamado de MapReduce. Trata-se de uma estrutura que trabalha com duas etapas distintas."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Mapeamento dos dados",
       "html": "Essa etapa coleta os dados de entrada e os converte em um conjunto de dados que pode ser processado como um par do tipo valor e chave."
      },
      {
       "t": "cartao",
       "titulo": "Redução dos dados",
       "html": "O resultado da fase de mapeamento é consumido pela tarefa de redução. Em seguida, os dados são processados até se atingir o objetivo da aplicação."
      }
     ]
    },
    {
     "t": "p",
     "html": "O MapReduce é a base fundamental para que o Hadoop possa ter um bom desempenho computacional. Quando se trabalha com aplicações de Big Data, não há como aplicar o processamento serial. Analisemos de forma mais detalhada as fases do MapReduce."
    },
    {
     "t": "h3",
     "html": "Fase de mapeamento"
    },
    {
     "t": "p",
     "html": "A entrada da fase de mapeamento é um conjunto de dados passado para a função Map. Essa função divide esses blocos de dados em tuplas, que são pares do tipo valor e chave. Tais pares são enviados para a fase de redução após a de mapeamento, que é dividida nas seguintes etapas:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Leitor de registros (record reader)",
       "html": "Divide os dados de entrada em pares de chave e valor para serem enviados como entrada para o mapeador. A chave a que nos referimos possui informações de localização, enquanto o valor são os dados associados a ela."
      },
      {
       "t": "cartao",
       "titulo": "Mapeador",
       "html": "Função definida pelo usuário que faz o processamento das tuplas obtidas do leitor de registros. Essa função não gera nenhum par do tipo chave-valor."
      },
      {
       "t": "cartao",
       "titulo": "Combinador (combiner)",
       "html": "É usado entre o mapeador e o redutor para reduzir o volume de transferência de dados entre ambos."
      },
      {
       "t": "cartao",
       "titulo": "Particionador",
       "html": "Tem duas funções principais: buscar pares de chave-valor gerados nas fases do mapeador e gerar os fragmentos correspondentes a cada redutor."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Fase de redução"
    },
    {
     "t": "p",
     "html": "A função reduce combina as tuplas geradas pela fase de mapeamento e aplica as operações necessárias para processar os dados, que, em seguida, são enviados para o nó de saída final. O processamento dos dados é sempre feito na fase de redução. Ela é dividida nas seguintes etapas:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Embaralhamento e classificação",
       "html": "O processo em que o mapeador gera os pares intermediários chave-valor e os transfere para a fase de redução é conhecido como embaralhamento (é bastante comum usar o termo em inglês shuffle). Por meio da aplicação do processo de embaralhamento, o sistema pode classificar os dados com o uso de seus pares chave-valor. Perceba aqui o benefício desse processo: à medida que algumas tarefas de mapeamento são concluídas, o embaralhamento já começa, ou seja, o processamento dos dados não espera pela conclusão da tarefa feita pelo mapeador."
      },
      {
       "t": "cartao",
       "titulo": "Redução",
       "html": "Essa tarefa agrupa as tuplas geradas a partir do mapeamento e, em seguida, aplica os processos de classificação e agregação nesses pares de chaves e valores."
      },
      {
       "t": "cartao",
       "titulo": "Gravação da saída",
       "html": "Quando todas as operações são executadas, os pares de chaves e valores são gravados em arquivo. Cada registro é gravado em uma nova linha, e a chave e o valor são separados por espaço."
      }
     ]
    },
    {
     "t": "h3",
     "html": "HDFS (sistema de arquivos distribuídos Hadoop)"
    },
    {
     "t": "p",
     "html": "O sistema de arquivos distribuídos do Hadoop, mais conhecido como HDFS (Hadoop Distributed File System), é responsável pelo armazenamento de dados em um cluster do Hadoop. O HDFS foi projetado para trabalhar com grandes volumes de dados em hardware comum, isto é, em dispositivos baratos, como computadores pessoais."
    },
    {
     "t": "p",
     "html": "Trata-se de um sistema que tem tolerância a falhas e, além disso, fornece alta disponibilidade para a camada de armazenamento e os outros dispositivos presentes nesse cluster do Hadoop."
    },
    {
     "t": "p",
     "html": "A arquitetura do HDFS, por meio dos componentes NameNode e DataNode, utiliza um sistema de arquivos distribuídos que proporciona alto desempenho no acesso aos dados em clusters Hadoop. Esses arquivos podem ser expandidos, ou seja, são altamente escaláveis. Vamos entender os componentes do HFDS de maneira mais detalhada:"
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p7_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "NameNode",
       "html": "Desempenha o papel de “mestre” em um cluster Hadoop que gerencia o Datanode (nós “escravos”). Ele tem como objetivo o armazenamento dos dados sobre os dados, ou seja, os metadados. Os logs de transações que servem para rastrear a atividade do usuário em um cluster Hadoop são um exemplo de metadados. Os NameNodes gerenciam os DataNodes por meio das operações de abrir, excluir, criar, replicar, renomear e fechar arquivos."
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p7_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Metadados",
       "html": "Contêm informações sobre os arquivos, como nomes, tamanhos e informações sobre a localização (número ou ids do bloco) do DataNode em que o NameNode faz o armazenamento. Essas informações são úteis para encontrar o DataNode mais próximo. Como consequência, as operações de comunicação ficam mais rápidas."
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p7_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "DataNode",
       "html": "Desempenha o papel de “escravo”. A principal utilização dos DataNodes é armazenar os dados em um cluster Hadoop. A quantidade de DataNodes pode ser muito grande, aumentando, assim, a capacidade de armazenamento que o cluster Hadoop pode realizar."
      }
     ]
    },
    {
     "t": "h3",
     "html": "YARN (Yet Another Resource Negociator)"
    },
    {
     "t": "p",
     "html": "YARN é o componente estrutural sobre o qual funciona o MapReduce. Ele realiza duas operações distintas:"
    },
    {
     "t": "h3",
     "html": "Agendamento de tarefas"
    },
    {
     "t": "p",
     "html": "O objetivo é dividir uma grande tarefa em tarefas menores para que elas possam ser atribuídas a vários nós escravos em um cluster do Hadoop. Dessa forma, o desempenho do processamento será maximizado. É o agendador de tarefas que faz o controle das prioridades de execução das tarefas, considerando aspectos, como sua importância e dependências em relação às demais tarefas e quaisquer outras informações, como o tempo para conclusão do trabalho, por exemplo."
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p8_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Gerenciamento de recursos - ResourceManager"
    },
    {
     "t": "p",
     "html": "Faz o controle de todos os recursos disponibilizados para a execução de uma tarefa em um cluster Hadoop. Relacionado ao gerenciador de recursos está o gerenciador de dados (NodeManager), que é o agente de estrutura por máquina responsável pelos containers por meio do monitoramento do uso de recursos (CPU, memória, disco e rede) e do envio de relatórios de uso para o gerenciador de recursos."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "A ideia fundamental do YARN é dividir as funcionalidades de gerenciamento de recursos e agendamento/ monitoramento de tarefas em daemons (processos que executam em background) separados."
    },
    {
     "t": "h3",
     "html": "Utilitários comuns do Hadoop (Hadoop Common)"
    },
    {
     "t": "p",
     "html": "Os utilitários comuns do Hadoop são as bibliotecas e aplicações que oferecem suporte para ele. Eles são usados para executar as aplicações no cluster Hadoop pelos componentes HDFS, YARN e MapReduce. De forma semelhante à que ocorre nos demais módulos do Hadoop, os utilitários assumem que as falhas de hardware são comuns e que devem ser tratadas automaticamente no software pelo Hadoop Framework."
    },
    {
     "t": "p",
     "html": "Os utilitários Hadoop também são conhecidos como núcleo do Hadoop (Hadoop Core). De fato, o pacote de utilitários fornece serviços essenciais e processos básicos, como a abstração do sistema operacional e do seu respectivo sistema de arquivos."
    },
    {
     "t": "p",
     "html": "Esse pacote também contém os arquivos Java Archive (JAR) e os scripts necessários para iniciar o Hadoop. Além disso, também podemos encontrar no pacote de utilitários códigos-fontes, documentação e informações sobre as contribuições de diferentes projetos da comunidade Hadoop."
    }
   ]
  },
  {
   "id": "vantagens-e-desvantagens-do-hadoop",
   "modulo": "Módulo 1 · Arquitetura do Hadoop",
   "titulo": "Vantagens e desvantagens do Hadoop",
   "blocos": [
    {
     "t": "p",
     "html": "Como vimos até agora, a arquitetura Hadoop é complexa: utilizá-lo para desenvolver um projeto exige bastante estudo. Por outro lado, as aplicações de Big Data fazem parte do nosso cotidiano; por isso, precisamos investir na compreensão das tecnologias para desenvolver soluções. Nesse sentido, vamos analisar as vantagens e as desvantagens da tecnologia do Hadoop para termos uma visão mais clara da aplicação dessa tecnologia na resolução de problemas práticos."
    },
    {
     "t": "h3",
     "html": "Vantagens do Hadoop"
    },
    {
     "t": "p",
     "html": "Entre as principais vantagens do Hadoop, temos:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Escalabilidade",
       "html": "O Hadoop foi projetado desde o início para trabalhar com grandes volumes de dados. Para isso, os componentes da sua arquitetura lidam com diferentes aspectos do armazenamento e do processamento de dados distribuídos em diferentes nós da infraestrutura que aplicamos na solução."
      },
      {
       "t": "cartao",
       "titulo": "Redução de custos",
       "html": "A distribuição Apache do Hadoop é de um software livre. Além disso, ele não requer uma infraestrutura de hardware especial, podendo utilizar equipamentos comuns."
      },
      {
       "t": "cartao",
       "titulo": "Flexibilidade",
       "html": "O Hadoop é capacitado para trabalhar com diferentes tipos de dados tanto estruturados como não estruturados. Dessa forma, as empresas podem aplicar suas estratégias para gerar valor a partir da composição e da análise desses dados."
      },
      {
       "t": "cartao",
       "titulo": "Velocidade",
       "html": "Os componentes da arquitetura do Hadoop, como o HDFS e o MapReduce, são projetados respectivamente para gerenciar e processar dados com a aplicação de estruturas de dados e estratégias de algoritmos que otimizam a operação dos processos."
      },
      {
       "t": "cartao",
       "titulo": "Tolerância a falhas",
       "html": "O Hadoop utiliza um processo de replicação dos dados entre os nós do cluster de modo que, se houver falha em algum nó, haverá outra cópia disponível para uso."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Desvantagens do Hadoop"
    },
    {
     "t": "p",
     "html": "Analisaremos agora algumas das principais desvantagens do Hadoop. Entre elas, estão:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Preocupações de segurança",
       "img": "imagens/tema-03/fig-p10_1.jpg",
       "html": "Devido à complexidade das aplicações de Big Data de modo geral, os aspectos relacionados à segurança são um grande desafio. No caso do Hadoop, esse desafio está longe de ser trivial. Por exemplo, o modelo de segurança dele é desabilitado por padrão. Portanto, é da responsabilidade de quem vai gerenciar a infraestrutura da plataforma fazer a habilitação do módulo de segurança; caso contrário, os dados correrão um grande risco. Também é necessário tratar explicitamente de aspectos de criptografia dos dados."
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p10_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Vulnerabilidade intrínseca",
       "html": "O Hadoop foi desenvolvido na linguagem de programação Java. Existem diversos casos já catalogados de quebra de segurança do Hadoop, como escalonamento de privilégios e acesso não autorizado a senhas. Tudo isso ocorre devido à complexidade das aplicações de Big Data. O profissional que trabalha com os aspectos de segurança e controle de vulnerabilidades precisa conhecer muito bem a arquitetura do Hadoop e estudar constantemente os fóruns oficiais sobre esse tema, que é bastante dinâmico."
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p10_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Não é adequado para dados pequenos",
       "html": "O Hadoop foi projetado para trabalhar com grandes volumes de dados. Infelizmente, isso significa que ele não é uma boa opção para trabalhar com pequenos volumes. Isso parece ser contraditório, mas, na verdade, não é. Os componentes HDFS e MapReduce utilizam técnicas eficientes para manipular muitos dados. Isso implica que as estruturas de dados e os algoritmos são dimensionados com essa finalidade e que, se essas técnicas forem usadas para trabalhar com pequenos volumes, serão ineficientes em relação a soluções mais simples."
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p10_4.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Problemas de estabilidade",
       "html": "O Hadoop está em constante evolução e tem versões distribuídas por vários fornecedores. Por isso, não é raro que ocorram problemas relacionados à estabilidade da plataforma. Mais uma vez, isso reforça a necessidade de ter um profissional focado em aspectos da arquitetura e infraestrutura do Hadoop e que esteja se atualizando constantemente nos canais oficiais e fóruns de usuários e analistas."
      }
     ]
    }
   ]
  },
  {
   "id": "exemplo-de-mapreduce",
   "modulo": "Módulo 1 · Arquitetura do Hadoop",
   "titulo": "Exemplo de MapReduce",
   "blocos": [
    {
     "t": "p",
     "html": "Como vimos, o mecanismo de MapReduce é um componente fundamental na arquitetura do Hadoop para aplicar a computação distribuída e, assim, melhorar o desempenho dos programas. Agora veremos um exemplo de programa desenvolvido em Python para ilustrar o funcionamento do MapReduce. Para isso, vamos precisar seguir estes passos:"
    },
    {
     "t": "ul",
     "items": [
      "Instalar o Python e configurar o ambiente;",
      "Desenvolver o programa MapReduce;",
      "Executar o programa e analisar os resultados."
     ]
    },
    {
     "t": "h3",
     "html": "Instalar o Python e con fi gurar o ambiente"
    },
    {
     "t": "p",
     "html": "O Python é uma linguagem de programação de propósito geral e pode ser utilizada para aplicações de bancos de dados, desenvolvimento web, internet das coisas e computação distribuída. Ele se tornou bastante popular, em especial, para aplicações de ciência de dados e de aprendizado de máquina. Trata-se de um software livre que possui bastante documentação disponível on-line, além de ter uma comunidade engajada que colabora na divulgação de soluções de problemas. Para utilizar o Python, vamos empregar a IDE PyCharm Community. Ela está disponível no site da jetbrains (ver PyCharm). Nesse site, estão descritos inclusiveos passos para fazer a instalação. Depois de instalar o PyCharm, instalaremos o pacote mrjob. Para isso, basta abrir um terminal do Python e executar esta linha de comando:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "pip install mrjob"
    },
    {
     "t": "p",
     "html": "O mrjob é uma biblioteca do Python que oferece recursos para escrever códigos MapReduce. Existe a facilidade de poder implementar código para as fases de mapeamento e de redução em uma única classe."
    },
    {
     "t": "h3",
     "html": "Desenvolver o programa MapReduce"
    },
    {
     "t": "p",
     "html": "Depois de instalar o mrjob, passamos a desenvolver nosso programa. O objetivo é receber um texto com diversas palavras e contar quantas vezes cada uma apareceu. Apresentamos a seguir o programa em Python:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "from mrjob.job import MRJob\nimport re\npalavra_regex = re.compile(r&quot;[\\w&#x27;]+&quot;)\nclass QuantidadePalavras(MRJob):\ndef mapper(self, _, linha):\nfor p in palavra_regex.findall(linha):\nyield (p.lower(), 1)\ndef reducer(self, p, qtd):\nyield (p, sum(qtd))\nif __name__ == &#x27;__main__&#x27;:\nQuantidadePalavras.run()"
    },
    {
     "t": "p",
     "html": "No início do programa, fazemos a importação da biblioteca mrjob e do pacote re. O mrjob, como vimos, é útil para desenvolver a aplicação MapReduce. Já o pacote re é usado para tratar expressões regulares, que são modelos computacionais muito úteis para representação de padrões e processamento de palavras. Vamos entender com mais detalhes o que o código faz: A linha de código a seguir recebe uma linha de texto como entrada e retorna uma lista de palavras sem os espaços."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "palavra_regex = re.compile(r&quot;[\\w&#x27;]+&quot;)"
    },
    {
     "t": "p",
     "html": "Na próxima linha do programa, temos:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "class QuantidadePalavras(MRJob):"
    },
    {
     "t": "p",
     "html": "Trata-se de uma declaração para uma classe no Python. No caso, demos o nome da classe de “QuantidadePalavras”; além disso, ela herda características da classe “MRJob” da biblioteca que já havíamos instalado.Agora temos os métodos mapper e reducer, que são respectivamente responsáveis pela fase de mapeamento e redução. No método mapper, processamos cada linha e geramos pares de palavras – que são as chaves – e do valor 1; no reducer, os pares do tipo chave e valor, obtendo a quantidade de vezes que a palavra apareceu no arquivo de entrada de dados; Por fim, temos o seguinte bloco, que é responsável por iniciar o ciclo de vida do nosso processo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "if __name__ == &#x27;__main__&#x27;:\nQuantidadePalavras.run()"
    },
    {
     "t": "h3",
     "html": "Executar o programa e analisar os resultados"
    },
    {
     "t": "p",
     "html": "Para executar o nosso exemplo, vamos usar o arquivo “texto_exemplo.txt” com o seguinte conteúdo: Este texto tem palavras repetidas mapreduce hadoop palavras palavras palavra hadoop texto python mrjob hadoop mapreduce hadoop mapreduce Para executar o programa, devemos escrever e executar a linha de comando abaixo no terminal:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "python principal.py texto_exemplo.txt &gt; qtd.txt"
    },
    {
     "t": "p",
     "html": "Precisamos que, no caso do nosso exemplo, o arquivo “texto_exemplo” esteja armazenado no mesmo local do arquivo “principal.py”. Quando executarmos a linha de comando, obteremos o arquivo de saída “qtd.txt” com o seguinte conteúdo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "&#x27;este&#x27; 1\n&#x27;hadoop&#x27; 4\n&#x27;mapreduce&#x27; 3\n&#x27;mrjob&#x27; 1\n&#x27;palavra&#x27; 1\n&#x27;palavras&#x27; 3\n&#x27;python&#x27; 1\n&#x27;repetidas&#x27; 1\n&#x27;tem&#x27; 1\n&#x27;texto&#x27; 2"
    },
    {
     "t": "p",
     "html": "Que é exatamente o que queríamos obter: a quantidade de vezes que cada palavra apareceu no texto de entrada."
    },
    {
     "t": "h3",
     "html": "Visão geral do Hadoop"
    },
    {
     "t": "p",
     "html": "Neste vídeo, abordaremos os principais conceitos sobre o Hadoop, dando destaque para os aspectos da arquitetura."
    }
   ]
  },
  {
   "id": "modulo-1-vem",
   "modulo": "Módulo 1 · Arquitetura do Hadoop",
   "titulo": "Vem que eu te explico!",
   "blocos": [
    {
     "t": "p",
     "html": "Os vídeos a seguir abordam os assuntos mais relevantes do conteúdo que você acabou de estudar."
    },
    {
     "t": "h3",
     "html": "MapReduce"
    },
    {
     "t": "h3",
     "html": "YARN (Yet Another Resource Negociator)"
    }
   ]
  },
  {
   "id": "modulo-1-quiz",
   "modulo": "Módulo 1 · Arquitetura do Hadoop",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "As aplicações de Big Data fazem parte do nosso cotidiano. Essa afirmação é muito fácil de ser constatada. Até usuários que não conhecem aspectos da tecnologia, mas que já consumiram algum serviço da internet, já utilizaram, mesmo sem saber, serviços de Big Data. O Hadoop é uma tecnologia voltada exatamente para esse tipo de aplicação. Selecione a opção correta a respeito do Hadoop e das características dos projetos de Big Data.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Apesar da capacidade de tratar grandes volumes de dados, o framework Hadoop é limitado à infraestrutura de redes locais."
      },
      {
       "letra": "B",
       "html": "Um dos limitantes da utilização do Hadoop é que ele não pode ser usado para trabalhar com tabelas tradicionais de bancos de dados."
      },
      {
       "letra": "C",
       "html": "O Hadoop é um framework cuja distribuição é gratuita, estando voltado especificamente para tratar aplicações de grande volume de dados."
      },
      {
       "letra": "D",
       "html": "As apresentações de vídeos ao vivo nas redes sociais – conhecidas como lives – são uma das aplicações que podem ser tratadas por técnicas de Big Data."
      },
      {
       "letra": "E",
       "html": "O Hadoop foi desenvolvido em um modelo flexível em que todos os nós podem assumir papéis de mestre e escravo, dependendo do contexto da aplicação."
      }
     ],
     "correta": "D",
     "explicacao": "O Hadoop Apache é um framework desenvolvido para trabalhar com aplicações de Big Data. Essas aplicações são caracterizadas pela complexidade que envolve seus dados. Uma dessas características é a variedade de dados, o que significa que eles podem ser estruturados, não estruturados e semiestruturados. O Hadoop está preparado para trabalhar com todas essas situações. No caso de vídeos, trata-se de uma situação de dados não estruturados."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "As aplicações de Big Data são complexas. Isso ocorre devido à diversidade de tecnologias envolvidas para tratar de situações também complexas. Para o usuário final, o que importa é que a aplicação funcione bem. O Hadoop tem como objetivo tratar desse tipo de situação e dar transparência dessa complexidade para os usuários consumidores, porém, na prática, há vantagens e desvantagens no uso dele. Marque a opção correta a respeito das vantagens e desvantagens do Hadoop.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Projetos de Big Data precisam de muitos recursos computacionais e, portanto, podem ser muito caros. Devido à flexibilidade do Hadoop, não é necessário utilizar equipamentos especiais, o que ajuda a equilibrar a relação custo e benefício."
      },
      {
       "letra": "B",
       "html": "O fato de todas as distribuições do Hadoop terem licenças gratuitas reduz os custos dos projetos. Além disso, existe uma documentação com muitos exemplos que facilitam a aplicação do Hadoop."
      },
      {
       "letra": "C",
       "html": "O Hadoop é um framework muito complexo e que, apesar de ter algumas distribuições gratuitas, como no caso do Apache, não é uma boa escolha para a implementação de projetos de Big Data. O seu valor é histórico, pois foi uma das primeiras ferramentas de Big Data aplicadas para uso comercial."
      },
      {
       "letra": "D",
       "html": "Uma das vantagens do Hadoop é o seu sistema de armazenamento muito eficiente conhecido como MapReduce, que é capaz de gerenciar dados nos mais variados formatos."
      },
      {
       "letra": "E",
       "html": "O Hadoop é um framework muito seguro e fácil de ser configurado. Essas vantagens, aliadas aos baixos custos de implantação e manutenção, tornam o Hadoop uma das melhores escolhas para o desenvolvimento de projetos de Big Data."
      }
     ],
     "correta": "A",
     "explicacao": "Projetos de Big Data são complexos. Tal complexidade se dá por vários motivos; por outro lado, o valor que pode ser extraído desses projetos justifica o investimento em tecnologias que otimizem a relação custo- benefício. Nesse sentido, o Hadoop contribui com uma arquitetura flexível que não exige a utilização de equipamentos especiais."
    }
   ]
  },
  {
   "id": "introducao-e-contextualizacao-2",
   "modulo": "Módulo 2 · HDFS versus RDBMS",
   "titulo": "Introdução e contextualização",
   "blocos": [
    {
     "t": "p",
     "html": "As aplicações de Big Data fazem parte do nosso cotidiano. Isso é um fato bem simples de se constatar ao observar as diversas situações práticas que demandam técnicas capazes de lidar com grandes volumes de dados, os quais podem crescer com grande velocidade e vir de diferentes fontes com formatos diversos. Essas aplicações devem agregar valor à solução, com a identificação de padrões e a descoberta de conhecimento para dar suporte à tomada de decisão. Como vimos, o Hadoop é uma tecnologia de Big Data que possui uma arquitetura projetada para lidar com tais situações."
    },
    {
     "t": "p",
     "html": "Os principais componentes da arquitetura do Hadoop são o sistema de gerenciamento de arquivos distribuídos, o HDFS e o mecanismo de processamento distribuído (conhecido como MapReduce)."
    },
    {
     "t": "p",
     "html": "Em relação ao HDFS, em especial, sabemos que ele pode tratar tanto de dados estruturados como dos não estruturados. Já os sistemas tradicionais de gerenciamento de dados, conhecidos como sistemas de gerenciamento de bancos de dados relacionais – do inglês relational database management system, embora sejam mais reconhecidos pela sigla RDBMS –, são mais restritos quanto ao gerenciamento dos dados que o HDFS."
    },
    {
     "t": "callout",
     "titulo": "Saiba mais",
     "html": "Essa restrição é um limitante para aplicações distribuídas, mas, por outro lado, é bastante segura no contexto em que se aplica. No caso do HDFS, sabemos que precisamos tratar da questão de segurança com bastante cuidado, pois o sistema pode conter vulnerabilidades que o expõem a ataques de cibercriminosos. Muitas aplicações ainda usam RDBMS; no entanto, há muitas situações em que queremos migrar esses sistemas para um ambiente de Big Data, como o Hadoop, que oferece recursos para realizar esse processamento. Para isso, devemos conhecer a composição do ecossistema do Hadoop, que possui os seguintes componentes: • HDFS: sistema de arquivos distribuídos do Hadoop; • YARN: um negociador de recursos; • MapReduce: processamento de dados usando programação paralela; • Spark: processamento de dados na memória; • PIG, HIVE: serviços de processamento de dados usando consulta (semelhante a SQL); • HBase: banco de dados NoSQL; • Mahout, Spark MLlib: aprendizado de máquina; • Apache Drill: SQL no Hadoop; • Zookeeper: gerenciamento de um cluster; • Oozie: agendamento de trabalho; • Flume, Sqoop: serviços de ingestão de dados; • Solr &amp; Lucene: pesquisa e indexação; • Ambari: provisão, monitoramento e manutenção de um cluster."
    },
    {
     "t": "p",
     "html": "Desses componentes, o Sqoop é o serviço do Hadoop para transferir dados de RDBMS para o HDFS. Ele pode fazer a importação e a exportação de dados de RDBMS para HDFS. Os dois processos são bem similares. No caso da transferência de dados do RDBMS para o HDFS, quando realizamos o processamento do Sqoop, nossa tarefa principal é dividida em subtarefas. Essas subtarefas, por sua vez, são tratadas internamente como tarefas de mapa individuais. Por fim, a subtarefa Map Task (tarefa de mapeamento) importa os dados para o ecossistema Hadoop. No caso do caminho contrário, ou seja, da transferência dos dados do HDFS para o RDBMS, o Sqoop é mapeado em tarefas de mapa que trazem o bloco de dados do HDFS. Esses blocos de dados são exportados para um destino de dados estruturados."
    },
    {
     "t": "p",
     "html": "Esse processo é conhecido como ETL, que é a sigla para a expressão extract, transform and load (em português, extrair, transformar e carregar)."
    }
   ]
  },
  {
   "id": "diferencas-entre-o-hdfs-e-o-rdbms",
   "modulo": "Módulo 2 · HDFS versus RDBMS",
   "titulo": "Diferenças entre o HDFS e o RDBMS",
   "blocos": [
    {
     "t": "p",
     "html": "Os RDBMS são sistemas de gerenciamento de banco de dados relacionais. Como exemplos de sistemas RDBMS, temos o Oracle, o SQL Server da Microsoft, o MySQL e o PostgreSQL. Eles utilizam tabelas para fazer o armazenamento dos dados e das regras de integridade, que servem para relacionar as tabelas entre si e restringir as ações que podemos realizar sobre os dados. Esses sistemas garantem as propriedades ACID das transações, que são:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "A -Atomicidade",
       "html": "A execução das ações em um banco de dados, sequências de operações chamadas de transações, é indivisível."
      },
      {
       "t": "cartao",
       "titulo": "C -Consistência",
       "html": "Um conceito fundamental em sistemas de banco de dados é o de integridade referencial, que trata das relações de dependências lógicas entre os dados. Então, ao final da execução de uma transação, o sistema deve manter a integridade dos dados, assim como respeitar todas as regras previamente definidas."
      },
      {
       "t": "cartao",
       "titulo": "I -Isolamento",
       "html": "Faz a separação das execuções de transações para que elas não interfiram entre si e possam levar o sistema a um estado de inconsistência."
      },
      {
       "t": "cartao",
       "titulo": "D -Durabilidade",
       "html": "Enquanto os dados são tratados pelas transações em execução, eles estão em um estado transiente. Ao final da execução da transação, o sistema deve garantir que os dados sejam gravados no banco de dados, isto é, que fiquem no estado de persistência."
      }
     ]
    },
    {
     "t": "p",
     "html": "Todas essas propriedades são fundamentais para um projeto de banco de dados. Portanto, podemos entender que os objetivos dos RDBMS são armazenar, gerenciar e recuperar os dados da forma mais rápida e confiável possível em um ambiente de arquitetura cliente-servidor. No caso do HDFS, os dados estão contextualizados em um ambiente distribuído; devido às características intrínsecas das aplicações de Big Data, o gerenciamento deles é bem mais complexo. Isso nos mostra que há situações em que é mais adequado aplicar um modelo do que o outro, ou seja, o HDFS não é uma substituição do RDBMS. Vamos analisar algumas das diferenças entre os dois sistemas em relação às seguintes características:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Volume de dados",
       "html": "O RDBMS funciona bem com o volume de dados na ordem de Gigabytes até Terabytes, enquanto o HDFS foi projetado para trabalhar com dados na ordem de Petabytes."
      },
      {
       "t": "cartao",
       "titulo": "Taxa de transferência",
       "html": "Taxa de transferência significa o volume total de dados processados em determinado período. O RDBMS faz a operação de leitura muito rápida e a de escrita, lenta. Já o HDFS realiza as operações de leitura e escrita rapidamente."
      },
      {
       "t": "cartao",
       "titulo": "Variedade de dados",
       "html": "O HDFS tem a capacidade de processar e armazenar dados estruturados, semiestruturados ou não estruturados. Já o RDBMS é usado apenas para gerenciar os estruturados e semiestruturados."
      },
      {
       "t": "cartao",
       "titulo": "Tempo de resposta",
       "html": "Também conhecido como latência, tal tempo está relacionado à velocidade para recuperar informações. Apesar de o HDFS ter um rendimento alto para acessar lotes de grandes conjuntos de dados, o RDBMS é comparativamente mais rápido na recuperação das informações dos conjuntos de dados."
      },
      {
       "t": "cartao",
       "titulo": "Escalabilidade",
       "html": "Para escalar uma solução no RDBMS, é necessário aumentar os recursos da máquina, processo chamado de escalabilidade vertical. No caso do HDFS, a escalabilidade é horizontal, ou seja, para expandir o sistema, basta adicionar mais computadores aos clusters existentes."
      },
      {
       "t": "cartao",
       "titulo": "Processamento de dados",
       "html": "O Hadoop suporta OLAP (online analytical processing), que envolve consultas e agregações complexas. Dependendo da quantidade de dados, a velocidade de processamento de dados pode levar bastante tempo. No caso do RDBMS, as consultas e as agregações são feitas por meio do OLTP (online transaction processing), que comparativamente é mais rápido que o OLAP. Devemos ficar atentos para o fato de que, nas aplicações OLAP, as tabelas estão desnormalizadas, enquanto na OLTP elas estão normalizadas segundo as regras do modelo relacional de dados."
      },
      {
       "t": "cartao",
       "titulo": "Custo",
       "html": "Além do Hadoop Apache ser um framework de software livre, ele permite aumentar a infraestrutura de um sistema sem a necessidade de equipamento especial. No caso do RDBMS, em muitos casos, temos de considerar questões relacionadas à licença de uso e aos custos de aquisição de recursos de hardware para a infraestrutura sobre a qual operam."
      }
     ]
    }
   ]
  },
  {
   "id": "instalacao-configuracao-e-teste-do-hadoop",
   "modulo": "Módulo 2 · HDFS versus RDBMS",
   "titulo": "Instalação, configuração e teste do Hadoop",
   "blocos": [
    {
     "t": "p",
     "html": "Vamos fazer a instalação e a configuração no Hadoop. Para isso, executaremos a sequência de passos abaixo:"
    },
    {
     "t": "ul",
     "items": [
      "Verificar os pré-requisitos de instalação;",
      "Fazer o download do Hadoop;",
      "Criar diretórios de dados;",
      "Configurar arquivos do Hadoop;",
      "Configurar a variável de ambiente do Hadoop;",
      "Atualizar a pasta bin do Hadoop;",
      "Verificar o funcionamento do Hadoop."
     ]
    },
    {
     "t": "h3",
     "html": "Pré-requisitos de instalação"
    },
    {
     "t": "p",
     "html": "Para utilizar o Hadoop, o Java 8 deve estar instalado. Além disso, a variável de ambiente JAVA_HOME tem de apontar para a pasta “bin” do Java. Caso não tenha o Java instalado, vá para a página oficial do Java (ver Java Downloads). Escolha a versão adequada para o seu sistema operacional, baixe para sua máquina e faça a instalação. No final da instalação, não se esqueça de fazer a configuração da variável JAVA_HOME. Para verificar se essa etapa funcionou corretamente, abra um prompt de comando e execute a linha abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\njava -version"
    },
    {
     "t": "p",
     "html": "Se tudo funcionar corretamente, podemos seguir para a próxima etapa."
    },
    {
     "t": "h3",
     "html": "Fazer o download do Hadoop"
    },
    {
     "t": "p",
     "html": "A próxima etapa a ser realizada é baixar o Hadoop no site oficial do Apache. No nosso caso, escolheremos a versão 2.10.1, que pode ser baixada aqui: Apache Hadoop Download. Depois de salvar o arquivo, precisamos descompactá-lo. Em seguida, devemos copiá-lo para a pasta raiz do Windows. Além disso, temos de renomeá-lo para “hadoop” (sem as aspas). O resultado dessa etapa será o da imagem a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p20_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Instalação do Hadoop",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Criar diretórios de dados"
    },
    {
     "t": "p",
     "html": "O próximo passo é criar a pasta de dados. Para isso, vamos criar a pasta “data” dentro da pasta “hadoop”. Em seguida, criaremos as pastas “datanode” e “namenode” dentro de “data”. Ao final, vamos obter este resultado:"
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p20_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Hierarquia da pasta “data”",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Essas pastas são importantes, pois é dentro da pasta “datanode” que os arquivos do HDFS são hospedados."
    },
    {
     "t": "h3",
     "html": "Con fi gurar arquivos do Hadoop"
    },
    {
     "t": "p",
     "html": "Agora vamos precisar configurar os arquivos do Hadoop. São eles:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "mapred-site.xml",
       "html": "Lista de parâmetros para a configuração do MapReduce."
      },
      {
       "t": "cartao",
       "titulo": "core-site.xml",
       "html": "Contém a configuração que substitui os parâmetros padrões do núcleo (core) do Hadoop."
      },
      {
       "t": "cartao",
       "titulo": "hdfs-site.xml",
       "html": "Contém a definição de configuração para processos do HDFS, além de especificar a replicação de bloco padrão e a verificação de permissão no HDFS;"
      },
      {
       "t": "cartao",
       "titulo": "yarn-site.xml",
       "html": "Descreve as opções de configuração do YARN;"
      },
      {
       "t": "cartao",
       "titulo": "hadoop-env.cmd",
       "html": "Armazena as configurações globais usadas pelos comandos do Hadoop. Esses arquivos estão localizados nesta pasta: C: \\hadoop\\etc\\hadoop"
      }
     ]
    },
    {
     "t": "p",
     "html": "A configuração de cada arquivo deve ficar exatamente do modo como vamos mostrar."
    },
    {
     "t": "h3",
     "html": "Arquivo mapred-site.xml"
    },
    {
     "t": "p",
     "html": "Abra o arquivo “mapred-site.xml” e localize estas tags: &lt;configuration&gt; &lt;/configuration&gt; Em seguida, dentro dessas tags de configuração, copie o código abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nmapreduce.framework.name\nyarn"
    },
    {
     "t": "h3",
     "html": "Arquivo core-site.xml"
    },
    {
     "t": "p",
     "html": "Abra o arquivo “core-site.xml” e localize estas tags: &lt;configuration&gt; &lt;/configuration&gt; Em seguida, dentro dessas tags de configuração, copie o código abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nfs.defaultFS\nhdfs://localhost:9000"
    },
    {
     "t": "h3",
     "html": "Arquivo hdfs-site.xml"
    },
    {
     "t": "p",
     "html": "Abra o arquivo “hdfs-site.xml” e localize estas tags: &lt;configuration&gt; &lt;/configuration&gt; Em seguida, dentro dessas tags de configuração, copie o código abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\ndfs.replication\n1\ndfs.namenode.name.dir\nPATH TO NAMENODE\ndfs.datanode.data.dir\nPATH TO DATANODE"
    },
    {
     "t": "h3",
     "html": "Arquivo yarn-site.xml"
    },
    {
     "t": "p",
     "html": "Abra o arquivo “yarn-site.xml” e localize estas tags: &lt;configuration&gt; &lt;/configuration&gt; Em seguida, dentro dessas tags de configuração, copie o código abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nyarn.nodemanager.aux-services\nmapreduce_shuffle\nyarn.nodemanager.auxservices.mapreduce.shuffle.class\norg.apache.hadoop.mapred.ShuffleHandler"
    },
    {
     "t": "h3",
     "html": "Arquivo hadoop-env.cmd"
    },
    {
     "t": "p",
     "html": "Vamos verificar como a variável de ambiente JAVA_HOME está configurada. No nosso caso, usaremos a versão 1.8.0_1 3 1 do Java instalada nesta pasta: C: \\Program Files\\Java\\jdk1.8.0_1 3 1 Em seguida, copiaremos o nome do endereço e escreveremos uma das duas linhas no arquivo “hadoopenv.cmd”:"
    },
    {
     "t": "p",
     "html": "SET JAVA_HOME =% JAVA_HOME%",
     "destaque": true
    },
    {
     "t": "p",
     "html": "ou"
    },
    {
     "t": "p",
     "html": "SET JAVA_HOME = &quot; C: \\Progra~1\\Java\\jdk1.8.0_1 3 1\\ &quot;",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Em nossa configuração, optaremos pela segunda linha. Realmente, precisamos escrever “Program Files” como “Progra~1” para evitar problemas com espaços."
    },
    {
     "t": "h3",
     "html": "Con fi gurar a variável de ambiente do Hadoop"
    },
    {
     "t": "p",
     "html": "No painel de controle do Windows, vamos criar e configurar a variável de ambiente HADOOP_HOME para o endereço da pasta “bin” do Hadoop. No nosso caso, o endereço da variável HADOOP_HOME vai apontar para: c:\\hadoop\\bin Agora devemos configurar a variável de ambiente “Path”. Novamente acessaremos o painel de controle e selecionaremos a configuração de variáveis de ambiente. Depois de selecionarmos a variável “Path”, devemos adicionar, ao final dela, a seguinte linha de comando:"
    },
    {
     "t": "p",
     "html": ";%HADOOP_HOME%",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Esteja atento ao fato de que a variável de ambiente JAVA -HOME deve estar configurada desde o início do processo! Para testar se as variáveis de ambientes estão devidamente configuradas, basta abrir um terminal de comando – em qualquer pasta – e digitar os seguintes comandos:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\necho %JAVA_HOME%"
    },
    {
     "t": "p",
     "html": "e"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\necho %HADOOP_HOME%"
    },
    {
     "t": "p",
     "html": "Como resultado, será apresentado, conforme configuramos, o endereço completo do java e do Hadoop."
    },
    {
     "t": "h3",
     "html": "Atualizar a pasta bin do Hadoop"
    },
    {
     "t": "p",
     "html": "Nesta etapa, vamos copiar os arquivos do winutils, que são binários utilitários do Windows para o Hadoop. Esses arquivos estão hospedados na página do winutils, como demonstrado na imagem a seguir. Na página do winutils, vamos baixar a versão do winutils compatível com a nossa instalação do Hadoop. No nosso caso, baixaremos a versão hadoop-2.9.2, como pode ser visto a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p24_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Versão do winutils",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Em seguida, precisamos descompactar o pacote e copiar os arquivos – todos – para a pasta bin do Hadoop. A nossa pasta bin ficou assim:"
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p24_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Pasta bin atualizada com winutils.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Veri fi car o funcionamento do Hadoop"
    },
    {
     "t": "p",
     "html": "Agora provavelmente temos a parte mais aguardada: verificar se o Hadoop está funcionando. Para isso, vamos seguir estes passos:"
    },
    {
     "t": "ul",
     "items": [
      "Formatar o namenode;",
      "Iniciar o Hadoop;",
      "Monitorar a execução do Hadoop."
     ]
    },
    {
     "t": "h3",
     "html": "Passo 1 - Formatar o namenode"
    },
    {
     "t": "p",
     "html": "Para começar o teste do Hadoop, vamos formatar o namenode. Para isso, devemos abrir um novo prompt de comando com o perfil de administrador e executar a linha de comando abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nhadoop namenode -format"
    },
    {
     "t": "p",
     "html": "Dessa forma, formatamos todos os dados em namenode. Devemos usar esse comando apenas no início do processo para evitar a perda de dados."
    },
    {
     "t": "h3",
     "html": "Passo 2 - Iniciar o Hadoop"
    },
    {
     "t": "p",
     "html": "Agora podemos continuar no mesmo prompt de comando com o perfil de administrador para evitarmos problemas de permissão. Execute a linha de comando abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nstart-all.cmd"
    },
    {
     "t": "p",
     "html": "Se tudo funcionar corretamente, serão abertas automaticamente quatro janelas executando os seguintes daemons (programas que executam em background) do Hadoop:"
    },
    {
     "t": "ul",
     "items": [
      "namenode",
      "datanode",
      "resourcemanager",
      "nodemanager"
     ]
    },
    {
     "t": "p",
     "html": "Na imagem a seguir, podemos ver a saída:"
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p25_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Daemons do Hadoop. A saída foi obtida com a execução do comando Hadoop: start-all.cmd",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Passo 3 - Monitorar a execução do Hadoop"
    },
    {
     "t": "p",
     "html": "Vamos monitorar a execução dos serviços do Hadoop."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Namenode",
       "html": "Para monitorarmos o namenode, vamos abrir um browser e digitar este"
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p26_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "endereço:",
     "destaque": true
    },
    {
     "t": "p",
     "html": "localhost:500 7 0",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Podemos ver o resultado na imagem a seguir.",
     "destaque": true
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Resourcemanager",
       "img": "imagens/tema-03/fig-p26_2.jpg",
       "html": "Vamos monitorar o resource manager. Para isso, devemos abrir um browser e digitar: localhost:8088 Podemos ver o resultado na imagem a seguir."
      },
      {
       "t": "cartao",
       "titulo": "Datanode",
       "html": "Por fim, vamos monitorar o datanode. Para isso, devemos abrir um"
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p26_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "browser e digitar:",
     "destaque": true
    },
    {
     "t": "p",
     "html": "localhost:500 7 5",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Podemos ver o resultado na imagem a seguir.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Dicas importantes Caso haja erro na execução do Hadoop, faça os seguintes procedimentos:"
    },
    {
     "t": "ul",
     "items": [
      "Entre nas pastas do namenode e do datanode e exclua o conteúdo delas;",
      "Verifique a pasta tmp na raiz e elimine o conteúdo dela;",
      "Verifique se o conteúdo dos arquivos de configuração está exatamente como o que apresentamos."
     ]
    },
    {
     "t": "h3",
     "html": "HDFS versus RDBMS"
    },
    {
     "t": "p",
     "html": "No vídeo a seguir, abordaremos os conceitos sobre a tecnologia de HDFS e os compararemos com os sistemas de gerenciamento de banco de dados relacionais (RDBMS)."
    }
   ]
  },
  {
   "id": "modulo-2-vem",
   "modulo": "Módulo 2 · HDFS versus RDBMS",
   "titulo": "Vem que eu te explico!",
   "blocos": [
    {
     "t": "p",
     "html": "Os vídeos a seguir abordam os assuntos mais relevantes do conteúdo que você acabou de estudar."
    },
    {
     "t": "h3",
     "html": "Diferenças entre o HDFS e o RDBMS"
    },
    {
     "t": "h3",
     "html": "Diferenças entre o HDFS e o RDBMS"
    }
   ]
  },
  {
   "id": "modulo-2-quiz",
   "modulo": "Módulo 2 · HDFS versus RDBMS",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Os sistemas gerenciadores de bancos de dados relacionais, conhecidos pela sigla RDBMS, oferecem muitos recursos que garantem a eficiência e a confiabilidade dos dados. A partir da evolução das demandas por dados para os chamados problemas de Big Data, os RDBMS mostraram limitações. Dessa forma, foram necessárias outras soluções, como o Hadoop e o HDFS, por exemplo. Quanto às tecnologias de RDBMS e ao Hadoop/HDFS, marque a opção correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Devido à flexibilidade do Hadoop, ele pode trabalhar de forma equivalente com volumes de dados de grande e baixo porte, enquanto os RDBMS trabalham apenas com dados de baixo porte."
      },
      {
       "letra": "B",
       "html": "O HDFS é o sistema de gerenciamento de arquivos do Hadoop que o capacita a trabalhar com dados nos mais variados formatos, diferentemente do RDBMS, que trabalha apenas com dados relacionais."
      },
      {
       "letra": "C",
       "html": "Os sistemas do tipo RDBMS são muito eficientes para trabalhar com dados semiestruturados desde que estejam em um ambiente centralizado."
      },
      {
       "letra": "D",
       "html": "O sistema de gerenciamento de arquivos do Hadoop não está capacitado para trabalhar com tabelas relacionais. Caso um projeto demande dados estruturados, então ele deve usar um RDBMS."
      },
      {
       "letra": "E",
       "html": "Sistemas do tipo RDBMS são tão complexos quanto os sistemas de gerenciamento de arquivos do Hadoop. Basicamente o que os diferencia é o escopo da aplicação."
      }
     ],
     "correta": "B",
     "explicacao": "Os problemas de Big Data são caracterizados, entre outras propriedades, pela variedade dos seus dados, que podem ser estruturados, semiestruturados e não estruturados. O HDFS, que é o sistema de gerenciamento de arquivos do Hadoop, foi projetado para trabalhar com essa variedade de dados. Já os sistemas do tipo RDBMS não têm essa característica, ficando limitados a trabalhar com tabelas em bancos de dados."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Os sistemas de gerenciamento de dados têm evoluído ao longo do tempo. Parte dessa evolução pode ser atribuída ao surgimento de tecnologias que os capacitam à resolução de problemas que até então não podiam ser tratados. Um exemplo concreto desse processo ocorre nos sistemas de gerenciamento de bancos de dados relacionais (RDBMS) e no sistema gerenciador de arquivos do Hadoop (HDFS). Em relação às tecnologias de RDBMS e HDFS, aponte a opção correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Considerado uma tecnologia antiga, o RDBMS deverá ser substituído pelo HDFS sempre que for possível."
      },
      {
       "letra": "B",
       "html": "Com a evolução da tecnologia, o RDBMS também evoluiu; atualmente, ele não apresenta nenhuma desvantagem em relação ao HDFS, a não ser para o tratamento de dados não estruturados."
      },
      {
       "letra": "C",
       "html": "Uma das vantagens do HDFS em relação ao RDBMS é a capacidade de expandir a infraestrutura de uma aplicação sem a necessidade de equipamentos especiais."
      },
      {
       "letra": "D",
       "html": "Um aspecto muito importante em um sistema de gerenciamento de dados é a velocidade com que realiza as operações de escrita e leitura dos dados, que são feitas mais eficazmente no RDBMS que no HDFS."
      },
      {
       "letra": "E",
       "html": "O RDMS e o HDFS são sistemas equivalentes para o gerenciamento de dados, diferenciando-se apenas pelo uso de tecnologias proprietárias, embora tenham os mesmos objetivos."
      }
     ],
     "correta": "C",
     "explicacao": "O HDFS é o sistema de gerenciamento de arquivos do Hadoop com muitas vantagens em relação ao RDBMS, mas também possui desvantagens. Uma das vantagens está relacionada à capacidade de expansão de um sistema, que, no caso do HDFS, pode ser feita sem a necessidade de equipamentos especiais, o que é chamado de expansão horizontal. Já no caso do RDBMS, essa expansão é vertical, implicando maiores custos na aquisição de equipamentos."
    }
   ]
  },
  {
   "id": "introducao-e-contextualizacao-3",
   "modulo": "Módulo 3 · Entendendo um Data Lake",
   "titulo": "Introdução e contextualização",
   "blocos": [
    {
     "t": "p",
     "html": "As aplicações de Big Data são caracterizadas pelos 5Vs. Ainda existem outras definições que incluem outros “Vs”, como as propriedades de variabilidade e visualização. Isso ocorre porque essas aplicações ainda estão em processo de evolução. Devido às características dessas aplicações, muitas soluções de Big Data exigem novas abordagens. Um desses casos ocorre em relação ao armazenamento dos dados. A solução aplicada pela tecnologia de Big Data é chamada de Data Lake."
    },
    {
     "t": "p",
     "html": "O Data Lake – que, em português, seria traduzido como “lago de dados” – é um local da aplicação de Big Data que centraliza um grande volume de dados no formato original, sejam eles dados estruturados, não estruturados e até semiestruturados."
    },
    {
     "t": "p",
     "html": "Esses dados são armazenados em objetos – conhecidos como object storage – que contêm tags de metadados e um identificador único. Essa estrutura de entidade dos dados permite que possamos analisá-los e buscar por padrões, pois as consultas são realizadas com bastante eficiência. Tais objetos de armazenamento podem ser consultados pelas demais aplicações de Big Data. É natural compararmos os aspectos da arquitetura do Data Lake com os modelos dos bancos de dados tradicionais chamados de data warehouse (armazém de dados). A arquitetura do data warehouse é hierárquica, pois os dados são armazenados em arquivos ou pastas. Já o Data Lake usa uma arquitetura plana por meio dos objetos de armazenamento de dados. De acordo com Singh e Ahmad (2019), os benefícios de seu uso são:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Escalabilidade",
       "html": "Para aumentar a capacidade de armazenamento do Data Lake, é necessário apenas acrescentar novos nós à infraestrutura, sem que haja a necessidade de um hardware especial."
      },
      {
       "t": "cartao",
       "titulo": "Alta velocidade",
       "html": "O Data Lake usa programas utilitários para adquirir dados com alta velocidade e integrálos com grandes volumes de dados históricos."
      },
      {
       "t": "cartao",
       "titulo": "Estruturação",
       "html": "O Data Lake utiliza os objetos de armazenamento para guardar diferentes tipos de dados para que o acesso fique bastante eficiente."
      },
      {
       "t": "cartao",
       "titulo": "Acesso aos dados originais",
       "html": "Os dados armazenados no Data Lake estão no formato original. Isso é considerado uma boa característica no processamento analítico (OLAP) para tentar descobrir padrões."
      },
      {
       "t": "cartao",
       "titulo": "Acessibilidade",
       "html": "Os dados do Data Lake podem ser utilizados pelos usuários do sistema por meio de programas utilitários."
      }
     ]
    }
   ]
  },
  {
   "id": "aspectos-essenciais-do-data-lake",
   "modulo": "Módulo 3 · Entendendo um Data Lake",
   "titulo": "Aspectos essenciais do Data Lake",
   "blocos": [
    {
     "t": "p",
     "html": "O Data Lake é composto por camadas e níveis. As camadas agrupam as funcionalidades comuns. São elas:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Camada de governança e segurança de dados",
       "html": "Responsável por controlar o acesso aos dados, esta camada utiliza mecanismos de segurança para que apenas usuários com perfis previamente mapeados tenham acesso e direito de manipulação dos dados."
      },
      {
       "t": "cartao",
       "titulo": "Camada de metadados",
       "html": "Ela é responsável por marcar e identificar os dados com informações que auxiliem sobre a importância deles. Isso ajuda nos processos de análise para a extração de valor. Tal camada trata de dados nos diversos formatos: estruturados, não estruturados e semiestruturados."
      },
      {
       "t": "cartao",
       "titulo": "Camada de gerenciamento do ciclo de vida da informação",
       "html": "Estabelece as regras de armazenamento dos dados e por quanto tempo devem permanecer no sistema, pois, com o tempo, é normal que eles percam seu valor."
      }
     ]
    },
    {
     "t": "p",
     "html": "Já os níveis são uma forma didática de agrupar aspectos semelhantes de uma funcionalidade. Podemos pensar da seguinte maneira: nos níveis, os dados fluem sequencialmente, como ocorre quando passamos parâmetros para uma função. Enquanto os dados se movem de camada para camada, as camadas realizam seu processamento nos dados em movimento."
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
       "titulo": "Nível de admissão",
       "html": "Também conhecido como nível de ingestão, ele possui todos os serviços para a aquisição de dados de fontes externas. Esses dados podem vir em lotes (batch), microlotes (micro batch) e fluxo de dados de tempo real (real time streams). 2"
      },
      {
       "t": "cartao",
       "titulo": "Nível de gerenciamento",
       "html": "Aqui os dados são organizados por meio da aplicação de metadados e relacionamentos que auxiliem na sua identificação e localização. 3"
      },
      {
       "t": "cartao",
       "titulo": "Nível de consumo",
       "html": "Os dados do nível anterior são consumidos por aplicações relacionadas à análise de negócios."
      }
     ]
    }
   ]
  },
  {
   "id": "exemplo-de-execucao-no-hadoop",
   "modulo": "Módulo 3 · Entendendo um Data Lake",
   "titulo": "Exemplo de execução no Hadoop",
   "blocos": [
    {
     "t": "p",
     "html": "Vejamos um exemplo prático no Hadop com um passo a passo. Para realizar os próximos passos, o Hadoop precisa estar instalado e configurado corretamente. Em seguida, você deve:"
    },
    {
     "t": "ul",
     "items": [
      "Iniciar o Hadoop;",
      "Criar um diretório no HDFS;",
      "Copiar um arquivo no diretório do HDFS;",
      "Verificar se o arquivo está no diretório do HDFS;",
      "Verificar o conteúdo do arquivo;",
      "Executar uma aplicação MapReduce;",
      "Verificar o conteúdo do arquivo de saída;",
      "Sair do Hadoop."
     ]
    },
    {
     "t": "h3",
     "html": "Iniciar o Hadoop"
    },
    {
     "t": "p",
     "html": "Primeiramente, abra um prompt de comando na pasta “sbin” onde o Hadoop foi instalado. Por exemplo, no nosso caso, o instalamos nesta pasta: c:\\hadoop Execute a linha de comando abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nhadoop namenode -format"
    },
    {
     "t": "p",
     "html": "Em seguida, vamos iniciar a operação do Hadoop. Para isso, digite e execute este comando:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nstart-all.cmd"
    },
    {
     "t": "p",
     "html": "Na imagem a seguir, podemos ver com mais detalhes como realizar esse passo."
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p31_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Iniciar o Hadoop no sbin",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Em seguida, serão abertas, como vimos, quatro janelas. Não podemos fechá-las, pois vamos precisar que esses daemons estejam em execução para realizar as próximas etapas."
    },
    {
     "t": "h3",
     "html": "Criar um diretório no HDFS"
    },
    {
     "t": "p",
     "html": "Agora criaremos um diretório no HDFS onde vamos armazenar o nosso arquivo. Para criar o diretório, use o mesmo prompt de comando para digitar e executar o seguinte comando:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nhadoop fs -mkdir /dir_entrada"
    },
    {
     "t": "p",
     "html": "Na imagem a seguir, mostraremos, com mais detalhes, como realizar esse passo."
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p31_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Criação do diretório &quot;dir_entrada&quot;.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Copiar um arquivo no diretório do HDFS"
    },
    {
     "t": "p",
     "html": "Vamos copiar um arquivo para o diretório que acabamos de criar no Hadoop. Para isso, criamos um arquivo texto chamado de “ texto_exemplo.txt” (ele está no diretório “C”). O conteúdo desse arquivo é: Este texto tem palavras repetidas, como as palavras texto e muitas, por exemplo. Dessa forma, o processamento do texto nos ajuda a entender o pacote mrjob do python. Digite e execute o comando abaixo no prompt de comando:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nhadoop fs -put C:/texto_exemplo.txt /dir_entrada"
    },
    {
     "t": "h3",
     "html": "Veri fi car se o arquivo está no diretório do HDFS"
    },
    {
     "t": "p",
     "html": "Após copiarmos o arquivo para o diretório “dir_entrada” no HDFS, podemos verificar o conteúdo do diretório por meio da execução do comando:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nhadoop fs -ls /dir_entrada"
    },
    {
     "t": "p",
     "html": "Na imagem abaixo, podemos ver a saída da execução com as informações sobre o arquivo que copiamos para o diretório “dir_entrada”."
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p32_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Informações sobre o diretório &quot;dir_entrada”",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Veri fi car o conteúdo do arquivo"
    },
    {
     "t": "p",
     "html": "Já conseguimos visualizar o conteúdo do diretório que criamos. Agora você pode estar se perguntando: como vejo o conteúdo do arquivo dentro do diretório? É simples! Para isso, basta digitar e executar este comando:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nhadoop dfs -cat /dir_entrada/texto_exemplo.txt"
    },
    {
     "t": "p",
     "html": "Na imagem a seguir, conseguimos visualizar a saída."
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p32_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Conteúdo do arquivo de saída",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Executar a aplicação MapReduce"
    },
    {
     "t": "p",
     "html": "O próximo passo é executar um programa no Hadoop. Para isso, devemos entrar neste diretório: “C: \\hadoop\\share\\hadoop\\mapreduce” E copiar o arquivo “ hadoop-mapreduce-examples-2.10.1.jar” para a pasta “C”. Agora basta executar esta linha de comando:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nhadoop jar C:/hadoop-mapreduce-examples-2.10.1.jar wordcount /dir_entrada /dir_saida"
    },
    {
     "t": "p",
     "html": "O resultado corresponde ao processamento do arquivo texto de entrada. Podemos ver o resultado na imagem a seguir."
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p33_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Processamento do arquivo de entrada",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Veri fi car o conteúdo do arquivo de saída"
    },
    {
     "t": "p",
     "html": "Para ver os detalhes do processamento do arquivo, basta executar a linha de comando:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nhadoop dfs -cat /dir_saida/*"
    },
    {
     "t": "p",
     "html": "Na imagem a seguir, apresentamos o resultado."
    },
    {
     "t": "fig",
     "src": "imagens/tema-03/fig-p34_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Detalhes do processamento do arquivo de entrada",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Analisando a imagem, podemos ver a contagem de cada palavra do arquivo de entrada. Por exemplo, a palavra “processamento” tem apenas uma ocorrência no texto de entrada, enquanto “texto” aparece três vezes."
    },
    {
     "t": "h3",
     "html": "Sair do Hadoop"
    },
    {
     "t": "p",
     "html": "Conseguimos criar um diretório no HDFS do Hadoop. Também copiamos um arquivo para esse diretório e executamos um programa para processá-lo. Agora vamos sair do Hadoop, excluir o arquivo do diretório que criamos no HDFS e excluir o próprio diretório. Para isso, execute a sequência de comandos a seguir no prompt de comando:"
    },
    {
     "t": "ul",
     "items": [
      "Sair do Hadoop no modo de segurança:"
     ]
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nhadoop dfsadmin -safemode leave"
    },
    {
     "t": "ul",
     "items": [
      "Excluir o arquivo do diretório no HDFS:"
     ]
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nhadoop fs -rm -r /dir_entrada/texto_exemplo.txt"
    },
    {
     "t": "ul",
     "items": [
      "Excluir o diretório:"
     ]
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nhadoop fs -rm -r /dir_entrada"
    }
   ]
  },
  {
   "id": "algumas-dicas-e-exemplo-extra",
   "modulo": "Módulo 3 · Entendendo um Data Lake",
   "titulo": "Algumas dicas e exemplo extra",
   "blocos": [
    {
     "t": "p",
     "html": "Colocar o Hadoop para funcionar corretamente pode ser trabalhoso apesar dos passos que mostramos. Por isso, é preciso verificar vários aspectos desse processo. Preparamos mais duas seções com dicas e mais um exemplo para ajudá-lo a consolidar melhor o conhecimento e obter mais segurança ao utilizar o Hadoop."
    },
    {
     "t": "h3",
     "html": "Dicas"
    },
    {
     "t": "p",
     "html": "O Hadoop exige bastante atenção, pois é preciso observar as muitas aplicações em execução simultaneamente, além das diversas parametrizações dos arquivos. Desse modo, ao iniciar a execução de um exemplo, você deve observar com cuidado as seguintes situações:"
    },
    {
     "t": "ul",
     "items": [
      "Verifique as versões do Hadoop e do Java instaladas no seu sistema.",
      "Verifique se as variáveis de ambiente JAVA_HOME e HADOOP_HOME estão configuradas corretamente.",
      "Garanta que o conteúdo dos diretórios “datanode” e “namenode” esteja vazio. Aqui cabe uma observação: só exclua esses dados se não for usá-los em outro momento. Tenha atenção redobrada com isso: você só poderá exclui-los se eles não forem realmente necessários.",
      "Verifique o conteúdo do diretório “tmp” que está na raiz de diretórios. Aqui vale o mesmo comentário do item anterior: se o conteúdo não for realmente necessário, ele deverá ser excluído.",
      "Os arquivos “jar” para aplicações de mapreduce normalmente estão neste endereço: C: \\hadoop\\share\\hadoop\\mapreduce.",
      "No começo da execução de um exemplo, lembre-se ainda de executar esta sequência de passos:"
     ]
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nhadoop namenode -format\nstart-all.cmd"
    },
    {
     "t": "ul",
     "items": [
      "Por fim, <em>nunca perca a paciência</em> . Se ainda assim tiver problemas, verifique se os arquivos estão"
     ]
    },
    {
     "t": "p",
     "html": "configurados corretamente."
    },
    {
     "t": "h3",
     "html": "Exemplo extra"
    },
    {
     "t": "p",
     "html": "Vamos executar mais um exemplo de MapReduce. Para isso, siga todos os passos que mostramos anteriormente para iniciar o Hadoop. Em seguida, copie o arquivo: hadoop-mapreduce-examples-2.10.1.jar Para o diretório: C: /teste Execute o programa no prompt de comando conforme a linha a seguir:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nhadoop jar C:/teste/hadoop-mapreduce-examples-2.10.1.jar"
    },
    {
     "t": "p",
     "html": "aggregatewordcount:",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Programa de mapeamento e redução que conta as palavras nos arquivos de entrada; aggregatewordhist:",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Programa de mapeamento e redução baseado em agregação que calcula o histograma das palavras nos arquivos de entrada;"
    },
    {
     "t": "p",
     "html": "dbcount:",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Programa que faz as contagens das visualizações de uma página de um banco de dados;",
     "destaque": true
    },
    {
     "t": "p",
     "html": "grep:",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Programa de mapeamento e redução que conta as correspondências de um regex na entrada;",
     "destaque": true
    },
    {
     "t": "p",
     "html": "join:",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Programa que efetua uma junção em conjuntos de dados classificados e igualmente particionados;"
    },
    {
     "t": "p",
     "html": "multifilewc:",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Programa que conta palavras de vários arquivos;",
     "destaque": true
    },
    {
     "t": "p",
     "html": "randomtextwriter:",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Programa que grava 10GB de dados textuais aleatórios por nó;",
     "destaque": true
    },
    {
     "t": "p",
     "html": "sudoku:",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Um solucionador de sudoku;",
     "destaque": true
    },
    {
     "t": "p",
     "html": "wordmean:",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Programa que calcula o comprimento médio das palavras nos arquivos de entrada;",
     "destaque": true
    },
    {
     "t": "p",
     "html": "wordmedian:",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Programa que calcula a mediana do comprimento das palavras nos arquivos de entrada;",
     "destaque": true
    },
    {
     "t": "p",
     "html": "wordstandarddeviation:",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Programa que calcula o desvio padrão do comprimento das palavras nos arquivos de entrada. wordcount:",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Programa que conta as palavras nos arquivos de entrada;",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Agora vamos usar este parâmetro: wordmean A linha de comando ficará assim:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nhadoop jar C:/teste/hadoop-mapreduce-examples-2.10.1.jar wordmean /dir_entrada/\ntexto_exemplo.txt /dir_saida2"
    },
    {
     "t": "p",
     "html": "Para ver o resultado da execução desse programa, digite e execute a linha de comando abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nhadoop dfs -cat /dir_saida2/*"
    },
    {
     "t": "p",
     "html": "Teremos como resultado a seguinte saída no terminal:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nC:\\teste&gt;hadoop dfs -cat /dir_saida2/*\nDEPRECATED: Use of this script to execute hdfs command is deprecated.\nInstead use the hdfs command for it.\ncount 28\nlength 138"
    },
    {
     "t": "p",
     "html": "O resultado contém a quantidade e a soma dos comprimentos da palavra do arquivo de entrada."
    },
    {
     "t": "h3",
     "html": "Aspectos fundamentais de um Data Lake"
    },
    {
     "t": "p",
     "html": "No vídeo a seguir, falaremos sobre os conceitos sobre um Data Lake, apontando ainda suas características."
    }
   ]
  },
  {
   "id": "modulo-3-vem",
   "modulo": "Módulo 3 · Entendendo um Data Lake",
   "titulo": "Vem que eu te explico!",
   "blocos": [
    {
     "t": "p",
     "html": "Os vídeos a seguir abordam os assuntos mais relevantes do conteúdo que você acabou de estudar."
    },
    {
     "t": "h3",
     "html": "Aspectos Essenciais do Data Lake"
    },
    {
     "t": "h3",
     "html": "Dicas"
    }
   ]
  },
  {
   "id": "modulo-3-quiz",
   "modulo": "Módulo 3 · Entendendo um Data Lake",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Os dados das aplicações de Big Data têm muitas características especiais - entre elas, a variedade e o volume. Para gerenciar esses dados, o Hadoop utiliza o Data Lake, cuja tradução é lago de dados, o que dá uma boa ideia sobre seus objetivos. Marque a opção correta a respeito do Data Lake do Hadoop.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Os serviços que consomem dados no Data Lake garantem a qualidade deles, pois, antes de serem utilizados, eles passam por um processo de limpeza."
      },
      {
       "letra": "B",
       "html": "Antes que os dados fiquem salvos no Data Lake, é necessário que eles passem por um processo de transformação e padronização a fim de que possam ser acessados rapidamente nas próximas etapas."
      },
      {
       "letra": "C",
       "html": "Os dados que ficam no Data Lake não podem ser acessados rapidamente, pois o objetivo dessa etapa de gerenciamento de dados é a preservação dos dados originais."
      },
      {
       "letra": "D",
       "html": "O Data Lake é um repositório intermediário dos dados que tem como objetivo assegurar que apenas pessoas autorizadas tenham acesso a eles."
      },
      {
       "letra": "E",
       "html": "O Data Lake preserva os dados originais a fim de que eles possam ser analisados por diversos usuários consumidores por meio de programas com alto desempenho de resposta."
      }
     ],
     "correta": "E",
     "explicacao": "O Hadoop disponibiliza programas utilitários que permitem que os dados sejam acessados com alta velocidade apesar do grande volume. Essa capacidade está associada às implementações de estruturas de dados que tornam esse processo muito eficiente."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "O Data Lake é um componente fundamental da arquitetura do Hadoop. Os dados das aplicações de Big Data podem ter muitas características complexas que precisam ser tratadas. Selecione a opção correta a respeito do Data Lake.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Questões relacionadas à segurança da informação são tratadas por um programa utilitário específico do Data Lake que fica na camada de gerenciamento de ciclo de vida da informação."
      },
      {
       "letra": "B",
       "html": "O Data Lake pode ter dados estruturados, não estruturados e semiestruturados, mas o tratamento para cada um deles é realizado em diferentes camadas."
      },
      {
       "letra": "C",
       "html": "A ingestão dos dados é responsável por fazer marcações dos dados que posteriormente serão consumidos pelos programas utilitários do Hadoop de modo eficiente."
      },
      {
       "letra": "D",
       "html": "Um aspecto essencial em uma aplicação de Big Data é a consulta eficiente dos dados, que devem ser organizados para beneficiar as estruturas de dados de busca, o que ocorre na camada de metadados."
      },
      {
       "letra": "E",
       "html": "As camadas e os níveis do Data Lake são equivalentes em termos do tratamento dos dados, com apenas duas exceções, que são a implementação da política de segurança e a identificação dos dados."
      }
     ],
     "correta": "D",
     "explicacao": "As camadas do Data Lake são as de governança, metadados e gerenciamento do ciclo de vida da informação. Cada uma delas é responsável por funcionalidades que visam a tratar a política de segurança de acesso, marcação dos dados e regras de permanência no sistema, que são atribuições respectivamente das camadas de governança, metadados e gerenciamento do ciclo de vida da informação."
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
     "html": "Neste conteúdo, estudamos a tecnologia Hadoop com ênfase em sua arquitetura e seu ecossistema. Também fizemos a instalação, a configuração e o monitoramento do Hadoop, além de testar alguns exemplos práticos de MapReduce. Essa grande quantidade de conceitos e de tecnologias faz parte do universo das aplicações de Big Data. Trata-se de uma área dinâmica e que ainda pode se expandir muito. Certamente precisamos dominar os conceitos de todas as áreas do conhecimento e praticá-los, mas, nessa área, isso é mais sensível devido à dinâmica dos avanços que nela ocorrem. O Hadoop é uma importante tecnologia de Big Data que ocupa um papel de destaque no mercado. Como vimos, ele pode ser aplicado em diferentes setores. Portanto, são muitas as oportunidades profissionais, como desenvolvimento de software, análise de dados, descoberta de conhecimento, infraestrutura e segurança da informação."
    },
    {
     "t": "callout",
     "titulo": "Podcast",
     "html": "Neste podcast, os principais conceitos relacionados ao Hadoop, com destaque para sua arquitetura, são abordados."
    },
    {
     "t": "callout",
     "titulo": "Explore +",
     "html": "Acesse o site oficial do Hadoop e aprofunde seu conhecimento nessa tecnologia. Acesse o site da CVE (Common Vulnerabilities and Exposures) e pesquise sobre vulnerabilidades já catalogadas do Hadoop."
    },
    {
     "t": "h3",
     "html": "Referências"
    },
    {
     "t": "p",
     "html": "ISHWARAPPA, K.; ANURADHA, J. <em>A brief introduction on Big Data 5Vs characteristics and Hadoop technology</em>. Procedia computer science. v. 48. International Conference on Computer, Communication and Convergence. 2015. p. 3 19 -3 24."
    },
    {
     "t": "p",
     "html": "<em>PyCharm</em> JETBRAINS.. Consultado na internet em: 28 set. 2021.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "ORACLE. <em>Java Downloads</em>. Consultado na internet em: 28 set. 2021."
    },
    {
     "t": "p",
     "html": "<em>Architecture of Data Lake</em> SINGH, A.; AHMAD, S.. International journal of scientific research in computer science, engineering and information technology. v. 5. n. 2. 2019. p. 411 –414.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "THE APACHE SOFTWARE FOUNDATION. <em>Apache Hadoop Download</em> WHITE, T. <em>Hadoop</em>"
    },
    {
     "t": "p",
     "html": ". Consultado na internet em 28 set. 2021.: the definitive guide. O&#x27;Reilly Media/Yahoo! Press. Publicado em: abr. 2015.",
     "destaque": true
    }
   ]
  }
 ],
 "capa": "imagens/tema-03/fig-p4_1.jpg"
};
