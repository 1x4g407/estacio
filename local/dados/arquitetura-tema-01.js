window.TEMAS = window.TEMAS || {};
window.TEMAS["arquitetura-tema-01"] = {
 "disciplina": "Arquitetura de Sistemas",
 "tema": "Tema 1 - Fundamentos da Arquitetura de Sistemas",
 "subtitulo": "Você vai compreender a importância das metodologias na condução de projetos e conhecer a UML como ferramenta para modelagem e desenvolvimento de sistemas baseados em componentes.",
 "autor": "Prof. Marcos Alexandre Fernandes Ferronato",
 "online": "",
 "capa": "imagens/arquitetura-tema-01/capa.jpg",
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
     "html": "O domínio de metodologias de desenvolvimento e modelagem, como a UML, é fundamental para profissionais da área de tecnologia elaborarem sistemas mais organizados, eficazes e alinhados às necessidades do negócio, favorecendo a atuação estratégica em projetos de arquitetura de sistemas."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "p",
     "html": "Distinguir os elementos que caracterizam um componente e sua arquitetura, reconhecendo sua função, especificação, implementação e diferenças em relação à arquitetura de sistemas."
    },
    {
     "t": "p",
     "html": "Relacionar os processos de desenvolvimento e de gestão dentro da arquitetura de sistemas, avaliando sua integração e importância para o sucesso dos projetos."
    },
    {
     "t": "p",
     "html": "Explicar o papel dos modelos UML no desenvolvimento de software por componentes, destacando sua contribuição para a estruturação e confiabilidade da arquitetura de sistemas."
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "Gerenciar a complexidade é um dos principais desafios no desenvolvimento de sistemas. Uma das formas mais eficazes de lidar com esse desafio é adotar o princípio de “dividir para conquistar” — ou seja, quebrar um problema grande em partes menores, mais simples de compreender e de implementar. Essa é a lógica por trás do uso de componentes em sistemas de informação: dividir um sistema em módulos menores, como objetos de negócio, dados e interfaces, que são desenvolvidos separadamente e integrados posteriormente para formar uma solução robusta e funcional."
    },
    {
     "t": "p",
     "html": "Para que essa abordagem funcione com eficiência, é essencial utilizar metodologias que orientem todo o processo, desde a identificação dos componentes até sua implementação e integração. Metodologias são conjuntos organizados de processos, boas práticas e diretrizes que auxiliam a equipe no planejamento, desenvolvimento e entrega de sistemas de forma mais segura e estruturada — mesmo quando os profissionais ainda estão em fase de aprendizagem ou possuem pouca experiência."
    },
    {
     "t": "p",
     "html": "Neste conteúdo, exploraremos a importância de aplicar metodologias tanto de gestão quanto de desenvolvimento no contexto da arquitetura de sistemas. Veremos como essas abordagens se complementam e como o uso de modelos conceituais, técnicos e visuais favorece a construção de sistemas eficazes e eficientes. Em especial, destacaremos o papel da Unified Modeling Language (UML), uma linguagem de modelagem amplamente utilizada para representar visualmente a estrutura e o comportamento dos sistemas. Por meio da UML, é possível documentar e comunicar as decisões do projeto de forma clara, contribuindo para o alinhamento entre equipes e para o sucesso das soluções desenvolvidas."
    }
   ]
  },
  {
   "id": "fundamentos-de-componentes",
   "modulo": "Módulo 1 · Componentes de Sistemas",
   "titulo": "Fundamentos de componentes",
   "blocos": [
    {
     "t": "p",
     "html": "Componentes, no contexto da arquitetura de sistemas, são unidades de software estruturados de acordo com alguns princípios específicos."
    },
    {
     "t": "p",
     "html": "Os princípios fundamentais que regem os componentes estão relacionados ao conceito de objetos, conforme descrito a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p3_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "União de dados e funções"
    },
    {
     "t": "p",
     "html": "Um objeto de software consiste em dados que podem assumir valores e funções que tratam esses dados. Os dados e funções devem ter uma ligação natural entre eles, formando o conceito de classe."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p3_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Encapsulamento"
    },
    {
     "t": "p",
     "html": "Conceito de esconder de quem vai usar a classe os detalhes de sua funcionalidade e de dados, deixando amostra somente como acionar e o resultado a ser alcançado pelo acionamento."
    },
    {
     "t": "p",
     "html": "Não importa para quem vai usar tal componente, como as coisas acontecem dentro dele, e, sim, se o resultado esperado foi alcançado."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p3_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Identidade"
    },
    {
     "t": "p",
     "html": "Cada componente encapsulado tem uma identidade única de dados e funções e pode assumir estados pré-determinados."
    },
    {
     "t": "p",
     "html": "O que é um componente afinal? abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p4_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Arquitetura de sistemas baseada em componentes"
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p4_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "A arquitetura de sistemas baseada em componentes, então, está relacionada à identificação das interfaces possíveis e disponíveis e como elas resolvem os problemas que se apresentam."
    },
    {
     "t": "p",
     "html": "Esse conceito facilita muito o desenvolvimento e reduz o nível de mudança nos sistemas gerados."
    },
    {
     "t": "h3",
     "html": "Objetivos de componentes"
    },
    {
     "t": "p",
     "html": "A partir de um objeto simples estruturado<br>(componente), é necessário combinar<br>funcionalidade e dados para resolver os<br>problemas em sistemas computacionais."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p4_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "O grande desafio na abordagem por<br>componentes na arquitetura de sistemas está<br>em conseguirmos identificar claramente as<br>interfaces e como elas resolvem os problemas<br>que se apresentam. Isso está relacionado às<br>dependências entre componentes."
    },
    {
     "t": "p",
     "html": "Pode até ser uma surpresa para alguns que, quando definem seus objetos, estão pensando somente na reutilização e não em como suas interfaces se relacionam em contextos variados."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Quando pensamos em componentes a partir de suas interfaces, criamos um número maior de possibilidades de uso e reduzimos significativamente o número de mudanças futuras."
    },
    {
     "t": "h3",
     "html": "Características de componentes"
    },
    {
     "t": "p",
     "html": "Existem vários conceitos que podem definir os objetivos de um componente, todos com real validade, mas podemos afirmar que um componente contém as características necessárias para resolver problemas de forma natural e relacionado ao mundo real."
    },
    {
     "t": "p",
     "html": "Vamos ver algumas delas:"
    },
    {
     "t": "p",
     "html": "Ser capaz de montar uma aplicação, ligando componentes que devem atender a padröes pré-definidos e estarem agrupados por categoria, dentro do conceito de \"caixa de componentes\". Esses componentes devem se encaixar a outros (através de suas interfaces), para resolver os problemas."
    },
    {
     "t": "p",
     "html": "O uso dado aos componentes, então, pode variar, de acordo com a necessidade e experiência de cada arquiteto de sistemas."
    },
    {
     "t": "p",
     "html": "Quando você, arquiteto de sistemas, for utilizar os componentes para criar suas aplicações, é necessário identificar bem as interfaces e como estas se ligam a outros componentes."
    },
    {
     "t": "p",
     "html": "Para que isso seja possível é necessário que as interfaces estejam bem especificadas e claras."
    },
    {
     "t": "p",
     "html": "Se as interfaces dos componentes estiverem bem definidas, será possível trocar componentes sem afetar os resultados da aplicação e sem a necessidade de mudanças de códigos."
    },
    {
     "t": "p",
     "html": "Caso não estejam bem definidas, essas facilidades e funcionalidades podem ser perdidas."
    },
    {
     "t": "p",
     "html": "As características de funcionalidade de um determinado componente devem estar claras na definição das interfaces (Por exemplo, um componente que atualiza endereço através de CEP, somente poderá ser utilizado em uma aplicação que queira funcionar nos EUA se também tratar ZIP CODE, que é o equivalente ao CEP para este país)."
    },
    {
     "t": "p",
     "html": "Sobre o segundo item, como mostra a imagem para sistemas de automação, componentes eletrônicos têm as mesmas características de componentes de sistemas:"
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p6_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Exemplo de uso de componentes"
    },
    {
     "t": "p",
     "html": "Imagine que nosso sistema deve gerar um relatório em uma planilha eletrônica para que o usuário tenha como trabalhar com as informações e montar seus relatórios e gráficos personalizados."
    },
    {
     "t": "p",
     "html": "É bem razoável que não esteja no escopo do desenvolvimento do sistema a construção de um sistema de planilha eletrônica. É muito mais simples e eficaz utilizarmos o Excel ou a Planilha do OpenOffice para este fim."
    },
    {
     "t": "p",
     "html": "Para que isso ocorra, precisamos mapear as interfaces de uso dessas planilhas e que elas sejam repassadas aos desenvolvedores dos novos componentes de maneira que se liguem ao componente “Planilha Eletrônica que se deseja utilizar”."
    },
    {
     "t": "p",
     "html": "Graficamente, teríamos o seguinte:"
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p6_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "O que não é um componente? O fato de termos uma classe ou uma função escrita em uma linguagem de programação, compilada e instalada em nosso ambiente, por si só não atribui a esse código a funcionalidade de um componente de software."
    },
    {
     "t": "p",
     "html": "É necessário que tenhamos uma interface bem definida e que padrões de interação sejam suportados pelo componente. Somente neste caso ele estará apto a ser utilizado e classificado como componente."
    },
    {
     "t": "h3",
     "html": "Definição de arquitetura de sistemas e componentes"
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p7_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p7_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Arquitetura de sistema"
    },
    {
     "t": "h3",
     "html": "Arquitetura de componentes"
    },
    {
     "t": "p",
     "html": "Usaremos a seguinte definição para arquitetura<br>de sistema: é um conjunto de componentes que<br>compõem um software completo instalado na<br>corporaçäo, incluindo as funcionalidades destes<br>componentes, a sua interconexão e,<br>possivelmente, até mesmo a tecnologia<br>adequada."
    },
    {
     "t": "p",
     "html": "Já para arquitetura de componentes usaremos<br>o seguinte: é um conjunto de componentes de<br>software em nivel de aplicativo, com sua<br>situação estrutural, relacionamentos e suas<br>dependências comportamentais claramente<br>definidas e liberadas para uso."
    },
    {
     "t": "h3",
     "html": "Arquiteturas de sistemas"
    },
    {
     "t": "p",
     "html": "Podemos ter N camadas de arquiteturas distribuídas, ligando bancos de dados corporativos, pacotes de automação e sistemas em funcionamento na corporação, interagindo especificamente através dos aplicativos de processos de negócios software com as interfaces de usuário baseadas na web."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p7_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Essa é uma típica arquitetura do sistema para os tipos de sistemas que podemos explorar nesta disciplina. Compreender esta questão relacionada à arquitetura do sistema é importante porque nos diz a forma geral do sistema final e explica como usaremos várias tecnologias para montar o sistema que precisamos."
    },
    {
     "t": "h3",
     "html": "Camadas da arquitetura de sistemas"
    },
    {
     "t": "p",
     "html": "Queremos usar componentes para fins diferentes e para resolver preocupações diferentes."
    },
    {
     "t": "p",
     "html": "Nossa abordagem global é identificar as camadas diferentes nas quais os componentes podem ser utilizados."
    },
    {
     "t": "p",
     "html": "Isso é útil porque nos permite raciocinar sobre a finalidade de cada unidade de software que usaremos em nosso sistema."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p8_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Arquitetura de componentes"
    },
    {
     "t": "p",
     "html": "Componentes podem ser encontrados em qualquer uma das camadas da Arquitetura de sistemas, conforme imagem anterior. Porém, o que nos interessa aqui são os componentes presentes nas camadas de sistemas e de negócio."
    },
    {
     "t": "p",
     "html": "Como vimos, a arquitetura de componentes é um conjunto elementos de software no nível de aplicativo que contém comportamentos e dependências em suas relações estruturais."
    },
    {
     "t": "p",
     "html": "Essa é uma definição independente do nível de tecnologia em que será implantado. A arquitetura de componentes pode ser usada em uma única aplicação ou para um contexto mais amplo, como um conjunto de aplicações que servem uma área de processo de negócio em particular."
    },
    {
     "t": "p",
     "html": "Dentro desse contexto, os componentes nos permitem entender como, dependendo do nível de integração (forte, moderada ou fraca), nosso sistema vai reagir às modificações e/ou à substituição de componentes."
    }
   ]
  },
  {
   "id": "relacao-entre-especificacao-de-componentes-e-interfaces",
   "modulo": "Módulo 1 · Componentes de Sistemas",
   "titulo": "Relação entre especificação de componentes e interfaces",
   "blocos": [
    {
     "t": "p",
     "html": "A especificação componente define a assinatura do componente e, consequentemente, a forma como será construído, utilizado e testado."
    },
    {
     "t": "p",
     "html": "Essa especificação define as formas de uso e delimita sua fronteira de acesso. Já a interface define a relação com os outros componentes, informando o que esperar quando se conectar a este componente."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p9_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Níveis de modelo"
    },
    {
     "t": "p",
     "html": "Um modelo de algo apresenta uma perspectiva ou visão resumida do que é e do que aquilo permite. Deve ficar claro que sempre em um modelo algumas coisas serão enfatizadas e outras serão excluídas."
    },
    {
     "t": "h3",
     "html": "Categorias de modelos"
    },
    {
     "t": "h3",
     "html": "Modelo de implementação"
    },
    {
     "t": "p",
     "html": "Informa os detalhes de implementaçäo que devem estar presentes dentro dos códigos."
    },
    {
     "t": "h3",
     "html": "Modelo de especificação"
    },
    {
     "t": "p",
     "html": "Representa os componentes de software a serem utilizados."
    },
    {
     "t": "h3",
     "html": "Modelo conceitual"
    },
    {
     "t": "p",
     "html": "Independentemente do tipo de software ou de tecnologia, representa o problema a ser resolvido."
    },
    {
     "t": "p",
     "html": "É importante frisar também que e xistem modelos conceituais mais fortes e modelos conceituais mais fracos."
    }
   ]
  },
  {
   "id": "workflow",
   "modulo": "Módulo 2 · O processo de desenvolvimento",
   "titulo": "Workflow",
   "blocos": [
    {
     "t": "p",
     "html": "Workflow representa a metodologia de desenvolvimento de sistemas baseada na metodologia RUP."
    },
    {
     "t": "p",
     "html": "Parte-se da ideia do sistema, em seguida efetua-se a coleta de requisitos que, após validados, são encaminhados para a análise."
    },
    {
     "t": "p",
     "html": "Depois que os modelos conceituais de negócio são desenvolvidos, o processo é encaminhado para a especificação das funcionalidades e interfaces de sistemas."
    },
    {
     "t": "p",
     "html": "Ao final desse processo, as especificações são encaminhadas para codificação pela equipe de desenvolvimento, para, em seguida, serem efetuados os testes integrados e por último a implantação do novo sistema."
    },
    {
     "t": "h3",
     "html": "Metodologia"
    },
    {
     "t": "p",
     "html": "Ramo da lógica que se ocupa dos métodos, do como fazer."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p11_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "O gerenciamento de processos"
    },
    {
     "t": "p",
     "html": "Refere-se ao conjunto de conhecimentos que serão utilizados para guiar a condução do projeto de desenvolvimento de software."
    },
    {
     "t": "p",
     "html": "Esses conjuntos de processos garantem que o resultado dos projetos será um sucesso, baseado nos grupos de processos que contém ações, distribuídas em 10 áreas do conhecimento da Gestão de Projetos, segundo o PMI®:"
    },
    {
     "t": "p",
     "html": "Iniciação;"
    },
    {
     "t": "p",
     "html": "Planejamento;"
    },
    {
     "t": "p",
     "html": "Execução;"
    },
    {
     "t": "p",
     "html": "Monitoramento e Controle;"
    },
    {
     "t": "p",
     "html": "Encerramento da Gestão."
    },
    {
     "t": "p",
     "html": "Cada um dos grupos de processos se integra às áreas de conhecimento em uma sequência lógica que, quando seguida, viabiliza a execução do desenvolvimento com muito mais assertividade."
    },
    {
     "t": "h3",
     "html": "Gestão"
    },
    {
     "t": "p",
     "html": "Ato ou efeito de gerir ou administrar um processo produtivo. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p12_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Diferenças entre métodos"
    },
    {
     "t": "p",
     "html": "Em alguns métodos de desenvolvimento, prega-se que os requisitos devam ser levantados até ser alcançada sua totalidade, independentemente do tempo que isso demore, com o objetivo de reduzir mudanças futuras."
    },
    {
     "t": "p",
     "html": "Outros métodos pregam que os requisitos mínimos devam ser levantados para iniciar ondas de desenvolvimento, e, com o passar do tempo, chegam a situação ideal sem perder muito tempo com requisitos. A justificativa seria: já que os requisitos vão mudar mesmo, então não se deve perder tempo com isso."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Faremos aqui uma abordagem intermediária, onde se gasta no máximo 5% do esforço total do projeto com levantamento de requisitos e, ao mesmo tempo, garante-se que eles tenham sido bem definidos e validados. Isso somente é possível com a prototipação para validar requisitos em tempo de modelagem conceitual."
    },
    {
     "t": "p",
     "html": "Fica claro que vão existir trabalhos de gestão e trabalhos de desenvolvimento."
    },
    {
     "t": "p",
     "html": "Os dois tipos de trabalhos vão coexistir em workflows diferentes, que interagem e se integram para gerar um sistema muito mais assertivo do ponto de vista de funcionalidade e em conformidade com escopo, tempo, custo, riscos e qualidade."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p13_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Objetivos da metodologia de desenvolvimento"
    },
    {
     "t": "p",
     "html": "A metodologia de desenvolvimento tem como objetivo guiar o processo de produção de software, de forma que os componentes gerados tenham alta qualidade e sejam produzidos mais rapidamente, garantindo sua efetividade."
    },
    {
     "t": "p",
     "html": "Lembre-se que é objetivo de uma metodologia definir, de forma clara:"
    },
    {
     "t": "p",
     "html": "Quem?"
    },
    {
     "t": "p",
     "html": "O que?"
    },
    {
     "t": "p",
     "html": "Quando?"
    },
    {
     "t": "p",
     "html": "Como?"
    },
    {
     "t": "p",
     "html": "Onde?"
    },
    {
     "t": "p",
     "html": "Outro ponto importante em uma metodologia é o conjunto de padrões a serem seguidos para garantir o uso de boas práticas e que as funcionalidades sejam construídas conforme seus requisitos."
    },
    {
     "t": "h3",
     "html": "Objetivos da metodologia de gestão"
    },
    {
     "t": "p",
     "html": "A metodologia de gestão deve contemplar quantas fases forem necessárias para conseguir que todas as áreas de conhecimento sejam abordadas de forma a garantir que escopo, tempo, custos e qualidade atinjam os níveis definidos pelas corporações como sendo os ideais."
    },
    {
     "t": "p",
     "html": "As fases da metodologia devem seguir um modelo interativo e incremental. Nele, cada fase é dividida em uma ou mais iterações que visam uma entrega ao final."
    },
    {
     "t": "p",
     "html": "Veja a seguir um exemplo das fases de um processo de desenvolvimento, testes e manutenções dos software. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p14_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Cada entrega de cada fase deve garantir que o resultado esteja com o grau de maturidade necessário naquele momento do projeto."
    },
    {
     "t": "h3",
     "html": "Interação entre componentes"
    },
    {
     "t": "p",
     "html": "A interação de componentes define como cada uma das operações do sistema será alcançada, utilizando a arquitetura de componentes."
    },
    {
     "t": "p",
     "html": "Usa-se a interação entre os modelos para descobrir as operações nas interfaces de negócios. Quanto mais interações são consideradas, operações e padrões de uso comuns são conseguidos e passam a poder ser reutilizados."
    },
    {
     "t": "p",
     "html": "Dessa maneira, as escolhas e possibilidades se tornam mais claras e as operações são movidas de uma interface para outra, quando necessário."
    },
    {
     "t": "p",
     "html": "Grupos alternativos de interface para os componentes podem ser utilizados e este é o momento de pensar as integrações referenciais entre componentes para que os problemas sejam minimizados e as integridade sejam respeitadas. Assim, a interação de componentes é o momento em que todos os fatores do sistema são levantados, com uma clara compreensão das dependências entre eles, chegando-se até o nível mais detalhado de operações."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p15_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Especificação de componentes"
    },
    {
     "t": "p",
     "html": "É na fase final da especificação que ocorre o detalhamento das operações e as suas restrições."
    },
    {
     "t": "p",
     "html": "Para uma dada interface, deve-se definir os potenciais estados dos componentes e suas assinaturas e, em seguida, especificar as condições prévias e posteriores para as operações. Aqui são levantadas ainda as regras de negócios e restrições."
    },
    {
     "t": "p",
     "html": "As condições prévias e posteriores e outras restrições fazem referência aos tipos das informações de modelo de interface que, em conjunto com os tipos dos parâmetros, formam a assinatura da interface."
    },
    {
     "t": "h3",
     "html": "Saiba mais"
    },
    {
     "t": "p",
     "html": "Além desses detalhes na especificação da interface, esta etapa também apresenta a especificação de restrições, que são específicas para um componente e determinam como as definições de tipo de interfaces individuais vão corresponder a cada elemento no contexto desse componente."
    },
    {
     "t": "p",
     "html": "A arquitetura não deve ser efetivamente alterada nesta fase. Essa tarefa de especificação detalhada somente deve ser realizada quando a definição da arquitetura estiver estável e todas as operações das interfaces forem identificadas."
    },
    {
     "t": "p",
     "html": "O ato de escrever as regras detalhadas para cada operação pode ajudar você a descobrir parâmetros que estejam faltando ou informações que precisem ser complementadas, mas a ênfase está em identificar cada detalhe em uma arquitetura estável."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado",
   "modulo": "Módulo 2 · O processo de desenvolvimento",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Quais são as três características de um projeto de desenvolvimento de software?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Contínuo, Mensurável e Realizável."
      },
      {
       "letra": "B",
       "html": "Temporário, Mensurável e Realizável."
      },
      {
       "letra": "C",
       "html": "Temporário, Gera um resultado único e Elaborado Progressivamente."
      },
      {
       "letra": "D",
       "html": "Gera um resultado único, Mensurável e Realizável."
      }
     ],
     "correta": "C",
     "explicacao": "Projetos de software são temporários, visam um resultado único e evoluem de forma progressiva."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Qual das respostas abaixo melhor define o conceito de ciclo de vida de projeto de desenvolvimento de software?",
     "alternativas": [
      {
       "letra": "A",
       "html": "As partes do projeto."
      },
      {
       "letra": "B",
       "html": "Iniciação, planejamento, execução, monitoramento e controle e encerramento."
      },
      {
       "letra": "C",
       "html": "As etapas que compõe o desenvolvimento de um projeto."
      },
      {
       "letra": "D",
       "html": "As operações de um projeto."
      }
     ],
     "correta": "C",
     "explicacao": "O ciclo de vida define as etapas que estruturam o desenvolvimento do projeto."
    },
    {
     "t": "quiz",
     "titulo": "Questão 3",
     "enunciado": "O processo de decomposição para definição do escopo de um projeto de desenvolvimento de software é uma técnica utilizada para construir um(a):",
     "alternativas": [
      {
       "letra": "A",
       "html": "Diagrama de rede de precedência"
      },
      {
       "letra": "B",
       "html": "Método de diagrama de caminho crítico."
      },
      {
       "letra": "C",
       "html": "Estrutura Analítica do Projeto (EAP)."
      },
      {
       "letra": "D",
       "html": "Análise de variação."
      }
     ],
     "correta": "C",
     "explicacao": "A decomposição do escopo resulta na Estrutura Analítica do Projeto (EAP)."
    }
   ]
  },
  {
   "id": "porque-precisamos-de-uml-na-arquitetura-de-sistemas",
   "modulo": "Módulo 3 · Aplicando UML",
   "titulo": "Porque precisamos de UML na arquitetura de sistemas?",
   "blocos": [
    {
     "t": "p",
     "html": "UML foi concebida para modelagem de projeto de sistemas orientado a objetos."
    },
    {
     "t": "p",
     "html": "Esse conceito tem uma relação direta com o desenvolvimento orientado a componentes, do conceito de arquitetura de sistemas."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Mas lembre-se que o foco desta disciplina está nos aspectos externos de componentes de sistemas e não no desenvolvimento dos módulos internos, mesmo que eles também possam ser modelados utilizando UML."
    },
    {
     "t": "p",
     "html": "Neste contexto, um dos itens que usaremos em nossa disciplina é a modelagem de pacotes de interface, em que os componentes são modelados sem a preocupação com a codificação, mas, sim, com a junção dos elementos do sistema para definir sua lógica de funcionamento."
    },
    {
     "t": "p",
     "html": "Veremos a seguir que UML pode nos ajudar a definir e projetar a arquitetura do sistema, servindo como ferramenta de suporte à técnica de modelagem por componentes da arquitetura de sistemas."
    },
    {
     "t": "p",
     "html": "Não vamos aqui definir ou indicar uma ferramenta de modelagem UML específica, já que todas as ferramentas que se propõe a isso atendem aos objetivos propostos nesta disciplina. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p18_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "UML e suas generalizações"
    },
    {
     "t": "p",
     "html": "Na UML, temos um grande número de mecanismos de derivação de classes. Porém, com certeza, o mais utilizado na criação e implementação dos componentes é a generalização."
    },
    {
     "t": "p",
     "html": "Qualquer classe UML pode sofrer generalização para implementar novas funcionalidades e/ou novos componentes."
    },
    {
     "t": "p",
     "html": "Em um conceito mais amplo, sempre que você generalizar uma classe utilizando UML, pode também criar restrições específicas para essa generalização, independente da classe da qual este novo conceito foi estendido."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p19_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Como atingir conformidade em requisitos com UML?"
    },
    {
     "t": "p",
     "html": "1. Ao definirmos nossos componentes, é necessário que sejam geradas as suas especificaçōes de comportamento."
    },
    {
     "t": "p",
     "html": "2. É através desses componentes que vamos garantir que as funcionalidades levantadas estejam implementadas e em conformidade com os requisitos validados pelas partes interessadas."
    },
    {
     "t": "p",
     "html": "3. Ao definirmos o comportamento deles, estamos sendo mais precisos, em relação à integração do modelo, e completos, em relação à sua funcionalidade."
    },
    {
     "t": "p",
     "html": "4. Ao efetuarmos os testes de comportamento, durante a homologação, estamos garantindo que a aplicação esteja em conformidade com os requisitos."
    },
    {
     "t": "h3",
     "html": "Técnicas de modelagem UML"
    },
    {
     "t": "p",
     "html": "Veremos aqui como usar UML para modelar os vários artefatos necessários na modelagem de sistemas por componentes."
    },
    {
     "t": "p",
     "html": "Esses artefatos nos servirão neste contexto para modelar o negócio e o sistema, na forma dos componentes que formam a arquitetura do sistema."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p20_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Técnicas de modelagem UML"
    },
    {
     "t": "p",
     "html": "Os diagramas que vamos utilizar usam os mesmos nomes da UML, mas são aqui apresentados com uma funcionalidade específica."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Para modelarmos os conceitos de negócios, usaremos o diagrama de classes, pois ele descreve o modelo de conceito do negócio."
    },
    {
     "t": "p",
     "html": "Outro exemplo é o diagrama de especificação de interface que apresenta a especificação das interfaces. Nesse mesmo caminho temos os seguintes modelos: diagrama de modelo de negócio. diagrama de componentes e diagrama de implantação."
    },
    {
     "t": "p",
     "html": "Temos também as seguintes variações:"
    },
    {
     "t": "h3",
     "html": "Diagrama de funcionalidades de"
    },
    {
     "t": "h3",
     "html": "interface"
    },
    {
     "t": "h3",
     "html": "Diagrama de interação de componentes"
    },
    {
     "t": "p",
     "html": "É um diagrama de colaboração utilizado para interação entre componentes."
    },
    {
     "t": "p",
     "html": "Descreve o modelo de negócio, suas interfaces e as regras de funcionalidades para essas interfaces."
    },
    {
     "t": "p",
     "html": "Veremos mais detalhadamente cada um deles."
    },
    {
     "t": "h3",
     "html": "Modelo conceitual de negócio"
    },
    {
     "t": "p",
     "html": "O modelo conceitual de negócio não é um modelo de software, mas sim um modelo de informação que define o domínio do problema."
    },
    {
     "t": "p",
     "html": "Sua principal finalidade é identificar e definir as relações existentes dentro do negócio."
    },
    {
     "t": "p",
     "html": "Usaremos o diagrama de classe UML para representá-lo, mas é importante ficar claro que a ferramenta é independente do modelo, ou seja, poderemos generalizar cada classe do modelo e amarrá-las do ponto de vista de restrições. Depois, quando formos definir os pacotes, poderemos separar o negócio do sistema."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p21_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Os modelos conceituais de negócio, normalmente, definem classes conceituais e suas associações e, como previsto nesse modelo, as associações terão suas multiplicidades."
    },
    {
     "t": "p",
     "html": "O modelo pode conter atributos, caso isso seja significativo para explicar o negócio, mas seu uso não é obrigatório. A ênfase desse modelo é definir o domínio e não normalizar suas relações."
    },
    {
     "t": "h3",
     "html": "Modelo conceitual de sistemas"
    },
    {
     "t": "h3",
     "html": "Diagrama de casos de uso"
    },
    {
     "t": "p",
     "html": "O diagrama de casos de uso é modelo que define a funcionalidade do sistema a ser desenvolvido e contém os seguintes elementos:"
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p21_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Atores"
    },
    {
     "t": "p",
     "html": "Representados por um boneco e um rótulo com o nome do ator."
    },
    {
     "t": "p",
     "html": "Um ator é um usuário do sistema, que pode ser um usuário humano ou um outro sistema computacional."
    },
    {
     "t": "h3",
     "html": "Objetos"
    },
    {
     "t": "p",
     "html": "São representados por uma elipse e um rótulo com o nome do objeto."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p22_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Um objeto define uma grande função do sistema. A implicação é que uma função pode ser estruturada em outras funções e, portanto, um objeto pode ser explodido em níveis mais baixos ou detalhados."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p22_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Relacionamentos"
    },
    {
     "t": "p",
     "html": "Podem ser associações entre atores e objetos, generalização entre atores ou generalizações (extends e includes) entre os objetos."
    },
    {
     "t": "p",
     "html": "Os relacionamentos ajudam a representar o negócio dentro do diagrama de casos de uso."
    },
    {
     "t": "p",
     "html": "O primeiro tipo de relacionamento que veremos é a associação, que representa a que objeto(s) os atores se relacionam ou, ainda, como um segun ator se relaciona com os mesmos objetos do primeiro, a que está relacionado."
    },
    {
     "t": "h3",
     "html": "Relação entre objetos"
    },
    {
     "t": "p",
     "html": "Quando estamos falando da relação entre objetos, temos o include, que informa que o objeto A é parte do objeto B, caso exista entre eles uma relação do tipo include partindo de A."
    },
    {
     "t": "p",
     "html": "Outro tipo de relação entre objetos é o extends. Esse tipo de relação representa que o objeto D é uma extensão do objeto A, compartilhando suas funcionalidades e implementando algumas novas, que existem somente para ele. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p23_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Descrição de casos de uso"
    },
    {
     "t": "p",
     "html": "Descrevem, geralmente na forma textual, as funcionalidades existentes no diagrama de casos de uso, no que diz respeito a como seus atores interagem com os objetos do sistema."
    },
    {
     "t": "p",
     "html": "Descrevem também como os objetos se relacionam entre si e, por último, a funcionalidade dos objetos. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p23_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Diagrama de domínio"
    },
    {
     "t": "p",
     "html": "O diagrama de domínio é uma variação do diagrama de classes e utiliza quase a mesma notação."
    },
    {
     "t": "p",
     "html": "Representa o domínio de dados a serem tratados e armazenados pelo sistema, ou seja, os elementos DAO do sistema."
    },
    {
     "t": "p",
     "html": "Garante uma visão sistêmica entre os componentes de interface e os componentes dedados do sistema."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p24_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Especificação de interface"
    },
    {
     "t": "p",
     "html": "A especificação de interfaces de componentes é a forma de descrever como os elementos que quiserem utilizar esses componentes:"
    },
    {
     "t": "p",
     "html": "Devem acessá-lo (sua assinatura, com os parâmetros e retornos oferecidos);"
    },
    {
     "t": "p",
     "html": "Quais os atributos que ele manipula;"
    },
    {
     "t": "p",
     "html": "Quais as funções disponíveis para uso."
    },
    {
     "t": "p",
     "html": "Os componentes podem ser agrupados em pacotes, que reúnem componentes com funcionalidades e atributos complementares, dentro do conceito de família de componentes."
    },
    {
     "t": "p",
     "html": "Esses pacotes vão apresentar as informações necessárias para que possam ser utilizados no conceito de arquitetura de componentes, através de suas funcionalidades e operações."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p25_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Atividade"
    },
    {
     "t": "p",
     "html": "Os modelos conceituais utilizados na UML<br>garantem que os elementos de negócio,<br>referentes ao sistema que está sendo<br>desenvolvido, sejam completamente mapeados.<br>Garantem também que haja uma migração<br>consistente dos modelos conceituais de<br>negócio para os modelos conceituais de<br>sistemas."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-tema-01/fig-p25_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Dessa maneira, conseguimos que nossos<br>sistemas atendam a seus objetivos e sejam<br>desenvolvidos, segundo o melhor conjunto de<br>boas práticas."
    },
    {
     "t": "p",
     "html": "Você acha que podemos fazer um paralelo entre esse conceito e a construção de um equipamento, atendendo às normas da ABNT e definições do INMETRO?"
    },
    {
     "t": "h3",
     "html": "Chave de resposta"
    },
    {
     "t": "p",
     "html": "O paralelo proposto com a construção de um equipamento conforme as normas da ABNT e as diretrizes do INMETRO é pertinente e enriquecedor. Ambos os processos — o desenvolvimento de sistemas baseados em modelos e a fabricação de produtos segundo normas técnicas — compartilham o mesmo objetivo: garantir qualidade, segurança, padronização e conformidade. Assim como as normas técnicas estabelecem requisitos e critérios claros para a produção de equipamentos, os modelos conceituais estruturam o desenvolvimento de software de forma sistemática e rastreável."
    },
    {
     "t": "p",
     "html": "Essa analogia é didaticamente útil para a compreensão da importância dos modelos e padrões na engenharia, seja ela de software ou de produtos físicos. Recomenda-se aprofundar essa comparação com exemplos concretos, o que pode enriquecer ainda mais a análise crítica e demonstrar maior domínio conceitual sobre o tema."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-2",
   "modulo": "Módulo 3 · Aplicando UML",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "UML é uma linguagem de modelagem de uso geral que pode ser usada com os principais métodos de objetos e de componentes, podendo ainda ser aplicada a todos os domínios de aplicação e plataformas de implementação; Um relacionamento estendido entre casos de uso significa que o caso de uso base incorpora implicitamente, sob alguma condição, o comportamento de outro caso de uso. Um relacionamento de inclusão entre casos de uso significa que o caso de uso base incorpora explicitamente o comportamento de outro caso de uso. Relacionamentos de inclusão e extensão são representados pela mesma notação do relacionamento de dependência, com a seta apontada para o caso de uso base. A alternativa completamente CORRETA é:",
     "alternativas": [
      {
       "letra": "A",
       "html": "I – II - III"
      },
      {
       "letra": "B",
       "html": "I – III – IV"
      },
      {
       "letra": "C",
       "html": "II – III – IV"
      },
      {
       "letra": "D",
       "html": "I – III – IV"
      },
      {
       "letra": "E",
       "html": "I – II – III -IV"
      }
     ],
     "correta": "A",
     "explicacao": "As afirmações I – II e III estão alinhadas com os conceitos da UML sobre casos de uso."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Considerando as sentenças a seguir, marque a opção correta: I. Diagramas de casos de uso são compostos por atores, casos de uso e seus relacionamentos; II. Diagramas de classes são compostos por classes e seus relacionamentos; III. Diagramas de sequência são compostos por objetos e suas trocas de mensagens, ou seja, chamadas de métodos para outros objetos; Considerando as sentenças acima, marque a opção correta:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Somente as afirmativas I e III são verdadeiras."
      },
      {
       "letra": "B",
       "html": "Somente as afirmativas II e III são verdadeiras."
      },
      {
       "letra": "C",
       "html": "Somente as afirmativas I e II são verdadeiras."
      },
      {
       "letra": "D",
       "html": "As afirmativas I, II e III são verdadeiras."
      },
      {
       "letra": "E",
       "html": "Somente a alternativa I é verdadeira."
      }
     ],
     "correta": "D",
     "explicacao": "As sentenças I, II e III descrevem com precisão os respectivos diagramas da UML."
    },
    {
     "t": "quiz",
     "titulo": "Questão 3",
     "enunciado": "O diagrama UML, que apresenta um conjunto de objetos envolvidos em um cenário e a especificação das mensagens trocadas entre esses objetos ao longo de uma linha de tempo, é chamado de:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Diagrama de mensagens."
      },
      {
       "letra": "B",
       "html": "Diagrama de sequência."
      },
      {
       "letra": "C",
       "html": "Diagrama de execução em linha de tempo."
      },
      {
       "letra": "D",
       "html": "Diagrama de estado."
      },
      {
       "letra": "E",
       "html": "Nenhuma das respostas anteriores"
      }
     ],
     "correta": "B",
     "explicacao": "Esse tipo de diagrama representa a interação entre objetos ao longo do tempo."
    },
    {
     "t": "quiz",
     "titulo": "Questão 4",
     "enunciado": "Em UML, são exemplos de diagramas responsáveis por representar o aspecto estrutural de um software:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Diagrama de classes e diagrama de pacotes."
      },
      {
       "letra": "B",
       "html": "Diagrama de entidade relacionamento e diagrama de pacotes."
      },
      {
       "letra": "C",
       "html": "Diagramas de classes, diagrama de pacotes e use case."
      },
      {
       "letra": "D",
       "html": "Use case e diagrama de classes."
      },
      {
       "letra": "E",
       "html": "Nenhuma das respostas anteriores."
      }
     ],
     "correta": "A",
     "explicacao": "Esses diagramas mostram a estrutura estática do sistema em UML."
    },
    {
     "t": "quiz",
     "titulo": "Questão 5",
     "enunciado": "A atividade de análise de requisitos procura descobrir o que os stakeholders de um projeto de sistema de software querem que o sistema faça. Para ajudar na comunicação com os usuários e clientes vários diagramas da UML podem ser utilizados. Com relação à utilização dos diagramas da UML na atividade de análise de requisitos, analise se as sentenças a seguir são faltas ou verdadeiras e depois assinale a opção correta: ( ) Diagrama de classes desenhado a partir da perspectiva conceitual é uma boa maneira de construir um vocabulário rigoroso do domínio. ( ) Um diagrama de atividades é recomendo para exibir o fluxo de trabalho da organização, mostrando como o software e as atividades humanas interagem. ( ) Um diagrama de objetos é indicado para representar um conceito que tenha um ciclo de vida com vários estados e os eventos que mudam esses estados.",
     "alternativas": [
      {
       "letra": "A",
       "html": "F, V e F"
      },
      {
       "letra": "B",
       "html": "F, V e V"
      },
      {
       "letra": "C",
       "html": "V, F e F"
      },
      {
       "letra": "D",
       "html": "V, V e F"
      },
      {
       "letra": "E",
       "html": "F, F e V"
      }
     ],
     "correta": "D",
     "explicacao": "Apenas a sentença: Um diagrama de objetos é indicado para representar um conceito que tenha um ciclo de vida com vários estados e os eventos que mudam esses estados, está incorreta quanto ao uso adequado do diagrama de objetos."
    },
    {
     "t": "quiz",
     "titulo": "Questão 6",
     "enunciado": "A UML é uma famosa linguagem usada para análise e projeto orientado a objetos. O seu diagrama de sequência tem como características, EXCETO:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Geralmente é construído a partir dos Casos de Uso."
      },
      {
       "letra": "B",
       "html": "Usado para representar interações entre objetos de um cenário, realizadas através de operações ou métodos."
      },
      {
       "letra": "C",
       "html": "Dá ênfase ao fluxo de controle de uma atividade para outra."
      },
      {
       "letra": "D",
       "html": "Dá ênfase à ordenação temporal em que as mensagens são trocadas entre os objetos de um sistema."
      },
      {
       "letra": "E",
       "html": "Pode ser facilmente transformado em um Diagrama de Colaboração."
      }
     ],
     "correta": "C",
     "explicacao": "Essa característica é do diagrama de atividades, não do diagrama de sequência."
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
     "html": "Nesta seção, refletimos sobre como enfrentar a complexidade no desenvolvimento de sistemas por meio da estratégia de “dividir para conquistar”. Ao fragmentar grandes problemas em componentes menores — como objetos de negócio, dados e interfaces — torna-se possível desenvolver e integrar esses módulos de forma mais eficiente, resultando em soluções robustas e funcionais. Essa abordagem modular exige organização, e é nesse ponto que as metodologias se tornam fundamentais."
    },
    {
     "t": "p",
     "html": "Discutimos a importância das metodologias como guias estruturados que reúnem boas práticas e processos consolidados, permitindo o avanço dos projetos mesmo com equipes em formação ou com pouca experiência. Ao aplicar metodologias tanto de gestão quanto de desenvolvimento, é possível obter maior maturidade na condução dos trabalhos e assegurar entregas mais alinhadas às necessidades do negócio."
    },
    {
     "t": "p",
     "html": "Também abordamos como essas metodologias se desdobram em etapas progressivas — desde a modelagem conceitual até a implementação dos sistemas — e como cada etapa contribui para o sucesso do produto final. Nesse contexto, destacamos a Unified Modeling Language (UML) como ferramenta essencial para representar graficamente a arquitetura, o comportamento e as interações do sistema. A UML facilita a comunicação entre os envolvidos no projeto, promovendo clareza e padronização nas decisões."
    },
    {
     "t": "p",
     "html": "Em síntese, compreender e aplicar metodologias, aliadas ao uso de modelos visuais como os da UML, é essencial para desenvolver sistemas eficazes e eficientes, com maior controle, previsibilidade e qualidade em cada fase do processo."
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
     "html": "Para saber mais sobre os assuntos estudados nesta aula, sugerimos:"
    },
    {
     "t": "p",
     "html": "Acesse o site da School of Computer Science e busque pelo termo “Software Architecture”."
    },
    {
     "t": "p",
     "html": "Leia o artigo “Arquitetura de sistemas de Informação - Evolução e Análise Comparativa de Modelos”."
    },
    {
     "t": "p",
     "html": "Acesse o site DEVMEDIA e veja a “Metodologia de desenvolvimento de software”."
    },
    {
     "t": "p",
     "html": "Acesse o site oficial da UML."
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
