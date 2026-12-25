window.TEMAS = window.TEMAS || {};
window.TEMAS["arquitetura-tema-02"] = {
 "disciplina": "Arquitetura de Sistemas",
 "tema": "Tema 2 - Interação entre Componentes do sistema",
 "subtitulo": "Você vai aprender a importância da identificação de requisitos na arquitetura de sistemas, como validar esses requisitos por meio da prototipação e definir interações entre componentes, avançar um desenvolvimento mais eficiente e alinhado aos resultados esperados.",
 "autor": "Prof. Marcos Alexandre Fernandes Ferronato",
 "online": "",
 "capa": "imagens/arquitetura-tema-02/capa.jpg",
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
     "html": "O domínio das metodologias de levantamento e validação de requisitos é fundamental para a formação do aluno, pois capacita profissionais da área de arquitetura de sistemas a desenvolver projetos mais eficazes e alinhados às necessidades dos usuários, garantindo que os resultados atendam às expectativas e aumentem a eficiência dos sistemas."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "p",
     "html": "Reconhecer a importância dos requisitos para melhorar o resultado na arquitetura de sistemas."
    },
    {
     "t": "p",
     "html": "Identificar a relação entre a identificação de componentes e o melhor resultado na arquitetura de sistemas."
    },
    {
     "t": "p",
     "html": "Analisar como são definidos e implementados os elementos de interação de componentes na arquitetura de sistemas."
    },
    {
     "t": "p",
     "html": "Verificar como os elementos de interação contribuem para o sucesso do projeto na arquitetura de sistemas."
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "No desenvolvimento de sistemas, a forma como os requisitos são tratados pode impactar diretamente na qualidade e no sucesso do projeto. Existem abordagens que consideram os requisitos como elementos voláteis e, por isso, dedicam pouco tempo à sua definição inicial. Outras adotam o caminho oposto, investindo grande esforço para detalhá-los exaustivamente desde o início. Neste conteúdo, será apresentada uma alternativa intermediária, que equilibra a importância de se compreender bem os requisitos com a agilidade necessária ao projeto."
    },
    {
     "t": "p",
     "html": "A proposta é entender que requisitos bem definidos são fundamentais, mas que esse processo deve ser realizado de maneira eficiente, ocupando no máximo 5% do tempo total do projeto. Para isso, será apresentada a técnica da prototipação como ferramenta para validação dos requisitos, otimizando tempo e aumentando a precisão na definição das necessidades do sistema."
    },
    {
     "t": "p",
     "html": "A partir dessa base, o foco se volta para o processo de identificação de componentes, uma etapa essencial dentro das boas práticas de arquitetura de sistemas. Você será guiado por um conjunto de ações que permitem compreender como estruturar corretamente a interação entre os diversos módulos e componentes que compõem um sistema, garantindo coerência, escalabilidade e eficiência."
    },
    {
     "t": "p",
     "html": "Além disso, será explorado como essa identificação influencia os resultados esperados e qual o papel do arquiteto de sistemas nesse processo. A correta definição das interfaces entre os componentes será um dos pontos centrais, demonstrando como esse cuidado contribui para a construção de modelos mais robustos e eficazes."
    },
    {
     "t": "p",
     "html": "Com isso, você estará mais preparado para lidar com os desafios da modelagem por componentes, entendendo sua importância no contexto arquitetural e seu impacto direto nos resultados do projeto."
    }
   ]
  },
  {
   "id": "a-importancia-dos-requisitos",
   "modulo": "Módulo 1 · Definição de Requisitos",
   "titulo": "A importância dos requisitos",
   "blocos": [
    {
     "t": "p",
     "html": "Podemos definir requisitos como condição ou exigência indispensável para um fim, uma ocupação e/ou uma realização."
    },
    {
     "t": "p",
     "html": "Para começarmos é importante definirmos como as metodologias tratam requisitos e como essa disciplina fará a abordagem do tema, quais as diferenças encontradas no processo de levantamento de requisitos, no esforço gasto e em seus resultados, além de tratar da importância de requisitos para o resultado final do sistema."
    },
    {
     "t": "p",
     "html": "Conheça a seguir as diferenças no levantamento dos requisitos!"
    },
    {
     "t": "p",
     "html": "Diagrama de funcionalidades de interface Como dito anteriormente, algumas metodologias tratam requisitos de forma menor, pois entendem que, como mudarão até o fim do projeto, não vale a pena perder muito tempo com eles, nem dedicar muito esforço nesse trabalho."
    },
    {
     "t": "p",
     "html": "Nesses casos, os usuários e a equipe de desenvolvimento são chamados para novas definições e validações em cada parte do sistema que fica pronta."
    },
    {
     "t": "p",
     "html": "Lembrando que para essas metodologias, os modelos conceituais de negócios e de sistemas são suficientes para que todos os envolvidos possam, cada um dentro de sua área de conhecimento, validar o que foi feito até ali."
    },
    {
     "t": "p",
     "html": "Isso não é uma verdade absoluta, pois dificilmente um usuário leigo vai conseguir validar requisitos frente a modelos conceituais (negócio e sistemas) feitos para os iniciados em arquitetura de sistemas."
    },
    {
     "t": "p",
     "html": "Requisitos vistos com muita importância Outras metodologias, ao contrário, entendem que os requisitos devem ser levantados completamente até a exaustão, independentemente do tempo necessário para isso."
    },
    {
     "t": "p",
     "html": "Nesse caso, o processo se torna moroso, caro e muito frustrante para os usuários, já que eles têm de participar de intermináveis reuniões de definição, sem que os resultados sejam visíveis aos seus olhos."
    },
    {
     "t": "p",
     "html": "O mesmo ocorre com a equipe de desenvolvimento, que acaba por gastar muita energia e foco em algo que demora a ficar consistente. No caso dessas metodologias, a validação de requisitos é feita através de textos longos e cansativos que, dificilmente, levarão os usuários a um correto entendimento de seus sistemas e a uma correta e consistente validação dos requisitos."
    },
    {
     "t": "p",
     "html": "Conceito intermediário Como dissemos, nesta disciplina, usaremos um conceito intermediário, em que o esforço total no processo de requisitos não pode ultrapassar os 5% do esforço total do projeto."
    },
    {
     "t": "p",
     "html": "Além disso, os requisitos devem ser validados com um mecanismo que seja eficiente e eficaz para esse fim."
    },
    {
     "t": "p",
     "html": "Essas definições de esforço e dos mecanismos veremos mais detalhadamente nos itens a seguir."
    },
    {
     "t": "h3",
     "html": "Requisitos de sistemas"
    },
    {
     "t": "p",
     "html": "Os requisitos de sistemas fazem parte da família de requisitos e compartilham sua definição básica. Porém, estão associados a funcionalidades e tipos que veremos mais detalhadamente a seguir."
    },
    {
     "t": "p",
     "html": "O conhecimento adquirido aqui servirá para que nossas partes interessadas e nossas equipes de desenvolvimento não enfrentem o problema apresentado no quadrinho. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p4_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Esforço máximo e resultados esperados na etapa de requisitos"
    },
    {
     "t": "p",
     "html": "É de se supor que gastar somente 5\\% do esforço do projeto em levantamento e validaçăo de requisitos, como estamos propondo aqui nesta disciplina, nos leve a estar mais próximos das metodologias que dăo pouca importância aos requisitos. Mas podemos garantir que isso está longe de ser verdade."
    },
    {
     "t": "p",
     "html": "A delimitação de esforço máximo está associada a direcionar os trabalhos ao que realmente é importante para o levantamento, a validação de requisitos e também para o uso de ferramentas e técnicas baseadas em boas práticas de gestăo e de desenvolvimento."
    },
    {
     "t": "h3",
     "html": "Tipos de requisitos"
    },
    {
     "t": "p",
     "html": "abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p5_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Funcionais e não funcionais"
    },
    {
     "t": "p",
     "html": "Podemos separar os requisitos em duas categorias:"
    },
    {
     "t": "p",
     "html": "Requisitos funcionais, que são aqueles que tratam do que o sistema deve fazer, de sua funcionalidade;"
    },
    {
     "t": "p",
     "html": "Requisitos não funcionais, que tratam dos critérios que suportam os requisitos funcionais."
    },
    {
     "t": "p",
     "html": "Como, por exemplo, qualidade para o software, os requisitos de performance, usabilidade, confiabilidade, robustez, etc. Ou, então, os critérios relativos à qualidade para o processo de software ou uso de metodologias."
    },
    {
     "t": "h3",
     "html": "Implícitos e explícitos"
    },
    {
     "t": "p",
     "html": "Para os dois tipos de requisitos devemos, ainda, separá-los em:"
    },
    {
     "t": "p",
     "html": "Requisitos implícitos, que são aqueles que o usuário vai conseguir externar e repassar à equipe de desenvolvimento;"
    },
    {
     "t": "p",
     "html": "Requisitos implícitos, que são aqueles que o usuário não vai conseguir repassar, ou por falta de conhecimento ou por entender ser muito óbvio e julgar que não vale a pena falar."
    },
    {
     "t": "h3",
     "html": "Saiba mais"
    },
    {
     "t": "p",
     "html": "Para complementar as informações faltantes (requisitos implícitos), é necessário que a equipe de desenvolvimento tenha um framework de conhecimentos bem vasto. Dessa maneira, é capaz de preencher as lacunas, tanto para requisitos funcionais como para requisitos não funcionais."
    }
   ]
  },
  {
   "id": "framework-de-conhecimentos-em-ti-como-base-para-requisitos",
   "modulo": "Módulo 1 · Definição de Requisitos",
   "titulo": "Framework de conhecimentos em TI como base para requisitos",
   "blocos": [
    {
     "t": "p",
     "html": "O framework de conhecimentos em TI tratado aqui refere-se aos conhecimentos que vão além dos requisitos, como, por exemplo:"
    },
    {
     "t": "p",
     "html": "Infraestrutura de hardware."
    },
    {
     "t": "p",
     "html": "Banco de dados."
    },
    {
     "t": "p",
     "html": "Comunicação."
    },
    {
     "t": "p",
     "html": "Confiabilidade do sistema."
    },
    {
     "t": "p",
     "html": "Nível de criticidade das operações."
    },
    {
     "t": "p",
     "html": "Desempenho do sistema."
    },
    {
     "t": "p",
     "html": "Adequações legais e éticas. Segurança."
    },
    {
     "t": "p",
     "html": "Esses conjuntos de conhecimentos servirão para preencher as lacunas que ficarem após as reuniões de levantamento de requisitos."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Note que é normal que as lacunas existam, pois os usuários não conhecem e nem precisam conhecer elementos acima. Esse é um papel que obrigatoriamente deve ser desempenhado pela equipe de desenvolvimento, dentro do contexto previsto na arquitetura de sistemas."
    },
    {
     "t": "h3",
     "html": "Reunião de levantamento de requisitos"
    },
    {
     "t": "p",
     "html": "Os trabalhos de levantamento e validação de requisitos deve conter uma reunião de levantamento de requisitos, com as seguintes características: abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p7_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Validação de requisitos"
    },
    {
     "t": "p",
     "html": "A validação de requisitos deve ser feita em duas etapas, chamadas de pré-validação e validação de requisitos."
    },
    {
     "t": "h3",
     "html": "Pré-validação de requisitos"
    },
    {
     "t": "p",
     "html": "Confira o passo a passo a seguir!"
    },
    {
     "t": "p",
     "html": "Convoque uma reunião de 2 h com todas as partes interessadas do seu projeto;"
    },
    {
     "t": "p",
     "html": "Separe as partes interessadas do projeto em grupos de 4 integrantes;"
    },
    {
     "t": "p",
     "html": "Gere uma cópia do documento de requisitos para cada um dos grupos;"
    },
    {
     "t": "p",
     "html": "Cada grupo deve revisar o documento por no máximo 15 minutos, com as observações que acharem pertinentes;"
    },
    {
     "t": "p",
     "html": "Fazer com que todos os grupos revisem todas as cópias dos documentos."
    },
    {
     "t": "p",
     "html": "Ao final desses passos, você terá seus requisitos validados por todas as partes interessadas no projeto. Além disso, conseguirá o apoio e o patrocínio necessário, pois todos são responsáveis pelo documento gerado e não somente a equipe de desenvolvimento."
    },
    {
     "t": "h3",
     "html": "Saiba mais"
    },
    {
     "t": "p",
     "html": "A nomenclatura técnica desta técnica é “Técnica de Delphi”."
    },
    {
     "t": "h3",
     "html": "Prototipação"
    },
    {
     "t": "p",
     "html": "A segunda etapa é desenvolvida dentro da prototipação que veremos detalhadamente agora!"
    },
    {
     "t": "p",
     "html": "A prototipaçäo é a melhor maneira de se validar requisitos."
    },
    {
     "t": "p",
     "html": "Com essa técnica, conseguimos criar um modelo conceitual forte para ser validado pelas partes interessadas."
    },
    {
     "t": "p",
     "html": "Mas o que é um conceito de modelo conceitual forte?"
    },
    {
     "t": "p",
     "html": "A melhor maneira de responder isso é fazer um comparativo entre modelos conceituais de outras áreas de conhecimento que tenha modelos conceituais fortes, como os modelos conceituais de negócio e de sistemas. A partir dessa comparação, fica mais fácil entender o conceito proposto."
    },
    {
     "t": "p",
     "html": "Por exemplo, se usarmos como base para exemplificar um modelo conceitual forte, podemos partir da arquitetura e de uma planta de casa:"
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p8_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Não precisamos ser arquitetos para conseguir entender o conceito proposto a partir da planta (modelo). Isso representa a definição de um modelo conceitual forte."
    },
    {
     "t": "p",
     "html": "E o modelo conceitual fraco? abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p9_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Quando olhamos para os diagramas de casos de uso, ou de classes, de objetos ou de componentes, verificamos que é necessário ser iniciado na arquitetura de sistemas para entender e validar se estão em conformidade com as necessidades do sistema a ser desenvolvidos (requisitos)."
    },
    {
     "t": "p",
     "html": "Isso representa um modelo conceitual fraco, ou seja, precisa de explicação externa para ser entendido."
    },
    {
     "t": "p",
     "html": "Como criar para a TI um modelo conceitual forte?"
    },
    {
     "t": "p",
     "html": "Como, então, criar para área de TI um modelo<br>conceitual forte, que seja facilmente entendido<br>pelas partes interessadas e, ao mesmo tempo,<br>esteja em adequação às boas práticas da<br>arquitetura de sistemas?"
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p9_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "A resposta está na prototipação de sistemas!"
    },
    {
     "t": "p",
     "html": "É com o protótipo que as partes interessadas<br>vão conseguir facilmente verificar se seus<br>requisitos estão presentes na definição do que<br>será feito."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "É importante deixar claro às partes interessadas leigas que o protótipo é somente a casca e serve para validar funcionalidade e que ainda existe muito trabalho a ser feito para que o sistema fique pronto."
    }
   ]
  },
  {
   "id": "modelagem-conceitual-de-negocios-e-de-sistemas-a-partir-dos-",
   "modulo": "Módulo 1 · Definição de Requisitos",
   "titulo": "Modelagem conceitual de negócios e de sistemas a partir dos requisitos validados",
   "blocos": [
    {
     "t": "p",
     "html": "Agora que temos todos os requisitos levantados e validados de forma consistente e confiável pelas partes interessadas, podemos iniciar os trabalhos de modelagem conceitual de negócios e de sistemas."
    },
    {
     "t": "p",
     "html": "Essa modelagem será feita de acordo com os elementos estudados anteriormente. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p10_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Resultados esperados"
    },
    {
     "t": "p",
     "html": "Como resultado final desse conjunto de<br>processos, espera-se que todas as<br>necessidades das partes interessadas estejam<br>presentes no sistemas desenvolvidos, na forma<br>de funcionalidades, restrições e uso de<br>tecnologias, atendendo plenamente a tudo o<br>que se espera do novo sistema."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p10_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "É de responsabilidade da equipe de desenvolvimento o atingimento dos resultados esperados."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado",
   "modulo": "Módulo 1 · Definição de Requisitos",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "A gestão de requisitos é uma etapa importante do projeto por ser um conjunto de atividades que tem como principal objetivo ajudar a equipe de projeto a:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Utilizar ferramentas de engenharia de software para modelar os requisitos do sistema, através da UML."
      },
      {
       "letra": "B",
       "html": "Identificar, controlar e rastrear requisitos e modificações de requisitos em qualquer época, à medida que o projeto prossegue."
      },
      {
       "letra": "C",
       "html": "Construir um modelo técnico refinado de funções, características e restrições do software."
      },
      {
       "letra": "D",
       "html": "Negociar com os clientes os conflitos de prioridade de requisitos e identificar e analisar os riscos associados a cada requisito."
      },
      {
       "letra": "E",
       "html": "Avaliar os requisitos quanto à qualidade, garantindo que ambiguidades, inconsistências, omissões e erros tenham sido detectados e corrigidos."
      }
     ],
     "correta": "B",
     "explicacao": "É importante a gestão de requisitos em identificar, controlar e rastrear requisitos e mudanças ao longo do projeto."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Os requisitos não funcionais normalmente surgem por meio das necessidades dos usuários, podem ser restrições de orçamento, políticas organizacionais ou mesmo por fatores externos, como regulamentos de segurança e legislações de privacidade. Juntamente com a classificação dos requisitos não funcionais estão os requisitos de produto, os quais:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Especificam ou restringem o comportamento do software, incluindo requisitos de desempenho, especificações de rapidez de execução e requisitos de confiabilidade que estabelecem, por exemplo, a taxa aceitável de falhas."
      },
      {
       "letra": "B",
       "html": "São os requisitos gerais de sistemas derivados das políticas e procedimentos da organização do cliente e do desenvolvedor, como, por exemplo, os requisitos de processo operacional."
      },
      {
       "letra": "C",
       "html": "Definem os requisitos do processo de desenvolvimento, como, por exemplo, a linguagem de programação, o ambiente de desenvolvimento ou normas do processo a serem usadas."
      },
      {
       "letra": "D",
       "html": "Abrangem todos os requisitos que derivam de fatores externos ao sistema e seu processo de desenvolvimento. Podem incluir requisitos reguladores, que definem o que deve ser feito para que o sistema seja aprovado para uso."
      },
      {
       "letra": "E",
       "html": "Incluem os requisitos legais, que devem ser seguidos para garantir que o sistema opere dentro da lei, e os requisitos éticos, que asseguram que o sistema será aceitável para seus usuários e o público geral."
      }
     ],
     "correta": "A",
     "explicacao": "Os requisitos de produto descrevem e restringem o comportamento do software, incluindo aspectos como desempenho, rapidez, confiabilidade e taxas aceitáveis de falhas."
    }
   ]
  },
  {
   "id": "a-importancia-da-identificacao-de-componentes",
   "modulo": "Módulo 2 · Identificação de Componentes",
   "titulo": "A importância da identificação de componentes",
   "blocos": [
    {
     "t": "p",
     "html": "A identificação de componentes é o primeiro processo da metodologia apresentada por esta disciplina, que está baseada nas boas práticas da arquitetura de sistemas."
    },
    {
     "t": "p",
     "html": "Seu objetivo é criar uma visualização inicial de todos os elementos envolvidos (modelos, métodos, objetos, componentes, etc.) e como eles são integrados."
    },
    {
     "t": "p",
     "html": "Na imagem, você vê graficamente a origem dessas informações e suas ligações: abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p12_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Os artefatos gerados a partir desse primeiro processo são:"
    },
    {
     "t": "p",
     "html": "Interface de negócios."
    },
    {
     "t": "p",
     "html": "Interface de sistemas."
    },
    {
     "t": "p",
     "html": "Especificação de componentes e arquitetura do sistema."
    },
    {
     "t": "p",
     "html": "Modelo de negócios."
    }
   ]
  },
  {
   "id": "perguntas-associadas-aos-modelos-de-negocios",
   "modulo": "Módulo 2 · Identificação de Componentes",
   "titulo": "Perguntas associadas aos modelos de negócios",
   "blocos": [
    {
     "t": "p",
     "html": "Precisamos, primeiramente, separar o modelo de negócios em grandes grupos que estão associados às seguintes perguntas:"
    },
    {
     "t": "h3",
     "html": "Como?"
    },
    {
     "t": "p",
     "html": "Definem os recursos-chaves, as ativi-dades-chaves e os componentes prontos que podem ser utilizados no novo sistema."
    },
    {
     "t": "h3",
     "html": "Para quem?"
    },
    {
     "t": "p",
     "html": "Definem os principais usuarios do sistema, quais os seguimentos de atuação do cliente que ele rodara e quais elementos de infraestrutura devem ser utilizados pelo sistema a ser desenvolvido."
    },
    {
     "t": "h3",
     "html": "O quê?"
    },
    {
     "t": "p",
     "html": "Define qual ou quais problemas o sistema deve resolver depois que ficar pronto."
    },
    {
     "t": "h3",
     "html": "Quanto?"
    },
    {
     "t": "p",
     "html": "Informaçōes sobre custo computacional e criticidade do sistema e quais beneficios se espera alcançar com o sistema a ser desenvolvido."
    },
    {
     "t": "h3",
     "html": "Artefatos e subprocessos de desenvolvimento do modelo de negócios"
    },
    {
     "t": "p",
     "html": "Veja a seguir a definição dos artefatos, como cada subprocesso é desenvolvido e o que devem conter cada um dos artefatos gerados."
    },
    {
     "t": "h3",
     "html": "Artefato modelo de negócios"
    },
    {
     "t": "p",
     "html": "Baseado no modelo CANVAS de modelagem de negócios, é gerado a partir do molde proposto pela metodologia que estamos aplicando nesse conteúdo."
    },
    {
     "t": "p",
     "html": "Como O que Para quem Atividades Principais usuários chaves do sistema a ser desenvolvido do sistema a ser desenvolvido Qual(s) o(s) segmento(s) de Principais sistemas e elementos Que problema o atuação do cliente e como Elementos de infraestrutura de sistema proposto vai resolver Recursos chaves a serem são atendidos hardware, BD, comunicação e prontos que podem fornecer comoponentes no contexto utilizados pelo atual software a ser sistema a ser desenvolvido utilizado pelo sistema a ser desenvolvido Qual o custo computacional previsto e a Quais os benefícios se espera alcançar como o criticidade do novo sistema novo sistema Como O que Para quem Quanto Tabela: Modelo para desenvolvimento do modelo de negocios - arquitetura de sistemas (baseado em canvas). Marcos Alexandre Fernandes Ferronato."
    },
    {
     "t": "h3",
     "html": "Subprocesso identificação de interfaces de negócio"
    },
    {
     "t": "p",
     "html": "Este subprocesso tem como objetivo a identificação, via modelo, das interfaces que mapearão as funcionalidades do sistema em relação à implementação do negócio a ser resolvido com o sistema a ser desenvolvido."
    },
    {
     "t": "h3",
     "html": "Artefato interface de negócios"
    },
    {
     "t": "p",
     "html": "O artefato gerado será um modelo que apresente todas as classes do sistema a ser desenvolvido e suas interfaces de utilização, mapeando como os atores farão os acessos ao sistema e que tipo de funcionalidade estará disponível para cada um deles."
    },
    {
     "t": "p",
     "html": "Essas informações estão mapeadas no exemplo abaixo: abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p14_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Subprocesso identificação de interfaces de sistemas e regras de negócio"
    },
    {
     "t": "p",
     "html": "Neste subprocesso, é necessário identificar como os componentes de sistema serão interligados de maneira a resolver o proposto no modelo de negócio, para o novo sistema a ser desenvolvido."
    },
    {
     "t": "p",
     "html": "É necessário que todos os elementos estejam mapeados e suas ligações definidas, de maneira a se conseguir uma visão sistêmica entre os elementos e como eles resolvem as regras de negócio."
    },
    {
     "t": "h3",
     "html": "Artefato interface de sistemas"
    },
    {
     "t": "p",
     "html": "O artefato gerado aqui, como mostra a imagem, traduz a necessidade de identificação dos componentes disponíveis e como eles serão interligados e resolverão as regras de negócio, para o novo sistema a ser desenvolvido. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p15_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Subprocesso especificação de componentes e arquitetura do sistema"
    },
    {
     "t": "p",
     "html": "A partir da identificação das interfaces e da solução das regras de negócios, feitas no subprocesso anterior, é possível definir quais componentes já estão prontos e quais deverão ser desenvolvidos."
    },
    {
     "t": "p",
     "html": "Todas essas informações devem estar representadas no artefato gerado a seguir. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p15_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-2",
   "modulo": "Módulo 2 · Identificação de Componentes",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Sobre as características da engenharia de componentes, a alternativa INCORRETA é:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Os riscos são menores ao usar um componente já existente em relação ao desenvolvimento de algo a partir do zero."
      },
      {
       "letra": "B",
       "html": "Há aumento da produtividade, tendo em vista a redução de esforços pela equipe de desenvolvimento, seguindo a ideia “Crie uma vez, use onde quiser”."
      },
      {
       "letra": "C",
       "html": "A qualidade e confiabilidade do produto são maiores, pois o componente reutilizado já foi testado e aprovado."
      },
      {
       "letra": "D",
       "html": "Mesmo no caso de componentes comercias, há sempre o acesso ao código-fonte e não há a preocupação com direitos autorais e licenças."
      },
      {
       "letra": "E",
       "html": "Resistência da parte das equipes de desenvolvimento, pois exige forte padronização (investimento de tempo e controle de qualidade) e documentação (investir mais tempo nos artefatos). A adoção de novas práticas de desenvolvimento geralmente encontra forte resistência a mudanças por parte da equipe."
      }
     ],
     "correta": "D",
     "explicacao": "Componentes comerciais geralmente possuem restrições de acesso ao código-fonte, além de questões de direitos autorais e licenças."
    }
   ]
  },
  {
   "id": "interface-e-interacao-de-componentes",
   "modulo": "Módulo 3 · Interação de Componentes – Parte I",
   "titulo": "Interface e interação de componentes",
   "blocos": [
    {
     "t": "p",
     "html": "A modelagem de interação de componentes é uma técnica de modelagem do comportamento dos componentes em relação ao problema a ser resolvido."
    },
    {
     "t": "p",
     "html": "Aqui, ela será usada para:"
    },
    {
     "t": "p",
     "html": "Definir as várias interações que precisam ocorrer dentro do sistema;"
    },
    {
     "t": "p",
     "html": "Refinar as definições de interface existente;"
    },
    {
     "t": "p",
     "html": "Identificar como as interfaces serão utilizadas;"
    },
    {
     "t": "p",
     "html": "Descobrir novas interfaces e operações."
    },
    {
     "t": "p",
     "html": "Nesse contexto, você analisará trabalhos que abrangem a avaliação de várias interações e a definição de padrões comuns de utilização, identificando operações gerais que poderão substituir as dependências de interface específicas. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p18_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Ao final, você deverá reexaminar e refinar a arquitetura de componentes."
    }
   ]
  },
  {
   "id": "definicao-das-operacoes-de-negocios",
   "modulo": "Módulo 3 · Interação de Componentes – Parte I",
   "titulo": "Definição das operações de negócios",
   "blocos": [
    {
     "t": "p",
     "html": "O artefato de operações de negócio é a parte da modelagem de processos de negócios focada nas operações resultantes deste negócio, pois fornece uma solução clara e adaptável para capturar as especificações operacionais dos processos de negócio. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p19_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Neste momento, o modelo de negócios é validado e as operações são representadas, de maneira que sejam vistas todas as relações de funcionamento do negócio que o sistema proposto está disposto a resolver."
    },
    {
     "t": "h3",
     "html": "Refinar interfaces e regras de negócio"
    },
    {
     "t": "p",
     "html": "Refinar as regras de negócio é o subprocesso responsável por revistar o modelo de negócios, alterando e adaptando os elementos na medida das necessidades, já que agora temos as informações das operações de negócio mapeadas e definidas."
    },
    {
     "t": "p",
     "html": "Como O que Para quem Atividades Principais usuários chaves do sistema a ser desenvolvido do sistema a ser desenvolvido Qual(s) o(s) segmento(s) de Principais sistemas e elementos Que problema o atuação do cliente e como Elementos de infraestrutura de sistema proposto vai resolver Recursos chaves a serem são atendidos hardware, BD, comunicação e prontos que podem fornecer comoponentes no contexto utilizados pelo atual software a ser sistema a ser desenvolvido utilizado pelo sistema a ser desenvolvido Como O que Para quem Qual o custo computacional previsto e a Quais os benefícios se espera alcançar como o criticidade do novo sistema novo sistema Quanto Tabela: Modelo para desenvolvimento do modelo de negocios - arquitetura de sistemas (baseado em canvas). Marcos Alexandre Fernandes Ferronato."
    },
    {
     "t": "h3",
     "html": "Refinar definição de componentes e arquitetura"
    },
    {
     "t": "p",
     "html": "Neste subprocesso também se espera que o arquiteto de sistemas faça um refinamento do modelo feito previamente, com as informações de operações e do modelo de negócios mapeadas e definidas de forma definitiva. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p20_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Neste contexto, vimos aqui os três subprocessos:"
    },
    {
     "t": "p",
     "html": "Definir operaçōes de negócios;"
    },
    {
     "t": "p",
     "html": "Refinar interfaces e regras de negócio;"
    },
    {
     "t": "p",
     "html": "Refinar definiçäo de componentes e arquitetura."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Isso serve como mecanismo de garantia de qualidade e de assertividade no resultado do novo sistema a ser desenvolvido, dentro do contexto da arquitetura de sistemas."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-3",
   "modulo": "Módulo 3 · Interação de Componentes – Parte I",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Sobre interação de componentes, analise as sentenças a seguir, verifique quais são verdadeiras e depois marque a opção correspondente: (I) Sempre que possível, a solução deve ser construída por meio de componentes já existentes, sendo eles componentes “comerciais de prateleira” (comercial off‐the‐shelf ‐ COTS) ou componentes implementados dentro da empresa (in‐house). (II) A equipe de desenvolvimento deve tentar modificar ou remover os requisitos do sistema que não puderem ser implementados como componentes COTS ou desenvolvidos internamente. (III) O desenvolvimento baseado em componentes é um tipo de desenvolvimento de software fortemente baseado no reuso.",
     "alternativas": [
      {
       "letra": "A",
       "html": "I e II estão corretas."
      },
      {
       "letra": "B",
       "html": "I e III estão corretas."
      },
      {
       "letra": "C",
       "html": "II e III estão corretas."
      },
      {
       "letra": "D",
       "html": "I, II e III estão corretas."
      },
      {
       "letra": "E",
       "html": "II está correta."
      }
     ],
     "correta": "D",
     "explicacao": "A utilização de componentes existentes (COTS ou internos) é uma prática recomendada, a adaptação de requisitos pode ser necessária diante de limitações tecnológicas, e o desenvolvimento baseado em componentes visa maximizar o reuso de software."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Qual das seguintes afirmações esta correta:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Na interação entre os componentes, é necessário descobrir as operações de negócio que estão ligadas ao relacionamento entre os componentes, através de diagramas dinâmicos, como de colaboração, de sequência ou de atividades."
      },
      {
       "letra": "B",
       "html": "As operações de negócio ligadas ao relacionamento entre componentes são descobertas principalmente através da análise de documentos textuais e especificações estáticas."
      },
      {
       "letra": "C",
       "html": "A identificação das operações de negócio entre componentes é um processo intuitivo que não requer o uso de modelos ou diagramas específicos."
      },
      {
       "letra": "D",
       "html": "O foco principal na descoberta de operações de negócio entre componentes reside na análise individual de cada componente, sem considerar suas interações."
      },
      {
       "letra": "E",
       "html": "As operações de negócio entre componentes só se tornam relevantes após a implementação completa do sistema."
      }
     ],
     "correta": "A",
     "explicacao": "A identificação das operações de negócio entre componentes é feita por meio de diagramas dinâmicos, como os de colaboração, sequência ou atividades, que mostram a interação e o fluxo entre eles."
    },
    {
     "t": "quiz",
     "titulo": "Questão 3",
     "enunciado": "Na especificação final dos componentes, o Modelo de Informação das Interfaces (Interface Information Model) é utilizado porque: (I) Provê a relação entre cada interface e as entidades do modelo de negócio. (II) Ajuda o entendimento do contexto de cada interface. (III) Mantém o conhecimento do domínio somente com o desenvolvedor responsável pela informação. Das sentenças acima, qual está INCORRETA?",
     "alternativas": [
      {
       "letra": "A",
       "html": "I"
      },
      {
       "letra": "B",
       "html": "II"
      },
      {
       "letra": "C",
       "html": "III"
      },
      {
       "letra": "D",
       "html": "I e III"
      },
      {
       "letra": "E",
       "html": "II e III"
      }
     ],
     "correta": "C",
     "explicacao": "A sentença III está incorreta porque o Modelo de Informação das Interfaces visa compartilhar o conhecimento do domínio entre todos os envolvidos, e não restringi-lo a um único desenvolvedor."
    },
    {
     "t": "quiz",
     "titulo": "Questão 4",
     "enunciado": "Leia as informações a seguir: Fases: 1 - Aquisição dos componentes; 2 - Localização de componentes prontos; 3 - Reutilização de componentes; 4 - Implementação dos Componentes; Processos: I - Pode ser necessário adaptar os componentes reutilizados ou até mesmo as funcionalidades do sistema (renegociação dos requisitos); II - Reutilização de componentes prontos ou a utilização de novos componentes; III - Busca por serviço fornecido pelo componente, considerando a semelhança de seus conteúdos; IV- Deve-se utilizar um modelo de componente já existente, tais como EJB, COM+ etc. Agora, veja qual a alternativa relaciona corretamente cada fase com seu processo é:",
     "alternativas": [
      {
       "letra": "A",
       "html": "1-IV, 2-II, 3-III, 4-I"
      },
      {
       "letra": "B",
       "html": "1-II, 2-III, 3-I, 4-IV"
      },
      {
       "letra": "C",
       "html": "1-I, 2-II, 3-III, 4-IV"
      },
      {
       "letra": "D",
       "html": "1-III, 2-IV, 3-II, 4-I"
      }
     ],
     "correta": "B",
     "explicacao": "A fase 1 se relaciona com o processo II, pois trata da utilização de componentes prontos ou novos; a fase 2 com o processo III, que envolve a busca por serviços compatíveis; a fase 3 com o processo I, que aborda a adaptação de componentes; e a fase 4 com o processo IV, que indica o uso de modelos existentes."
    },
    {
     "t": "quiz",
     "titulo": "Questão 5",
     "enunciado": "Sobre a integração de componentes, a alternativa INCORRETA é:",
     "alternativas": [
      {
       "letra": "A",
       "html": "A fase de provisionamento dos componentes depende diretamente de tecnologia, pois define como os componentes serão adquiridos, localizados, reutilizados ou implementados."
      },
      {
       "letra": "B",
       "html": "O processo UML Components lista possíveis maneiras de criar os componentes de software, aquisição, localização, reutilização e implementação de componentes."
      },
      {
       "letra": "C",
       "html": "Na montagem do sistema, também dependente da tecnologia, é feita a implementação dos conectores e a ligação entre os componentes e os conectores do sistema."
      },
      {
       "letra": "D",
       "html": "Na integração dos componentes é observada a adaptação e o comportamento dos componentes, requisitos de qualidade, disponibilidade, escalabilidade, confiabilidade, entre outros."
      },
      {
       "letra": "E",
       "html": "Após a integração dos componentes, eles não podem ser utilizados como módulos separados em sistemas futuros."
      }
     ],
     "correta": "E",
     "explicacao": "A afirmativa está incorreta porque, mesmo após a integração, os componentes mantêm sua independência e podem ser reutilizados como módulos em outros sistemas."
    },
    {
     "t": "quiz",
     "titulo": "Questão 6",
     "enunciado": "Na fase de integração de componentes, há um compromisso de implementar e integrar os componentes de forma que eles sejam consistentes com a documentação para facilitar o reuso dos mesmos no futuro. Nesta atividade, são realizados os seguintes passos: (I) De posse da documentação (modelos) dos componentes é definida qual a linguagem de implementação será utilizada. (II) Após isso, é realizada a implementação dos componentes e suas respectivas interfaces. (III) São realizados os testes dos componentes. (IV) Uma vez implementados, e testados, os componentes são armazenados no repositório para possível utilização na implementação de uma aplicação. Estão INCORRETAS as afirmações:",
     "alternativas": [
      {
       "letra": "A",
       "html": "I e II"
      },
      {
       "letra": "B",
       "html": "II e IV"
      },
      {
       "letra": "C",
       "html": "I e III"
      },
      {
       "letra": "D",
       "html": "II, III e IV"
      },
      {
       "letra": "E",
       "html": "Nenhuma afirmação está incorreta."
      }
     ],
     "correta": "E",
     "explicacao": "Todas as afirmações estão corretas, pois refletem práticas válidas no contexto da engenharia de software orientada a componentes."
    }
   ]
  },
  {
   "id": "complexidade-de-sistemas",
   "modulo": "Módulo 4 · Interação de Componentes: Parte II",
   "titulo": "Complexidade de sistemas",
   "blocos": [
    {
     "t": "p",
     "html": "A função do arquiteto de sistemas é abstrair<br>toda a complexidade do sistema em elementos<br>encapsulados, de maneira de que o usuário<br>final tenha um sistema amigável e de fácil uso."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p27_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Ao mesmo tempo, esse sistema precisa<br>resolver todos os problemas propostos, sem<br>que o usuário perceba a complexidade<br>embutida na aplicação."
    },
    {
     "t": "p",
     "html": "Para o usuário, a solução deve parecer simples e fácil, já que toda a complexidade deve estar escondida e resolvida pelos desenvolvedores, na direção definida pelo arquiteto de sistemas."
    },
    {
     "t": "p",
     "html": "A arquitetura de sistemas baseadas em componentes permite isso de maneira quase intuitiva."
    },
    {
     "t": "h3",
     "html": "Componentes de uma arquitetura de sistemas"
    },
    {
     "t": "p",
     "html": "Segundo Garlan (2000), do ponto de vista do arquiteto de sistemas, os seguintes componentes fazem parte de uma arquitetura de sistemas:"
    },
    {
     "t": "p",
     "html": "Bancos de dados Servidores Clientes Filtros Um ou mais componentes A interação entre eles pode ocorrer através de:"
    },
    {
     "t": "p",
     "html": "Chamadas de procedimentos Acesso a variáveis Uso de protocolos para acesso a clientes e servidores Outros eventos quaisquer"
    }
   ]
  },
  {
   "id": "divisao-estrutural-de-componentes",
   "modulo": "Módulo 4 · Interação de Componentes: Parte II",
   "titulo": "Divisão estrutural de componentes",
   "blocos": [
    {
     "t": "p",
     "html": "A imagem representa a definição de camadas estruturais e sua importância para a arquitetura de sistemas. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p28_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Os componentes de uma arquitetura de sistemas estão divididos em camadas estruturais, que, durante o desenvolvimento, devem ser consideradas de forma fundamental pelo arquiteto."
    },
    {
     "t": "p",
     "html": "Essas camadas estruturais são os pilares do desenvolvimento de sistemas por componentes."
    },
    {
     "t": "p",
     "html": "A partir delas é que se projeta a interação entre os componentes estruturais do sistema e se define a estrutura básica da arquitetura do sistema."
    },
    {
     "t": "h3",
     "html": "Camadas como elementos de controle da interação de componentes"
    },
    {
     "t": "p",
     "html": "Nesse contexto, os componentes são inseridos nas camadas que controlam a interação dos componentes e cada componente se comunica com as camadas vizinhas."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p29_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Exemplo de sistema de gerenciamento de versão"
    },
    {
     "t": "p",
     "html": "Para compreender melhor este assunto, é importante visualizar um exemplo de sistema desenvolvido na arquitetura de camadas: abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p30_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Vantagens e desvantagens do uso de camadas"
    },
    {
     "t": "p",
     "html": "Quando o arquiteto de sistemas decide utilizar camadas na arquitetura do sistema a ser desenvolvido, deve estar ciente dos fatores de vantagens e desvantagens desse tipo de abordagem."
    },
    {
     "t": "p",
     "html": "Desvantagens Vantagens"
    },
    {
     "t": "p",
     "html": "Dificuldades<br>de<br>estruturar<br>um sistema<br>através de<br>camadas."
    },
    {
     "t": "p",
     "html": "Desenvolvimento independente."
    },
    {
     "t": "p",
     "html": "Duplicação de funcionalidade."
    },
    {
     "t": "p",
     "html": "Facilidade de manutenção."
    },
    {
     "t": "p",
     "html": "Desenvolvimento independente."
    },
    {
     "t": "p",
     "html": "Facilidade de reutilizaçāo."
    },
    {
     "t": "p",
     "html": "Facilidade de compreensão."
    }
   ]
  },
  {
   "id": "elementos-da-rup-rational-unified-process",
   "modulo": "Módulo 4 · Interação de Componentes: Parte II",
   "titulo": "Elementos da RUP (Rational Unified Process)",
   "blocos": [
    {
     "t": "p",
     "html": "A arquitetura de sistemas envolve uma série de decisões que definem como o sistema será utilizado e apoiará a organização destinatária dele."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p31_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Esquema 4+1 da RUP."
    },
    {
     "t": "p",
     "html": "Tem os seguintes objetivos:"
    },
    {
     "t": "p",
     "html": "Definir os elementos e suas interfaces, de modo a estabelecer a estrutura do sistema;"
    },
    {
     "t": "p",
     "html": "Estabelecer o comportamento associado entre o elementos que compõe o sistema;"
    },
    {
     "t": "p",
     "html": "Analisar a composição desses elementos e suas estruturas, comportamentais e agregações de subsistemas."
    },
    {
     "t": "h3",
     "html": "Elementos de implementação que afetam a arquitetura de sistemas"
    },
    {
     "t": "p",
     "html": "Veja os seguintes elementos influenciam o desenvolvimento de sistemas baseados em componentes e que, por consequência, influenciam na sua integração:"
    },
    {
     "t": "p",
     "html": "Arquitetura de computador."
    },
    {
     "t": "p",
     "html": "Linguagem de programação."
    },
    {
     "t": "p",
     "html": "Sistema operacional."
    },
    {
     "t": "p",
     "html": "Ambiente de interface gráfica."
    },
    {
     "t": "p",
     "html": "Necessidades de performance."
    },
    {
     "t": "p",
     "html": "Banco de dados."
    },
    {
     "t": "p",
     "html": "Bibliotecas de funções disponíveis."
    },
    {
     "t": "p",
     "html": "Portabilidade."
    },
    {
     "t": "p",
     "html": "Protocolos de rede."
    },
    {
     "t": "p",
     "html": "Sistemas legados."
    },
    {
     "t": "h3",
     "html": "Papel do arquiteto de sistemas na interação de componentes"
    },
    {
     "t": "p",
     "html": "O arquiteto de sistemas deve conhecer os seguintes elementos que compõe o desenvolvimento baseado em componentes:"
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p32_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "ul",
     "items": [
      "O negócio e os requisitos das aplicações a serem desenvolvidas;"
     ]
    },
    {
     "t": "ul",
     "items": [
      "Os componentes disponíveis no ambiente e nos sistemas instalados;"
     ]
    },
    {
     "t": "ul",
     "items": [
      "As tecnologias disponíveis para construção e arquitetura de sistemas;"
     ]
    },
    {
     "t": "ul",
     "items": [
      "As metodologias de desenvolvimento adequadas ao sistema a ser desenvolvido."
     ]
    },
    {
     "t": "h3",
     "html": "Padrão arquitetura MVC (Model View Controller)"
    },
    {
     "t": "p",
     "html": "Quando o arquiteto de sistemas decide utilizar o padrão MVC para construir sua aplicação, deve levar em conta os seguintes aspectos:"
    },
    {
     "t": "h3",
     "html": "Controller"
    },
    {
     "t": "p",
     "html": "Gerencia a interação da apresentação visual do sistema (View) com os comportamentos da aplicação (Model)."
    },
    {
     "t": "h3",
     "html": "Model"
    },
    {
     "t": "p",
     "html": "Define a semântica da aplicação e define seu comportamento."
    },
    {
     "t": "h3",
     "html": "View"
    },
    {
     "t": "p",
     "html": "Define a apresentação visual da aplicação."
    },
    {
     "t": "p",
     "html": "Agora, observe esses aspectos na imagem! abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p33_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Interação de componentes com AOS (Arquitetura Orientada a Serviços)"
    },
    {
     "t": "p",
     "html": "Na arquitetura de sistemas orientadas a serviços, todas as funcionalidades do sistema devem ser disponibilizadas na forma de serviços. Esses serviços se conectam através de um barramento de serviços (ESB)."
    },
    {
     "t": "p",
     "html": "Nesse barramento são disponibilizadas as interfaces na forma de web services que interagem com o repositório de dados. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-02/fig-p34_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-4",
   "modulo": "Módulo 4 · Interação de Componentes: Parte II",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Sobre “chamada de procedimento/método”, é correto afirmar que:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Segue o modelo Cliente/Servidor."
      },
      {
       "letra": "B",
       "html": "Um componente que fornece uma interface com procedimentos/métodos para solicitar a execução de seus serviços é um servidor."
      },
      {
       "letra": "C",
       "html": "Componentes/aplicações que utilizam os serviços de outros componentes são seus clientes."
      },
      {
       "letra": "D",
       "html": "Todas as alternativas estão corretas."
      }
     ],
     "correta": "D",
     "explicacao": "Todas as afirmativas estão corretas."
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
     "html": "Neste conteúdo, discutimos abordagens distintas no tratamento de requisitos no desenvolvimento de sistemas, destacando os extremos entre definições superficiais e exaustivas. Propusemos uma alternativa equilibrada, que reconhece a importância de requisitos bem definidos, mas defende um processo ágil, limitado a 5% do tempo total do projeto. Introduzimos a prototipação como estratégia eficiente para validação, permitindo ajustes rápidos e alinhamento com os objetivos do sistema."
    },
    {
     "t": "p",
     "html": "A partir dessa base, exploramos o processo de identificação de componentes como etapa essencial dentro das boas práticas da arquitetura de sistemas. Apresentamos um conjunto de ações que orientam o arquiteto na análise e organização das estruturas, módulos e componentes, possibilitando a construção de modelos coerentes, escaláveis e adequados às necessidades do projeto."
    },
    {
     "t": "p",
     "html": "Também analisamos como a correta identificação dos componentes influencia diretamente os resultados esperados, ressaltando a importância da definição clara das interfaces e das formas de interação entre eles. Esse cuidado contribui para a criação de soluções mais robustas, alinhadas com os princípios arquiteturais e capazes de atender a sistemas cada vez mais complexos."
    },
    {
     "t": "p",
     "html": "Por fim, enfatizamos o papel estratégico do arquiteto de sistemas na condução desses processos e como sua atuação pode impactar positivamente na qualidade e na eficácia do produto final. Com o conhecimento adquirido, você estará mais preparado para enfrentar os desafios da modelagem por componentes e aplicar as práticas estudadas em projetos reais, promovendo melhores resultados no desenvolvimento de sistemas."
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
