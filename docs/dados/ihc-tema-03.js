window.TEMAS = window.TEMAS || {};
window.TEMAS["ihc-tema-03"] = {
 "disciplina": "Engenharia de Usabilidade",
 "tema": "Tema 4 - Avaliação de Interface Humano-Computador",
 "subtitulo": "Avaliação de interface humano-computador, sua importância, objeto, contexto e formas; técnicas de avaliação heurística, por inspeção, por meio de lista de verificação e por ensaio de interação.",
 "autor": "Profa. Flavia Maria Santoro",
 "online": "",
 "capa": "imagens/ihc-tema-03/capa.jpg",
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
     "html": "Propósito"
    },
    {
     "t": "p",
     "html": "Proporcionar ao aluno o entendimento necessário sobre a importância e as técnicas de avaliação de interface humano-computador, de forma a garantir a formação de um profissional capaz de desenvolver softwares de qualidade, atendendo as necessidades do público-alvo (cliente e usuários) em contextos específicos."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "p",
     "html": "Reconhecer a importância da avaliação de usabilidade de uma interface humano-computador."
    },
    {
     "t": "p",
     "html": "Aplicar a técnica de avaliação heurística de interface humano-computador."
    },
    {
     "t": "p",
     "html": "Aplicar a técnica de avaliação por inspeção por meio de lista de verificação de interface humanocomputador."
    },
    {
     "t": "p",
     "html": "Aplicar a técnica de avaliação por ensaio de interação de interface humano-computador."
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "No vídeo, serão abordadas a importância da avaliação de usabilidade em interfaces humano-computador, suas técnicas principais (heurística, inspeção por lista de verificação e ensaio de interação), e o impacto dessas avaliações na qualidade do software. Veremos como cada técnica é aplicada, destacando sua relevância no desenvolvimento de sistemas interativos eficientes e intuitivos."
    }
   ]
  },
  {
   "id": "relevancia-e-beneficios-da-avaliacao-ihc",
   "modulo": "Módulo 1 · Avaliação de usabilidade de uma interface humano-computador",
   "titulo": "Relevância e benefícios da avaliação IHC",
   "blocos": [
    {
     "t": "p",
     "html": "No desenvolvimento de sistemas interativos, a avaliação de interfaces humano-computador (IHC) permite identificar e corrigir problemas de usabilidade, garantindo que os sistemas sejam eficientes, intuitivos e proporcionem uma experiência positiva aos usuários. Além de melhorar a qualidade do software, ela acelera o processo de desenvolvimento, corrigindo problemas antes do produto entrar em operação."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo a seguir para entender os benefícios e as técnicas de avaliação de interfaces humanocomputador."
    },
    {
     "t": "p",
     "html": "O desenvolvimento de sistemas interativos envolve diversas atividades, e é comum ouvirmos que podem ocorrer problemas na coleta, interpretação, processamento e compartilhamento de informações entre os clientes e demais interessados (comumente chamados de stakeholders) e os desenvolvedores."
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "Barbosa e Silva (2010), afirmam que, até mesmo na fase de implementação (quando o sistema é codificado em uma linguagem de programação), esses problemas de comunicação podem acontecer. Por exemplo, um programador pode codificar uma informação errada sobre o assunto do qual o software deve tratar (o seu domínio)."
    },
    {
     "t": "p",
     "html": "A imagem a seguir ilustra como problemas de comunicação podem afetar um projeto de desenvolvimento."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p3_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Problemas de comunicação em projetos."
    },
    {
     "t": "p",
     "html": "Devido a esse tipo de problema, a avaliação de interfaces é uma atividade fundamental em qualquer processo de desenvolvimento de software que tenha como meta produzir um sistema interativo com alta qualidade de uso."
    },
    {
     "t": "p",
     "html": "O avaliador deve aprender a identificar problemas na interação entre o sistema e o usuário, que possam contribuir negativamente com a experiência deste usuário durante o uso do sistema, e deve ser capaz de atribuir um valor sobre a qualidade de uso da interface."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p4_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seja para um sistema novo ou uma nova versão de um sistema existente, o resultado de uma atividade de avaliação ajuda a corrigir os problemas relacionados à qualidade de uso antes do sistema interativo ser colocado em operação. Afinal, sempre queremos que o usuário tenha uma experiência positiva ao usar o sistema!"
    },
    {
     "t": "p",
     "html": "Representação de avaliação de interfaces."
    },
    {
     "t": "p",
     "html": "Barbosa e Silva (2010) apontam os benefícios da avaliação da interface humano-computador:"
    },
    {
     "t": "p",
     "html": "Os problemas podem ser corrigidos antes do produto entrar em operação."
    },
    {
     "t": "p",
     "html": "A equipe de desenvolvimento pode se concentrar na solução de problemas reais."
    },
    {
     "t": "p",
     "html": "Os engenheiros sabem construir um sistema interativo, mas geralmente não sabem discutir a qualidade de uso do sistema."
    },
    {
     "t": "p",
     "html": "O tempo para colocar o produto no mercado diminui, pois os problemas são corrigidos logo no início do processo de desenvolvimento."
    },
    {
     "t": "p",
     "html": "Identificar e corrigir os problemas na interface humano-computador permitem entregar um produto mais robusto."
    },
    {
     "t": "p",
     "html": "No entanto, é difícil garantir a qualidade total de um produto de software. Isso porque, na prática, seria necessário avaliá-lo em todas as situações de uso possíveis. Além de ser inviável prever todas essas situações, o custo seria alto demais, pois exigiria muito tempo e esforço para sua realização."
    },
    {
     "t": "p",
     "html": "Existem várias técnicas que podem ser usadas na avaliação de interfaces, cobrindo aspectos e formas diferentes de avaliar. Devemos então escolher a mais adequada para o contexto do sistema que estamos querendo avaliar."
    },
    {
     "t": "p",
     "html": "Ao planejar uma avaliação de interface, o avaliador deve decidir o que, quando, onde e como avaliar, bem como quais são os dados que devem ser coletados e produzidos, e, principalmente, o tipo de técnica a ser utilizado."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 1",
     "enunciado": "No processo de desenvolvimento de sistemas interativos, uma atividade essencial é a avaliação da interface humano-computador. Assinale a opção correta em relação aos benefícios dessa atividade:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Os problemas identificados na avaliação podem ser corrigidos após o produto entrar em operação."
      },
      {
       "letra": "B",
       "html": "Os desenvolvedores entendem tudo sobre qualidade de uso de um sistema e, portanto, a qualidade do produto só depende dos programadores."
      },
      {
       "letra": "C",
       "html": "A equipe de desenvolvimento foca na invenção de problemas que poderiam acontecer."
      },
      {
       "letra": "D",
       "html": "A identificação e a correção de problemas na interface podem tornar o produto mais robusto."
      },
      {
       "letra": "E",
       "html": "O tempo para colocar o produto em operação aumenta devido à avaliação."
      }
     ],
     "correta": "D",
     "explicacao": "A avaliação permite que os problemas sejam identificados e corrigidos antes de o sistema ser entregue, com isso, o produto final tende a ser mais robusto."
    }
   ]
  },
  {
   "id": "objeto-da-avaliacao-de-interface-humano-computador",
   "modulo": "Módulo 1 · Avaliação de usabilidade de uma interface humano-computador",
   "titulo": "Objeto da avaliação de interface humano-computador",
   "blocos": [
    {
     "t": "p",
     "html": "Para sermos capazes de desenvolver sistemas interativos de alta qualidade, é necessário conhecer as diversas técnicas de testes e a avaliação da perspectiva dos usuários. Assim, garantimos que o sistema funcione corretamente, seja intuitivo e eficaz."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo para aprofundar seu entendimento sobre os critérios de qualidade e métodos de avaliação em IHC."
    },
    {
     "t": "p",
     "html": "De acordo com Barbosa e Silva (2010), um sistema interativo deve ser avaliado sob as perspectivas de todos os envolvidos: Quem o concebe (projetista), quem o constrói (desenvolvedores), e quem o utiliza (usuários)."
    },
    {
     "t": "p",
     "html": "O desenvolvedor utiliza várias técnicas de avaliação, que compõem a chamada etapa de testes do processo de desenvolvimento de software."
    },
    {
     "t": "p",
     "html": "Vários tipos de testes podem ser realizados ao longo de todo o processo de desenvolvimento. Veja alguns a seguir."
    },
    {
     "t": "h3",
     "html": "Testes de unidade"
    },
    {
     "t": "h3",
     "html": "Testes de integração"
    },
    {
     "t": "p",
     "html": "Checar o funcionamento de cada item do programa."
    },
    {
     "t": "p",
     "html": "Verificar se todos os itens do programa se comunicam corretamente."
    },
    {
     "t": "h3",
     "html": "Testes de sistema"
    },
    {
     "t": "h3",
     "html": "Testes de operação"
    },
    {
     "t": "p",
     "html": "Verificar o funcionamento do sistema como um todo."
    },
    {
     "t": "p",
     "html": "Testar o sistema com usuários."
    },
    {
     "t": "p",
     "html": "Também é comum classificarmos os testes como testes de caixa-branca (o código é testado) e caixa-preta (o sistema é testado)."
    },
    {
     "t": "p",
     "html": "Todos esses testes têm o objetivo principal de verificar e validar se o software cumpre com o que foi especificado para ele. Em outras palavras, eles identificam se todos os requisitos declarados foram implementados de forma correta."
    },
    {
     "t": "p",
     "html": "Depois de verificar se um sistema interativo funciona conforme sua especificação, através dos diversos testes, ainda assim ele pode apresentar problemas relacionados ao uso."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p6_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "É preciso fazer a avaliação na perspectiva do usuário!"
    },
    {
     "t": "p",
     "html": "Isso porque diversos problemas relacionados diretamente com a interface humano-computador podem existir, mesmo que todas as funcionalidades estejam operando corretamente."
    },
    {
     "t": "p",
     "html": "Desenvolvimento de um sistema interativo."
    },
    {
     "t": "p",
     "html": "Portanto, nas perspectivas do projetista e do próprio usuário, a avaliação tem por objetivo principal verificar se o sistema apoia adequadamente os usuários a atingirem seus objetivos em um contexto de uso. O foco está no que o usuário realiza ou deseja realizar de fato a partir da interface."
    },
    {
     "t": "p",
     "html": "Segundo Barbosa e Silva (2010), os critérios de qualidade avaliados nessa perspectiva são relacionados ao uso: usabilidade, experiência do usuário, acessibilidade e comunicabilidade."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Barbosa e Silva explicam que o processo de interação entre o usuário e o sistema segue uma lógica definida pelo projetista. Mas os usuários podem ou não compreender e concordar com essa lógica; podem ou não julgar essa proposta apropriada; e ainda, quando tiverem escolha, podem, ou não, incorporá-la no seu dia a dia. A avaliação da interface humano-computador deixa explícitas as diferenças entre quem concebe e quem utiliza o sistema."
    },
    {
     "t": "p",
     "html": "Os objetivos de uma avaliação determinam quais aspectos relacionados ao uso do sistema devem ser investigados, sendo que cada aspecto pode dizer respeito a diferentes grupos de interessados."
    },
    {
     "t": "p",
     "html": "Alguns dos aspectos normalmente avaliados são a apropriação de tecnologia pelos usuários, as ideias e alternativas de design adotadas, a conformidade com padrões, além dos vários tipos de problemas que podem ocorrer na interação e com a interface em si."
    },
    {
     "t": "p",
     "html": "Seja qual for o aspecto avaliado, os objetivos devem ser estabelecidos de forma clara, e enfatizando o ponto de vista desejado."
    },
    {
     "t": "p",
     "html": "Barbosa e Silva (2010) sugerem a formulação de perguntas para apoiar na tarefa de definição dos objetivos."
    },
    {
     "t": "p",
     "html": "Por exemplo, ao avaliar a apropriação de tecnologia, você poderia questionar:"
    },
    {
     "t": "p",
     "html": "De que maneira os usuários utilizam o sistema?"
    },
    {
     "t": "p",
     "html": "Quanto os usuários consideram que esse sistema apoia na realização de suas tarefas?"
    },
    {
     "t": "p",
     "html": "Ao avaliar as ideias de design, você poderia indagar:"
    },
    {
     "t": "p",
     "html": "Qual alternativa de design os usuários preferem?"
    },
    {
     "t": "p",
     "html": "Qual alternativa pode ser construída em menos tempo?"
    },
    {
     "t": "p",
     "html": "Complementando, Santos (2016) explica que devemos avaliar os aspectos cognitivos e funcionais relacionados à realização das tarefas que são apoiadas pelo sistema. Por exemplo:"
    },
    {
     "t": "p",
     "html": "O sistema é rápido?"
    },
    {
     "t": "p",
     "html": "É de fácil aprendizado?"
    },
    {
     "t": "p",
     "html": "É confiável?"
    },
    {
     "t": "p",
     "html": "Permite reverter erros realizados com facilidade?"
    },
    {
     "t": "p",
     "html": "Considera aspectos socioculturais em seu uso?"
    },
    {
     "t": "p",
     "html": "É agradável para o usuário?"
    },
    {
     "t": "quiz",
     "titulo": "Atividade 2",
     "enunciado": "Segundo Barbosa e Silva (2010), quais são os critérios de qualidade avaliados na perspectiva do usuário em um sistema interativo?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Segurança, funcionalidade, escalabilidade, interoperabilidade."
      },
      {
       "letra": "B",
       "html": "Usabilidade, experiência do usuário, acessibilidade, comunicabilidade."
      },
      {
       "letra": "C",
       "html": "Confiabilidade, eficiência, manutenção, portabilidade."
      },
      {
       "letra": "D",
       "html": "Estabilidade, desempenho, compatibilidade, suporte técnico."
      },
      {
       "letra": "E",
       "html": "Flexibilidade, experiência do usuário, adaptabilidade, sustentabilidade."
      }
     ],
     "correta": "B",
     "explicacao": "Os critérios de qualidade avaliados na perspectiva do usuário incluem usabilidade, experiência do usuário, acessibilidade e comunicabilidade. Esses aspectos garantem que o sistema interativo apoie adequadamente os usuários na realização de suas tarefas, proporcionando uma experiência positiva e eficaz."
    }
   ]
  },
  {
   "id": "contextos-de-avaliacao-de-interface-humano-computador",
   "modulo": "Módulo 1 · Avaliação de usabilidade de uma interface humano-computador",
   "titulo": "Contextos de avaliação de interface humano-computador",
   "blocos": [
    {
     "t": "p",
     "html": "Para realizar a avaliação de interfaces humano-computador, precisamos entender os diferentes momentos e contextos. Assim, para garantirmos a qualidade de uso de sistemas interativos, precisamos entender qual a técnica adequada para cada etapa do desenvolvimento e quais dados são relevantes para aprimorar a experiência do usuário."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo para compreender como e quando realizar avaliações de IHC."
    },
    {
     "t": "p",
     "html": "A avaliação de interface humano-computador pode ser realizada em diferentes momentos do processo de desenvolvimento. Em relação ao “quando avaliar”, classificamos as avaliações em dois tipos: Formativa e somativa. Conheça mais sobre as duas avaliações a seguir."
    },
    {
     "t": "p",
     "html": "Avaliação formativa É conduzida ao longo de todo o processo de desenvolvimento com objetivo de garantir o entendimento sobre o que os usuários querem e precisam. Este tipo de avaliação inclui a análise e comparação das ideias e alternativas de design, durante a elaboração da solução."
    },
    {
     "t": "p",
     "html": "A avaliação formativa permite identificar o mais cedo possível problemas na interação e na interface, que possam prejudicar a qualidade de uso. Diversos artefatos são construídos para representar uma solução de interface, ou suas partes, ao longo do processo de desenvolvimento. A avaliação formativa pode usá-los como entrada."
    },
    {
     "t": "p",
     "html": "Por exemplo: cenários de uso, wireframes, storyboards, modelos de interação e protótipos em diferentes níveis de detalhe e fidelidade. Veja dicas de como aprender mais sobre alguns desses artefatos em Explore+."
    },
    {
     "t": "p",
     "html": "Avaliação somativa É realizada sobre a solução, completa ou parcial, de acordo com o escopo do projeto, mas apenas no final do processo de desenvolvimento. A solução de interface pode ser representada por um protótipo de média ou alta fidelidade, ou até mesmo pelo sistema interativo implementado."
    },
    {
     "t": "p",
     "html": "A avaliação somativa julga a qualidade de uso de uma interface, buscando evidências que indiquem que os objetivos foram atingidos. Em outras palavras, a avaliação somativa atesta que o produto possui os níveis de qualidade de uso desejados."
    },
    {
     "t": "p",
     "html": "Outra questão relacionada ao contexto de uma avaliação de interface humano-computador é o ambiente (local) de avaliação. Nesse sentido, as avaliações, que envolvem diretamente a participação dos usuários, podem ser realizadas em contexto real de uso ou em laboratório. Saiba mais sobre cada avaliação a seguir."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p8_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Contexto real de uso"
    },
    {
     "t": "p",
     "html": "A avaliação no ambiente real do usuário permite ampliar a observação de casos típicos de uso, que não seriam percebidos em uma avaliação em laboratório. Porém, ainda assim, não é possível garantir que todos os aspectos do sistema sejam analisados, uma vez que o observador não pode controlar o uso do sistema interativo nessas situações."
    },
    {
     "t": "h3",
     "html": "Laboratório"
    },
    {
     "t": "p",
     "html": "A avaliação em laboratório, por outro lado, oferece um controle maior, e permite que o avaliador defina e interfira no ambiente como um todo e na forma de interação do usuário com o sistema. O laboratório é um ambiente configurado previamente para proporcionar experiências de uso planejadas. Assim, o avaliador garante que não ocorrerão interrupções ou problemas que possam tirar o foco do usuário das tarefas a serem executadas com apoio do sistema. Uma avaliação em laboratório também permite comparar sistematicamente as experiências que diferentes usuários tiveram com o sistema."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p9_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Um ambiente de observação de uso costuma possuir duas salas: uma sala onde o usuário vai utilizar o sistema (sala de uso) e outra onde o avaliador vai observá-lo através de um vidro espelhado (sala de observação). Outro avaliador pode ficar atrás do participante como apoio, mas buscando não expressar opiniões ou fornecer instruções que prejudiquem ou invalidem a avaliação."
    },
    {
     "t": "p",
     "html": "Em geral, apresentamos ao participante a sala de observação para que ele conheça o que fica do outro lado do vidro espelhado. O registro dos dados observados pode ser feito de várias formas, de acordo com a técnica de avaliação que está sendo usada."
    },
    {
     "t": "p",
     "html": "Dependendo do tipo de avaliação, o avaliador<br>pode coletar dados sobre os aspectos positivos<br>e negativos identificados durante o uso do<br>sistema e as necessidades e oportunidades de<br>intervenção."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p9_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "A abrangência e o foco da coleta de dados devem ser definidos de acordo com os objetivos da avaliação."
    },
    {
     "t": "p",
     "html": "Representação de coleta de dados."
    },
    {
     "t": "p",
     "html": "Os dados coletados são interpretados e analisados de acordo com a técnica de avaliação escolhida para produzirem resultados que atendam aos objetivos da avaliação, ou seja, que busquem responder às perguntas específicas elaboradas na definição da avaliação."
    },
    {
     "t": "p",
     "html": "Cada técnica de avaliação foca em dados e resultados de diferentes tipos. Veja!"
    },
    {
     "t": "h3",
     "html": "Dados qualitativos"
    },
    {
     "t": "p",
     "html": "Representam conceitos que não são representados numericamente. Além dos dados nominais, também são dados qualitativos as respostas livres coletadas em questionários e entrevistas, tais como expectativas, explicações, críticas, sugestões, e outros tipos de comentários."
    },
    {
     "t": "h3",
     "html": "Dados quantitativos"
    },
    {
     "t": "p",
     "html": "Representam numericamente uma quantidade, ou seja, uma grandeza resultante de uma contagem ou medição, tais como: o tempo e número de passos necessários para alcançar determinado objetivo; o número de erros cometidos durante uma sessão de uso; quantas vezes a ajuda on-line e o manual de uso foram consultados; e quantos usuários conseguiram alcançar o objetivo."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 3",
     "enunciado": "Quais são os tipos de dados que podem ser coletados durante a avaliação de interfaces humanocomputador?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Dados visuais e táteis."
      },
      {
       "letra": "B",
       "html": "Dados qualitativos e quantitativos."
      },
      {
       "letra": "C",
       "html": "Dados auditivos e olfativos."
      },
      {
       "letra": "D",
       "html": "Dados sintéticos e analíticos."
      },
      {
       "letra": "E",
       "html": "Dados teóricos e práticos."
      }
     ],
     "correta": "B",
     "explicacao": "Na avaliação de IHC, podem ser coletados dados qualitativos e quantitativos. Os qualitativos incluem informações não numéricas, como expectativas e sugestões, enquanto os quantitativos representam quantidades numéricas, como tempo de execução de tarefas e número de erros cometidos. Esses dados são essenciais para avaliar a usabilidade e a eficácia de um sistema interativo."
    }
   ]
  },
  {
   "id": "tipos-de-tecnicas-de-avaliacao-humano-computador",
   "modulo": "Módulo 1 · Avaliação de usabilidade de uma interface humano-computador",
   "titulo": "Tipos de técnicas de avaliação humano-computador",
   "blocos": [
    {
     "t": "p",
     "html": "Para garantir a qualidade e a usabilidade de sistemas interativos, precisamos compreender as técnicas e as etapas envolvidas na avaliação de interfaces humano-computador. Dessa forma, desenvolvedores e avaliadores podem identificar e corrigir problemas de usabilidade, proporcionando uma experiência melhor para os usuários."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo para aprender sobre as técnicas de avaliação de IHC e suas aplicações práticas."
    },
    {
     "t": "p",
     "html": "Existem várias técnicas para avaliar a qualidade de uso de uma interface. Cada técnica atende melhor a certos objetivos de avaliação, orienta quando e onde os dados devem ser coletados, como eles devem ser analisados, e quais critérios de qualidade de uso se deseja avaliar. As técnicas de avaliação de IHC são classificadas por Barbosa e Silva (2010). Veja a seguir!"
    },
    {
     "t": "p",
     "html": "Investigação As técnicas de investigação envolvem o uso de questionários, a realização de entrevistas, grupo focal, estudos de campo, entre outros. Essas técnicas permitem ao avaliador ter acesso, interpretar e analisar concepções, opiniões, expectativas e comportamentos do usuário relacionados com sistemas interativos."
    },
    {
     "t": "p",
     "html": "Em particular, permitem investigar alternativas de design, problemas que os usuários costumam enfrentar, como eles se apropriaram do sistema atual, e quais são suas expectativas para futuras interações com o sistema atual, novos sistemas, ou mesmo, com novas versões do sistema atual."
    },
    {
     "t": "p",
     "html": "São frequentemente utilizados em etapas iniciais do processo de design, para conformar ou modificar o entendimento da situação atual, assim como explorar formas alternativas de intervenção."
    },
    {
     "t": "p",
     "html": "Inspeção As técnicas de inspeção permitem ao avaliador examinar uma solução de IHC para tentar antever as possíveis consequências de certas decisões de design sobre as experiências de uso. Elas tentam identificar problemas que os usuários podem vir a ter quando interagirem com o sistema. Essas técnicas geralmente não envolvem diretamente usuários e, portanto, tratam de experiências de uso potenciais, e não reais."
    },
    {
     "t": "p",
     "html": "Ao inspecionar uma interface, os avaliadores tentam se colocar no lugar de um usuário com determinado perfil, com um certo conhecimento e experiência em algumas atividades."
    },
    {
     "t": "p",
     "html": "Observação de uso As técnicas de observação fornecem dados sobre situações em que os usuários realizam suas atividades, com ou sem apoio de sistemas interativos."
    },
    {
     "t": "p",
     "html": "Através do registro dos dados observados, essas técnicas permitem identificar problemas reais que os usuários enfrentaram durante sua experiência de uso com o sistema que está sendo avaliado. O avaliador pode observar os usuários em contexto real de uso ou em laboratório."
    },
    {
     "t": "p",
     "html": "Para decidir qual técnica (ou quais técnicas) adotar, o avaliador deve levar em consideração vários aspectos, tais como: limite de prazo orçamento previsto equipamentos necessários número de usuários disponíveis para participar número de avaliadores capacitados em cada técnica outros recursos que sejam necessários em cada caso É fundamental, no planejamento da avaliação, observar se você poderá contar com a participação dos usuários para coletar e registrar dados sobre experiências de uso, ou se deverá inspecionar a interface. No caso de avaliações que envolvam participantes, é preciso cuidar das questões éticas, por exemplo, será necessário formular um termo de consentimento."
    },
    {
     "t": "p",
     "html": "As técnicas de avaliação de interface seguem, em geral, os seguintes passos: preparação, execução ou coleta de dados, análise e interpretação dos dados, consolidação e relato dos resultados. Veja um pouco mais sobre cada um deles."
    },
    {
     "t": "p",
     "html": "Preparação Como primeiro passo para preparar uma avaliação, o avaliador deve entender a situação atual, que inclui o domínio do problema, os papéis e perfis dos usuários, seus objetivos e atividades, e o contexto em que o sistema é ou será utilizado."
    },
    {
     "t": "p",
     "html": "Os objetivos devem ser detalhados através das questões específicas que a avaliação pretende responder. O avaliador escolhe uma ou mais técnicas de acordo com os objetivos da avaliação."
    },
    {
     "t": "p",
     "html": "Caso seja escolhida uma técnica de avaliação que envolva usuários, o avaliador deve também escolher o perfil e o número de participantes, além de preparar todo ambiente, hardware e software necessário para o uso do sistema e a captura de dados."
    },
    {
     "t": "p",
     "html": "Execução ou coleta de dados A coleta de dados deve ocorrer conforme o planejamento realizado e a técnica de avaliação selecionada. No caso da aplicação de técnicas de observação, é recomendável que pelo menos dois avaliadores trabalhem na coleta de dados: um para acompanhar o participante mais de perto na sala de uso do sistema e outro na sala de observação."
    },
    {
     "t": "p",
     "html": "Análise e interpretação dos dados Na atividade de interpretação de dados, o avaliador analisa o material coletado de acordo com o que foi definido durante a atividade de preparação da avaliação. Cada técnica de avaliação costuma apontar os focos de análise (por exemplo, quais dados devem ser analisados sob quais perspectivas de análise) e os tipos de interpretações mais frequentes."
    },
    {
     "t": "p",
     "html": "A interpretação ou análise dos dados coletados pode ser feita de forma automática ou manual, dependendo do tipo de cada dado. A análise realizada por um avaliador humano ainda é fundamental para verificar a qualidade de uso, pois é difícil codificar em um programa toda a visão que o avaliador pode adquirir sobre domínio, usuário, atividades e contexto, bem como sua capacidade de análise, principalmente diante de situações imprevistas."
    },
    {
     "t": "p",
     "html": "Consolidação e relato dos resultados Uma vez concluída a interpretação individual dos dados coletados, seja das previsões dos avaliadores ou das observações das experiências de uso dos participantes, os resultados são consolidados e analisados em conjunto, para os avaliadores tentarem identificar repetições nos resultados, de acordo com a técnica selecionada."
    },
    {
     "t": "p",
     "html": "As repetições de alguma ocorrência são importantes porque, ao expressarem padrões existentes nas interações realizadas por vários participantes de um grupo, permitem distinguir características representativas do grupo e as peculiaridades de participantes individuais."
    },
    {
     "t": "p",
     "html": "Na consolidação dos resultados, os avaliadores devem novamente retomar as questões que nortearam a avaliação (objetivos), buscando respondê-las ou justificar por que alguma resposta não foi encontrada."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 4",
     "enunciado": "Uma avaliação de interface humano-computador pode ser realizada em diferentes ambientes: Em contexto real de uso ou em laboratório. Nesse sentido, é correto afirmar que:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Uma avaliação em laboratório não permite comparar experiências de diversos usuários com o sistema."
      },
      {
       "letra": "B",
       "html": "Todos os aspectos do sistema são cobertos em uma observação em contexto real de uso."
      },
      {
       "letra": "C",
       "html": "Na avaliação em laboratório, o avaliador tem maior controle, pois configura o ambiente e define previamente como será a interação do usuário com o sistema."
      },
      {
       "letra": "D",
       "html": "Em contexto de uso real, o usuário nunca é interrompido por qualquer tipo de problema."
      },
      {
       "letra": "E",
       "html": "Tanto em laboratório quanto em contexto real, a avaliação não pode ser planejada a priori."
      }
     ],
     "correta": "C",
     "explicacao": "A avaliação feita em laboratório é controlada pelo avaliador, que planeja as tarefas do usuário, bem como organiza todo o ambiente onde se dará a interação com o sistema."
    }
   ]
  },
  {
   "id": "framework-decide",
   "modulo": "Módulo 1 · Avaliação de usabilidade de uma interface humano-computador",
   "titulo": "Framework DECIDE",
   "blocos": [
    {
     "t": "p",
     "html": "Para planejar e executar avaliações eficazes de interfaces humano-computador, precisamos entender como funciona o framework DECIDE. Ele ajuda a determinar objetivos claros, explorar questões relevantes, escolher métodos apropriados, identificar questões práticas, decidir sobre aspectos éticos e avaliar resultados de forma precisa."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo para entender detalhadamente o framework DECIDE e suas aplicações."
    },
    {
     "t": "p",
     "html": "Preece, Sharp e Rogers (2013) apresentaram um framework chamado DECIDE com objetivo de orientar o planejamento, a execução e a análise de uma avaliação de IHC. O framework DECIDE é composto por seis etapas onde as iniciais compõem o nome (em inglês):"
    },
    {
     "t": "p",
     "html": "D Determinar (Determine):"
    },
    {
     "t": "p",
     "html": "Determinar as metas e os objetivos da avaliação. A determinação dos objetivos auxilia na definição do escopo, uma vez que certas perguntas precisam ser respondidas: “Quais são os objetivos da avaliação?”, “Quem deseja o sistema e por quê?”."
    },
    {
     "t": "p",
     "html": "Por exemplo:"
    },
    {
     "t": "p",
     "html": "Considere um sistema de comércio eletrônico de roupas: “Verificar se o sistema apoia as práticas do usuário”."
    },
    {
     "t": "p",
     "html": "O restante do planejamento da avaliação, bem como a sua execução e a apresentação dos resultados serão direcionados de acordo com os objetivos estabelecidos."
    },
    {
     "t": "p",
     "html": "E Explorar (Explore):"
    },
    {
     "t": "p",
     "html": "Explorar as questões cuja avaliação pretende responder para transformar os objetivos iniciais em operacionais."
    },
    {
     "t": "p",
     "html": "Por exemplo:"
    },
    {
     "t": "p",
     "html": "“O sistema permite que o usuário selecione uma peça de roupa?”."
    },
    {
     "t": "p",
     "html": "Para cada objetivo definido, o avaliador deve elaborar perguntas específicas a serem respondidas durante a avaliação."
    },
    {
     "t": "p",
     "html": "C Escolher (Choose):"
    },
    {
     "t": "p",
     "html": "Escolher os métodos e as técnicas que responderão às questões da avaliação - O avaliador deve escolher as técnicas mais adequados para responder às perguntas e atingir os objetivos esperados, considerando também o prazo, o orçamento, os equipamentos disponíveis e o grau de conhecimento e experiência dos avaliadores. É possível definir uma combinação de técnicas."
    },
    {
     "t": "p",
     "html": "Por exemplo:"
    },
    {
     "t": "p",
     "html": "“Avaliação heurística”."
    },
    {
     "t": "p",
     "html": "I Identificar (Identify):"
    },
    {
     "t": "p",
     "html": "Identificar questões práticas a serem abordadas pela avaliação."
    },
    {
     "t": "p",
     "html": "Por exemplo:"
    },
    {
     "t": "p",
     "html": "Convite aos usuários que participarão da avaliação, a preparação do ambiente e equipamentos necessários, os prazos e o orçamento disponíveis etc."
    },
    {
     "t": "p",
     "html": "D Decidir (Decide):"
    },
    {
     "t": "p",
     "html": "Decidir como lidar com as questões éticas envolvidas. Sempre que usuários são envolvidos numa avaliação, o avaliador deve tomar os cuidados éticos necessários."
    },
    {
     "t": "p",
     "html": "E Avaliar (Evaluate):"
    },
    {
     "t": "p",
     "html": "Avaliar, interpretar e apresentar os dados. O avaliador deve ter atenção com a confiabilidade dos dados, repetibilidade do experimento de avaliação, validade da técnica, e evitar possíveis distorções e vieses."
    },
    {
     "t": "p",
     "html": "Finalmente, é importante também ressaltar que os resultados de uma avaliação de interface normalmente indicam tendências de problemas, e não uma certeza de que eles vão ocorrer durante o uso do sistema."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 5",
     "enunciado": "Quais são as etapas que compõem o framework DECIDE de Preece, Sharp e Rogers (2013)?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Planejar, desenvolver, implementar, testar, avaliar, manter."
      },
      {
       "letra": "B",
       "html": "Definir, explorar, criar, identificar, discutir, executar."
      },
      {
       "letra": "C",
       "html": "Determinar, explorar, escolher, identificar, decidir, avaliar."
      },
      {
       "letra": "D",
       "html": "Analisar, desenhar, codificar, testar, implementar, revisar."
      },
      {
       "letra": "E",
       "html": "Conceber, planificar, desenvolver, verificar, validar, entregar."
      }
     ],
     "correta": "C",
     "explicacao": "O framework DECIDE, conforme apresentado por Preece, Sharp e Rogers (2013), é composto por seis etapas: determinar as metas e os objetivos da avaliação, explorar as questões a serem respondidas, escolher os métodos e técnicas adequados, identificar questões práticas, decidir sobre questões éticas e avaliar, interpretar e apresentar os dados. Essas etapas ajudam a orientar o planejamento, a execução e a análise de uma avaliação de IHC, garantindo resultados confiáveis e relevantes."
    }
   ]
  },
  {
   "id": "definicao-de-avaliacao-heuristica",
   "modulo": "Módulo 2 · Avaliação heurística de interface humano-computador",
   "titulo": "Definição de avaliação heurística",
   "blocos": [
    {
     "t": "p",
     "html": "A partir da avaliação heurística (técnica para identificar problemas de usabilidade em interfaces humanocomputador), os desenvolvedores podem melhorar a experiência do usuário. Dessa forma, compreender as heurísticas de Nielsen ajuda a prever e a resolver problemas de usabilidade de forma rápida e econômica."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo para aprender mais sobre as diretrizes de usabilidade conhecidas como heurísticas de Nielsen."
    },
    {
     "t": "p",
     "html": "A avaliação heurística é uma técnica de avaliação de interface humano-computador de inspeção que tem como objetivo encontrar problemas de usabilidade durante o projeto de interface de um sistema interativo. Conforme estudamos, técnicas de inspeção são focadas na predição de problemas que podem vir a ocorrer com a interface."
    },
    {
     "t": "h3",
     "html": "Curiosidade"
    },
    {
     "t": "p",
     "html": "Heurística é um termo que remete à resolução de problemas. É um tipo de investigação baseada na aproximação progressiva de um dado problema, e tem a mesma origem da famosa exclamação “heureca!”, atribuída ao matemático grego Arquimedes (287 a.C.– 212 a.C.)."
    },
    {
     "t": "p",
     "html": "Essa técnica orienta os avaliadores a inspecionarem sistematicamente a interface em busca de problemas que possam vir a prejudicar a usabilidade, e consequentemente a experiência do usuário com o sistema."
    },
    {
     "t": "p",
     "html": "Por ser uma técnica de inspeção, a avaliação heurística foi proposta como uma alternativa de avaliação rápida e de baixo custo, quando comparada a outras técnicas que envolvem o usuário diretamente."
    },
    {
     "t": "p",
     "html": "A avaliação heurística foi proposta por Jakob Nielsen (1994), com o objetivo de encontrar problemas de utilização na concepção da interface, facilitando a sua resolução como parte de um processo iterativo de design. As heurísticas de Nielsen são diretrizes de usabilidade, ou, em outras palavras, são características desejáveis da interação e da interface humano-computador."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p16_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Essas heurísticas foram definidas a partir da análise de problemas de usabilidade realizada ao longo de vários anos por especialistas em IHC. Porém, se os avaliadores julgarem necessário, podem e devem incluir novas heurísticas."
    },
    {
     "t": "p",
     "html": "Representação de avaliador de usabilidade."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 1",
     "enunciado": "A avaliação heurística é uma técnica de avaliação de IHC que tem como objetivo encontrar problemas de usabilidade em interfaces. Assinale a alternativa que indica corretamente o tipo dessa avaliação.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Investigação"
      },
      {
       "letra": "B",
       "html": "Inspeção"
      },
      {
       "letra": "C",
       "html": "Observação"
      },
      {
       "letra": "D",
       "html": "Estudo de campo"
      },
      {
       "letra": "E",
       "html": "Estudo de caso"
      }
     ],
     "correta": "B",
     "explicacao": "A avaliação heurística é uma técnica de inspeção, pois tem foco na predição de problemas que podem vir a ocorrer com a interface."
    }
   ]
  },
  {
   "id": "as-heuristicas-de-jacob-nielsen",
   "modulo": "Módulo 2 · Avaliação heurística de interface humano-computador",
   "titulo": "As heurísticas de Jacob Nielsen",
   "blocos": [
    {
     "t": "p",
     "html": "As heurísticas de Nielsen ajudam a garantir a usabilidade e a qualidade das interfaces, prevenindo problemas que poderiam afetar negativamente a experiência do usuário. Portanto, entendê-las é um passo primordial para qualquer profissional que trabalhe com desenvolvimento de sistemas interativos."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo para conhecer detalhadamente cada uma das heurísticas de Nielsen e como aplicá-las em seus projetos."
    },
    {
     "t": "p",
     "html": "Veja, a seguir, o conjunto inicial apresentado por Nielsen (1993), que é composto das seguintes heurísticas."
    },
    {
     "t": "p",
     "html": "1"
    },
    {
     "t": "h3",
     "html": "Garantir a visibilidade do estado do sistema"
    },
    {
     "t": "p",
     "html": "O sistema deve sempre manter os usuários informados sobre o que está acontecendo através de feedback (resposta às ações do usuário) adequado e no tempo certo."
    },
    {
     "t": "h3",
     "html": "2 Manter a correspondência entre o sistema e o mundo real"
    },
    {
     "t": "p",
     "html": "O sistema deve utilizar palavras, expressões e conceitos que são familiares aos usuários, em vez de utilizar termos orientados ao sistema ou jargão dos desenvolvedores."
    },
    {
     "t": "p",
     "html": "3"
    },
    {
     "t": "h3",
     "html": "Permitir controle e liberdade do usuário"
    },
    {
     "t": "p",
     "html": "Os usuários frequentemente realizam ações equivocadas no sistema e precisam de uma “saída de emergência” claramente marcada para sair do estado indesejado sem ter de percorrer um diálogo extenso."
    },
    {
     "t": "p",
     "html": "4"
    },
    {
     "t": "h3",
     "html": "Garantir consistência e padronização"
    },
    {
     "t": "p",
     "html": "Os usuários não devem ter de se perguntar se termos, situações ou ações diferentes significam a mesma coisa."
    },
    {
     "t": "p",
     "html": "5"
    },
    {
     "t": "h3",
     "html": "Permitir o reconhecimento em vez de memorização"
    },
    {
     "t": "p",
     "html": "O projetista deve tornar os objetos, as ações e opções visíveis ao usuário."
    },
    {
     "t": "p",
     "html": "6"
    },
    {
     "t": "h3",
     "html": "Garantir a flexibilidade e eficiência de uso"
    },
    {
     "t": "p",
     "html": "Elementos aceleradores melhoram a interação do usuário, atendendo tanto os experientes quanto os inexperientes de forma eficiente."
    },
    {
     "t": "p",
     "html": "7"
    },
    {
     "t": "h3",
     "html": "Estabelecer um projeto estético e minimalista"
    },
    {
     "t": "p",
     "html": "A interface não deve conter informação que seja irrelevante ou raramente necessária."
    },
    {
     "t": "p",
     "html": "8"
    },
    {
     "t": "h3",
     "html": "Previnir erros"
    },
    {
     "t": "p",
     "html": "Melhor do que uma boa mensagem de erro é um projeto cuidadoso que evite que um problema ocorra, caso isso seja possível."
    },
    {
     "t": "p",
     "html": "9"
    },
    {
     "t": "h3",
     "html": "Ajudar os usuários a reconhecerem, diagnosticarem e se recuperarem de erros"
    },
    {
     "t": "p",
     "html": "As mensagens de erro devem ser expressas em linguagem simples, indicar precisamente o problema, e sugerir uma solução de forma construtiva."
    },
    {
     "t": "h3",
     "html": "10Fornecer ajuda e documentação"
    },
    {
     "t": "p",
     "html": "Embora seja melhor que um sistema possa ser utilizado sem documentação, é necessário oferecer ajuda e documentação de alta qualidade."
    },
    {
     "t": "p",
     "html": "As heurísticas de Nielsen são genéricas e válidas para qualquer sistema, porém, para cada produto, podem ser definidas heurísticas ou diretrizes específicas ao tipo de projeto. Uma forma de definir heurísticas é separar diferentes aspectos e buscar diretrizes particulares para cada um deles."
    },
    {
     "t": "p",
     "html": "Nascimento (2017) exemplifica alguns desses aspectos a serem considerados:"
    },
    {
     "t": "p",
     "html": "Objetivos dos usuários Estrutura da interface Níveis de abstração Objetos das interfaces Qualidades das interfaces Para facilitar a compreensão e comparação dos problemas encontrados, Nielsen (1994) sugere que seja usada uma escala de severidade, onde um dos valores deve ser atribuído a cada um dos quesitos que estão sendo avaliados. A seguinte escala é recomendada."
    },
    {
     "t": "p",
     "html": "Problema cosmético Não é necessário consertá-lo, a menos que se tenha tempo extra no projeto."
    },
    {
     "t": "p",
     "html": "Problema pequeno Deverá ser dada baixa prioridade ao reparo desse tipo de problema, ou seja, não é tão importante consertá-lo."
    },
    {
     "t": "p",
     "html": "Problema grande Deverá ser dada alta prioridade ao conserto desse problema, é importante consertá-lo."
    },
    {
     "t": "p",
     "html": "Problema catastrófico É obrigatório consertá-lo antes de o produto ser colocado em operação."
    },
    {
     "t": "p",
     "html": "Você, como avaliador, reconhece que a interface do sistema que está avaliando viola a heurística “garantir consistência e padronização”, pois você encontrou dois termos diferentes usados com o mesmo sentido."
    },
    {
     "t": "p",
     "html": "Em uma das telas, aparece a palavra “cliente”, mas, em outra tela, a palavra “comprador” é usada para se referir ao mesmo usuário. Você percebe que isso pode causar uma grande confusão para o usuário. Nesse caso, identificaria esse problema e o classificaria como “problema grande”. O sistema pode funcionar dessa forma, mas é importante consertá-lo."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 2",
     "enunciado": "Qual das seguintes heurísticas de Nielsen tem como objetivo garantir que os usuários possam encontrar uma saída de emergência para ações equivocadas?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Garantir a visibilidade do estado do sistema."
      },
      {
       "letra": "B",
       "html": "Manter a correspondência entre o sistema e o mundo real."
      },
      {
       "letra": "C",
       "html": "Fornecer ajuda e documentação."
      },
      {
       "letra": "D",
       "html": "Estabelecer um projeto estético e minimalista."
      },
      {
       "letra": "E",
       "html": "Permitir controle e liberdade do usuário."
      }
     ],
     "correta": "E",
     "explicacao": "A heurística Nielsen tem como objetivo garantir que os usuários saiam de estados indesejados sem ter que percorrer um diálogo extenso, sendo extremamente útil para evitar frustrações e melhorar a experiência na interação com o sistema."
    }
   ]
  },
  {
   "id": "procedimento-da-avaliacao-heuristica",
   "modulo": "Módulo 2 · Avaliação heurística de interface humano-computador",
   "titulo": "Procedimento da avaliação heurística",
   "blocos": [
    {
     "t": "p",
     "html": "Para que possamos identificar e corrigir problemas de usabilidade em sistemas interativos, é preciso compreender as etapas e a aplicação da avaliação heurística. Dessa forma, poderemos desenvolver interfaces mais eficientes e intuitivas, garantindo uma experiência positiva para os usuários."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo para conhecer as fases da avaliação heurística e sua importância no design de IHC."
    },
    {
     "t": "p",
     "html": "Santos (2016) explica que somente uma pessoa não é capaz de encontrar todas as possíveis falhas do sistema; por isso, para a avaliação heurística, deve ser selecionado um pequeno grupo de avaliadores (em geral, de 3 a 5) para aplicar as heurísticas."
    },
    {
     "t": "p",
     "html": "Os avaliadores trabalham de forma independente para examinar a interface em busca de elementos que violem as diretrizes estabelecidas pelas heurísticas. No final, eles combinam os seus resultados."
    },
    {
     "t": "p",
     "html": "A imagem a seguir ilustra as etapas da avaliação heurística. Veja!"
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p21_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Fases da avaliação heurística."
    },
    {
     "t": "p",
     "html": "É importante lembrar que a avaliação pode ser feita sobre o produto final, sobre protótipos ou mesmo partes do sistema, ou seja, durante todo o processo de design de IHC, desde que alguma representação da interface já tenha sido criada."
    },
    {
     "t": "p",
     "html": "A seguir, conheça um pouco mais sobre cada uma das fases da avaliação heurística."
    },
    {
     "t": "p",
     "html": "Preparação Na preparação, os avaliadores, em conjunto, organizam as telas, conforme o objetivo definido para a avaliação. Eles também definem a lista de heurísticas ou diretrizes que devem ser consideradas. Podem tomar como base a proposta de Nielsen, e especificar outras heurísticas específicas para o sistema em questão."
    },
    {
     "t": "p",
     "html": "Para Santos (2016), essa técnica pode ser aplicada de diferentes formas, e a escolha vai depender em grande parte do tempo disponível para teste e dos avaliadores. Por exemplo:"
    },
    {
     "t": "p",
     "html": "Criar um conjunto de tarefas para ser aplicado pelos avaliadores."
    },
    {
     "t": "p",
     "html": "Fornecer aos avaliadores os objetivos da aplicação e deixar que eles criem suas próprias tarefas."
    },
    {
     "t": "p",
     "html": "Pedir para os avaliadores testarem os elementos de diálogo."
    },
    {
     "t": "p",
     "html": "Coleta de dados Na fase de coleta dos dados, cada avaliador vai inspecionar individualmente cada uma das telas organizadas na fase anterior, bem como os seus elementos. Eles vão observar se as diretrizes foram respeitadas ou violadas."
    },
    {
     "t": "p",
     "html": "Barbosa e Silva (2010) sugerem que cada avaliador navegue pela interface pelo menos duas vezes: Uma para ganhar uma visão de conjunto e outra para examinar cuidadosamente cada elemento de cada tela, podendo adotar uma estratégia de avaliação por diretriz ou por tela."
    },
    {
     "t": "p",
     "html": "Por exemplo, o avaliador pode escolher uma diretriz e navegar por toda a interface observando se em alguma tela, esta diretriz está sendo violada. Caso contrário, ele pode escolher uma determinada tela e avaliar se está cumprindo todas as diretrizes especificadas."
    },
    {
     "t": "p",
     "html": "Interpretação Na interpretação dos dados, para cada violação identificada, o avaliador registra qual diretriz foi violada, em que tela e quais elementos de interface, atribui a severidade do problema de acordo com a escala adotada e escreve uma justificativa explicando por que considerou aquilo como uma violação."
    },
    {
     "t": "p",
     "html": "Ele pode também anotar sugestões de soluções para resolver os problemas encontrados ou comentários gerais. Por exemplo, ele pode indicar que o problema encontrado pode estar relacionado com a falta de algum elemento na interface, e sugerir o que deveria ser incluído."
    },
    {
     "t": "p",
     "html": "O julgamento da severidade de um problema de usabilidade, segundo Barbosa e Silva (2010), envolve três fatores:"
    },
    {
     "t": "p",
     "html": "A frequência com que o problema ocorre (é um problema comum ou raro?)."
    },
    {
     "t": "p",
     "html": "1."
    },
    {
     "t": "p",
     "html": "O impacto do problema (se o problema ocorrer: Será fácil ou difícil para os usuários superarem o problema?)."
    },
    {
     "t": "p",
     "html": "2."
    },
    {
     "t": "p",
     "html": "A persistência do problema (o problema ocorre apenas uma vez e será superado pelos usuários, ou atrapalhará os usuários repetidas vezes?)."
    },
    {
     "t": "p",
     "html": "3."
    },
    {
     "t": "p",
     "html": "Consolidação dos resultados Nessa fase, os avaliadores se reúnem e compartilham suas anotações. O objetivo é chegar a um consenso sobre os problemas e gerar uma lista única. Eles podem discutir os achados, realizar novos julgamentos, e finalmente entrar em acordo sobre o grau de severidade final a ser atribuído a cada problema, além de definir quais problemas e sugestões de solução devem fazer parte do relatório consolidado."
    },
    {
     "t": "p",
     "html": "Em resumo, os avaliadores devem discutir seus resultados de avaliação individuais e principalmente as discordâncias entre eles. O resultado final deve ser uma lista consensual das violações das heurísticas, cada qual com o respectivo grau de severidade. Com base nas severidades, eles devem atribuir prioridades de correção para cada uma das violações e gerar um relatório com as sugestões e comentários."
    },
    {
     "t": "p",
     "html": "Relato dos resultados Por último, os avaliadores escrevem o relatório final. É importante definir uma estrutura para apresentar os resultados de uma avaliação de interface humano-computador. Barbosa e Silva (2010) sugerem que as seguintes informações devem ser incluídas no relato dos resultados de uma avaliação heurística:"
    },
    {
     "t": "p",
     "html": "Objetivos da avaliação 1."
    },
    {
     "t": "p",
     "html": "Escopo da avaliação 2."
    },
    {
     "t": "p",
     "html": "Descrição da técnica de avaliação heurística 3."
    },
    {
     "t": "p",
     "html": "Conjunto de diretrizes utilizado 4."
    },
    {
     "t": "p",
     "html": "Número e o perfil dos avaliadores 5."
    },
    {
     "t": "p",
     "html": "Lista de problemas encontrados, indicando, para cada um: Local onde ocorre Descrição do problema Diretriz(es) violada(s) Severidade do problema Sugestões de solução."
    },
    {
     "t": "p",
     "html": "6."
    },
    {
     "t": "p",
     "html": "Local onde ocorre Descrição do problema Diretriz(es) violada(s) Severidade do problema Sugestões de solução"
    },
    {
     "t": "quiz",
     "titulo": "Atividade 3",
     "enunciado": "Suponha que você faz parte de um grupo de avaliadores realizando uma avaliação heurística de um sistema de comércio eletrônico. Durante a fase de coleta de dados, você identificou o seguinte problema: a mesma funcionalidade de busca é rotulada como \"Pesquisar\" em uma tela e \"Buscar\" em outra. Com base nas heurísticas de Nielsen e no processo de avaliação heurística, como você classificaria esse problema e qual seria a sua justificativa?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Problema cosmético: a inconsistência de termos não impede o uso do sistema e não necessita correção imediata."
      },
      {
       "letra": "B",
       "html": "Problema pequeno: a inconsistência pode causar leve confusão, mas os usuários rapidamente se adaptam."
      },
      {
       "letra": "C",
       "html": "Problema grande: a inconsistência causa confusão significativa e deve ser corrigida para melhorar a usabilidade."
      },
      {
       "letra": "D",
       "html": "Problema catastrófico: a inconsistência impede o uso adequado do sistema, tornando a correção obrigatória antes do lançamento."
      },
      {
       "letra": "E",
       "html": "Problema irrelevante: a inconsistência de termos não afeta a usabilidade e pode ser ignorada."
      }
     ],
     "correta": "C",
     "explicacao": "De acordo com as heurísticas de Nielsen, a inconsistência nos termos usados na interface viola a diretriz de garantir consistência e padronização. Essa inconsistência pode causar confusão significativa entre os usuários, que podem não perceber que \"Pesquisar\" e \"Buscar\" se referem à mesma funcionalidade, impactando negativamente a usabilidade do sistema. Portanto, é classificado como um problema grande, e a correção deve ser priorizada para garantir uma experiência de usuário consistente e intuitiva."
    }
   ]
  },
  {
   "id": "aplicacao-da-avaliacao-heuristica",
   "modulo": "Módulo 2 · Avaliação heurística de interface humano-computador",
   "titulo": "Aplicação da avaliação heurística",
   "blocos": [
    {
     "t": "p",
     "html": "Precisamos compreender e aplicar a técnica de avaliação heurística para garantir a usabilidade e a qualidade das interfaces dos sistemas interativos. Dessa forma, podemos identificar e corrigir problemas de usabilidade, proporcionando uma melhor experiência ao usuário."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo para aprender como realizar uma avaliação heurística de forma prática e eficaz."
    },
    {
     "t": "p",
     "html": "Vamos aplicar a técnica de avaliação heurística em um exemplo. O restaurante Comida Saudável está oferecendo a compra de pratos para entrega em domicílio através de seu novo site na internet. Mas, antes de colocar o site em operação, é preciso avaliar se sua interface atende aos requisitos de usabilidade. Escolhemos a técnica de avaliação heurística como ponto de partida. O que devemos fazer?"
    },
    {
     "t": "p",
     "html": "Vamos seguir o passo a passo explicado!"
    },
    {
     "t": "h3",
     "html": "1. Preparação"
    },
    {
     "t": "p",
     "html": "Para simplificar, teremos dois avaliadores e escolhemos apenas 2 telas do sistema, como mostrado nas imagens a seguir."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p25_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Tela de login do sistema."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p25_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Tela de confirmação de item de pedido."
    },
    {
     "t": "p",
     "html": "Decidimos basear nossa avaliação em 3 heurísticas:"
    },
    {
     "t": "p",
     "html": "Consistência e padronização 1."
    },
    {
     "t": "p",
     "html": "Prevenção de erros 2."
    },
    {
     "t": "p",
     "html": "Controle/liberdade do usuário 3."
    },
    {
     "t": "h3",
     "html": "2. Coleta dos dados"
    },
    {
     "t": "p",
     "html": "O avaliador 1 percebeu as seguintes violações nas diretrizes."
    },
    {
     "t": "p",
     "html": "Tela 1 A1V1:– prevenção de erros:"
    },
    {
     "t": "p",
     "html": "O elemento secundário Quero me cadastrar tem menos destaque do que o elemento Entrar. Isso pode levar o usuário a acionar o botão errado ou se perguntar se entrou corretamente na tela de login, e até mesmo voltar para a página anterior e repetir a operação de acesso a essa página."
    },
    {
     "t": "p",
     "html": "Tela 2 A1V2 – consistência e padronização:"
    },
    {
     "t": "p",
     "html": "A descrição do item de pedido e observação estão usando a mesma cor dos botões."
    },
    {
     "t": "p",
     "html": "O avaliador 2 percebeu as seguintes violações nas diretrizes."
    },
    {
     "t": "p",
     "html": "Tela 1 A2V1 – controle/liberdade do usuário:"
    },
    {
     "t": "p",
     "html": "O usuário não tem a opção de pedir para o sistema se lembrar do seu e-mail ou mesmo manter seu login ativo, como ocorre em boa parte dos sites de comércio eletrônico."
    },
    {
     "t": "p",
     "html": "Tela 2 A2V2 – consistência e padronização:"
    },
    {
     "t": "p",
     "html": "A descrição do item de pedido está com a mesma cor dos botões."
    },
    {
     "t": "p",
     "html": "A2V3 – prevenção de erros:"
    },
    {
     "t": "p",
     "html": "O usuário tem duas opções de ação, incluir observações e adicionar ao carrinho/cancelar o pedido. Dessa forma, o usuário poderia se confundir e não fazer uma das duas ações que realmente deseja."
    },
    {
     "t": "h3",
     "html": "3. Interpretação dos dados"
    },
    {
     "t": "p",
     "html": "O avaliador 1 atribuiu os seguintes graus de severidade e sugestões de correção para as violações encontradas."
    },
    {
     "t": "h3",
     "html": "A1V1"
    },
    {
     "t": "p",
     "html": "Problema grande Sugestão: dar mais ênfase ao botão secundário Quero me cadastrar."
    },
    {
     "t": "h3",
     "html": "A1V2"
    },
    {
     "t": "p",
     "html": "Problema pequeno Sugestão: alterar a cor dos textos para preto."
    },
    {
     "t": "p",
     "html": "O avaliador 2 atribuiu os seguintes graus de severidade para as violações encontradas."
    },
    {
     "t": "h3",
     "html": "A2V1"
    },
    {
     "t": "p",
     "html": "Problema grande Sugestão: incluir a opção de lembrar do e-mail."
    },
    {
     "t": "h3",
     "html": "A2V2"
    },
    {
     "t": "p",
     "html": "Problema cosmético."
    },
    {
     "t": "h3",
     "html": "A2V3"
    },
    {
     "t": "p",
     "html": "Problema catastrófico Sugestão: separar as duas ações de forma clara."
    },
    {
     "t": "h3",
     "html": "4. Consolidação dos resultados"
    },
    {
     "t": "p",
     "html": "Após compartilharem as listas de problemas e anotações, os avaliadores fizeram uma breve discussão sobre cada um dos itens. O avaliador 2 concordou que o A2V2 é um problema pequeno, e não cosmético, como tinha destacado anteriormente. Assim, chegaram a um consenso sobre 4 itens a serem incluídos em seu relatório."
    },
    {
     "t": "h3",
     "html": "5. Relato dos resultados"
    },
    {
     "t": "p",
     "html": "O relatório final foi escrito com o conteúdo apresentado a seguir."
    },
    {
     "t": "p",
     "html": "Objetivos da avaliação As seguintes questões devem ser respondidas:"
    },
    {
     "t": "p",
     "html": "O sistema tem interface consistente e padronizada?"
    },
    {
     "t": "p",
     "html": "O sistema previne erros da parte do usuário?"
    },
    {
     "t": "p",
     "html": "O sistema dá liberdade de escolhas para o usuário?"
    },
    {
     "t": "p",
     "html": "Escopo da avaliação A avaliação foi feita através da técnica de avaliação heurística, concentrando-se em duas telas do sistema (tela de login e tela de confirmação de item de pedido)."
    },
    {
     "t": "p",
     "html": "Descrição da técnica de avaliação heurística A avaliação heurística é uma técnica de inspeção que guiou os avaliadores a observarem as telas da interface em busca de problemas que poderiam vir a prejudicar a usabilidade do sistema."
    },
    {
     "t": "p",
     "html": "Conjunto de diretrizes utilizado As heurísticas utilizadas foram: consistência e padronização, prevenção de erros e controle/liberdade do usuário."
    },
    {
     "t": "p",
     "html": "Número e o perfil dos avaliadores Dois avaliadores, especialistas em IHC, com 10 anos de experiência, foram responsáveis pela execução da avaliação."
    },
    {
     "t": "p",
     "html": "Lista de problemas encontrados Violação 1 Local: tela 1."
    },
    {
     "t": "p",
     "html": "Descrição do problema: o elemento secundário Quero me cadastrar tem menos destaque do que o elemento Entrar."
    },
    {
     "t": "p",
     "html": "Diretriz violada: prevenção de erros."
    },
    {
     "t": "p",
     "html": "Severidade do problema: problema grande."
    },
    {
     "t": "p",
     "html": "Sugestões de solução: dar mais ênfase ao botão secundário (Quero me cadastrar)."
    },
    {
     "t": "p",
     "html": "Violação 2 Local: tela 2."
    },
    {
     "t": "p",
     "html": "Descrição do problema: a descrição do item de pedido e observação estão com a mesma cor dos botões."
    },
    {
     "t": "p",
     "html": "Diretriz violada: consistência e padronização."
    },
    {
     "t": "p",
     "html": "Severidade do problema: problema pequeno."
    },
    {
     "t": "p",
     "html": "Sugestões de solução: alterar a cor dos textos para preto."
    },
    {
     "t": "p",
     "html": "Violação 3 Local: tela 1."
    },
    {
     "t": "p",
     "html": "Descrição do problema: o usuário não tem a opção de pedir para o sistema se lembrar do seu e-mail ou mesmo manter seu login ativo, como ocorre em boa parte dos sites de comércio eletrônico."
    },
    {
     "t": "p",
     "html": "Diretriz violada: controle/liberdade do usuário."
    },
    {
     "t": "p",
     "html": "Severidade do problema: problema grande."
    },
    {
     "t": "p",
     "html": "Sugestões de solução: incluir a opção de lembrar do e-mail."
    },
    {
     "t": "p",
     "html": "Violação 4 Local: tela 1."
    },
    {
     "t": "p",
     "html": "Descrição do problema: o usuário tem duas ações, incluir observações e adicionar ao carrinho/ cancelar o pedido."
    },
    {
     "t": "p",
     "html": "Diretriz violada: prevenção de erros."
    },
    {
     "t": "p",
     "html": "Severidade do problema: problema catastrófico."
    },
    {
     "t": "p",
     "html": "Sugestões de solução: separar as duas ações de forma clara."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 4",
     "enunciado": "Durante uma avaliação heurística de um site de comércio eletrônico, você observa que a tela de login não oferece a opção de lembrar o e-mail do usuário. Como você classificaria esse problema com base nas heurísticas de Nielsen e qual seria sua justificativa?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Problema cosmético: a falta da opção de lembrar o e-mail não afeta a usabilidade."
      },
      {
       "letra": "B",
       "html": "Problema pequeno: pode causar leve incômodo, mas os usuários podem superá-lo."
      },
      {
       "letra": "C",
       "html": "Problema grande: afeta significativamente a usabilidade, devendo ser corrigido."
      },
      {
       "letra": "D",
       "html": "Problema catastrófico: impede o uso adequado do sistema, tornando a correção urgente."
      },
      {
       "letra": "E",
       "html": "Problema irrelevante: a falta da opção de lembrar o e-mail não afeta a usabilidade."
      }
     ],
     "correta": "C",
     "explicacao": "A falta da opção de lembrar o e-mail do usuário na tela de login viola a heurística de controle e liberdade do usuário. Isso pode causar frustração, pois os usuários precisam inserir o e-mail manualmente cada vez que acessam o site, afetando significativamente a usabilidade. Portanto, esse problema deve ser classificado como grande e corrigido para melhorar a experiência do usuário."
    }
   ]
  },
  {
   "id": "avaliacao-por-inspecao-por-meio-de-lista-de-verificacao",
   "modulo": "Módulo 3 · Avaliação por inspeção por meio de lista de verificação",
   "titulo": "Avaliação por inspeção por meio de lista de verificação",
   "blocos": [
    {
     "t": "p",
     "html": "Para prever problemas de usabilidade em sistemas interativos, usamos a técnica da avaliação por inspeção por lista de verificação. Ela permite que profissionais, mesmo sem especialização em IHC, identifiquem problemas de maneira sistemática. Por isso, precisamos entendê-la, para garantir que a avaliação seja eficaz e os problemas de usabilidade sejam minimizados."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo para aprender mais sobre como aplicar a técnica de inspeção por lista de verificação."
    },
    {
     "t": "h3",
     "html": "Definição de avaliação por inspeção por meio de lista de verificação"
    },
    {
     "t": "p",
     "html": "Vimos anteriormente que as técnicas de inspeção de interface humano-computador permitem ao avaliador prever problemas que os usuários podem vir a ter quando interagirem com um sistema. A avaliação por inspeção por lista de verificação é uma dessas técnicas."
    },
    {
     "t": "p",
     "html": "A avaliação por inspeção por lista de verificação é baseada na verificação da usabilidade do sistema com base em uma lista predefinida (checklist), a qual deverá ser percorrida por todos os avaliadores. Dessa forma, o resultado da avaliação é mais relacionado com a qualidade da lista elaborada, e menos com a experiência do avaliador em IHC."
    },
    {
     "t": "p",
     "html": "Santos (2016) afirma que checklists bem elaborados devem produzir resultados mais uniformes e abrangentes, em termos de identificação de problemas de usabilidade, pois os avaliadores são conduzidos no exame de interface por meio de uma mesma lista de questões a serem respondidas sobre a usabilidade do sistema."
    },
    {
     "t": "p",
     "html": "Veja, a seguir, as vantagens deste tipo de avaliação."
    },
    {
     "t": "p",
     "html": "Incorporação do conhecimento O conhecimento em IHC é embutido na lista de verificação, portanto, não são necessários profissionais especializados em IHC para realizar a avaliação."
    },
    {
     "t": "p",
     "html": "Estabilidade dos resultados Os resultados são geralmente mais estáveis porque os itens da lista são inspecionados por todos os avaliadores da mesma forma."
    },
    {
     "t": "p",
     "html": "Especificidade na detecção As especificidades dos itens da lista fazem com que problemas de usabilidade sejam mais facilmente encontrados."
    },
    {
     "t": "p",
     "html": "Redução da subjetividade A subjetividade dos processos de avaliação tende a ser reduzida."
    },
    {
     "t": "p",
     "html": "Custos reduzidos Os custos da avaliação são menores do que de outras técnicas."
    },
    {
     "t": "p",
     "html": "A lista de verificação (checklist) é um conjunto de itens a serem vistoriados por profissionais, que não são necessariamente especialistas em IHC ou usabilidade, por exemplo, programadores e analistas."
    },
    {
     "t": "p",
     "html": "As listas devem permitir que estes profissionais sejam capazes de observar problemas gerais e repetitivos nas interfaces, de forma rápida."
    },
    {
     "t": "p",
     "html": "Mas é preciso ficar atento! O sucesso da aplicação desta técnica depende totalmente da qualidade da lista de verificação. A lista precisa ser elaborada de acordo com certos critérios."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 1",
     "enunciado": "Quais são as vantagens da avaliação por inspeção por lista de verificação em comparação com outras técnicas de avaliação de usabilidade?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Menor necessidade de profissionais especializados, resultados mais uniformes e menores custos."
      },
      {
       "letra": "B",
       "html": "Requer mais tempo e recursos, maior precisão na identificação de problemas e resultados mais heterogêneos."
      },
      {
       "letra": "C",
       "html": "Necessita de especialistas em IHC, maior subjetividade nos processos de avaliação e resultados agnósticos."
      },
      {
       "letra": "D",
       "html": "Requer equipamentos avançados, análise detalhada e extensiva."
      },
      {
       "letra": "E",
       "html": "Exige treinamento intensivo, resultados menos consistentes."
      }
     ],
     "correta": "A",
     "explicacao": "A avaliação por inspeção por lista de verificação oferece várias vantagens, como a menor necessidade de profissionais especializados em IHC, resultados mais uniformes devido ao uso de um checklist padronizado e menores custos em comparação com outras técnicas de avaliação. A qualidade do checklist é fundamental para o sucesso da avaliação, permitindo que problemas de usabilidade sejam identificados de forma rápida e eficaz."
    }
   ]
  },
  {
   "id": "elaboracao-da-lista-de-verificacao",
   "modulo": "Módulo 3 · Avaliação por inspeção por meio de lista de verificação",
   "titulo": "Elaboração da lista de verificação",
   "blocos": [
    {
     "t": "p",
     "html": "Para garantir que critérios de usabilidade sejam adequadamente considerados, é recomendado elaborar listas de verificação para avaliação de interfaces humano-computador. Portanto, ter como base critérios ergonômicos bem definidos, propostos por Bastien e Scapin (1993), ajuda a reduzir a subjetividade e aumentar a eficácia da avaliação."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo para entender como construir listas de verificação eficazes e aplicá-las na avaliação de IHC."
    },
    {
     "t": "p",
     "html": "A elaboração das listas deve ser feita de forma a reduzir ao máximo o número de questões subjetivas que possam colocar o avaliador em dúvida, ou exigir dele conhecimento sobre usabilidade que ele não possui. Além disso, os itens não devem ser muito extensos ou, pelo contrário, estar incompletos ou mal organizados. Mas qual é o conteúdo em si que essa lista deve apresentar?"
    },
    {
     "t": "p",
     "html": "A questão mais importante a ser considerada é que a usabilidade de uma interface humano-computador depende da utilização de critérios bem definidos."
    },
    {
     "t": "p",
     "html": "Esta técnica tem origem nos estudos da área<br>chamada ergonomia cognitiva, que visa a<br>adaptação do trabalho ao homem,<br>especialmente a adaptação dos sistemas<br>automatizados à inteligência humana e às<br>exigências das tarefas, adequando às<br>condições particulares da situação do trabalho."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p33_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Os autores Bastien e Scapin (1993) definiram um conjunto de critérios ergonômicos para a avaliação de um sistema. Podemos tomar como base estes critérios para ajudar na construção das listas de verificação para avaliação de IHC."
    },
    {
     "t": "p",
     "html": "Representação do conceito de listas."
    },
    {
     "t": "h3",
     "html": "Conjunto de critérios ergonômicos"
    },
    {
     "t": "p",
     "html": "O conjunto de critérios visa a minimizar ambiguidades na identificação e classificação das qualidades e problemas ergonômicos das interfaces gráficas."
    },
    {
     "t": "p",
     "html": "Segundo Bastien e Scapin (1993), a definição de critérios de usabilidade é parte de um projeto mais amplo, que aponta para o desenvolvimento de técnicas que podem incorporar considerações de ergonomia dentro do processo de design e avaliação da interface humano-computador. Dimensões normativas podem ser baseadas em diferentes estratégias de projeto de interfaces."
    },
    {
     "t": "p",
     "html": "A imagem a seguir apresenta uma visão consolidada dos critérios ergonômicos."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p34_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Critérios ergonômicos integrados."
    },
    {
     "t": "p",
     "html": "A elaboração das questões da lista de verificação deve ser fundamentada na aplicação dos critérios ergonômicos, e pode ser também apoiada por um glossário e informações detalhadas sobre o critério que está sendo avaliado. Um formulário pode apresentar as questões e as possíveis respostas com espaço para o avaliador fazer suas marcações."
    },
    {
     "t": "p",
     "html": "A imagem a seguir apresenta um exemplo de questões de uma lista de verificação, relacionada com o critério de visibilidade do estado do sistema."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p34_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Parte de uma lista de verificação."
    },
    {
     "t": "p",
     "html": "O projeto ErgoList (2020) é resultado da colaboração entre o SoftPólis (núcleo Softex-2000 de Florianópolis) e o LabIUtil, (Laboratório de Utilizabilidade UFSC/SENAI-SC/CTAI). Em ErgoList (2020), podemos encontrar diversos modelos de checklist com base nos diferentes critérios apresentados aqui."
    },
    {
     "t": "p",
     "html": "Por exemplo, na imagem Questões sobre presteza extraídas do checklist do ErgoList, 2020, mostramos algumas questões para o critério presteza, e na imagem Questões sobre consistência extraídas do checklist do ErgoList, 2020, mostramos algumas questões sugeridas nesse modelo para a questão consistência. Acompanhe!"
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p35_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Questões sobre presteza extraídas do checklist do ErgoList, 2020."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p35_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Questões sobre consistência extraídas do checklist do ErgoList, 2020."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 2",
     "enunciado": "Por que é importante utilizar critérios ergonômicos na elaboração de listas de verificação para a avaliação de interfaces humano-computador?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Eles permitem avaliar a estética da interface de forma subjetiva e detalhada."
      },
      {
       "letra": "B",
       "html": "Eles garantem que todos os avaliadores tenham a mesma formação em IHC, permitindo uma análise mais completa e homogênea do ponto de vista do usuário."
      },
      {
       "letra": "C",
       "html": "Eles ajudam a reduzir a subjetividade da avaliação e asseguram que todos os aspectos importantes da usabilidade sejam considerados."
      },
      {
       "letra": "D",
       "html": "Eles simplificam o processo de codificação dos sistemas interativos."
      },
      {
       "letra": "E",
       "html": "Eles aumentam o tempo e os custos de desenvolvimento, garantindo uma análise mais completa e homogênea do ponto de vista do usuário."
      }
     ],
     "correta": "C",
     "explicacao": "Os critérios ergonômicos garantem a objetividade e a abrangência. Eles fornecem uma base científica que ajuda a reduzir a subjetividade dos avaliadores, assegurando que todos os aspectos importantes da usabilidade sejam considerados. Isso resulta em avaliações mais uniformes e confiáveis, identificando problemas de forma sistemática e eficaz."
    }
   ]
  },
  {
   "id": "aplicacao-da-avaliacao-por-inspecao-por-meio-de-lista-de-ver",
   "modulo": "Módulo 3 · Avaliação por inspeção por meio de lista de verificação",
   "titulo": "Aplicação da avaliação por inspeção por meio de lista de verificação",
   "blocos": [
    {
     "t": "p",
     "html": "A avaliação de interfaces humano-computador garante que os sistemas sejam consistentes e padronizados, proporcionando uma experiência de usuário positiva. Para isso, podemos utilizar checklists para inspeção, pois facilitam a identificação de problemas de usabilidade."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo para aprender como aplicar a técnica de inspeção por meio de lista de verificação em avaliações de IHC."
    },
    {
     "t": "p",
     "html": "Veja, a seguir, as 6 etapas fundamentais da avaliação de interfaces: do planejamento à análise final."
    },
    {
     "t": "p",
     "html": "Objetivos da avaliação A avaliação de interface humano-computador sempre começa com o estabelecimento dos seus objetivos."
    },
    {
     "t": "p",
     "html": "Técnica e planejamento Feito isso, decidimos a técnica e iniciamos o planejamento para sua execução."
    },
    {
     "t": "p",
     "html": "Critérios de avaliação O primeiro passo para aplicação da inspeção por meio de lista de verificação é escolher os critérios a serem avaliados."
    },
    {
     "t": "p",
     "html": "Elaboração da checklist Após a escolha, podemos elaborar a lista de verificação (checklist) ou utilizar uma lista existente, tal como aquelas disponíveis pelo ErgoList (2020)."
    },
    {
     "t": "p",
     "html": "Marcação das respostas Cada um dos avaliadores marca as respostas para as questões da lista, que na sua opinião sejam as adequadas àquela situação."
    },
    {
     "t": "p",
     "html": "Laudo final No final, as respostas são organizadas e comparadas, e um laudo final deve ser gerado sobre as questões que apresentaram conformidade, as que não são aplicáveis e as que não apresentam conformidade."
    },
    {
     "t": "p",
     "html": "Agora que você já conhece as 6 etapas da avaliação de interfaces, vamos avaliar o nosso sistema do restaurante Comida Saudável, apresentado anteriormente, para exemplificar a aplicação da técnica de inspeção por meio de lista de verificação. O objetivo desta avaliação é responder a seguinte questão: O sistema tem interface consistente e padronizada?"
    },
    {
     "t": "p",
     "html": "Para responder a essa questão, selecionamos o critério consistência, conforme proposto por Bastien e Scapin (1993): Forma na qual as escolhas de concepção de interface são conservadas idênticas, em contextos iguais e/ou diferentes. Ou seja, desejamos analisar se os elementos de interface seguem padrões percorrendo as telas do sistema."
    },
    {
     "t": "p",
     "html": "Adotamos a lista de verificação criada em ErgoList (2020), cujas perguntas estão ilustradas na imagem Parte de uma lista de verificação. Cinco avaliadores participaram dessa avaliação:"
    },
    {
     "t": "p",
     "html": "Dois clientes potenciais do restaurante O dono do restaurante Um funcionário da empresa Um programador do sistema Os avaliadores responderam às seguintes perguntas. Veja!"
    },
    {
     "t": "h3",
     "html": "01"
    },
    {
     "t": "h3",
     "html": "02"
    },
    {
     "t": "p",
     "html": "A identificação das caixas, telas ou janelas são únicas?"
    },
    {
     "t": "p",
     "html": "A organização em termos da localização das várias características das janelas é mantida consistente de uma tela para outra?"
    },
    {
     "t": "h3",
     "html": "03"
    },
    {
     "t": "p",
     "html": "A posição inicial do cursor é mantida consistente ao longo de todas as apresentações de formulários?"
    },
    {
     "t": "p",
     "html": "Acompanhe as respostas obtidas por cada avaliador na tabela a seguir."
    },
    {
     "t": "p",
     "html": "Questão<br>A1<br>A2<br>A3<br>A4<br>A5"
    },
    {
     "t": "p",
     "html": "Q1<br>S<br>S<br>S<br>S<br>S"
    },
    {
     "t": "p",
     "html": "Q2<br>N<br>N<br>N<br>N<br>N"
    },
    {
     "t": "p",
     "html": "N<br>N<br>N<br>N<br>N<br>N"
    },
    {
     "t": "p",
     "html": "Tabela: Respostas dos avaliadores. Flavia Maria Santoro."
    },
    {
     "t": "p",
     "html": "Observamos que houve apenas uma discordância em um dos itens por parte de um avaliador, mas os avaliadores, de maneira geral, concordam que esta interface está em conformidade com o critério de consistência, no que diz respeito à identificação das janelas e localização dos elementos de interface."
    },
    {
     "t": "p",
     "html": "Porém, está não conforme com este critério na perspectiva de posicionamento do cursor. Com base nesta análise, os avaliadores podem elaborar um laudo final."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 3",
     "enunciado": "Por que é importante utilizar um checklist bem estruturado na técnica de inspeção por lista de verificação para avaliação de interfaces humano-computador?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Para garantir que todos os avaliadores tenham a mesma opinião sobre a interface."
      },
      {
       "letra": "B",
       "html": "Para reduzir a subjetividade e assegurar que todos os aspectos importantes da usabilidade sejam considerados."
      },
      {
       "letra": "C",
       "html": "Para aumentar o tempo de avaliação, detalhar mais a análise e elencar apenas os aspectos de usabilidade mais econômicos."
      },
      {
       "letra": "D",
       "html": "Para permitir que apenas especialistas em IHC realizem a avaliação e somente os aspectos econômicos sejam considerados."
      },
      {
       "letra": "E",
       "html": "Para simplificar o processo de desenvolvimento da interface."
      }
     ],
     "correta": "B",
     "explicacao": "Um checklist bem estruturado na técnica de inspeção por lista de verificação reduz a subjetividade e garante que todos os avaliadores considerem os aspectos importantes da usabilidade de forma sistemática. Isso resulta em uma avaliação mais uniforme e confiável, ajudando a identificar e corrigir problemas de usabilidade de maneira eficaz."
    }
   ]
  },
  {
   "id": "definicao-de-avaliacao-por-ensaio-de-interacao",
   "modulo": "Módulo 4 · Avaliação por ensaio de interação",
   "titulo": "Definição de avaliação por ensaio de interação",
   "blocos": [
    {
     "t": "p",
     "html": "Esta técnica é fundamental para observar diretamente como os usuários interagem com um sistema, identificando problemas reais de usabilidade. Desse modo, ela permite avaliar o desempenho dos usuários em tarefas diárias e coletar suas impressões, o que resulta em uma visão aprofundada da experiência de uso."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo para aprender como conduzir ensaios de interação eficazes na avaliação de IHC."
    },
    {
     "t": "p",
     "html": "Você aprendeu que, além das técnicas de inspeção, existem técnicas de avaliação de IHC que partem da observação de usuários interagindo diretamente com o sistema. Nesse caso, o avaliador coleta dados sobre essas situações para identificar problemas reais de uso, e não apenas predizê-los, como fazem a partir das técnicas de inspeção."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "A avaliação de interface humano-computador por ensaio de interação é uma técnica de observação, que propõe o uso simulado de um sistema em sessões planejadas, quando os potenciais usuários tentam realizar suas tarefas diárias, utilizando uma versão do sistema."
    },
    {
     "t": "p",
     "html": "Da mesma forma como em qualquer outra técnica, os objetivos da avaliação determinam quais critérios de usabilidade devem ser medidos. Portanto, para realizar as medições desejadas, um grupo de usuários é convidado a realizar um conjunto de tarefas usando o sistema em um ambiente controlado, como um laboratório ou em ambiente real de trabalho."
    },
    {
     "t": "p",
     "html": "Durante as experiências de uso observadas, são coletados dados sobre o desempenho dos participantes na realização das tarefas, assim como suas opiniões e sentimentos decorrentes de suas experiências de uso. Os participantes de um ensaio de interação são representantes do públicoalvo do sistema, ou seja, seus possíveis usuários."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p40_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Uma vez que esta técnica depende do usuário e suas intenções de uso, a preparação para o ensaio de interação requer o entendimento detalhado do usuário final do sistema, bem como das atividades ou tarefas típicas que esse usuário realiza no seu trabalho diário."
    },
    {
     "t": "p",
     "html": "Grupo de usuário em ensaio de interação."
    },
    {
     "t": "p",
     "html": "O sistema pode ter tipos diferentes de usuários, com tarefas e formas de pensar diversas. Idealmente, todos devem ser contemplados na avaliação, sendo possível inclusive comparar a forma de interação destes diferentes usuários com o sistema. A partir dessa visão sobre os usuários, serão elaborados os cenários e procedimentos para serem aplicados durante a realização das sessões de ensaio."
    },
    {
     "t": "p",
     "html": "Durante as sessões, é feita a coleta de dados, tanto do desempenho dos usuários (resultado da realização das tarefas definidas nos cenários de uso), quanto de suas impressões. Esses dados podem ser quantitativos ou qualitativos. Veja, a seguir, um exemplo referente a cada dado."
    },
    {
     "t": "h3",
     "html": "Quantitativos"
    },
    {
     "t": "h3",
     "html": "Qualitativos"
    },
    {
     "t": "p",
     "html": "Exemplo: o tempo para uma determinada tarefa, ou número de erros Exemplo: opiniões dos usuários sobre um determinado elemento da interface e percepção sobre a facilidade de uso."
    },
    {
     "t": "p",
     "html": "A realização das tarefas durante o ensaio pode ser observada pelos avaliadores com auxílio de dispositivos de áudio e vídeo, marcação de tempo, espelhos falsos, e o ensaio também pode ser gravado para avaliação posterior em mais detalhes."
    },
    {
     "t": "p",
     "html": "Essa técnica apresenta um custo alto por conta do número de participantes e tempo consumido, não só durante as sessões, mas também na análise dos dados coletados. No entanto, possui diversos benefícios. Veja a seguir!"
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p41_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Observação de usuários"
    },
    {
     "t": "p",
     "html": "Permite observar atitudes e reações dos usuários reais em relação à interface."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p41_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Testes sem especialistas"
    },
    {
     "t": "p",
     "html": "Não necessita de especialistas em IHC para os ensaios."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p41_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Identificação de problemas"
    },
    {
     "t": "p",
     "html": "Pode ajudar a identificar problemas sérios, que não seriam percebidos apenas com inspeções."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p41_4.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Confirmação de predições"
    },
    {
     "t": "p",
     "html": "Possibilita a confirmação de determinadas predições feitas previamente com a aplicação de técnicas de inspeção."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 1",
     "enunciado": "A avaliação por ensaio de interação é uma técnica na qual usuários são observados enquanto utilizam o sistema para realizarem um conjunto de tarefas. Assinale a alternativa correta sobre essa técnica:",
     "alternativas": [
      {
       "letra": "A",
       "html": "O ensaio de interação possibilita a confirmação de predições feitas antes com a aplicação de técnicas de inspeção."
      },
      {
       "letra": "B",
       "html": "Uma sessão de ensaio de interação não pode ser gravada."
      },
      {
       "letra": "C",
       "html": "As opiniões e sentimentos decorrentes da experiência de uso do sistema pelo usuário não devem ser coletadas."
      },
      {
       "letra": "D",
       "html": "Os participantes de um ensaio de interação devem ser os desenvolvedores do sistema avaliado."
      },
      {
       "letra": "E",
       "html": "O tamanho da amostra não é relevante."
      }
     ],
     "correta": "A",
     "explicacao": "A avaliação feita em laboratório é controlada pelo avaliador, que planeja as tarefas do usuário, bem como organiza todo o ambiente onde se dará a interação com o sistema."
    }
   ]
  },
  {
   "id": "procedimento-da-avaliacao-por-ensaio-de-interacao",
   "modulo": "Módulo 4 · Avaliação por ensaio de interação",
   "titulo": "Procedimento da avaliação por ensaio de interação",
   "blocos": [
    {
     "t": "p",
     "html": "Esta metodologia robusta para avaliar a usabilidade de sistemas interativos envolve a observação direta de usuários reais enquanto realizam tarefas específicas, permitindo a identificação de problemas reais de uso. Portanto, compreendê-la se torna fundamental para desenvolver interfaces intuitivas e eficientes."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo para aprender mais sobre as fases da avaliação por ensaio de interação e como aplicá-las efetivamente."
    },
    {
     "t": "p",
     "html": "Um ensaio de interação começa com uma avaliação heurística preliminar, que funciona como um prédiagnóstico dos problemas de sua interface. Em seguida, é feita a preparação dos cenários para as simulações incluindo local e equipamentos para registro."
    },
    {
     "t": "p",
     "html": "Depois de definidos os cenários, iniciam-se os ensaios com a participação de uma equipe com um ou dois observadores e um assistente técnico, responsável pelo funcionamento dos equipamentos. Após os ensaios, a equipe analisa os dados coletados e os resultados são descritos em um relatório. A imagem a seguir ilustra as fases da técnica. Acompanhe!"
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p43_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Fases da avaliação por ensaio de interação."
    },
    {
     "t": "p",
     "html": "Conheça um pouco mais sobre cada uma dessas fases a seguir."
    },
    {
     "t": "h3",
     "html": "Análise preliminar"
    },
    {
     "t": "p",
     "html": "Tem como objetivo a preparação do ensaio. É importante estabelecer claramente o escopo, ou seja, o que se quer descobrir ao observar os usuários."
    },
    {
     "t": "p",
     "html": "Os avaliadores precisam entender sobre o sistema interativo, e, para isso, fazem um pré-diagnóstico dos problemas de ergonomia de sua interface humano-computador."
    },
    {
     "t": "p",
     "html": "É útil realizar entrevistas com os profissionais responsáveis pelo projeto e desenvolvimento do sistema e executar uma inspeção para identificar previamente alguns problemas."
    },
    {
     "t": "p",
     "html": "As informações solicitadas à equipe de projeto do software podem ser diversas. Por exemplo:"
    },
    {
     "t": "p",
     "html": "População alvo pretendida do sistema Tipos de tarefas que o software visa a atender Funcionalidades que têm maior impacto nas tarefas Versão atual do produto Tipo de suporte técnico dado aos usuários O pré-diagnóstico pode ser feito por meio de uma avaliação heurística ou de uma lista de verificação. Como resultado, os avaliadores vão formular um conjunto de hipóteses sobre problemas de usabilidade do sistema para serem testadas durante os ensaios de interação."
    },
    {
     "t": "h3",
     "html": "Definição dos cenários e da amostra"
    },
    {
     "t": "p",
     "html": "Essa fase tem foco na elaboração dos cenários para cada um dos perfis de usuários usando as informações obtidas na fase anterior. De acordo com Santos (2016), a primeira tarefa dessa fase é definir quem serão os usuários participantes do ensaio, e eventualmente, entrar em contato com eles para confirmar se eles têm o perfil estipulado pelos projetistas do sistema."
    },
    {
     "t": "p",
     "html": "É preciso também conhecer os detalhes sobre as tarefas que os usuários desempenham, tais como:"
    },
    {
     "t": "p",
     "html": "Recursos necessários para realização das tarefas Contexto Nível de conhecimento dos usuários Isso pode ser feito com apoio de questionários ou entrevistas. Um script ou roteiro descreve as tarefas que uma amostra de usuários deverá realizar durante as sessões no ensaio. O cenário inclui a descrição do ambiente físico de execução do ensaio e questões operacionais, tais como equipamentos e outras facilidades."
    },
    {
     "t": "p",
     "html": "O avaliador deve selecionar as tarefas que serão incluídas nos scripts com base em alguns critérios:"
    },
    {
     "t": "p",
     "html": "Tarefas relacionadas com os objetivos principais do software."
    },
    {
     "t": "p",
     "html": "Hipóteses dos avaliadores sobre os problemas encontrados no pré-diagnóstico."
    },
    {
     "t": "p",
     "html": "Amostras de tarefas dos usuários que foram obtidas com os questionários."
    },
    {
     "t": "p",
     "html": "Funcionalidades do sistema consideradas mais e menos importantes pelo usuário."
    },
    {
     "t": "p",
     "html": "Funcionalidades mais acionadas pelos usuários no uso do software."
    },
    {
     "t": "p",
     "html": "Os ensaios podem ocorrer em ambiente natural, tendo como vantagem ser o ambiente real de utilização do software pelo usuário, mas com algumas desvantagens: possível descontrole sob as condições do teste; problemas técnicos; e interferências durante o teste."
    },
    {
     "t": "p",
     "html": "Outra opção é serem realizados em laboratórios, que dão condições melhores aos avaliadores, mas podem gerar certos desconfortos aos usuários: condições artificiais; fora de contexto; inibição. Os scripts, com a descrição das tarefas a serem solicitadas ao usuário devem trazer termos e objetivos que lhe sejam familiares."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p44_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Os cenários podem reproduzir, em laboratório, a familiaridade do ambiente doméstico ou profissional de determinado usuário."
    },
    {
     "t": "p",
     "html": "Representação de pessoa utilizando software em ambiente de trabalho."
    },
    {
     "t": "h3",
     "html": "Realização dos ensaios"
    },
    {
     "t": "p",
     "html": "Essa fase começa com a obtenção da amostra dos usuários participantes. Normalmente, são selecionados voluntários, com as seguintes características: Pessoas experientes na tarefa; pessoas que realmente exerçam suas atividades com o auxílio do software; metade das pessoas inexperientes e metade experientes com uso do sistema."
    },
    {
     "t": "p",
     "html": "O tamanho da amostra deve cobrir os<br>diferentes tipos de usuários que possam utilizar<br>o sistema, mas deve permitir diferenciar as<br>observações generalizáveis das que possam<br>ser específicas de uma determinada pessoa."
    },
    {
     "t": "fig",
     "src": "imagens/ihc-tema-03/fig-p44_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "A literatura sugere uma margem de 6 a 12 pessoas para atuarem nos ensaios de interação."
    },
    {
     "t": "p",
     "html": "Representação de usuários realizando testes de usabilidade."
    },
    {
     "t": "p",
     "html": "Em seguida, pode ser necessário realizar ajustes nos cenários definidos na fase anterior para adaptá-los aos usuários participantes da amostra, pois é preciso verificar quem, da amostra de usuários, realiza efetivamente as tarefas que compõem os scripts para a avaliação. Neste caso, pode ser necessário realizar novas entrevistas para confirmar estas informações."
    },
    {
     "t": "p",
     "html": "A preparação dos ensaios envolve a tomada de decisão e a adoção de providências relativas a:"
    },
    {
     "t": "p",
     "html": "Local dos ensaios."
    },
    {
     "t": "p",
     "html": "Equipamento para registro dos acontecimentos."
    },
    {
     "t": "p",
     "html": "Escolha das técnicas de verbalização (consecutiva/simultânea)."
    },
    {
     "t": "p",
     "html": "Definição das estratégias de intervenção em caso de impasse."
    },
    {
     "t": "p",
     "html": "Preservação do anonimato dos usuários Para obter uma informação correta, o analista precisa saber o que os usuários estão pensando e não somente o que eles estão fazendo."
    },
    {
     "t": "p",
     "html": "Para tanto, é necessário solicitar a eles que verbalizem o que estão fazendo, durante ou após a interação com o software. Isso pode ser feito de forma simultânea ou consecutiva às observações. Na verbalização simultânea, solicita-se aos usuários que além de executarem a tarefa, também comentem o que estão pensando enquanto a executam."
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "No decorrer da interação, o analista responsável pelo ensaio, pode também perguntar ao usuário questões como: Conte o que você está pensando? O que você está tentando fazer? O que você está lendo?"
    },
    {
     "t": "p",
     "html": "Na verbalização consecutiva, é realizada uma entrevista com o usuário no final do ensaio de interação, em que ele comenta sobre as tarefas que acabou de executar. Esta técnica pode ainda ser conduzida de forma a pedir ao usuário que comente certas características específicas da interface."
    },
    {
     "t": "h3",
     "html": "Dica"
    },
    {
     "t": "p",
     "html": "As situações de impasse representam um constrangimento para o usuário. Para lidar com essas situações, sugere-se deixar o usuário tentar resolver sozinho qualquer tarefa; nunca tomar atitudes grosseiras que possam inibir o usuário; e, depois de algum tempo, persistindo a situação de impasse, propor ao usuário a realização de uma tarefa alternativa previamente."
    },
    {
     "t": "p",
     "html": "Os ensaios de interação podem ser realizados no local de trabalho de cada usuário ou em laboratório, devem durar entre 1 e 2 horas. Os ensaios são controlados e orientados pelos avaliadores que planejam como proceder nos casos de interrupções, retomadas e encerramento precoce do teste."
    },
    {
     "t": "p",
     "html": "Além disso, eles devem realizar anotações sobre o desempenho do usuário e dos erros e incidentes verificados. Dessas anotações, devem constar indicações sobre o instante dos eventos perturbadores."
    },
    {
     "t": "p",
     "html": "Uma boa prática consiste na realização de um ensaio piloto para certificar-se de que tudo foi previsto."
    },
    {
     "t": "p",
     "html": "Depois da realização dos ensaios, a equipe de analistas deve rever as gravações das sessões, procurando dados relevantes que comprovem ou não as hipóteses anteriormente estabelecidas no pré-diagnóstico."
    },
    {
     "t": "p",
     "html": "Além disso, muitas situações inesperadas de erros podem aparecer. Isso ressalta o benefício dos ensaios, pois esses tipos de erros só se tornam evidentes em situação realista de uso."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Os resultados dos ensaios de interação são relatados e comentados em um relatório onde são descritos: Incidentes e erros produzidos durante a interação, relacionando-o com um aspecto do sistema; e comentários sobre a prioridade para resolução dos problemas."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 2",
     "enunciado": "Durante a avaliação por ensaio de interação de um novo sistema de software, várias fases estruturadas são seguidas para garantir uma análise detalhada e prática da usabilidade do sistema. Qual seria o procedimento correto para conduzir uma avaliação eficaz utilizando essa técnica?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Realizar uma análise preliminar, definir os cenários e a amostra, e conduzir os ensaios."
      },
      {
       "letra": "B",
       "html": "Coletar dados dos usuários, desenvolver protótipos e realizar testes de desempenho."
      },
      {
       "letra": "C",
       "html": "Definir requisitos do sistema, desenvolver funcionalidades e testar a interface."
      },
      {
       "letra": "D",
       "html": "Identificar problemas de usabilidade, corrigi-los e analisar o mercado."
      },
      {
       "letra": "E",
       "html": "Entrevistar desenvolvedores, desenvolver um checklist e realizar inspeção."
      }
     ],
     "correta": "A",
     "explicacao": "A avaliação por ensaio de interação segue um procedimento estruturado que começa com uma análise preliminar do software e um pré-diagnóstico ergonômico para identificar possíveis problemas iniciais. Em seguida, são definidos os cenários e a amostra de usuários, com coleta detalhada de informações sobre as tarefas e perfis dos usuários. Finalmente, são realizados os ensaios, em que usuários reais executam tarefas específicas enquanto são observados, permitindo a coleta de dados quantitativos e qualitativos. Esses dados são então analisados para identificar problemas de usabilidade e sugerir melhorias."
    }
   ]
  },
  {
   "id": "aspectos-importantes-da-avaliacao-por-ensaio-de-interacao",
   "modulo": "Módulo 4 · Avaliação por ensaio de interação",
   "titulo": "Aspectos importantes da avaliação por ensaio de interação",
   "blocos": [
    {
     "t": "p",
     "html": "Esta técnica poderosa permite entender como os usuários interagem com um sistema em situações reais ou simuladas. Além disso, coleta métricas quantitativas e qualitativas, fundamentais para melhorar a usabilidade do sistema."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo para aprender mais sobre a aplicação prática da avaliação por ensaio de interação e como ela pode beneficiar seu projeto de IHC."
    },
    {
     "t": "p",
     "html": "A técnica de avaliação por ensaio de interação abrange diversos aspectos que devem ser observados em todas as fases desde o planejamento até a execução e análise dos dados. Os processos de mensuração e estimação constituem a base dessa técnica."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "O desempenho e as preferências do usuário são estimados e mensurados a partir da observação dos usuários realizando as tarefas predefinidas no script em ambiente controlado ou desenvolvendo as suas atividades cotidianas similares a tarefas de teste pré-especificadas em ambiente não controlado, e da coleta de dados objetivos (contagens de ações) e subjetivos (comportamentos e preferências dos usuários a respeito do sistema)."
    },
    {
     "t": "p",
     "html": "Os dados coletados nesses contextos devem estar fundamentados em planejamentos prévios do que é significativo medir, conforme os objetivos do ensaio e o tipo de problema a ser avaliado. Esses dados constituem os indicadores ou métricas de desempenho e preferência."
    },
    {
     "t": "p",
     "html": "A seguir, observe alguns exemplos de métricas quantitativas e qualitativas de desempenho."
    },
    {
     "t": "p",
     "html": "Métricas quantitativas de desempenho Veja exemplos:"
    },
    {
     "t": "p",
     "html": "Tempo de execução de tarefa."
    },
    {
     "t": "p",
     "html": "Número e porcentagem de tarefas completadas corretamente com ou sem assistência."
    },
    {
     "t": "p",
     "html": "Número e porcentagem de tarefas completadas incorretamente."
    },
    {
     "t": "p",
     "html": "Razão entre acertos e erros."
    },
    {
     "t": "p",
     "html": "Tempo de recuperação de erros."
    },
    {
     "t": "p",
     "html": "Tempo de acesso à informação no manual."
    },
    {
     "t": "p",
     "html": "Tempo de acesso à informação na ajuda ou documentação."
    },
    {
     "t": "p",
     "html": "Número de comandos ou de passos para conclusão de uma tarefa."
    },
    {
     "t": "p",
     "html": "Frequência de uso de mecanismos de ajuda e tempo gasto para consultá-los."
    },
    {
     "t": "p",
     "html": "Número de acessos aos mecanismos de ajuda que solucionaram problemas do usuário."
    },
    {
     "t": "p",
     "html": "Número de vezes nas quais o usuário expressa frustração (ou satisfação)."
    },
    {
     "t": "p",
     "html": "Proporção de usuários favoráveis ao uso do sistema teste em comparação com competidores."
    },
    {
     "t": "p",
     "html": "Métricas qualitativas de desempenho Alguns exemplos de indicadores subjetivos são:"
    },
    {
     "t": "p",
     "html": "Adequação das funcionalidades do produto às tarefas do usuário."
    },
    {
     "t": "p",
     "html": "Atendimento das expectativas do usuário pelo produto."
    },
    {
     "t": "p",
     "html": "Facilidade de instalação e customização do produto."
    },
    {
     "t": "p",
     "html": "Facilidade de aprendizado do produto."
    },
    {
     "t": "p",
     "html": "Facilidade de uso do produto."
    },
    {
     "t": "p",
     "html": "Facilidade de realização de tarefas específicas."
    },
    {
     "t": "p",
     "html": "Utilidade da documentação online e offline."
    },
    {
     "t": "p",
     "html": "Facilidade de localização da informação de interesse."
    },
    {
     "t": "p",
     "html": "Facilidade de compreensão da informação de interesse."
    },
    {
     "t": "p",
     "html": "Utilidade dos exemplos contidos nos mecanismos de ajuda."
    },
    {
     "t": "p",
     "html": "Preferência por um sistema em comparação com sistemas concorrentes ou versões diferentes do mesmo sistema."
    },
    {
     "t": "p",
     "html": "Os mecanismos de avaliação mais frequentemente empregados em ensaios de interação são observações, questionários, entrevistas, verbalização de procedimentos, interação construtiva, ensaio retrospectivo, captura automática diretamente da aplicação, discussões em grupo focal, e retorno imediato de opiniões do usuário."
    },
    {
     "t": "p",
     "html": "É importante ainda destacar os aspectos confiabilidade e validade dos ensaios realizados. Veja!"
    },
    {
     "t": "h3",
     "html": "Confiabilidade"
    },
    {
     "t": "h3",
     "html": "Validade"
    },
    {
     "t": "p",
     "html": "Diz respeito à obtenção de resultados similares após a repetição dos ensaios sob condições similares."
    },
    {
     "t": "p",
     "html": "Está relacionada com a relevância dos testes<br>realizados e dos resultados obtidos para a<br>usabilidade do sistema quando utilizado em<br>condições reais, ou seja, fora do laboratório."
    },
    {
     "t": "p",
     "html": "A veracidade dos resultados obtidos deve ser, sempre que possível, confrontada com os aspectos de usabilidade desejados para o sistema em avaliação."
    },
    {
     "t": "p",
     "html": "Benyon (2011) ressalta que ainda se deve levar em consideração os aspectos éticos em qualquer processo de teste feito com participação de usuários."
    },
    {
     "t": "p",
     "html": "Algumas das exigências éticas a serem atendidas são:"
    },
    {
     "t": "p",
     "html": "Explicar aos participantes os objetivos e todos os detalhes sobre o estudo."
    },
    {
     "t": "p",
     "html": "Deixar claro as expectativas de anonimato e privacidade."
    },
    {
     "t": "p",
     "html": "Garantir que os usuários entendam que podem interromper o teste em qualquer momento."
    },
    {
     "t": "p",
     "html": "Adotar um documento de consentimento de participação por escrito e assinado pelo usuário."
    },
    {
     "t": "quiz",
     "titulo": "Atividade 3",
     "enunciado": "Quais são exemplos de métricas quantitativas utilizadas na avaliação por ensaio de interação para medir o desempenho dos usuários?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Tempo de execução de tarefa, número de comandos e facilidade de uso."
      },
      {
       "letra": "B",
       "html": "Facilidade de instalação, utilidade da documentação e tempo de recuperação de erros."
      },
      {
       "letra": "C",
       "html": "Tempo de execução de tarefa, número de comandos e tempo de recuperação de erros."
      },
      {
       "letra": "D",
       "html": "Facilidade de compreensão da informação, número de acessos à ajuda e proporção de usuários favoráveis."
      },
      {
       "letra": "E",
       "html": "Adequação das funcionalidades, atendimento das expectativas e número de tarefas completadas."
      }
     ],
     "correta": "C",
     "explicacao": "As métricas quantitativas utilizadas na avaliação por ensaio de interação incluem o tempo de execução de tarefa, o número de comandos necessários para completar uma tarefa e o tempo de recuperação de erros. Elas ajudam a mensurar objetivamente o desempenho dos usuários e identificar áreas que precisam de melhorias para aumentar a eficiência e a eficácia da interface."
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
     "html": "Importância da avaliação de interface na engenharia de usabilidade: garantir a usabilidade e satisfação do usuário; redução de erros e insatisfações antes do lançamento."
    },
    {
     "t": "p",
     "html": "Etapas da avaliação de interface: preparação (definir objetivos e métodos); coleta de dados (observação e registro); análise e interpretação (identificar problemas); relato dos resultados (documentar descobertas e recomendações)."
    },
    {
     "t": "p",
     "html": "Técnicas de avaliação heurística: inspeção baseada em heurísticas de usabilidade (avaliação por especialistas)."
    },
    {
     "t": "p",
     "html": "Inspeção por listas de verificação: uso de checklists predefinidos; avaliação sistemática e objetiva; ensaio de interação."
    },
    {
     "t": "p",
     "html": "Observação de usuários reais interagindo com o sistema: coleta de dados qualitativos e quantitativos; combinação de técnicas de avaliação."
    },
    {
     "t": "p",
     "html": "Utilização de múltiplas técnicas para resultados mais abrangentes: complementaridade de métodos para cobrir diferentes aspectos de usabilidade."
    },
    {
     "t": "p",
     "html": "Métricas quantitativas e qualitativas: quantitativas (tempo de execução, número de erros); qualitativas (satisfação do usuário, facilidade de uso)."
    },
    {
     "t": "p",
     "html": "Aspectos éticos na avaliação de IHC: consentimento informado dos participantes."
    },
    {
     "t": "p",
     "html": "Anonimato e privacidade garantidos."
    },
    {
     "t": "p",
     "html": "Vantagens e desvantagens das técnicas de avaliação: avaliação heurística (rápida e econômica, mas depende de especialistas); inspeção por checklists (sistemática, mas pode ser limitada pela qualidade da lista); ensaio de interação (detalhado e realista, porém mais caro e demorado)."
    },
    {
     "t": "p",
     "html": "Aplicação prática da avaliação de IHC: exemplos de implementação em projetos reais; benefícios observados na melhoria da usabilidade e satisfação dos usuários."
    },
    {
     "t": "h3",
     "html": "Podcast"
    },
    {
     "t": "p",
     "html": "Neste podcast, comentaremos sobre alguns pontos do tema estudado, como o objetivo de avaliação de IHC, a constituição da avaliação heurística de uma interface humano-computador, entre outros."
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
     "html": "Para saber mais sobre os assuntos tratados neste tema, leia:"
    },
    {
     "t": "p",
     "html": "Checklist Ergonômico: Técnica de Inspeção de Conformidade Ergonômica de Software, dissertação de mestrado de Mario Cesar Silveira, no Programa de Pós-graduação em Engenharia de Produção da Universidade de Santa Catarina."
    },
    {
     "t": "p",
     "html": "O artigo Avaliação da técnica de ensaio de interação para avaliação de uma biblioteca digital, de Andre Raabe et al, publicado em 2003."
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
     "html": "BARBOSA, S. D. J.; SILVA, B. S. Interação Humano-Computador. Rio de Janeiro: Elsevier, 2010."
    },
    {
     "t": "p",
     "html": "BASTIEN, J. M. C.; SCAPIN, D. L. Ergonomic criteria for evaluation of human-computer interfaces. Rapport technique de l’INRIA Rocquencourt, 1993. Consultado nna internet em: 16 ago. 2024."
    },
    {
     "t": "p",
     "html": "BENYON, D. Interação humano-computador. 2. ed. São Paulo: Pearson Prentice Hall, 2011."
    },
    {
     "t": "p",
     "html": "ERGOLIST. Projeto ErgoList: Menu de Checklists. In: Labutil. Consultado nna internet em: 3 dez. 2020."
    },
    {
     "t": "p",
     "html": "NASCIMENTO JOÃO, B (Org.). Usabilidade e Interface Homem-Máquina. São Paulo: Pearson, 2017."
    },
    {
     "t": "p",
     "html": "NIELSEN, J. Usability Engineering. New York, NY: Academic Press, 1993."
    },
    {
     "t": "p",
     "html": "NIELSEN, J. Heuristic Evaluation. In: MACK, R.; NIELSEN, J (eds.). Usability Inspection Methods. New York, NY: John Wiley &amp; Sons, pp. 25–62, 1994."
    },
    {
     "t": "p",
     "html": "PREECE, J.; SHARP, H.; ROGERS, Y. Design de Interação: Além da Interação Humano-Computador. Tradução de Isabela Gasparini. 3. ed. Porto Alegre: Bookman, 2013."
    },
    {
     "t": "p",
     "html": "SANTOS, F. G. dos. Engenharia de Usabilidade. Rio de Janeiro: SESES, 2016."
    }
   ]
  },
  {
   "id": "simulado-sm2",
   "modulo": "Simulado",
   "titulo": "Simulado SM2",
   "blocos": [
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Questões do simulado SM2 (Engenharia de Usabilidade), conforme o PDF baixado da sala de avaliações. O gabarito não consta no material; a resposta fica registrada para conferência posterior."
    },
    {
     "t": "quiz",
     "titulo": "SM2 · Questão 1",
     "enunciado": "(UFMT/2018 - Adaptada) Considerando a situação hipotética: um usuário acessa um sítio na Internet e deseja cadastrar-se. Ao acessar a tela de cadastro, ele preenche dados para acesso, como nome, e-mail, senha e confirmação da senha e clica no botão Cadastrar. Ao clicar no botão, nenhuma mensagem é exibida e ele é direcionado para outra tela, onde ele deve continuar o cadastro digitando os dados referentes ao endereço. O usuário nota que o formulário dessa tela é diferente do formulário da tela anterior (tamanho e disposição dos campos do formulário, cores, formatação do texto, entre outros), mas mesmo assim finaliza o cadastro e clica no botão Salvar dados. Ao clicar nesse botão, o usuário é direcionado para a tela inicial do sítio sem receber uma mensagem clara se o cadastro foi ou não concluído com sucesso, a confirmação do cadastro aconteceu apenas alguns minutos depois por meio do recebimento de um e-mail. Tendo por base a situação hipotética exposta, caso se realizasse uma avaliação de usabilidade no cadastro descrito utilizando as 10 Heurísticas de usabilidade para o projeto de interface do usuário propostas por Jakob Nielsen, o cadastro, como descrito, apresentaria falhas, principalmente, em duas das 10 heurísticas. Assinale a alternativa que apresenta as duas principais.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Reconhecimento em vez de lembrança; Ajuda e documentação"
      },
      {
       "letra": "B",
       "html": "Visibilidade do status do sistema; Consistência e padrões"
      },
      {
       "letra": "C",
       "html": "Controle e liberdade do usuário; Correspondência entre o sistema e o mundo real"
      },
      {
       "letra": "D",
       "html": "Consistência e padrões; Reconhecimento em vez de lembrança"
      },
      {
       "letra": "E",
       "html": "Correspondência entre o sistema e o mundo real; Reconhecimento em vez de lembrança"
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado/lista em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM2 · Questão 2",
     "enunciado": "(IBFC/2014 - Adaptada) Usabilidade é a medida da facilidade com que as pessoas podem utilizar uma interface de usuário para atingir seus objetivos de forma eficiente, eficaz e satisfatória. Identifique o termo técnico abaixo que está diretamente relacionado com os conceitos de ergonomia e usabilidade:",
     "alternativas": [
      {
       "letra": "A",
       "html": "ISA"
      },
      {
       "letra": "B",
       "html": "IHC"
      },
      {
       "letra": "C",
       "html": "IGP"
      },
      {
       "letra": "D",
       "html": "IRQ"
      },
      {
       "letra": "E",
       "html": "IPG"
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado/lista em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM2 · Questão 3",
     "enunciado": "Segundo a ISO 9241-11, usabilidade é a capacidade que um produto tem de ser usado por usuários específicos para atingir objetivos específicos com eficácia, eficiência e satisfação em contexto específico de uso. Disponível em: https://www.neomind.com.br/blog/a-importancia-da-usabilidade-em- software/. Acesso em: 23 set. 2022. Acerca dos conceitos da avaliação de interface humano-computador, analise as afirmativas sobre a técnica de Ensaio de Interação e marque a alternativa correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Uma desvantagem de realizar ensaios de interação com uso de software e com a presença de usuários é o baixo custo de investimento necessário."
      },
      {
       "letra": "B",
       "html": "Quanto maior for o número de usuários envolvidos no ensaio de interação, maior o número de problemas de usabilidade que serão encontrados pelo avaliador."
      },
      {
       "letra": "C",
       "html": "Para realizar um ensaio de interação, deve-se somente: planejar o ensaio e coletar os resultados."
      },
      {
       "letra": "D",
       "html": "Uma vantagem de realizar ensaios de interação em ambiente de laboratório é a possibilidade de ocorrerem interferências durante sua execução."
      },
      {
       "letra": "E",
       "html": "Durante uma sessão de ensaios de interação, o comportamento dos usuários pode ser observado e comparado com os outros usuários que realizam uma mesma tarefa."
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado/lista em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM2 · Questão 4",
     "enunciado": "Uma startup de tecnologia está desenvolvendo um aplicativo de mensagens. Durante a fase de teste, utilizaram a avaliação por ensaio de interação, focando na facilidade de uso e intuitividade da interface para novos usuários. Qual é o foco principal da avaliação por ensaio de interação em um aplicativo de mensagens?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Segurança das mensagens enviadas."
      },
      {
       "letra": "B",
       "html": "Intuitividade e facilidade de uso da interface."
      },
      {
       "letra": "C",
       "html": "Diversidade de emojis disponíveis."
      },
      {
       "letra": "D",
       "html": "Tempo de envio das mensagens."
      },
      {
       "letra": "E",
       "html": "Integração com outras redes sociais."
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado/lista em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM2 · Questão 5",
     "enunciado": "(UFRJ/2021) Assinale, dentre as alternativas a seguir, uma das heurísticas de Nielsen, responsável por nortear as definições básicas de usabilidade na área de Interface Homem-Máquina.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Transparência quando na ocorrência de erros."
      },
      {
       "letra": "B",
       "html": "Limitação de controle para evitar erros."
      },
      {
       "letra": "C",
       "html": "Visualização do estado do sistema."
      },
      {
       "letra": "D",
       "html": "Memorização em vez de reconhecimento."
      },
      {
       "letra": "E",
       "html": "Estética e design maximalista."
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado/lista em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM2 · Questão 6",
     "enunciado": "(FAFIPA/2019 - Adaptada) Um novo relatório indica que 99% dos sites que estão ativos no Brasil não são acessíveis para pessoas com deficiência. O levantamento foi realizado pela BigData Corp, empresa especializada em trabalhar com um grande conjunto de dados (Big Data), e o Movimento Web Para Todos (MWPT). O Brasil possui atualmente mais de 24 milhões de portais registrados. No entanto, apenas 14 milhões são ativos, ou seja, endereços atualizados frequentemente e que foram o foco deste estudo. De todos, somente 0,61% dos sites passaram em testes de acessibilidade, e 99,39% tiveram pelo menos uma falha que dificulta a navegação de pessoas com deficiência. Sites governamentais - que possuem \".gov.br\" no domínio - também foram analisados e o resultado tampouco é positivo: apenas 0,34% foram aprovados. Isso significa que 99,66% dos portais de prefeituras, estados ou ministérios, por exemplo, não estão completamente acessíveis. A pesquisa avaliou questões como linguagem HTML, problemas em formulários, links e a presença de descrição de imagens, recurso que permite a explicação de fotografias para pessoas com deficiência visual. Práticas consideradas adequadas estão disponíveis nas Diretrizes de Acessibilidade para Conteúdo Web (WCAG) 2.1, mantida pela World Wide Web Consortium (W3C), organização mundial de padronização da web. \"Coisas simples, como acessar aplicativos de relacionamentos, consultar preços e entrar na conta bancária podem ser feitas com o celular ou no desktop, mas algumas dessas tecnologias são excludentes para pessoas com deficiência\", afirma Simone Freire, idealizadora do MWPT. \"O mundo digital precisa derrubar as barreiras de navegação para melhorar o acesso de todas as pessoas.\" Texto adaptado de: https://revistagalileu.globo.com/Tecnologia/noticia/2019/10/menos-de-1-dos-sitesbrasileiros-saoacessiveis-para-pessoas-com-deficiencia.html. Acesso em 06 de novembro de 2019. De acordo com o texto, é CORRETO afirmar que:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Apenas 2% dos sites do Brasil são destinados às pessoas com necessidades especiais."
      },
      {
       "letra": "B",
       "html": "A acessibilidade digital viabilizou novas oportunidades às pessoas com deficiência."
      },
      {
       "letra": "C",
       "html": "Portais brasileiros ainda não são completamente acessíveis para pessoas com deficiência."
      },
      {
       "letra": "D",
       "html": "Sites governamentais se sobressaem em relação aos demais sites analisados, por apresentarem menores problemas de acesso."
      },
      {
       "letra": "E",
       "html": "Os sites brasileiros estão em processo de transformação para atender um novo público."
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado/lista em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM2 · Questão 7",
     "enunciado": "No que se refere à World Wide Web Consortium (W3C), comunidade organizada por membros internacionais, é correto afirmar que ela possui como objetivos marcos:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Ditar regras para o desenvolvimento Web, as quais todos os desenvolvedores Web devem seguir, correndo o risco de serem punidos se agirem de forma diversa a essas regras."
      },
      {
       "letra": "B",
       "html": "Oferecer diretrizes, notas, artigos, tutoriais e afins aos profissionais que desenvolvem para Web, visando possibilitar uma Web cada vez mais acessível."
      },
      {
       "letra": "C",
       "html": "Ser responsável por tirar dúvidas de programação para Web em tempo real, por meio de atendentes localizados em diversas partes do mundo."
      },
      {
       "letra": "D",
       "html": "Estabelecer guias para as transações financeiras que envolvem grande vulto de investimentos entre mais de dois países."
      },
      {
       "letra": "E",
       "html": "Definir regras processuais para ações que se iniciam em uma plataforma Web e são transferidas para um sistema WebService."
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado/lista em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM2 · Questão 8",
     "enunciado": "A Lei brasileira 13.146/2015, conhecida como Lei Brasileira de Inclusão da Pessoa com Deficiência ou Estatuto da Pessoa com Deficiência, é uma legislação que visa promover a igualdade de oportunidades e a inclusão social das pessoas com deficiência no Brasil. A Lei classifica seis diferentes tipos de barreiras, entre elas temos: I) Barreiras Tecnológicas II) Barreiras nos transportes III) Barreiras intelectuais Marque a alternativa correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "I, apenas."
      },
      {
       "letra": "B",
       "html": "II, apenas."
      },
      {
       "letra": "C",
       "html": "I e II, apenas."
      },
      {
       "letra": "D",
       "html": "II e III, apenas."
      },
      {
       "letra": "E",
       "html": "III, apenas."
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado/lista em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM2 · Questão 9",
     "enunciado": "A W3C publica documentos que definem as tecnologias Web. Estes documentos seguem um processo destinado a promover o consenso, justiça, responsabilidade pública e qualidade. No final deste processo, a W3C publica recomendações, que são consideradas como padrões Web. A recomendação que apresenta as diretrizes que explicam como tornar o conteúdo Web acessível a pessoas com deficiência é a",
     "alternativas": [
      {
       "letra": "A",
       "html": "Web Content Accessibility Guidelines (WCAG)."
      },
      {
       "letra": "B",
       "html": "Web Accessibility Initiative (WAI)."
      },
      {
       "letra": "C",
       "html": "Authoring Tool Accessibility Guidelines (ATAG)."
      },
      {
       "letra": "D",
       "html": "User Agent Accessibility Guidelines(WAG)."
      },
      {
       "letra": "E",
       "html": "WebCGM."
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado/lista em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM2 · Questão 10",
     "enunciado": "Qual a função do componente \"Agentes de Usuário\" quando uma pessoa cega acessa um texto alternativo com imagens com apoio de um software leitor de tela:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Ajudam a verificar se existe erro semântico."
      },
      {
       "letra": "B",
       "html": "Fornecem uma interface visual para o texto alternativo com diferentes formas de apresentação."
      },
      {
       "letra": "C",
       "html": "Fornecem uma interface humana e de máquina para o texto alternativo."
      },
      {
       "letra": "D",
       "html": "Promovem a disseminação do conhecimento."
      },
      {
       "letra": "E",
       "html": "Definem como implementar atributos assistivos."
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado/lista em branco)."
    }
   ]
  }
 ]
};
