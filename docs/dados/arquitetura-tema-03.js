window.TEMAS = window.TEMAS || {};
window.TEMAS["arquitetura-tema-03"] = {
 "disciplina": "Arquitetura de Sistemas",
 "tema": "Tema 3 - Construção de componentes",
 "subtitulo": "Você vai aprender como transformar requisitos em especificações claras para programadores, compreendendo sua importância na arquitetura de sistemas e garantindo a construção de componentes padronizados, independentes de tecnologias específicas.",
 "autor": "Prof. Marcos Alexandre Fernandes Ferronato",
 "online": "",
 "capa": "imagens/arquitetura-tema-03/capa.jpg",
 "secoes": [
  {
   "id": "itens-iniciais",
   "modulo": "Itens iniciais",
   "titulo": "Introdução",
   "blocos": [
    {
     "t": "callout",
     "titulo": "Sobre este material",
     "html": "Material gerado dos PDFs da pasta falta construir/03. A disciplina tem apenas os Temas 1, 2 e 3 na fonte; não havia Tema 4 ou superior, então nada foi inventado para completá-la. Os dois materiais complementares citados no Explore + (o artigo \"Arquitetura de Sistemas de Informação - Evolução e Análise Comparativa de Modelos\" e \"Requisitos de Usuário e Requisitos do Sistema\") foram incluídos como itens extras, sem numeração de tema."
    },
    {
     "t": "h3",
     "html": "Propósito"
    },
    {
     "t": "p",
     "html": "A capacidade de transformar requisitos em especificações claras e tecnicamente viáveis é essencial para profissionais de desenvolvimento de sistemas, pois garante a construção de componentes coerentes com a arquitetura definida, promovendo soluções eficazes e aderentes às necessidades dos usuários e às boas práticas do setor."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "p",
     "html": "Diferenciar os elementos envolvidos na especificação de componentes e sua contribuição para a arquitetura de sistemas eficaz."
    },
    {
     "t": "p",
     "html": "Avaliar os elementos e práticas da construção de componentes como parte essencial da metodologia de desenvolvimento apresentada."
    },
    {
     "t": "p",
     "html": "Relacionar a construção de componentes aos demais processos metodológicos, evidenciando seu impacto no sucesso do projeto."
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "No desenvolvimento de sistemas, um dos desafios mais críticos está em transformar os requisitos levantados junto às partes interessadas em especificações técnicas claras e precisas, que possam ser corretamente interpretadas e implementadas pelos programadores. Isso ocorre porque, muitas vezes, as informações fornecidas pelos stakeholders não seguem as normas ou padrões exigidos para o desenvolvimento de software. Nesse contexto, a especificação de componentes desempenha um papel fundamental, funcionando como uma ponte entre a fase de levantamento de requisitos e a construção efetiva do sistema."
    },
    {
     "t": "p",
     "html": "Este conteúdo apresenta um conjunto de ações essenciais para garantir que a especificação represente, de forma consistente e concreta, todas as informações levantadas. Também explora o conceito de especificação como a tradução dos requisitos em elementos de programação, destacando sua importância para a arquitetura de sistemas e para a obtenção de resultados alinhados com as expectativas dos usuários."
    },
    {
     "t": "p",
     "html": "A abordagem aqui apresentada propõe uma nova forma de compreender a especificação de componentes, conectando esse processo aos resultados a serem alcançados com a solução. Além disso, será detalhado o último estágio da metodologia estudada: a construção de componentes. Essa etapa visa transformar, com qualidade e dentro dos padrões estabelecidos, os elementos definidos pelo arquiteto de sistemas em componentes funcionais e adequados ao problema identificado."
    },
    {
     "t": "p",
     "html": "Ao longo do conteúdo, serão abordadas práticas para garantir que as especificações estejam o mais independentes possível das tecnologias utilizadas, além de discutir os limites de algumas técnicas de especificação, que exigem interpretação devido à variedade de tecnologias disponíveis. Dessa forma, reforçase a relevância da especificação e construção de componentes como etapas centrais para o sucesso de qualquer projeto de desenvolvimento de sistemas."
    }
   ]
  },
  {
   "id": "definicao-de-especificacao-de-componentes",
   "modulo": "Módulo 1 · Especificação de componentes",
   "titulo": "Definição de especificação de componentes",
   "blocos": [
    {
     "t": "p",
     "html": "Para entendermos os conceitos de especificação de componentes, é necessário compreender quais os elementos estão relacionados a um componente."
    },
    {
     "t": "p",
     "html": "Vamos começar conhecendo as características de um componente:"
    },
    {
     "t": "p",
     "html": "Tem uma especificação."
    },
    {
     "t": "p",
     "html": "Pode ser distribuído."
    },
    {
     "t": "p",
     "html": "Pode ser empacotado em módulos."
    },
    {
     "t": "p",
     "html": "Deve ser aderente a padrões."
    },
    {
     "t": "p",
     "html": "Deve ser adeTem uma implementação que deve ser baseada em todos os elementos anteriores."
    },
    {
     "t": "p",
     "html": "A imagem a seguir representa esse conceito de forma simplificada, para facilitar o entendimento das relações entre a especificação de um componente e seus elementos: abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p3_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Tipos de componentes"
    },
    {
     "t": "p",
     "html": "Os componentes mais importantes de um sistema a ser desenvolvido, baseado nos conceitos de arquitetura de sistemas, são:"
    },
    {
     "t": "p",
     "html": "Objetos de sistemas prontos."
    },
    {
     "t": "p",
     "html": "SGBD."
    },
    {
     "t": "p",
     "html": "Elementos de comunicaçäo."
    },
    {
     "t": "p",
     "html": "Componentes a serem desenvolvidos para o sistema."
    },
    {
     "t": "p",
     "html": "Aqui vamos nos ater ao último tipo."
    },
    {
     "t": "h3",
     "html": "Especificação de componentes a serem desenvolvidos"
    },
    {
     "t": "p",
     "html": "Como vimos anteriormente nesta aula, especificar um componente pode ser definido como o processo de traduzir as necessidades das partes interessadas em uma linguagem que os desenvolvedores entendam e consigam implementar."
    },
    {
     "t": "p",
     "html": "Durante esse processo, é necessário que o arquiteto de sistemas complete as informações técnicas necessárias que as partes interessadas não conseguem informar, baseado em seu framework de conhecimentos."
    },
    {
     "t": "p",
     "html": "Esse processo pode ser melhor entendido quando observamos a imagem ao lado. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p5_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Note que todo esse processo tem como objetivo a geração de artefatos de sistemas (componentes) mais assertivos e comprometidos com o resultado final do sistema."
    }
   ]
  },
  {
   "id": "metodologia-padroes",
   "modulo": "Módulo 1 · Especificação de componentes",
   "titulo": "Metodologia/padrões",
   "blocos": [
    {
     "t": "p",
     "html": "O arquiteto de sistemas deve se preocupar com os seguintes conceitos quando for especificar um componente."
    },
    {
     "t": "p",
     "html": "Primeiro, deve definir as informações quanto ao escopo do componente. Nesse caso, separados em dois elementos (padrões de classes e padrões de objetos)."
    },
    {
     "t": "p",
     "html": "Depois, deve definir as informações com relação ao propósito, que, no nosso caso, serão criação, estrutura e comportamento."
    },
    {
     "t": "p",
     "html": "O esquema a seguir representa bem esse conceito e ajuda no entendimento da especificação de componentes."
    },
    {
     "t": "p",
     "html": "Propósito Criação Estrutura Comportamento Escopo Interpreter Classe Factory Method Class Adapter Propósito Criação Estrutura Comportamento Template Method Abstract Method Object Adapter Chain of Responsability Builder Bridge Command Prototype Composite Iterator Singleton Decorator Mediator Objeto Facede Observer Flyweight State Proxy Strategy Visitor Marcos Alexandre Fernandes Ferronato."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Note que o objetivo aqui não é abordar detalhadamente cada um dos padrões, mas apresentar a você, futuro arquiteto de sistemas, quais são as diretrizes a serem seguidas quando for desenvolver sistemas utilizando o conceito de componentes da arquitetura de sistemas."
    },
    {
     "t": "h3",
     "html": "Empacotamento de componentes"
    },
    {
     "t": "p",
     "html": "Uma das mais úteis ferramentas do desenvolvimento de sistemas por componentes é o empacotamento."
    },
    {
     "t": "p",
     "html": "Com esse recurso, o arquiteto consegue resolver o sistema, abstraindo conceitos de mais alto nível, sem se preocupar muito com os conteúdos dos objetos, mas, sim, com sua funcionalidade."
    },
    {
     "t": "p",
     "html": "Nesse caso especificamente, os componentes são reunidos por funcionalidade em pacotes que auxiliam muito o arquiteto em sua tarefa de resolver os problemas das partes interessadas. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p7_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Distribuição de componentes"
    },
    {
     "t": "p",
     "html": "O arquiteto de sistemas deve ter a preocupação de definir e construir middlewares que conectem as diversas camadas de componentes e, consequentemente, os componentes, de maneira a conseguir uma forte acoplagem para a organização."
    },
    {
     "t": "p",
     "html": "Os componentes devem ser distribuídos em containers seguindo as políticas estabelecidas pelos middlewares, ou seja, dentro de um mesmo container somente podem existir componentes que atendam a mesma configuração."
    },
    {
     "t": "p",
     "html": "Essa configuração está presente nos descritores de distribuição que, geralmente, são escritos em XML e devem conter informações suficientes para que:"
    },
    {
     "t": "p",
     "html": "Os componentes sejam corretamente conectados."
    },
    {
     "t": "p",
     "html": "As camadas contenham os níveis corretos de suporte de configuração."
    },
    {
     "t": "p",
     "html": "Os níveis de segurança corretos para a aplicação estejam implementados. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p8_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Implementação de componentes"
    },
    {
     "t": "p",
     "html": "A implementação de componentes é tarefa dos programadores, mas o arquiteto de sistemas também tem sua parcela de responsabilidade neste contexto, gerando especificações que atendam às necessidades e sigam os padrões definidos pela organização."
    },
    {
     "t": "p",
     "html": "Outro conjunto de participantes nesse contexto é a área de garantia e controle da qualidade, que tem a função de prover elementos que garantam a qualidade dos componentes produzidos. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p9_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado",
   "modulo": "Módulo 1 · Especificação de componentes",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "No tocante ao desenvolvimento de software orientado ao reuso, embora o estágio inicial de especificação de requisitos e o estágio de validação sejam comparáveis com outros processos, os estágios intermediários em um processo orientado ao reuso são diferentes. Nesse caso, são processos em estágios intermediários:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Projeto de interface, análise de componentes, projeto arquitetural e testes de aceitação."
      },
      {
       "letra": "B",
       "html": "Análise de componentes, modificação de requisitos, projeto de sistemas com reuso e desenvolvimento e integração."
      },
      {
       "letra": "C",
       "html": "Desenvolvimento de protótipo, projeto arquitetural, análise de componentes e plano de teste."
      },
      {
       "letra": "D",
       "html": "Especificação de sistema, avaliação de mudanças, análise de componentes e desenvolvimento e integração."
      }
     ],
     "correta": "B",
     "explicacao": "Os estágios intermediários no desenvolvimento orientado ao reuso incluem análise de componentes, modificação de requisitos, projeto com reuso e desenvolvimento com integração."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Na arquitetura de sistemas, determinado conceito permite que, entre dois elementos de software A e B, seja possível postular alguma mudança de A, que pediria que B fosse mudado (ou, no mínimo, cuidadosamente verificado), a fim de preservar a exatidão global e também postular alguma mudança, que pediria que tanto A como B mudassem juntos para preservar a exatidão global. Isso trata-se do conceito de:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Polimorfismo."
      },
      {
       "letra": "B",
       "html": "Congeneridade."
      },
      {
       "letra": "C",
       "html": "Mutabilidade."
      },
      {
       "letra": "D",
       "html": "Polidependência."
      }
     ],
     "correta": "B",
     "explicacao": "O conceito de congeneridade descreve a necessidade de mudanças coordenadas entre componentes para manter a exatidão global do sistema."
    }
   ]
  },
  {
   "id": "componentes",
   "modulo": "Módulo 2 · Provisionamento e Construção – Parte I",
   "titulo": "Componentes",
   "blocos": [
    {
     "t": "p",
     "html": "Um dos conceitos mestres na arquitetura de sistemas baseada em componentes é que um componente é definido e construído para fornecer um certo nível de serviço."
    },
    {
     "t": "p",
     "html": "Como vimos, teremos os componentes separados em função dos grupos de serviços que eles oferecem. Teremos componentes de hardware, de sistema operacional, de SGDB, de aplicativos comerciais e de sistemas da própria corporação já desenvolvidos."
    },
    {
     "t": "p",
     "html": "O arquiteto de sistemas, baseado nos requisitos do novo sistema, vai executar o design da nova aplicação, identificando todos os componentes necessários e aplicando reuso aos componentes que já existirem. Somente serão construídos os componentes que não existirem."
    },
    {
     "t": "p",
     "html": "É importante que o arquiteto de sistemas conduza a definição e a construção desses novos componentes, de maneira que eles passem a fazer parte do conjunto de componentes a serem reutilizados no futuro."
    },
    {
     "t": "h3",
     "html": "Componentes"
    },
    {
     "t": "p",
     "html": "Que compõe, ou entra na composição de alguma coisa; que contribui para formar; constituinte. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p12_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Ambiente de componentes"
    },
    {
     "t": "p",
     "html": "Um ambiente componente é um meio ambiente de objetos distribuídos."
    },
    {
     "t": "p",
     "html": "Os componentes devem estar em conformidade a um conjunto de regras padrão para que se possa operar nesse ambiente, e um conjunto de serviços de infraestrutura (suporte a transações, segurança, concorrência e assim por diante), na qual o componente de aplicação pode depender."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Além disso, vamos nos limitar a esses ambientes de componentes que fornecem os serviços de infraestrutura declarativa, usando uma abordagem por framework (por vezes chamado de “programação baseada em atributo”), em vez de usarmos uma invocação explícita dentro da própria lógica da aplicação."
    },
    {
     "t": "p",
     "html": "Fazemos isso pois os frameworks são os mais indicados para fornecer uma base mais sólida para a próxima geração de aplicativos baseados em componentes distribuídos, em escala empresarial."
    },
    {
     "t": "p",
     "html": "Nesse contexto, temos as seguintes opções:"
    },
    {
     "t": "p",
     "html": "Ambiente de Componentes Dependência de Plataforma Dependência de Linguagem Microsoft COM+ Windows Nenhuma Enterprise JavaBeans (EJB) Nenhuma Java Marcos Alexandre Fernandes Ferronato."
    },
    {
     "t": "p",
     "html": "Nesta conteúdo, não vamos fazer análise de qual ambiente é melhor e em que condições, tampouco vamos direcionar qual dos dois devem ou não ser usados. Aqui vamos nos limitar a relatar os conceitos de uso dos frameworks sem a preocupação de detalhar particularidades de cada um deles."
    }
   ]
  },
  {
   "id": "framework-ccm-corba-component-model",
   "modulo": "Módulo 2 · Provisionamento e Construção – Parte I",
   "titulo": "Framework CCM – CORBA Component Model",
   "blocos": [
    {
     "t": "p",
     "html": "O CCM é um framework de componentes do lado do servidor, cuja finalidade é facilitar o desenvolvimento e a instalação de aplicações distribuídas que utilizam a arquitetura de sistemas por componentes."
    },
    {
     "t": "p",
     "html": "Esses componentes podem ser de diversos tipos, como vimos nos conteúdos anteriores."
    },
    {
     "t": "p",
     "html": "Níveis de componentes do CCM O CCM é dividido em dois níveis de componentes:"
    },
    {
     "t": "h3",
     "html": "Nível básico"
    },
    {
     "t": "p",
     "html": "Provê uma forma simplificada de distribuir um objeto CORBA como componente."
    },
    {
     "t": "h3",
     "html": "Nível estendido"
    },
    {
     "t": "p",
     "html": "Provê um conjunto maior de ações, como as portas de comunicação que representam os elementos de conexão entre os componentes."
    },
    {
     "t": "p",
     "html": "Cinco tipos de modelos do CCM O CCM é também estruturado em cinco tipos de modelos:"
    },
    {
     "t": "p",
     "html": "Modelo abstrato Define os atributos, portas de comunicação e home dos componentes."
    },
    {
     "t": "p",
     "html": "Modelo de programação Composto pela CIDL (Component Implementation Definition Language) e pelo CIF (Component Implementation Framework)."
    },
    {
     "t": "p",
     "html": "Modelo de Empacotamento Especifica como os componentes e suas implementações devem ser empacotados."
    },
    {
     "t": "p",
     "html": "Modelo de Instalação Define um mecanismo padrão para a instalação de aplicações."
    },
    {
     "t": "p",
     "html": "Modelo de Execução Define o ambiente de execução para as instâncias do componente."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p14_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Arquivos CIDL"
    },
    {
     "t": "p",
     "html": "Os seguintes elementos são especificados em um arquivo CIDL, no contexto do desenvolvimento na arquitetura de sistemas por componentes:"
    },
    {
     "t": "p",
     "html": "Categoria Corba usage Tipo de api do Interface base chaveada Exemplo model container Service"
    },
    {
     "t": "p",
     "html": "Stateless<br>Session<br>Nåo<br>Componentes do"
    },
    {
     "t": "p",
     "html": "Sistem"
    },
    {
     "t": "p",
     "html": "Session<br>Conversational<br>Session<br>Nio<br>Interfaces de"
    },
    {
     "t": "p",
     "html": "Interaçio"
    },
    {
     "t": "p",
     "html": "Process<br>Durivel<br>Entity<br>Nio<br>Regras de"
    },
    {
     "t": "p",
     "html": "Negdocio Categoria Corba usage Tipo de api do Interface base chaveada Exemplo model container"
    },
    {
     "t": "p",
     "html": "Durível<br>Entity<br>Sim<br>Objetos de"
    },
    {
     "t": "p",
     "html": "Negócio Entity Marcos Alexandre Fernandes Ferronato."
    },
    {
     "t": "h3",
     "html": "Arquivos CIF"
    },
    {
     "t": "p",
     "html": "O CCM define um grande número para suportar a estrutura e funcionalidade dos componentes."
    },
    {
     "t": "p",
     "html": "As implementações de muitas dessas interfaces podem ser geradas automaticamente. É nesse contexto que apresenta-se o CORBA - Component Implementation Framework (CIF)."
    },
    {
     "t": "p",
     "html": "CCM define uma linguagem declarativa, Component Implementation Definition Language (CIDL), para descrever implementações e persistência de estado de componentes e home."
    },
    {
     "t": "p",
     "html": "CIF usa a CIDL para gerar skeletons que automatizam tarefas básicas, como navegação, ativação e gerenciamento de estado. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p15_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Containers"
    },
    {
     "t": "p",
     "html": "Os componentes são empacotados em DLLs e executados em servidores de componentes."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p16_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "As implementações dos componentes<br>dependem dos conceitos da programação<br>orientada a aspectos para encaminhar<br>requisições de clientes para os elementos de<br>servidor."
    },
    {
     "t": "p",
     "html": "Os componentes não precisam saber como tratar problemas, como a criação de hierarquia de POAs, e localizar serviços do CCM."
    },
    {
     "t": "h3",
     "html": "Funcionalidades"
    },
    {
     "t": "p",
     "html": "Para isso, foram definidos os containers, com as seguintes funcionalidades:"
    },
    {
     "t": "p",
     "html": "Ativação/desativação de implementações de componentes, preservando recursos (como memória)."
    },
    {
     "t": "p",
     "html": "Fornecimento de camada de adaptação com os serviços de transação, persistência, segurança e notificação."
    },
    {
     "t": "p",
     "html": "Fornecimento de camada de adaptação para call-backs."
    },
    {
     "t": "p",
     "html": "Gerenciamento de políticas do POA."
    },
    {
     "t": "h3",
     "html": "Gerenciamento do ciclo de vida"
    },
    {
     "t": "p",
     "html": "O gerenciamento do ciclo de vida dos componentes de servidor é feito através de políticas que controlam o momento de ativação/desativação dos componentes:"
    },
    {
     "t": "p",
     "html": "Method Ativação/desativação a cada chamada de método, limitando o uso de memória ao tempo de duração da operação, mas acrescentando o custo de ativação e desativação do componente."
    },
    {
     "t": "p",
     "html": "Transaction Ativação/desativação a cada transação. Memória permanece alocada durante a transação."
    },
    {
     "t": "p",
     "html": "Component O container ativa o componente, quando for feita a primeira chamada a alguma de suas operações, e desativa, quando explicitamente requisitado pela aplicação, deslocando a memória utilizada pelo componente."
    },
    {
     "t": "p",
     "html": "Container O componente será ativado quando for feita a primeira chamada a alguma de suas operações e, ao final da execução da mesma, será desativado. Entretanto, a memória permanecerá alocada até que o container decida deslocá-la."
    },
    {
     "t": "h3",
     "html": "Empacotamentos e distribuição"
    },
    {
     "t": "p",
     "html": "Em sistemas distribuídos, componentes podem ser implantados em diversos servidores e sistemas operacionais."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p17_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Além disso, um componente pode depender de<br>outros componentes, tornando o processo de<br>empacotamento e distribuição bem mais<br>complicado do que se imagina."
    },
    {
     "t": "p",
     "html": "CCM descreve componentes e suas<br>dependências usando Open Software<br>Description (OSD), que é um XML Document<br>Type Definition (DTD) definido pelo consórcio<br>www."
    },
    {
     "t": "p",
     "html": "Componentes são empacotados em DLLs. Package descriptors são documentos XML em conformidade com o OSD e DTD, descrevendo o conteúdo da DLL e suas dependências."
    },
    {
     "t": "p",
     "html": "CCM e OSD também definem component assembly descriptors, que descrevem instruções de implantação e topologia dos componentes, e têm como objetivo o suporte à implantação automática dos componentes."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-2",
   "modulo": "Módulo 2 · Provisionamento e Construção – Parte I",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Na construção dos componentes de um domínio do problema, há três passos principais. Assinale a alternativa que corresponde à ordem correta de criação desses passos:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Instalar componentes, gerar código dos componentes e modelar componentes."
      },
      {
       "letra": "B",
       "html": "Gerar código dos componentes, modelar componentes e instalar componentes."
      },
      {
       "letra": "C",
       "html": "Modelar componentes, gerar código dos componentes e instalar componentes."
      },
      {
       "letra": "D",
       "html": "Modelar componentes, instalar componentes e gerar código dos componentes."
      }
     ],
     "correta": "C",
     "explicacao": "A construção dos componentes segue a ordem: modelar componentes, gerar seu código e, por fim, instalálos."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "A etapa “modelar componentes” é dividida em três passos: definir domínio do problema, especificar componentes e projetar componentes. Assinale a alternativa que não corresponde à especificação de cada um dos passos dessa etapa:",
     "alternativas": [
      {
       "letra": "A",
       "html": "No passo “definir domínio do problema”, obtêm-se as especificações UML do domínio do problema a partir estudo do conhecimento do domínio do problema."
      },
      {
       "letra": "B",
       "html": "No passo “especificar componentes”, obtêm-se os componentes especificados usando técnicas de DBC."
      },
      {
       "letra": "C",
       "html": "No passo “projetar componentes”, faz-se o projeto interno dos componentes, usando técnicas de DBC do método Catalysis [D ́Souza, 1999]."
      },
      {
       "letra": "D",
       "html": "No passo “especificar componentes”, as atividades são realizadas no nível de abstração do projeto interno de componentes."
      }
     ],
     "correta": "D",
     "explicacao": "A especificação de componentes ocorre em um nível mais abstrato, e não no nível de projeto interno."
    }
   ]
  },
  {
   "id": "especificacao-de-componentes-x-construcao-de-componentes",
   "modulo": "Módulo 3 · Provisionamento e Construção – Parte II",
   "titulo": "Especificação de Componentes x Construção de Componentes",
   "blocos": [
    {
     "t": "p",
     "html": "Em UML, um componente realiza uma ou mais interfaces. Como já discutimos antes, isso é suficiente para modelar alguns dos detalhes da tecnologia de implementação de componentes."
    },
    {
     "t": "p",
     "html": "Para lidar com especificação, nós adicionamos alguns estereótipos UML, como especificação de componentes, as classes e suas interfaces."
    },
    {
     "t": "p",
     "html": "Uma especificação de componente oferece um ou mais tipos de interfaces, por isso há uma correspondência bastante simples entre os elementos de especificação e os elementos de execução."
    },
    {
     "t": "p",
     "html": "UML também define a relação entre o componente e uma interface através de relacionamentos. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p19_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Mapeamento de construção e restrições"
    },
    {
     "t": "p",
     "html": "Os principais problemas com mapeamento de construção e restrições com componentes de tecnologia surgem a partir das seguintes considerações:"
    },
    {
     "t": "p",
     "html": "Tipo de parâmetro operação, tipo (in/out/inout/volta) e de referência das restrições. Mecanismos de manipulação de exceção e de erro."
    },
    {
     "t": "p",
     "html": "Restrições heranças de interface e suporte."
    },
    {
     "t": "p",
     "html": "Sequências de operação."
    },
    {
     "t": "p",
     "html": "Propriedades de interface."
    },
    {
     "t": "p",
     "html": "Mecanismos de criação do objeto."
    },
    {
     "t": "p",
     "html": "Disponibilizar eventos."
    },
    {
     "t": "h3",
     "html": "Heranças de interface e suporte de interfaces"
    },
    {
     "t": "p",
     "html": "Há uma diferença enorme entre o COM + e EJB, quando se trata de herança de interface e suporte de interfaces."
    },
    {
     "t": "p",
     "html": "COM + COM + permite apenas herança única de interface."
    },
    {
     "t": "p",
     "html": "Para permitir que objetos tenham múltiplas classificações, os componentes devem suportar múltiplas interfaces."
    },
    {
     "t": "p",
     "html": "Por exemplo, um objeto documento COM +, suportando IDocument, IInvoice e lAccStmnt, pode ser:"
    },
    {
     "t": "p",
     "html": "Um documento;"
    },
    {
     "t": "p",
     "html": "Uma fatura;"
    },
    {
     "t": "p",
     "html": "Um extrato de conta."
    },
    {
     "t": "p",
     "html": "Além disso, todas as interfaces COM + devem, finalmente, herdar de IUnknown-a, interface base COM +."
    },
    {
     "t": "p",
     "html": "EJB EJB permite herança múltipla de interfaces e permite que classes Java apoiem múltiplas interfaces, limitando apenas unicamente herança de classe."
    },
    {
     "t": "p",
     "html": "Quando registramos uma classe Java como um EJB com um ambiente de componentes EJB, ficamos restritos à nomeação de uma interface (a chamada interface remota)."
    },
    {
     "t": "p",
     "html": "O container para o seu EJB fornece uma classe de suporte para essa interface, que são, então, delegados a sua classe Java."
    },
    {
     "t": "p",
     "html": "Apesar de sua classe Java poder suportar muitas interfaces, o container EJB fica limitado a somente um deles."
    },
    {
     "t": "p",
     "html": "Isso significa que, se quiser que seu componente suporte múltiplas interfaces, você vai precisar usar herança de interface múltipla para herdar toda a funcionalidade do componente de uma interface pai, que pode ser registrada no ambiente EJB."
    },
    {
     "t": "p",
     "html": "Essa superinterface é utilizada efetivamente durante a especificação do componente."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Devemos tomar cuidado ao usar a herança com tipos de interface. Sabendo-se que esses são artefatos de especificação, de definição e de herança, eles vão se comportar de formas diferentes. Ao contrário de herança de classe de implementação (onde métodos de subclasse podem substituir os métodos da superclasse), as especificações de operação de subtipos só podem incrementar as definições por seus supertipos. Mais especificamente, isso significa que uma especialização de operações pode enfraquecer uma condição prévia (torná-la menos rigorosa) e fortalecer a pós-condição (torná-la mais rigorosa). Isso assegura que qualquer cliente, dependente dos pressupostos e garantias do supertipo, não vai encontrar o subtipo se comportando de forma inesperada."
    },
    {
     "t": "h3",
     "html": "Propriedades de interfaces"
    },
    {
     "t": "p",
     "html": "No COM +, uma propriedade de interface é a especificação abreviada para um get e um set, como um par de operações."
    },
    {
     "t": "p",
     "html": "Ao usarmos UML para especificar interfaces, definimos que um atributo de interface existe puramente por apoiar a especificação de pré e pós-condições de operações, e você deve, explicitamente, definir quais operações deseja. Por exemplo, a interface base COM + IUnknown tem duas operações para o gerenciamento de contagens de referência: abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p21_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "A especificação dessas operações tem de se referir ao atributo de interface “contagem de referência”. Porém, no COM +, definir tal atributo significa, de forma indireta, definir a existência de operações de acesso. Ambos os processos estão diretamente relacionados, o que pode nos trazer problemas."
    },
    {
     "t": "h3",
     "html": "Saiba mais"
    },
    {
     "t": "p",
     "html": "Assim, para mapeamento COM +, precisamos de uma maneira para determinar quais as operações devemos mapear para a propriedade COM + taquigrafia. Uma maneira simples é usar uma convenção de nomenclatura. Alternativamente, poderíamos fazer um trabalho mais elaborado e estender a especificação da operação com um valor pré-definido para o nome da propriedade, e interpretar, a partir da existência dentro dos parâmetros, para determinar qual foi o get e o conjunto de informações adquiridas."
    },
    {
     "t": "h3",
     "html": "Criação de objetos"
    },
    {
     "t": "p",
     "html": "Tanto no EJB como no COM + usamos uma abordagem de fábrica de objetos, onde um objeto componente é utilizado para criar instâncias de outro componente."
    },
    {
     "t": "p",
     "html": "No EJB, a fábrica é o objeto inicial. No COM +, é objeto IClassFactory."
    },
    {
     "t": "p",
     "html": "Dentro dos diagramas de arquitetura de componentes e interações de componentes, achamos mais conveniente para omitir esse nível de abstração, pois simplesmente mostram &lt;&lt;criar&gt;&gt; dependências diretamente para o próprio componente."
    },
    {
     "t": "p",
     "html": "Quando mapeamos esses objetos para o ambiente de componentes, esses elementos precisam ser adicionados, para que seus diagramas de interação no nível de aplicação mostrem isso."
    },
    {
     "t": "p",
     "html": "No COM +, há muita flexibilidade sobre o qual objeto é a fábrica. Isso é feito simplesmente designando um componente que disponibiliza o IClassFactory relevante para uma dada classe."
    },
    {
     "t": "p",
     "html": "Esse mesmo elemento também pode fazer outras coisas, e, neste caso, você deve disponibilizar uma funcionalidade para o mesmo."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Para beans de sessão EJB, você precisa apenas fornecer uma especificação da interface inicial, mas, para beans de entidade, você precisa fornecer a implementação também."
    },
    {
     "t": "h3",
     "html": "Correspondências da arquitetura da aplicação"
    },
    {
     "t": "p",
     "html": "Apresentamos aqui uma série de camadas distintas na arquitetura de aplicação, onde cada camada contém diferentes responsabilidades."
    },
    {
     "t": "p",
     "html": "Vamos agora indicar brevemente como certas características de especificação dessas camadas podem ser mapeadas para as tecnologias-alvo."
    },
    {
     "t": "p",
     "html": "É evidente que as considerações detalhadas de uma arquitetura de sistemas por componentes são muito extensas. Por isso, nos limitamos a algumas observações gerais sobre o uso de sessão e de entidade EJBs (essa distinção não existe no Com +) e quais as propriedades de transação devem ser utilizadas."
    },
    {
     "t": "p",
     "html": "A camada de software de interação é responsável pela gestão da interface com o usuário. Nesse caso, não precisaríamos dividir em componentes, bastaria modelar a relação do usuário com o sistema."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p23_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Subcomponentes"
    },
    {
     "t": "p",
     "html": "Uma especificação é um componente que<br>encapsula a sua funcionalidade (sob a forma de<br>uma ou mais interfaces) que correspondem a<br>uma única unidade de execução."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p23_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Isso define a unidade de fornecimento e<br>substituição na arquitetura de aplicativos,<br>geralmente provisionando e substituindo<br>requisitos de granularidade para uma aplicação<br>de negócios de grande escala."
    },
    {
     "t": "p",
     "html": "No entanto, às vezes, queremos apresentar um modelo de objetos mais rico e detalhado ao cliente, sem a introdução de um enorme conjunto de componentes separados, cada um agindo de forma isolada."
    },
    {
     "t": "p",
     "html": "Como podemos, então, equilibrar a necessidade de definir um componente de forma mais grosseira para efeitos de provisionamento e de forma mais detalhada para a especificação e uso?"
    },
    {
     "t": "p",
     "html": "Para resolver esse problema, podemos utilizar as especificações de componentes, como subcomponentes (usando um &lt;&lt;subcomp&gt;&gt; na especificacão do estereótipo), e relacioná-las a um contexto de especificação de componente normal."
    },
    {
     "t": "p",
     "html": "A diferença é que esses subcomponentes não têm encapsulamento limite e não representam unidades substituiveis separadamente. Eles expōem uma programação mais limpa do modelo para o código do cliente, permitindo a eficiência na sua aplicação, que é feita através da partilha de detalhes de implementaçăo entre os subcomponentes do mesmo componente."
    },
    {
     "t": "p",
     "html": "Os componentes CustomerMgr e clientes devem ser substituídos como uma unidade única."
    },
    {
     "t": "p",
     "html": "Outro ponto importante para utilizarmos uma abordagem de subcomponente é quando temos componentes em sua arquitetura, para os quais existiam a intenção de desenvolver, substituir e gerenciar separadamente, mas a interação entre eles é tal que decidimos pelas vantagens de uma única implementação de desempenho."
    },
    {
     "t": "p",
     "html": "A abordagem subcomponente permite-Ihe manter a especificação conforme sua estruturação de negócios e detalhamento para implementação."
    },
    {
     "t": "h3",
     "html": "Instâncias são criadas por operações específicas"
    },
    {
     "t": "p",
     "html": "Subcomponentes não têm objetos de fábrica explícitas como os componentes. Em vez disso, suas instâncias são criadas por operações específicas do componente pai ou irmão."
    },
    {
     "t": "p",
     "html": "Por exemplo, a operação ICustomerMgt :: createCustomer () iria criar uma instância do subcomponente do cliente."
    },
    {
     "t": "p",
     "html": "Subcomponente objeto estado share com o seu componente, passando a existir somente em tempo de execução."
    },
    {
     "t": "p",
     "html": "Um componente e todos os seus subcomponentes devem ser embalados em conjunto para o mesmo módulo (.exe, .dll .jar)."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p24_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    }
   ]
  },
  {
   "id": "interacao-com-sistemas-existentes",
   "modulo": "Módulo 3 · Provisionamento e Construção – Parte II",
   "titulo": "Interação com sistemas existentes",
   "blocos": [
    {
     "t": "p",
     "html": "Em alguns momentos de nossa disciplina, tratamos do desenvolvimento somente utilizando o conceito de novos componentes. Porém, no mundo real, quando utilizamos a arquitetura de sistemas por componentes, a maioria dos componentes já estão prontos em sistemas existentes ou em aplicativos de prateleira."
    },
    {
     "t": "p",
     "html": "Para os casos de utilização de componentes prontos, devemos fazê-lo através de APIs, disponibilizadas por esses componentes."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p25_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Todos os elementos de interação com os componentes prontos devem ser feitos através de interfaces, que precisam ser bem especificadas e definidas para não deixar dúvidas de seus usos e de seus resultados."
    },
    {
     "t": "h3",
     "html": "Construção"
    },
    {
     "t": "p",
     "html": "A construção é o processo de reunir componentes de software existentes ativos em um ambiente de TI e projetar uma interface de usuário para esse sistema, com base nos modelos para formar uma aplicação."
    },
    {
     "t": "p",
     "html": "A construção compartilha várias das características presentes na configuração padrão do ambiente, principalmente no que se refere a práticas de gerenciamento."
    },
    {
     "t": "p",
     "html": "Cada componente individual disponível pode ser visto como um item de configuração separado a ser utilizado, mantendo-se um controle de versão."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-03/fig-p26_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-3",
   "modulo": "Módulo 3 · Provisionamento e Construção – Parte II",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Sobre “projetar componentes”, assinale a alternativa cujo o projeto NÃO faz parte deste passo:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Projeto do modelo de classes."
      },
      {
       "letra": "B",
       "html": "Projeto do modelo de casos de uso."
      },
      {
       "letra": "C",
       "html": "Projeto do modelo de dados."
      },
      {
       "letra": "D",
       "html": "Projeto do modelo de componentes."
      }
     ],
     "correta": "B",
     "explicacao": "O projeto do modelo de casos de uso faz parte da modelagem de requisitos, não do passo de projetar componentes."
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
     "html": "Neste conteúdo, abordamos os principais desafios relacionados à transformação de requisitos em especificações técnicas claras, destacando a importância dessa etapa para o sucesso no desenvolvimento de sistemas. Iniciamos com a análise do papel da especificação de componentes como elemento de ligação entre as necessidades das partes interessadas e a implementação efetiva pelos programadores. Evidenciamos como uma especificação bem elaborada contribui para a construção de soluções alinhadas às expectativas dos usuários e aos padrões da arquitetura de sistemas."
    },
    {
     "t": "p",
     "html": "Em seguida, exploramos as ações necessárias para que a especificação represente de forma consistente os requisitos levantados, enfatizando sua função como tradução entre linguagem de negócios e linguagem técnica. Essa abordagem permitiu compreender a especificação de componentes não apenas como um registro técnico, mas como uma etapa estratégica para o desenvolvimento de software eficiente e sustentável."
    },
    {
     "t": "p",
     "html": "Avançamos para o último estágio da metodologia apresentada: a construção de componentes. Detalhamos o processo de construção com base nos elementos definidos pelo arquiteto de sistemas, considerando boas práticas e padrões técnicos, essenciais para garantir a qualidade do produto final. Também discutimos a necessidade de manter as especificações o mais independentes possível das tecnologias utilizadas, reconhecendo os limites de compatibilidade e a necessidade de interpretação em alguns casos."
    },
    {
     "t": "p",
     "html": "Com isso, reforçamos a relevância das etapas de especificação e construção de componentes como fundamentos indispensáveis para projetos bem-sucedidos, integrando teoria, prática e tomada de decisão técnica no contexto da arquitetura de sistemas."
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
     "html": "Para saber mais sobre os assuntos estudados leia:"
    },
    {
     "t": "p",
     "html": "O artigo “Arquitetura de Sistemas de Informação - Evolução e Análise Comparativa de Modelos”."
    },
    {
     "t": "p",
     "html": "O material Requisitos de Usuário e Requisitos do Sistema."
    },
    {
     "t": "p",
     "html": "Acesse:"
    },
    {
     "t": "p",
     "html": "O site da School of Computer Science e busque pelo termo “Software Architecture”."
    },
    {
     "t": "p",
     "html": "Acesse o site DEVMEDIA e veja a “Metodologia de desenvolvimento de software”."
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
     "html": "BASS, Len; CLEMENTS, Paul. Software Architecture in Practice. 2. ed. Nova Jersey: Pearson, 2003."
    },
    {
     "t": "p",
     "html": "CHESSMAN, John Daniels. UML Components – A Simple Process For Specifyng Component -Based Software. Boston: Addison-Wesley, 2000."
    },
    {
     "t": "p",
     "html": "PRADO LEITE, Julio Cesar Sampaio. Engenharia de Requisitos. Consultado na internet em 4 mai. 2016."
    },
    {
     "t": "p",
     "html": "RATIONAL SOFTWARE CORP. Conceitos: Tipos de Requisitos. Consultado na internet em 4 mai. 2016."
    },
    {
     "t": "p",
     "html": "SILVEIRA, Guilherme. Introdução à arquitetura de design de software. Rio de Janeiro: Elsevier (Livros Digitais), 2015."
    },
    {
     "t": "p",
     "html": "TERUEL, Evandro Carlos. Arquitetura de sistemas para Web com Java Utilizando Design Patterns e Frameworks. Rio de Janeiro: Ciência Moderna, 2012."
    }
   ]
  }
 ]
};
