window.TEMAS = window.TEMAS || {};
window.TEMAS["backend-tema-06"] = {
 "disciplina": "Desenvolvimento de Back-end",
 "tema": "Tema 6 - Web Services em Java",
 "subtitulo": "Compreender a interface para integração de aplicações, Web Services e as tecnologias SOAP e REST, com demonstração do consumo e fornecimento de Web Services em Java.",
 "autor": "Prof. Alexandre de Oliveira Paixão",
 "online": "https://conteudo.ensineme.com.br/ti/04466?brand=estacio",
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
     "html": "A compreensão dos conceitos relacionados a Web Services, como SOA (arquitetura orientada a serviços), SOAP (protocolo simples de acesso a objetos) e REST (transferência representacional de estado), e a demonstração do fornecimento e consumo de Web Services SOAP e REST utilizando a linguagem de programação Java."
    },
    {
     "t": "h3",
     "html": "Preparação"
    },
    {
     "t": "p",
     "html": "Para implementar os Web Services, será necessário configurar o ambiente Java – incluindo a instalação do Java JDK e a configuração das variáveis de ambiente no sistema operacional utilizado pelo aluno."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "ul",
     "items": [
      "Descrever os conceitos de Web Services.",
      "Descrever o consumo de Web Services através do protocolo SOAP em Java.",
      "Descrever o consumo de Web Services RESTful em Java.",
      "Reconhecer o conceito de API e sua implementação com base em Web Services."
     ]
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "Antes de começarmos nosso estudo a respeito dos Web Services, é importante situá-los no contexto da arquitetura orientada a serviços (do inglês service-oriented architecture -SOA). Quando falamos de SOA, nos referimos a um padrão de arquitetura de software, baseado nos princípios da computação distribuída, em que as funcionalidades existentes devem estar disponíveis no formato de serviços. Nesse ponto, os Web Services podem ser definidos como uma interface que permite: a comunicação entre clientes e serviços; a comunicação entre máquinas; a comunicação entre softwares. Podem ser escritos em diferentes linguagens e residir em diferentes plataformas. Em outras palavras, é por meio de Web Services que podemos acessar os serviços disponibilizados em softwares construídos utilizando a arquitetura SOA. Temos, então, o SOAP e o REST, que são duas diferentes abordagens que permitem a transmissão de dados nos Web Services. Ao longo deste estudo, os Web Services, assim como as abordagens SOAP e REST, serão descritos conceitualmente. Além disso, o seu uso será demonstrado com exemplos práticos, nos quais será utilizada a linguagem de programação Java."
    }
   ]
  },
  {
   "id": "o-que-sao-os-web-services",
   "modulo": "Módulo 1 · Arquitetura de Web services",
   "titulo": "O que são os Web Services?",
   "blocos": [
    {
     "t": "h3",
     "html": "Web Services"
    },
    {
     "t": "p",
     "html": "No início da computação distribuída, com as aplicações distribuídas, a comunicação entre cliente e servidor era restrita a uma rede interna, ficando o servidor responsável por efetuar todo o processamento. Posteriormente, esse processamento passou a ser feito entre vários servidores, onde era comum a utilização de middlewares como CORBA (Common Object Request Broker Architecture), DCOM (Distributed Component Object Model) e RMI (Remote Method Invocation), sendo tais middlewares responsáveis por prover a comunicação nos sistemas distribuídos."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p3_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Infraestrutura de software localizada entre o sistema operacional e uma aplicação distribuída."
    },
    {
     "t": "callout",
     "titulo": "Saiba mais",
     "html": "Middlewares: Infraestrutura de software localizada entre o sistema operacional e uma aplicação distribuída. Mais recentemente, as aplicações cliente x servidor migraram para a internet, dando origem então aos Web Services, que surgiram como uma extensão dos conceitos de chamada remota de métodos, presentes nos middlewares já mencionados para a web. Logo, podemos dizer que os Web Services são aplicações distribuídas que se comunicam por meio de mensagens. Ou, usando outras palavras, um Web Service é uma interface que descreve uma coleção de operações acessíveis pela rede através de mensagens. Nesse sentido, temos transações e regras de negócio de uma aplicação expostas por meio de protocolos acessíveis e compreensíveis por outras aplicações, que podem ser escritas em qualquer linguagem de programação, além de residirem em qualquer sistema operacional."
    },
    {
     "t": "h3",
     "html": "Os web services e sua arquiteruta"
    },
    {
     "t": "p",
     "html": "A arquitetura dos Web Services é baseada em três componentes. Vamos conferir!"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Provedor de serviços",
       "html": "É responsável pela criação e descrição do Web Service – em um formato padrão, compreensível para quem precise utilizar o serviço ‒, assim como pela sua disponibilização a fim de que possa ser utilizado."
      },
      {
       "t": "cartao",
       "titulo": "Consumidor de serviços",
       "html": "É representado por quem utiliza um Web Service disponibilizado em um provedor de serviços."
      },
      {
       "t": "cartao",
       "titulo": "Registro dos serviços",
       "html": "É um repositório a partir do qual o provedor de serviços pode disponibilizar seus Web Services e no qual o consumidor de serviços pode utilizá-los. Em termos técnicos, o registro dos serviços contém informações, como os detalhes da empresa, os serviços por ela oferecidos e a descrição técnica dos Web Services. Vejamos a seguir a representação do funcionamento desses componentes."
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p4_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Elementos da arquitetura Web Services.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Outros elementos da arquitetura dos Web Services"
    },
    {
     "t": "p",
     "html": "Além dos elementos já apresentados, há ainda outros que compõem a arquitetura dos Web Services, como a WSDL, o SOAP, a XML e a UDDI. A seguir, conheceremos um pouco mais sobre as tecnologias WSDL (Web Services Description Language) e UDDI (Universal Description, Discovery and Integration). Já o SOAP será visto mais adiante, com o REST, em tópicos específicos."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "WSDL",
       "html": "É uma linguagem baseada em XML, cuja função é descrever, de forma automatizada, os serviços do Web Service através de um documento acessível aos clientes que desejam fazer uso do Web Service. É responsável por fornecer as informações necessárias para utilização de um Web Service, como as operações disponíveis e suas assinaturas."
      },
      {
       "t": "cartao",
       "titulo": "UDDI",
       "html": "É responsável por prover um mecanismo para a descoberta e publicação de Web Services. Nesse sentido, a UDDI contém informações categorizadas sobre as funcionalidades e serviços disponíveis no Web Service, permitindo, ainda, a associação de informações técnicas, normalmente definidas com o uso da WSDL a esses serviços."
      }
     ]
    }
   ]
  },
  {
   "id": "modelo-soap",
   "modulo": "Módulo 1 · Arquitetura de Web services",
   "titulo": "Modelo SOAP",
   "blocos": [
    {
     "t": "p",
     "html": "Neste vídeo, apresentaremos o conceito de Web Services e a sua arquitetura, assim como o uso do protocolo SOAP em sua implementação."
    },
    {
     "t": "h3",
     "html": "SOAP e REST"
    },
    {
     "t": "p",
     "html": "Conforme mencionado anteriormente, inicialmente, no contexto da computação distribuída, eram utilizadas tecnologias como RMI, DCOM e CORBA para a integração de aplicações. Nesse cenário, tais tecnologias obtiveram sucesso quando aplicadas em ambientes de rede locais e homogêneos. Posteriormente, já no ambiente heterogêneo da internet, outras soluções foram aplicadas através da construção de aplicações web escritas em linguagens como ASP, PHP e Java (JSP). Tais aplicações, em termos de integração com outras aplicações, faziam uso de XML. Embora a XML seja um formato de transmissão de dados padronizado, faltava padronização por parte das empresas em termos de desenvolvimento, utilização de protocolos, transações, segurança etc. Diante disso, o W3C desenvolveu um padrão cujo principal objetivo era prover a interoperabilidade entre aplicações. Tal padrão recebeu o nome de “Padrões WS -*” e é constituído por especificações para criação de Web Services baseados no protocolo SOAP."
    },
    {
     "t": "callout",
     "titulo": "Saiba mais",
     "html": "O padrão WS -* é composto por várias especificações, como a WS -Addressing (trata dos mecanismos de transporte para a troca de mensagens nos Web Services), a WS -Security (protocolo que trata da segurança nos Web Services), entre outros. O REST, diferentemente do SOAP, não é uma especificação e nem foi criado pelo W3C. Em linhas gerais, tratase de uma forma alternativa, uma arquitetura web, para o consumo de Web Services e que se baseia na utilização de recursos oferecidos pelo HTTP."
    },
    {
     "t": "h3",
     "html": "SOAP"
    },
    {
     "t": "p",
     "html": "Acrônimo para Simple Object Access Protocol, o SOAP é um protocolo baseado em definições XML, utilizado para a troca de informações/comunicação em ambiente distribuído. Tal protocolo encapsula as chamadas e os retornos a métodos Web Services, trabalhando, principalmente, sobre o protocolo HTTP. Com o uso de SOAP, é possível invocar aplicações remotas utilizando <em>RPC</em> ou troca de mensagens, sendo indiferente o sistema operacional, a plataforma ou a linguagem de programação das aplicações envolvidas."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "RPC",
       "html": "Remote Procedure Call – permite chamadas locais a métodos de objetos ou serviços remotos."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Comunicação em SOAP"
    },
    {
     "t": "p",
     "html": "Web Services que fazem uso do protocolo SOAP podem utilizar dois modelos distintos de comunicação. Vejamos!"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "RPC",
       "html": "Neste modelo, é possível modelar chamadas de métodos com parâmetros, assim como receber valores de retorno. Com ele, o corpo (body) da mensagem SOAP contém o nome do método a ser executado e os parâmetros. Já a mensagem de resposta contém um valor de retorno ou de falha."
      },
      {
       "t": "cartao",
       "titulo": "Document",
       "html": "Neste modelo, o body contém um fragmento XML que é enviado ao serviço requisitado, no lugar do conjunto de valores e parâmetros presente no RPC."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Formato da mensagem"
    },
    {
     "t": "p",
     "html": "Uma mensagem SOAP é composta por três elementos:"
    },
    {
     "t": "p",
     "html": "Envelope",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Elemento principal (raiz do documento) do XML, responsável por definir o conteúdo da mensagem. É um elemento obrigatório."
    },
    {
     "t": "p",
     "html": "Header",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Elemento genérico que torna possível a adição de características, de informações adicionais, à mensagem. É um elemento opcional, mas que, quando utilizado, deve ser o primeiro elemento do envelope.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Body",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Elemento caracterizado como corpo da mensagem. Contém a informação a ser transportada. Assim como o envelope, é um elemento obrigatório."
    },
    {
     "t": "p",
     "html": "A seguir, podemos ver o fragmento XML contendo os elementos definidos acima."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "p",
     "html": "Conforme visto no código, o elemento Body pode conter um elemento opcional, o Fault. Tal elemento é usado para transportar mensagens de status e/ou erros."
    },
    {
     "t": "h3",
     "html": "Exemplo de requisição e resposta utilizando SOAP"
    },
    {
     "t": "p",
     "html": "Para melhor compreensão, veremos um exemplo prático de requisição e resposta de Web Service utilizando o protocolo SOAP. Nesse exemplo, será invocado o método “GetModulosTema”. Tal método recebe como parâmetro o nome do tema, representado pela variável “TemaNome”. Como resposta, são retornados os nomes dos módulos relacionados ao tema informado. O XML contendo o envelope da requisição pode ser visto no código:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nWebservices"
    },
    {
     "t": "p",
     "html": "A seguir, é demonstrado o XML do envelope contendo a resposta do método invocado."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nSOAP e REST\nUtilização de SOAP XML em JAVA\nUtilização de REST JSON em JAVA"
    }
   ]
  },
  {
   "id": "modelo-rest",
   "modulo": "Módulo 1 · Arquitetura de Web services",
   "titulo": "Modelo REST",
   "blocos": [
    {
     "t": "p",
     "html": "Neste vídeo, abordaremos a arquitetura REST e o uso dos seus recursos na implementação dos chamados Web Services RESTFUL."
    },
    {
     "t": "h3",
     "html": "REST"
    },
    {
     "t": "p",
     "html": "Foi proposto por Roy Fielding, um dos criadores do protocolo HTTP, em 2000, com a premissa de utilizar os recursos oferecidos pelo HTTP. Trata-se de um modelo mais simples que o SOAP, além de não ser um protocolo, mas, sim, uma arquitetura web, composta pelos seguintes elementos:"
    },
    {
     "t": "ul",
     "items": [
      "Cliente do Web Service",
      "Provedor do Web Service",
      "Protocolo HTTP"
     ]
    },
    {
     "t": "p",
     "html": "Considerando os elementos acima, o consumo de um Web Service que faz uso de REST tem seu ciclo de vida iniciado com o cliente enviando uma solicitação a determinado provedor. Tal provedor, após processar a requisição, responde ao cliente. Além disso, o HTTP é o protocolo que define o formato das mensagens enviadas e recebidas, além de também ser responsável pelo transporte dessas mensagens."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "A exemplo do WSDL, presente no protocolo SOAP, em REST está disponível a WADL (Web Application Description Language), cuja função também é a de descrever serviços – nesse caso, os serviços web ou serviços REST."
    },
    {
     "t": "h3",
     "html": "Estrutura dos recursos REST"
    },
    {
     "t": "p",
     "html": "Na arquitetura REST, os serviços ou recursos disponíveis correspondem a uma URI (Uniform Resource Identifier) específica e que também é única. Se considerarmos o exemplo visto no protocolo SOAP, podemos dizer que “GetModulosTema” é um método pertencente a um recurso – que vamos chamar de “Tema”. Logo, a URI para consumo desse serviço seria:"
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "http://www.dominio.com.br/tema/GetModulosTema/{nome-do-tema} Considerando então que “Tema” é o nome do recurso, podemos imaginar outros métodos disponíveis no mesmo. Poderíamos ter, por exemplo, um método para listar todos os temas; um método para inserir um novo tema etc. Cada um desses serviços teria uma URI própria. Vamos conferir alguns exemplos! • <em>Listagem de todos os temas</em> ◦ http://www.dominio.com.br/tema • <em>Inserção de tema</em> ◦ http://www.dominio.com.br/tema/CreateTema/{nome-do-tema} Uma vez que os Web Services REST são baseados no protocolo HTTP, a estrutura dos recursos REST, como visto acima, provém justamente dos métodos e códigos de retorno HTTP. Isso, em termos práticos, significa dizer que devemos usar os diferentes métodos HTTP de acordo com as operações para manipulação de dados dos recursos que desejamos fazer."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Para recuperar dados, como no caso de queremos listar todos os temas existentes, devemos usar o método HTTP GET. A seguir, estão listados os métodos HTTP e suas funções em relação à arquitetura REST. Vamos conferir! GET Usado na recuperação ou listagem de recursos. POST Usado na inclusão de um recurso. PUT Usado na edição de um recurso. DELETE Usado na exclusão de um recurso. Como já mencionado, REST utiliza os recursos do protocolo HTTP. Logo, em relação às respostas dos serviços, temos disponíveis os códigos de retorno HTTP."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Para verificarmos se um recurso foi atualizado com sucesso, devemos verificar se o código HTTP é igual a 200. Caso algum erro tenha ocorrido, teremos então o código 400 ou 404."
    },
    {
     "t": "h3",
     "html": "Exemplo de requisição e resposta utilizando REST"
    },
    {
     "t": "p",
     "html": "O consumo de um recurso REST é feito através de uma URI. Logo, poderíamos acessar tal recurso até mesmo através de um navegador web, sendo a forma mais usual, quando falamos de integração entre aplicações, implementarmos um cliente, através de uma linguagem de programação, que acesse o recurso em questão, enviando parâmetros, quando necessário, e tratando o seu retorno. Nesse contexto, vamos usar o mesmo exemplo visto em SOAP e recuperar a listagem de módulos disponíveis para um determinado tema. Para consumir o serviço, vamos utilizar a seguinte URI:"
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "http://www.dominio.com.br/tema/GetModulosTema/Webservices Vejamos agora um possível retorno para essa requisição."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n{\n&quot;Modulos&quot;: [{\n&quot;Nome&quot;: &quot;SOAP e REST&quot;\n}, {\n&quot;Nome&quot;: &quot;Utilização de SOAP XML em JAVA&quot;\n}, {\n&quot;Nome&quot;: &quot;Utilização de REST JSON em JAVA&quot;\n}\n]\n}"
    },
    {
     "t": "p",
     "html": "Como vimos, as informações retornadas pelo Web Service consumido estão no formato <em>JSON</em>. Embora não seja o único tipo de dado disponível para o transporte de informações em REST –ou melhor, em mensagens HTTP, ele é o mais utilizado nessa arquitetura."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "JSON",
       "html": "JavaScript Object Notation é um formato compacto de padrão aberto independente, de troca de dados simples e rápida entre sistemas."
      }
     ]
    },
    {
     "t": "p",
     "html": "Como curiosidade, em requisições REST, podemos usar qualquer um destes tipos de conteúdo (Content- Type):"
    },
    {
     "t": "ul",
     "items": [
      "Application/xml",
      "Application/json",
      "Text/plain",
      "Text/xml",
      "Text/html"
     ]
    },
    {
     "t": "h3",
     "html": "SOAP UI"
    },
    {
     "t": "p",
     "html": "Neste vídeo, apresentaremos a ferramenta SOAP UI para testar um Web Service do tipo SOAP e outro do tipo REST, demonstrando as suas diferenças."
    }
   ]
  },
  {
   "id": "modulo-1-quiz",
   "modulo": "Módulo 1 · Arquitetura de Web services",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Estudamos algumas definições aplicáveis aos Web Services. Marque a opção abaixo que corresponde a uma dessas definições.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Os Web Services são serviços para integração de aplicações que, para se comunicarem, precisam ser escritos em uma mesma linguagem de programação."
      },
      {
       "letra": "B",
       "html": "Embora não seja obrigatório serem escritos em uma mesma linguagem de programação, os Web Services, como serviços que integram diferentes aplicações, para que a comunicação possa ser estabelecida, precisam estar hospedados no mesmo tipo de servidor web e sistema operacional."
      },
      {
       "letra": "C",
       "html": "Os Web Services são uma solução utilizada na integração e comunicação entre diferentes aplicações."
      },
      {
       "letra": "D",
       "html": "A integração entre aplicações é uma novidade que só se tornou possível com o advento da internet."
      },
      {
       "letra": "E",
       "html": "A partir do advento da internet, a integração através de Web Services tornou-se restrita ao ambiente da internet. Ou seja, não é mais possível integrar aplicações hospedadas em uma mesma rede interna."
      }
     ],
     "correta": "C",
     "explicacao": "Os Web Services são uma solução tecnológica para a integração de diferentes aplicações e que independe de fatores como localização das aplicações – se estão em uma mesma rede ou na internet; de linguagens utilizadas em sua escrita; sistemas operacionais ou servidores web utilizados em sua hospedagem."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "A respeito dos conceitos relacionados ao protocolo SOAP e da arquitetura REST, é correto afirmar:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Deve-se priorizar a utilização do protocolo SOAP, uma vez que se trata de uma especificação organizada e mantida pelo W3C."
      },
      {
       "letra": "B",
       "html": "Embora não seja uma especificação mantida pelo W3C, a arquitetura REST é a solução mais utilizada atualmente, tendo substituído por completo a utilização de SOAP, ficando esta última restrita aos sistemas legados."
      },
      {
       "letra": "C",
       "html": "Ao considerarmos os detalhes de implementação, SOAP e REST são iguais e, portanto, um mesmo código de integração escrito para um funcionará com o outro."
      },
      {
       "letra": "D",
       "html": "A escolha entre SOAP e REST deve considerar que nem toda linguagem de programação tem suporte a ambos, já que o SOAP é um formato fechado, restrito, enquanto REST é um formato aberto."
      },
      {
       "letra": "E",
       "html": "SOAP e REST são tecnologias que cumprem um mesmo papel, o de integrar diferentes aplicações. Em linhas gerais, ambas cumprem o mesmo objetivo e a escolha entre uma ou outra deve considerar detalhes e necessidades específicas de cada projeto."
      }
     ],
     "correta": "E",
     "explicacao": "O protocolo SOAP e a arquitetura REST são tecnologias semelhantes, no sentido de cumprirem com um mesmo objetivo, o de integrar diferentes aplicações. Entretanto, há particularidades na implementação de cada uma e a escolha entre elas deve considerar uma série de aspectos, inerentes aos projetos nos quais há necessidade de integração e troca de mensagens entre aplicações."
    }
   ]
  },
  {
   "id": "construindo-web-service-soap-em-java",
   "modulo": "Módulo 2 · Web Service SOAP em Java",
   "titulo": "Construindo Web Service SOAP em Java",
   "blocos": [
    {
     "t": "p",
     "html": "Neste vídeo, abordaremos a implementação do protocolo SOAP com a linguagem Java e sua utilização no desenvolvimento de um Web Service SOAP."
    },
    {
     "t": "h3",
     "html": "Protocolo SOAP em Java"
    },
    {
     "t": "p",
     "html": "Neste estudo, veremos como codificar um Web Service utilizando o protocolo SOAP. Também veremos como codificar um cliente para consumir o Web Service em questão. Com os fundamentos aqui demonstrados, ao final deste conteúdo, você terá o conhecimento mínimo necessário para criar Web Services simples, assim como criar aplicações para consumir Web Services de terceiros. Dito isso, observe o funcionamento do fluxo de requisição e resposta em um Web Service SOAP."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p13_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Fluxo de requisição e resposta em um Web Service SOAP.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Antes de iniciar, veja na seção &quot;Preparação&quot; se você realmente possui tudo o que precisaremos para desenvolver o Web Service. Tudo certo? Então vamos lá!"
    },
    {
     "t": "h3",
     "html": "Estrutura da aplicação"
    },
    {
     "t": "p",
     "html": "Nossa aplicação será composta por uma aplicação do tipo EJB Module cujo papel será o de provedor de serviços. Nessa aplicação, construiremos os recursos que serão disponibilizados via SOAP. Além disso, teremos outra aplicação, do tipo Web Application, cujo papel será o de cliente, ou seja, essa aplicação consumirá os recursos definidos na primeira aplicação. A árvore das aplicações pode ser vista da seguinte forma:"
    },
    {
     "t": "ul",
     "items": [
      "Provedor SOAP ◦ DisciplinasWS (Projeto Java do tipo EJB Module) ▪ DisciplinasWS_Provedor (Webservice) ▪ GetTema (Método/Recurso) ▪ GetModulosTema (Método/Recurso)",
      "Cliente SOAP ◦ DisciplinasWS_Cliente (Projeto Java do tipo Web Application) ▪ DisciplinasWS_Provedor (Webservice) ▪ Web Pages/index.jsp (Página principal) ▪ DisciplinaWSServlet (Servlet Java)"
     ]
    }
   ]
  },
  {
   "id": "criando-o-cliente-soap",
   "modulo": "Módulo 2 · Web Service SOAP em Java",
   "titulo": "Criando o cliente SOAP",
   "blocos": [
    {
     "t": "p",
     "html": "Neste vídeo, abordaremos a construção de um cliente SOAP, demonstrando também como criar o Web Service e as suas funcionalidades."
    },
    {
     "t": "h3",
     "html": "Provedor SOAP"
    },
    {
     "t": "p",
     "html": "Nossa primeira aplicação será responsável por criar/manter o Web Service e os seus métodos/recursos. A partir de agora, veremos um passo a passo para criar e disponibilizar o nosso serviço."
    },
    {
     "t": "h3",
     "html": "Criando o web service"
    },
    {
     "t": "p",
     "html": "Vejamos então o processo para a criação do Web Service."
    },
    {
     "t": "h3",
     "html": "Passo 1"
    },
    {
     "t": "p",
     "html": "Abra a IDE NetBeans, clique no menu superior em “File” e, a seguir, em “New Project”. Uma janela semelhante a esta será aberta:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p14_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Criação de um novo projeto na IDE NetBeans.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Em seguida, selecione entre as opções disponíveis, EJB Module e clique em “Next”."
    },
    {
     "t": "h3",
     "html": "Passo 2"
    },
    {
     "t": "p",
     "html": "Na janela de configuração do projeto EJB Module, preencha os seguintes campos:"
    },
    {
     "t": "ul",
     "items": [
      "Project Name: DisciplinasWS",
      "Group Id: com.[INICIAIS_DO_SEU_NOME]",
      "Package: Será preenchido automaticamente após você preencher os dois campos acima."
     ]
    },
    {
     "t": "p",
     "html": "Observe na imagem como deve ficar a configuração."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p15_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Configuração do Projeto EJB Module.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Em seguida, após inserir as informações para criação do Projeto, clique em “Next”."
    },
    {
     "t": "h3",
     "html": "Passo 3"
    },
    {
     "t": "p",
     "html": "Chegou a hora de escolher o servidor a ser usado em nossa aplicação. Ao lado do campo “Server”, clique em “Add”. Na lista apresentada, escolha a opção “GlassFish Server”. A seguir, clique em “Next”. Na tela de configuração do Servidor GlassFish, mantenha os valores padrão sugeridos pela IDE. Na opção “Choose server to download”, escolha a versão mais recente. Clique na checkbox para aceitar a licença e, a seguir, em “Next”. Após download e instalação do Servidor GlassFish, finalize a tela de configuração do projeto EJB Module."
    },
    {
     "t": "h3",
     "html": "Passo 4"
    },
    {
     "t": "p",
     "html": "Após a criação do projeto, sua janela “Projects” deverá ser exibida da seguinte forma."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p15_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Janela de projetos.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Passo 5"
    },
    {
     "t": "p",
     "html": "Agora criaremos nosso Web Service. Para isso, clique com o botão direito do mouse sobre o nome do projeto (na imagem anterior, no “DisciplinasWS -1.0.SNAPSHOT”) e, a seguir, em “New”. Dentre as opções listadas, clique em “Web Service” (cuidado para não clicar, por engano, na opção “Web Service Client”). Na tela de configuração do novo Web Service, preencha os campos:"
    },
    {
     "t": "ul",
     "items": [
      "Web Service Name: DisciplinasWS_Provedor",
      "Package: com.[INICIAIS_DO_SEU_NOME].disciplinasws"
     ]
    },
    {
     "t": "p",
     "html": "Marque ainda a opção “Implement Web Service as Stateless Session Bean”. Veja como a tela ficou:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p16_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Configuração do Web Service.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Após configurar o Web Service, clique em “Finish”."
    },
    {
     "t": "h3",
     "html": "Criando os serviços cliente SOAP"
    },
    {
     "t": "p",
     "html": "Após seguir o passo a passo, você terá uma classe Java em seu projeto chamada <em>“DisciplinasWS_Provedor”</em> (ou uma classe com o nome, diferente do sugerido, que você inseriu para nomear o Web Service). Essa é a classe responsável por armazenar os métodos que estarão disponíveis em nosso Serviço Web. Perceba que, por padrão, a IDE cria um método chamado “hello”. A qualquer momento você poderá testar o funcionamento do Web Service e de seus métodos. Vejamos!"
    },
    {
     "t": "ul",
     "items": [
      "Clique com o botão direito do mouse sobre o projeto e, a seguir, em “RUN”.",
      "A IDE, então, fará o “Deploy” do projeto. Após concluído esse processo, clique com o botão direito do mouse sobre o Web Service “DisciplinasWS_Provedor” (que estará dentro da pasta “Web Services”).",
      "A seguir, clique em “Test Web Service. Em seguida, a janela do navegador abrirá e será possível testar o funcionamento do serviço.",
      "Caso ainda não tenha modificado o método default, “hello”, criado pela IDE, você verá uma página web contendo um botão chamado “hello” e um campo “input” ao lado.",
      "Insira um texto nesse campo e clique no botão “hello”. Tal ação abrirá uma nova página na qual poderá ser visto o resultado da invocação do Web Service – método “hello”. Esse método, como podemos ver na classe que criamos, recebe uma string e a imprime entre as strings “Hello “ e “ !”."
     ]
    },
    {
     "t": "p",
     "html": "Repare ainda, na tela, que são mostrados também os envelopes contendo a requisição e a resposta SOAP. Dando seguimento à criação dos nossos métodos “GetTema” e “GetModulosTema”, vamos modificar a classe “DisciplinasWS_Provedor.java” para incluí-los, assim como para remover o método “hello”. A criação de métodos pode ser feita de duas formas: diretamente via código; ou através de um assistente de criação de códigos. Vamos usar a segunda opção, conforme o passo a passo a seguir."
    },
    {
     "t": "h3",
     "html": "Passo 1"
    },
    {
     "t": "p",
     "html": "Remova o método “hello” da classe java “DisciplinasWS_Provedor”. Em seguida, clique com o botão direito do mouse sobre a classe (na janela “Projects”) e, a seguir, clique em “Add Operation”."
    },
    {
     "t": "h3",
     "html": "Passo 2"
    },
    {
     "t": "p",
     "html": "Na tela de configuração da operação, preencha/modifique os seguintes campos com os valores:"
    },
    {
     "t": "ul",
     "items": [
      "Name: GetTema"
     ]
    },
    {
     "t": "p",
     "html": "O tipo de retorno (Return Type) deverá ser “java.lang.String”, uma vez que nosso método retornará uma lista de temas. Além disso, essa operação não receberá parâmetros, uma vez que listará todos os temas existentes, sem que seja necessário passarmos qualquer parâmetro. Ao final da execução do assistente, estará disponível em nossa classe o método criado. Repare que, até aqui, existe apenas o esqueleto do método. Mais adiante nós o incrementaremos, criando a lógica para que seja retornada uma listagem de nomes de temas."
    },
    {
     "t": "h3",
     "html": "Passo 3"
    },
    {
     "t": "p",
     "html": "Repetiremos o passo anterior para criar a operação “GetModulosTema”. Entretanto, essa operação receberá um parâmetro do tipo string, que conterá o nome do tema a partir do qual listaremos os módulos existentes. Veja como ficou a tela de criação desse método:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p17_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Criação do método GetModulosTema.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "<em>Dica</em>: Para adicionar parâmetros, clique no botão “Add”."
    },
    {
     "t": "h3",
     "html": "Passo 4"
    },
    {
     "t": "p",
     "html": "Nesse ponto, a nossa classe deverá estar desta forma:"
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "package com.aop.disciplinasws;\nimport javax.jws.WebService;\nimport javax.jws.WebMethod;\nimport javax.jws.WebParam;\nimport javax.ejb.Stateless;\n@WebService(serviceName = &quot;DisciplinasWS_Provedor&quot;)\n@Stateless()\npublic class DisciplinasWS_Provedor {\n@WebMethod(operationName = &quot;GetTema&quot;)\npublic String GetTema() {\n//TODO write your implementation code here:\nreturn null;\n}\n@WebMethod(operationName = &quot;GetModulosTema&quot;)\npublic String GetModulosTema(@WebParam(name = &quot;tema&quot;) String tema) {\n//TODO write your implementation code here:\nreturn null;\n}\n}"
    },
    {
     "t": "p",
     "html": "Vamos, então, implementar os métodos. Em casos reais, provavelmente utilizaríamos um banco de dados de onde recuperaríamos as informações – os nomes dos temas e dos módulos. Entretanto, utilizaremos aqui uma coleção Java contendo tais informações, declarada diretamente na classe Java. Substitua ou adapte o seu código para ficar desta forma:"
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "package com.aop.disciplinasws;\nimport java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.HashMap;\nimport java.util.Map;\nimport javax.jws.WebService;\nimport javax.jws.WebMethod;\nimport javax.jws.WebParam;\nimport javax.ejb.Stateless;\n@WebService(serviceName = &quot;DisciplinasWS_Provedor&quot;)\n@Stateless()\npublic class DisciplinasWS_Provedor {\n//Array contendo os nomes dos temas\nString[] tema = {&quot;Webservices&quot;, &quot;Programação Servidor com Java&quot;, &quot;JPA e JEE&quot;};\n//HashMap para armazenar os nomes dos módulos, usando como chave o nome do tema\nMap modulos = new HashMap&lt;&gt;();\n@WebMethod(operationName = &quot;GetTema&quot;)\npublic String GetTema() {\nreturn Arrays.toString(tema);\n}\n@WebMethod(operationName = &quot;GetModulosTema&quot;)\npublic String GetModulosTema(@WebParam(name = &quot;tema&quot;) String tema) {\n//Criando uma lista de Módulos para cada Tema\nArrayList modulo3 = new ArrayList();\nmodulo3.add(&quot;Webserver Tomcat&quot;);\nmodulo3.add(&quot;App Server GlassFish&quot;);\nmodulo3.add(&quot;Servlet e JSP&quot;);\nArrayList modulo4 = new ArrayList();\nmodulo4.add(&quot;Tecnologia JPA&quot;);\nmodulo4.add(&quot;Entrepise Java Beans&quot;);\nmodulo4.add(&quot;Arquitetura MVC&quot;);\nArrayList modulo5 = new ArrayList();\nmodulo5.add(&quot;Conceitos Web Services&quot;);\nmodulo5.add(&quot;Utilizando SOAP em Java&quot;);\nmodulo5.add(&quot;Utilizando REST em Java&quot;);\n//Populando o HashMap com os nomes dos módulos,\n// usando como chave o nome do tema\nmodulos.put(&quot;Programacao Servidor com Java&quot;, modulo3);\nmodulos.put(&quot;JPA e JEE&quot;, modulo4);\nmodulos.put(&quot;Webservices&quot;, modulo5);\nString modulosTema = &quot;Módulos: &quot;;\nif(modulos.containsKey(tema)){\nArrayList listModulos = modulos.get(tema);\nfor (String item: listModulos) {\nmodulosTema += &quot; - &quot; + item;\n}\nreturn modulosTema;\n}else{\nreturn &quot;Não encontrou&quot;;\n}\n}\n}"
    },
    {
     "t": "p",
     "html": "Nesse ponto, após codificar a classe Java, compile o código e teste o Web Service, seguindo os passos indicados anteriormente. Tendo confirmado que tudo está funcionando como deveria, vamos agora codificar nosso cliente SOAP."
    }
   ]
  },
  {
   "id": "criando-a-interface-web",
   "modulo": "Módulo 2 · Web Service SOAP em Java",
   "titulo": "Criando a interface Web",
   "blocos": [
    {
     "t": "h3",
     "html": "Cliente SOAP"
    },
    {
     "t": "p",
     "html": "Nosso cliente SOAP será um projeto Java do tipo Web Application. Para criá-lo, siga os passos a seguir."
    },
    {
     "t": "h3",
     "html": "Passo 1"
    },
    {
     "t": "p",
     "html": "Abra a IDE NetBeans, clique no menu superior em “File” e, a seguir, em “New Project”. Na janela de seleção aberta, escolha, na árvore “Java with Maven” o tipo “Web Application”. Depois, clique em “Next”."
    },
    {
     "t": "h3",
     "html": "Passo 2"
    },
    {
     "t": "p",
     "html": "Na janela de configuração do projeto, preencha os valores:"
    },
    {
     "t": "ul",
     "items": [
      "Project Name: DisciplinasWS_Cliente",
      "Group Id: com.[INICIAIS_DO_SEU_NOME]"
     ]
    },
    {
     "t": "p",
     "html": "Clique em “Next”."
    },
    {
     "t": "h3",
     "html": "Passo 3"
    },
    {
     "t": "p",
     "html": "Na tela de configuração do servidor, escolha o “GlassFish Server”, a exemplo do que fizemos quando criamos o provedor, mas sem a necessidade de o adicionarmos, uma vez que isso já foi feito anteriormente. Logo, basta selecionar o GlasshFish e clicar em “Finish”."
    },
    {
     "t": "h3",
     "html": "Passo 4"
    },
    {
     "t": "p",
     "html": "Após o projeto ter sido criado e estar disponível na janela “Projects” da IDE, clique com o botão direito na raiz do projeto, sobre “DisciplinasWS_Cliente”. Clique em “New” e, a seguir, em “Web Service Client”. Na tela de configuração do Web Service Client, configuraremos qual o provedor a ser utilizado em nosso projeto. Deixe marcada a opção “Project” e clique em “Browse”. Perceba que na janela que foi aberta está sendo mostrado o nosso projeto anterior, o provedor de Web Service. Clique no sinal de “+”, para expandir o projeto. A seguir, clique sobre “DisciplinasWS_Provedor”. Veja a tela nesse ponto:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p21_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seleção do provedor de serviços.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Passo 5"
    },
    {
     "t": "p",
     "html": "Clique em “Ok” após ter selecionado o provedor, na tela anterior. Na tela atual, no campo “Package”, selecione o nome dentre os disponíveis. No caso, o campo ficou assim:"
    },
    {
     "t": "ul",
     "items": [
      "Package: com.aop.disciplinasws_cliente"
     ]
    },
    {
     "t": "p",
     "html": "Clique em “Finish”. Nesse ponto, após o processamento e “build”, se você expandir, na janela “Projects” da IDE o nó “Web Service References”, verá as referências para o provedor de serviços que acabamos de linkar ao nosso projeto. A imagem a seguir mostra a árvore do projeto nesse ponto."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p22_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Referências ao Web Service.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Criação da página web para inovação dos serviços"
    },
    {
     "t": "p",
     "html": "Até aqui foi criado o projeto Java do tipo Web Application e adicionado a ele a referência ao provedor do Web Service que iremos consumir. A próxima etapa consiste em criar uma página web (JSP) a partir da qual invocaremos os métodos do Web Service. Para isso, siga os passos a seguir."
    },
    {
     "t": "h3",
     "html": "Passo 1"
    },
    {
     "t": "p",
     "html": "Na janela “Projects” da IDE, expanda o nó “Web Pages”. Nele, atualmente, há um arquivo chamado “index.html”. Exclua esse arquivo e crie um novo chamado “index.jsp”. <em>Dica</em>: Lembre-se de que é possível realizar inúmeras operações na IDE por meio do clique com o botão direito do mouse sobre o projeto ou nós dele."
    },
    {
     "t": "h3",
     "html": "Passo 2"
    },
    {
     "t": "p",
     "html": "Abra o arquivo “index.jsp”, recém-criado. Substituiremos o seu conteúdo por um novo conteúdo (aqui você pode ficar à vontade caso prefira uma abordagem diferente da que utilizaremos, que consiste em criar um formulário HTML com dois botões a partir do qual os serviços do Web Service serão invocados)."
    },
    {
     "t": "h3",
     "html": "Passo 3"
    },
    {
     "t": "p",
     "html": "Substitua o conteúdo do arquivo “index.jsp” por este:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nConsumindo Web Services SOAP\nListando os Temas Existentes:\nListando os Módulos de acordo com o Tema Informado:"
    }
   ]
  },
  {
   "id": "listando-os-modulos-de-acordo-com-o-tema-informa",
   "modulo": "Módulo 2 · Web Service SOAP em Java",
   "titulo": "Listando os Módulos de acordo com o Tema Informado:",
   "blocos": [
    {
     "t": "h2",
     "html": "Listando os Módulos de acordo com o Tema"
    },
    {
     "t": "p",
     "html": "Sobre o código acima, aqui vão algumas observações importantes:"
    },
    {
     "t": "ul",
     "items": [
      "O valor do atributo “action” dos formulários corresponde ao Servlet Java que criaremos a seguir, cuja função será coletar os dados do formulário, processar e chamar o Web Service de acordo com a ação selecionada.",
      "Foram criados dois campos “input” do tipo “hidden”. Esses campos contêm valores correspondentes às ações a serem executadas. Usaremos os valores desses campos no Servlet para selecionar qual recurso invocaremos."
     ]
    },
    {
     "t": "h3",
     "html": "Criação do servlet para processamento do formulário e inovação do Web"
    },
    {
     "t": "h3",
     "html": "Service"
    },
    {
     "t": "p",
     "html": "A partir de agora, criaremos a última parte de nosso cliente WS, o Servlet responsável por receber a requisição realizada no formulário, na página web, e invocar o respectivo serviço no provedor WS. Siga este novo passo a passo."
    },
    {
     "t": "h3",
     "html": "Passo 1"
    },
    {
     "t": "p",
     "html": "Clique com o botão direito na raiz do projeto, na janela “Projects”. A seguir, clique em “New” e em “Servlet”. Na tela de configuração, preencha os campos:"
    },
    {
     "t": "ul",
     "items": [
      "Class Name: DisciplinaWSServlet",
      "Package: com.[INICIAIS_DO_SEU_NOME].servlet"
     ]
    },
    {
     "t": "p",
     "html": "A seguir, clique em “Next”."
    },
    {
     "t": "h3",
     "html": "Passo 2"
    },
    {
     "t": "p",
     "html": "Na tela seguinte, mantenha os valores como indicados na IDE e, a seguir, clique em “Finish”. Ao final desse processo, a IDE abrirá a classe Servlet. Substitua o conteúdo da classe Servlet, criada no passo anterior, pelo conteúdo a seguir."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "package com.aop.servlet;\nimport java.io.IOException;\nimport java.io.PrintWriter;\nimport javax.servlet.ServletException;\nimport javax.servlet.annotation.WebServlet;\nimport javax.servlet.http.HttpServlet;\nimport javax.servlet.http.HttpServletRequest;\nimport javax.servlet.http.HttpServletResponse;\nimport javax.xml.ws.WebServiceRef;\n@WebServlet(name = &quot;DisciplinaWSServlet&quot;, urlPatterns = {&quot;/DisciplinaWSServlet&quot;})\npublic class DisciplinaWSServlet extends HttpServlet {\n@WebServiceRef(wsdlLocation =\n&quot;WEB-INF/wsdl/localhost_8080/DisciplinasWS_Provedor/DisciplinasWS_Provedor.wsdl&quot;)\nprivate com.aop.disciplinasws_cliente.DisciplinasWSProvedor_Service service;\nprotected void processRequest(HttpServletRequest request, HttpServletResponse\nresponse)\nthrows ServletException, IOException {\nresponse.setContentType(&quot;text/html;charset=UTF-8&quot;);\ntry (PrintWriter out = response.getWriter()) {\ntry {\n//Criando as instâncias para os métodos dos Web Service\n// a partir das referências ao provedor adicionadas ao\nprojeto\ncom.aop.disciplinasws_cliente.DisciplinasWSProvedor port =\nservice.getDisciplinasWSProvedorPort();\ncom.aop.disciplinasws_cliente.DisciplinasWSProvedor port2\n=\nservice.getDisciplinasWSProvedorPort();\n//Recupera o valor do input hidden, proveniente do\nformulário\nString serviceName = request.getParameter(&quot;service_name&quot;);\nString result = null;\nString nomeTema = null;\n//Verifica qual serviço ws deverá ser invocado\nif(serviceName.equals(&quot;listar_temas&quot;)){\n//Armazena na variavel result o retorno do\nserviço ws\nresult = port.getTema();\n}else if(serviceName.equals(&quot;listar_modulos&quot;)){\n//Adiciona à variavel nomeTema o nome do tema\ninserido no form\nnomeTema = request.getParameter(&quot;tema_nome&quot;);\n//Armazena na variavel o resultado da invocação\ndo webservice\nresult = port.getModulosTema(nomeTema);\n}\n//Imprimindo a página HTML com o resultado do consumo do\nWS\nout.println(&quot;&quot;);\nout.println(&quot;&quot;);\nout.println(&quot;&quot;);\nout.println(&quot;&quot;);\nout.println(&quot;&quot;);\nout.println(&quot;&quot;);\nif(serviceName.equals(&quot;listar_temas&quot;)){\nout.println(&quot;"
    }
   ]
  },
  {
   "id": "temas-existentes",
   "modulo": "Módulo 2 · Web Service SOAP em Java",
   "titulo": "Temas existentes",
   "blocos": [
    {
     "t": "codigo",
     "linguagem": "",
     "html": "&quot;);"
    },
    {
     "t": "p",
     "html": "Tome o cuidado de alterar os dados que configurou em seu projeto e que são diferentes dos que utilizamos. Por exemplo: O nome do “package”, em que indicamos a utilização das iniciais do seu nome. Ele serve para o nome de classes que você tenha nomeado de forma diferente das que usamos. Essa dica serve também para os outros códigos. A função principal do Servlet é instanciar o serviço WS que referenciamos, a partir da instância local (variável “service”), assim como os seus métodos (variáveis “port” e “port2”). Lembre de realizar o “build” e “deploy” do projeto a cada alteração que fizer no código: clique com o botão direito do mouse na raiz do projeto e a seguir clique em “RUN”. Além de realizar o “build” e o “deploy”, essa ação abrirá o projeto no navegador."
    },
    {
     "t": "h3",
     "html": "Construindo um Servlet Java para comunicação"
    },
    {
     "t": "p",
     "html": "Neste vídeo, abordaremos, por meio de um exemplo, a criação de um Servlet Java para realizar a comunicação entre uma página web e um provedor de serviços SOAP."
    }
   ]
  },
  {
   "id": "modulo-2-quiz",
   "modulo": "Módulo 2 · Web Service SOAP em Java",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Estudamos a criação de um provedor e um cliente de Web Services que usam o protocolo SOAP. Nesse contexto, é correto afirmar:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Nas situações em que precisamos recuperar informações de outra aplicação, devemos, obrigatoriamente, desenvolver tanto o provedor quanto o cliente referente ao Web Service."
      },
      {
       "letra": "B",
       "html": "As únicas ferramentas disponíveis para a criação de provedores e clientes web são a IDE NetBeans e os projetos do tipo “Web Application” e “EJB Module”."
      },
      {
       "letra": "C",
       "html": "Em termos de arquitetura, é indiferente a camada, no que diz respeito ao provedor e ao cliente, em que os arquivos relacionados ao fornecimento dos métodos/serviços que serão consumidos ficarão hospedados."
      },
      {
       "letra": "D",
       "html": "Na prática, a separação entre provedor e cliente serve apenas para cumprir com a especificação definida pelo W3C, em que consta que deverão sempre, em qualquer projeto, estar presentes o provedor, o registro e o cliente de serviços."
      },
      {
       "letra": "E",
       "html": "A criação do provedor e do cliente Web Services é restrita ao tipo de projeto ou necessidade específica que temos em nossa aplicação. Em outras palavras, se a necessidade em questão consiste em apenas consumir informações de outra aplicação, precisamos desenvolver apenas o cliente Web Service, uma vez que o provedor estará do lado da aplicação que consultaremos."
      }
     ],
     "correta": "E",
     "explicacao": "Os exemplos demonstrados, incluindo os tipos de projetos Java utilizados, tiveram papel de demonstrar a lógica relacionada à criação de um provedor e de um cliente para o consumo de Web Services SOAP. Logo, há outras formas de realizar tal implementação, devendo, então, ser consideradas as teorias aplicadas ao longo dos exemplos."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Considerando a arquitetura utilizada na implementação do Provedor SOAP, escolha a alternativa correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Os dados de uma aplicação SOAP devem sempre ser armazenados no formato de coleções Java. Isso torna a aplicação mais leve e mais rápida."
      },
      {
       "letra": "B",
       "html": "Os métodos disponíveis em um provedor de Web Services SOAP são altamente customizáveis, desde a quantidade e o tipo de parâmetros que recebem até aos dados que retornam. Logo, é possível, por meio deles, implementar diferentes regras de negócio e devolver de dados simples a dados complexos."
      },
      {
       "letra": "C",
       "html": "Os testes dos serviços disponibilizados no provedor são restritos ao ambiente do próprio provedor, podendo ser realizados apenas por meio das funcionalidades da IDE utilizada em seu desenvolvimento."
      },
      {
       "letra": "D",
       "html": "Os métodos de um provedor de Web Service SOAP não podem receber parâmetro."
      },
      {
       "letra": "E",
       "html": "Não é possível realizar a evolução de um Pprovedor SOAP após a sua primeira implementação. Logo, se precisarmos de novas funcionalidades, devemos criar um novo provedor."
      }
     ],
     "correta": "B",
     "explicacao": "Por se tratar de serviços ou métodos implementados em uma linguagem de programação – em nosso caso utilizamos Java –, as restrições relacionadas a esses recursos são as mesmas da linguagem de programação, quando existirem. Logo, é possível implementar regras complexas, em diferentes tipos de negócio e que recebam e devolvam diferentes tipos de dados."
    }
   ]
  },
  {
   "id": "definindo-a-persistencia-dos-dados",
   "modulo": "Módulo 3 · Implementação de uma API REST com Java",
   "titulo": "Definindo a persistência dos dados",
   "blocos": [
    {
     "t": "h2",
     "html": "De fi nindo a persistência dos dados"
    },
    {
     "t": "h3",
     "html": "Estrutura da aplicação"
    },
    {
     "t": "p",
     "html": "Neste estudo, configuraremos dois novos projetos Java: Um provedor de Web Service REST e um cliente para consumir seus serviços. As arquiteturas dos projetos podem ser vistas da seguinte forma. <em>Provedor REST:</em>"
    },
    {
     "t": "ul",
     "items": [
      "DisciplinasWS_REST (Projeto Java do tipo Web Application)",
      "Servidor: GlassFish"
     ]
    },
    {
     "t": "p",
     "html": "<em>Cliente REST:</em>"
    },
    {
     "t": "ul",
     "items": [
      "DisciplinasWS_REST_Cliente (Projeto Java do tipo Web Application)",
      "Servidor: GlassFish"
     ]
    },
    {
     "t": "p",
     "html": "<em>Banco de dados Java DB:</em>"
    },
    {
     "t": "ul",
     "items": [
      "Disciplina (banco de dados do tipo Java DB) ◦ tema (tabela de dados –Java DB) ◦ modulo (tabela de dados –Java DB)"
     ]
    },
    {
     "t": "h3",
     "html": "Estrutura do banco de dados"
    },
    {
     "t": "p",
     "html": "Neste vídeo, abordaremos o processo de criação da estrutura de um banco de dados, passando pela definição de suas tabelas e a inserção de valores no banco de dados propriamente dito."
    },
    {
     "t": "p",
     "html": "Os detalhes/passos para criação de um banco de dados do tipo Java DB não serão abordados aqui – a criação é bem simples. Acesse a janela “Services” na IDE, ao lado da janela “Projects”, e expanda o nó “Databases”. A seguir, basta criar o database e as tabelas. Na sequência, podemos ver a estrutura das duas tabelas que utilizaremos em nosso projeto:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p29_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Estrutura da tabela “tema”.",
     "destaque": true
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p29_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Estrutura da tabela “módulo”.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Após criar a estrutura do database, insira alguns valores nas tabelas. O código a seguir contém uma sugestão de valores, com base nos dados usados anteriormente."
    },
    {
     "t": "codigo",
     "linguagem": "sql",
     "html": "INSERT INTO TEMA(TEMA_ID, TEMA_NOME) VALUES(1, &#x27;Programacao Servidor com Java&#x27;);\nINSERT INTO TEMA(TEMA_ID, TEMA_NOME) VALUES(2, &#x27;JPA e JEE&#x27;);\nINSERT INTO TEMA(TEMA_ID, TEMA_NOME) VALUES(3, &#x27;Webservices&#x27;);\nINSERT INTO MODULO(MODULO_ID, MODULO_NOME, TEMA_ID) VALUES(1, &#x27;Webserver Tomcat&#x27;, 1);\nINSERT INTO MODULO(MODULO_ID, MODULO_NOME, TEMA_ID) VALUES(2, &#x27;App Server GlassFish&#x27;, 1);\nINSERT INTO MODULO(MODULO_ID, MODULO_NOME, TEMA_ID) VALUES(3, &#x27;Servlet e JSP&#x27;, 1);\nINSERT INTO MODULO(MODULO_ID, MODULO_NOME, TEMA_ID) VALUES(4, &#x27;Tecnologia JPA&#x27;, 2);\nINSERT INTO MODULO(MODULO_ID, MODULO_NOME, TEMA_ID) VALUES(5, &#x27;Entrepise Java Beans&#x27;, 2);\nINSERT INTO MODULO(MODULO_ID, MODULO_NOME, TEMA_ID) VALUES(6, &#x27;Arquitetura MVC&#x27;, 2);\nINSERT INTO MODULO(MODULO_ID, MODULO_NOME, TEMA_ID) VALUES(7, &#x27;Conceitos Web Services&#x27;,\n3);\nINSERT INTO MODULO(MODULO_ID, MODULO_NOME, TEMA_ID) VALUES(8, &#x27;Utilizando SOAP em Java&#x27;,\n3);\nINSERT INTO MODULO(MODULO_ID, MODULO_NOME, TEMA_ID) VALUES(9, &#x27;Utilizando REST em Java&#x27;,\n3);"
    }
   ]
  },
  {
   "id": "criando-um-web-service-restful-em-java",
   "modulo": "Módulo 3 · Implementação de uma API REST com Java",
   "titulo": "Criando um Web Service RESTful em Java",
   "blocos": [
    {
     "t": "h3",
     "html": "Criando um provedor RESTful"
    },
    {
     "t": "p",
     "html": "Neste vídeo, demonstraremos como criar um provedor do tipo RESTful, além de abordarmos a relação entre provedor RESTful e cliente REST."
    },
    {
     "t": "h3",
     "html": "Provedor REST"
    },
    {
     "t": "p",
     "html": "A primeira aplicação que criaremos será o provedor REST. Tal aplicação será uma aplicação do tipo “Web Application”. Seguindo o passo a passo para criação de aplicações, visto anteriormente, crie uma nova aplicação e dê o nome de “DisciplinasWS_REST”."
    },
    {
     "t": "h3",
     "html": "Criação do web service"
    },
    {
     "t": "p",
     "html": "Para criar o Web Service, clique com o botão direito sobre a raiz do projeto, a seguir clique em “New &gt; RESTful Web Services from Database”. Na janela de configuração, selecione, no campo “Database Connection”, a conexão referente ao database criada anteriormente (disciplina). Após selecionar a conexão, serão exibidas, abaixo, as tabelas do database. Selecione ambas e clique em “Add”. A seguir, clique em “Next”. Na janela seguinte, configuraremos as Classes de Entidade. No campo “package” adicione, ao final do valor existente, o valor “.entities”. Veja como ficou a tela:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p30_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Configuração das classes de entidade.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Clique em “Next”. Em seguida, clique em “Finish”. Nesse ponto, temos nosso provedor WS pronto para ser consumido."
    },
    {
     "t": "h3",
     "html": "Cliente REST"
    },
    {
     "t": "p",
     "html": "O nosso cliente também será uma aplicação do tipo Web Application. Dê a ela o nome de “DisciplinasWS_REST_Cliente”. Após a criação do cliente, chegou a hora de linkarmos o cliente ao provedor. Para isso, expanda os nós do projeto Provedor (DisciplinasWS_REST), clique com o botão direito do mouse sobre o nó “RESTful Web Services” e, em seguida, na opção “Test RESTful Web Services”. Na janela seguinte, marque a opção “Web Test Client in Project” e, a seguir, em “Browse”. Na lista de projetos, clique em nosso Cliente –DisciplinasWS_REST_Cliente e em “Ok”. A seguir, clique em “Ok” novamente. Após os passos acima, o projeto será atualizado. Antes de continuarmos, compile e faça o deploy tanto do provedor quanto do cliente. Para isso: botão direito do mouse na raiz do projeto, execute o “Run”."
    },
    {
     "t": "h3",
     "html": "Testando o Web Service REST"
    },
    {
     "t": "p",
     "html": "Para testar os Web Services a partir do cliente, digite no navegador:"
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "http://localhost:8080/DisciplinasWS_REST_Cliente/test-services.html O arquivo “test-services.html” foi criado dentro da pasta “Web Pages”, do projeto cliente, ao longo do processo de amarração entre as aplicações, realizado na etapa anterior. Veja que além dele foi criado também o arquivo “test-services.js”. Na página aberta, veja que, à esquerda, estão as entidades criadas. Expandindo o nó de cada uma, é possível ver alguns métodos criados por default. No tema, clique sobre a opção {id}. Agora, do lado direito, no input com o título ‘id’, digite 1 e clique em “Test”. Na janela abaixo, clique na aba “Raw View” e veja o retorno do método: Os dados relativos ao tema com id igual a 1 no formato JSON. A imagem a seguir mostra a página “test-services.html” e o resultado da chamada ao método {id}:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p31_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Página de testes do Web Service.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Caso você tenha problemas em testar o Web Service, como erros informando não ter sido possível encontrar uma das tabelas de nosso projeto, configure, no GlassFish, um pool de conexões (JDBC Connection Pools) e um recurso JDBC (JDBC Resources). A seguir, modifique o arquivo “persistence.xml”, na aplicação Provedor (DisciplinasWS_REST), pasta “Other Sources/src/main/resources/META -INF/” e adicione a linha “NOME -DO - JDBC -RESOURCE -CRIADO”, dentro do nó “"
    },
    {
     "t": "h3",
     "html": "Incluindo um novo recurso"
    },
    {
     "t": "p",
     "html": "Para finalizar nosso projeto, vamos adicionar um novo recurso no provedor: um método para recuperar os módulos de acordo com o tema. Para isso, na aplicação Provedor (DisciplinasWS_REST), abra a classe “ModuloFacadeREST.java” (dentro da pasta “Source Packages”). Insira o método a seguir nessa classe:"
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "/*\n* Metodo para recuperar as informações do módulo conforme o tema_id informado\n*/\n@GET\n@Path(&quot;/tema/{tema_id}&quot;) //Define a URI do recurso\n@Produces({MediaType.APPLICATION_XML, MediaType.APPLICATION_JSON})\npublic List findByTemaId(@PathParam(&quot;tema_id&quot;) Integer tema_id) {\n//Cria uma query selecionando os dados do modulo de acordo com o tema_id informado\nreturn em.createQuery(\n&quot;SELECT m.moduloId, m.moduloNome, m.temaId FROM Modulo m WHERE m.temaId\n= :temaId&quot;)\n.setParameter(&quot;temaId&quot;, tema_id)\n.getResultList();\n}"
    },
    {
     "t": "p",
     "html": "Algumas observações sobre o código acima:"
    },
    {
     "t": "ul",
     "items": [
      "@GET: Define o método HTTP através do qual o recurso estará disponível (aproveite que está com essa classe aberta e veja os demais métodos nela existentes).",
      "@Path: Define a URI do recurso.",
      "@Produces: Define os formatos de retorno de dados. Nesse caso, XML ou JSON."
     ]
    },
    {
     "t": "p",
     "html": "Após compilar e fazer o deploy do projeto, atualize a página de testes do Web Service."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "http://localhost:8080/DisciplinasWS_REST_Cliente/test-services.html Perceba que o recurso que criamos agora está disponível sob a árvore de recursos referentes ao Módulo. Expanda a árvore e clique no recurso “tema/{tema_id}. Insira 1 no campo “tema_id” e clique em “Test”. Veja na aba “Raw View” os dados referentes ao Módulo com tema_id igual a 1, em formato JSON. Nesse ponto, chegamos ao final da implantação do provedor e do cliente para fornecer e consumir Web Services no formato REST. Para encerrar, seguem algumas últimas observações: • Embora tenhamos usado alguns recursos facilitadores da IDE na criação de nossos projetos, os códigos gerados são totalmente funcionais e facilmente adaptáveis. • Abra as páginas web e as classes Java geradas ao longo de nossos projetos e analise os códigos. Procure entender os códigos de acordo com as regras que definimos ao longo das explanações. Para aprimorar nossa aplicação, fica como atividade futura a construção de um formulário ou página web, no cliente REST, para consumir e utilizar os dados provenientes do provedor REST."
    },
    {
     "t": "h3",
     "html": "Criação de uma página para consumo de um web service RESTful"
    },
    {
     "t": "p",
     "html": "Neste vídeo, abordaremos novamente o conceito de Web Service RESTful. Dessa vez, apresentaremos o processo de criação de uma página web que utiliza um Web Service RESTful em Java."
    }
   ]
  },
  {
   "id": "empregando-web-services-no-mundo-real",
   "modulo": "Módulo 3 · Implementação de uma API REST com Java",
   "titulo": "Empregando Web Services no mundo real",
   "blocos": [
    {
     "t": "p",
     "html": "As aplicações para fornecimento e consumo de Web Services, tanto SOAP quanto REST, que criamos ao longo deste conteúdo, são aplicações compostas por códigos funcionais, que utilizam diversos recursos da linguagem Java e que podem ser facilmente adaptados para utilização em projetos, tanto voltados para fins de estudo quanto para fins profissionais, em aplicações reais. Com base nessa premissa, discutiremos, a partir de agora, em que situações, no dia a dia, podemos fazer uso de Web Services. Nesse sentido, veremos alguns casos de uso mais simples – e que você poderá utilizar caso esteja iniciando na área de desenvolvimento – e outros mais avançados – para você que já tem alguma experiência no desenvolvimento de aplicações. Para começar, recapitulemos alguns conceitos já vistos. A seguir, discutiremos os casos de uso em si."
    },
    {
     "t": "h3",
     "html": "Recapitulando conceitos"
    },
    {
     "t": "h3",
     "html": "Web services"
    },
    {
     "t": "p",
     "html": "Um Web Service é um aplicativo projetado para suportar interoperabilidade entre máquinas através de uma rede (W3C, 2004). Logo, os Web Services são agentes de software cuja função é trocar mensagens, possuindo, para tal, um conjunto de funcionalidades definidas. Partindo dessa definição, podemos ver que as aplicações que criamos atendem às funcionalidades nelas mencionadas, ou seja, trata-se de aplicações, agentes de software, com a função de disponibilizar serviços –os Provedores SOAP e REST –e consumir serviços – os Clientes SOAP e REST."
    },
    {
     "t": "h3",
     "html": "Software"
    },
    {
     "t": "p",
     "html": "Quando falamos de aplicações, estamos falando de softwares. Eles podem ser categorizados em alguns tipos, como:"
    },
    {
     "t": "ul",
     "items": [
      "Software de sistema",
      "Software de aplicação",
      "Software científico e de engenharia",
      "Software embutido",
      "Software para linhas de produtos",
      "Software para web",
      "Software de inteligência artificial"
     ]
    },
    {
     "t": "p",
     "html": "Dentre essas categorias, cabe ressaltar a definição para o Software de Aplicação. Segundo Pressman (2106), são programas desenvolvidos para execução em um negócio específico ou em uma empresa específica. Essa definição cabe bem dentro das aplicações que desenvolvemos, uma vez que abordamos um tema específico, voltado para a área acadêmica, na qual manuseamos algumas classes como “Tema” e “Módulos” naturais do negócio em questão."
    },
    {
     "t": "h3",
     "html": "API"
    },
    {
     "t": "p",
     "html": "Uma Interface de Programação de Aplicação (API, acrônimo para Application Programming Interface), segundo Jacobson (2012), é uma maneira de duas aplicações de computador se comunicarem, uma com a outra, em uma rede (predominantemente a internet), usando uma linguagem comum, entendida por ambas. As APIs seguem uma especificação e isso implica alguns fatores. Vamos conferir!"
    },
    {
     "t": "ul",
     "items": [
      "O provedor da API descreve exatamente qual funcionalidade a API oferecerá.",
      "O provedor da API descreve quando e como a funcionalidade estará disponível.",
      "O provedor da API pode estabelecer restrições técnicas, legais ou comerciais, como limites de utilização, entre outras.",
      "Há um contrato estabelecido entre o provedor da API e quem dela faz uso, ficando o último comprometido a seguir as regras de uso estabelecidas pelo provedor."
     ]
    },
    {
     "t": "h3",
     "html": "Unindo conceitos"
    },
    {
     "t": "p",
     "html": "Os três conceitos apresentados acima são de suma importância para abordarmos o uso de Web Services no mundo real, uma vez que se trata de conceitos intrinsecamente relacionados, como podemos perceber nas suas respectivas definições. Logo, é comum, no dia a dia, confundirmos os conceitos de Web Services e APIs, por exemplo. Frente a isso, cabe destacar algumas de suas diferenças. Vamos lá!"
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
       "titulo": "Diferença 1",
       "html": "Todos os Web Services são APIs, mas nem todas APIs são Web Services. 2"
      },
      {
       "t": "cartao",
       "titulo": "Diferença 2",
       "html": "Uma API pode usar outras formas de comunicação, além das utilizadas pelos Web Services (SOAP, REST e XML -RPC). 3"
      },
      {
       "t": "cartao",
       "titulo": "Diferença 3",
       "html": "Uma API, diferentemente do Web Service, não precisa de uma rede para funcionar."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Utilizando Web Services no mundo real"
    },
    {
     "t": "p",
     "html": "Tomando como base as aplicações que criamos anteriormente, podemos pensar em algumas formas de como utilizá-las no mundo real. Por exemplo: poderíamos ter um website que exibisse informações sobre os cursos oferecidos por uma instituição de ensino. Nesse site, dentre as funcionalidades disponíveis, poderia haver uma para listar todos os cursos e respectivas disciplinas, assim como o conteúdo de cada uma delas."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Poderíamos consumir o Web Service desenvolvido (em SOAP ou REST) tanto a partir do “server side” –carregando as informações no carregamento da página – quanto a partir do “client side” – a partir de formulários de pesquisa e filtro de resultados carregando informações através de AJAX. Considerando o exemplo acima, você poderia questionar o porquê de utilizarmos Web Services para exibir o conteúdo em questão, uma vez que poderíamos utilizar outras técnicas, como consultas diretas ao banco de dados ou até mesmo páginas estáticas, sem o uso de Web Services."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p35_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Consumo de Web Services utilizando linguagens Server Side.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Nesse caso, a justificativa para a utilização de Web Services está em podermos disponibilizar o conteúdo em questão para outras aplicações além do website. Através deles poderíamos alimentar um aplicativo mobile, assim como fornecer informações para um sistema de terceiros – um portal que reúna informações dos cursos de diversas instituições de ensino, por exemplo. Logo, a escolha por uma arquitetura baseada em Web Services deve levar esses fatores em conta."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Imaginando agora outra situação real e um pouco mais avançada, na qual se aplique a utilização de Web Services, temos a Arquitetura de Microsserviços, uma abordagem de desenvolvimento de softwares que prega a decomposição de aplicações em uma gama de serviços – serviços esses disponibilizados através de uma interface de APIs. Em comparação com a abordagem tradicional de desenvolvimento de aplicações, normalmente monolíticas, ou seja, todos os módulos e funcionalidades fazem parte de um bloco único, a abordagem baseada em microsserviços prega que as aplicações sejam desmembradas em componentes mínimos e independentes que, embora separados, trabalhem juntos para realizarem as mesmas tarefas. Entre as vantagens da abordagem baseada em microsserviços, temos:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Compartilhamento",
       "html": "Capacidade de compartilhamento de processos e funções semelhantes entre várias aplicações."
      },
      {
       "t": "cartao",
       "titulo": "Escalabilidade",
       "html": "Maior flexibilidade para acréscimo de novas funcionalidades."
      },
      {
       "t": "cartao",
       "titulo": "Disponibilidade",
       "html": "Com a aplicação não sendo formada por um único bloco, diminui-se o risco de sua indisponibilidade total."
      }
     ]
    },
    {
     "t": "p",
     "html": "Além das vantagens, agora com foco no processo de desenvolvimento, há outras vantagens, como:"
    },
    {
     "t": "ul",
     "items": [
      "Mais facilidade na criação de testes unitários.",
      "Maior frequência de deploy e facilidade para implementação da entrega contínua.",
      "Otimização no monitoramento e identificação de erros."
     ]
    },
    {
     "t": "h3",
     "html": "Exemplos de APIs comumente utilizadas"
    },
    {
     "t": "p",
     "html": "Vamos conferir agora alguns exemplos de APIs comumente utilizadas nas mais diversas aplicações no dia a dia."
    },
    {
     "t": "p",
     "html": "APIs de pagamento",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Serviços que fornecem diversos meios de pagamento e contemplam toda a segurança relacionada a esse processo, além de também oferecerem serviços extras como identificação de fraudes, entre outros."
    },
    {
     "t": "p",
     "html": "APIs de rede sociais",
     "destaque": true
    },
    {
     "t": "p",
     "html": "A maioria das redes sociais fornecem APIs públicas que permitem tanto o consumo de suas informações como a realização de outras ações: Login utilizando as credenciais da rede social; realizar publicações e compartilhamentos; etc.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "APIs de localização",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Um bom exemplo dessas APIs é o Google Maps.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Outros exemplos de APIs",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Consulta de CEP; consulta de previsão de tempo; conversão de moedas; serviços de câmbio; serviços de plataformas de e-commerce; chatbots."
    }
   ]
  },
  {
   "id": "modulo-3-quiz",
   "modulo": "Módulo 3 · Implementação de uma API REST com Java",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Sobre a arquitetura do provedor e cliente REST estudada, selecione a alternativa correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "A arquitetura estudada é uma, entre muitas, possíveis de serem aplicadas para a criação de provedores e clientes de Web Services REST."
      },
      {
       "letra": "B",
       "html": "A especificação REST determina que a arquitetura do Provedor REST utilize, obrigatoriamente, dados provenientes de um banco Java DB."
      },
      {
       "letra": "C",
       "html": "O consumo de serviços REST, em Java, é restrito a aplicações do tipo web."
      },
      {
       "letra": "D",
       "html": "O servidor GlassFish é o servidor indicado pela especificação REST para armazenar tanto o provedor quanto o cliente REST."
      },
      {
       "letra": "E",
       "html": "Como REST é uma arquitetura simples, que preza pela leveza, não é possível consumir dados complexos, dados que estejam, por exemplo, armazenados em mais de duas tabelas de bancos de dados."
      }
     ],
     "correta": "A",
     "explicacao": "Não existe uma arquitetura padrão, em termos de linguagem de programação e seus recursos específicos, definida pela especificação REST para o fornecimento e consumo de Web Services REST."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Estudamos a sintaxe, a anatomia de serviços escritos e consumidor na arquitetura REST. Nesse contexto, aponte a afirmativa correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Por ser uma arquitetura mais simples, quando comparada, por exemplo, ao SOAP, é possível, ao utilizarmos REST, definirmos novos métodos no lado cliente, mesmo que não existam no provedor."
      },
      {
       "letra": "B",
       "html": "Os serviços disponíveis em uma arquitetura REST são caracterizados por possuírem uma única URI de acesso comum."
      },
      {
       "letra": "C",
       "html": "Um recurso, ou método, consumível na arquitetura REST, é identificado pela sua URI, ou seja, pelo endereço do recurso, onde informamos o nome do método e os seus parâmetros, quando necessários."
      },
      {
       "letra": "D",
       "html": "A única limitação existente na arquitetura REST é a que obriga que todos os métodos disponíveis utilizem o mesmo protocolo HTTP."
      },
      {
       "letra": "E",
       "html": "A arquitetura REST permite que novos protocolos de transmissão, diferentes dos fornecidos pelo protocolo HTTP, sejam criados no provedor e utilizados pelo cliente na transmissão dos dados das aplicações."
      }
     ],
     "correta": "C",
     "explicacao": "Um serviço REST pode conter inúmeros métodos, cada um com sua própria URI. Além disso, é possível utilizar diferentes métodos HTTP nos diferentes métodos existentes."
    }
   ]
  },
  {
   "id": "diferenciando-bibliotecas-apis-e-frameworks",
   "modulo": "Módulo 4 · Consumo Web Services por meio da arquitetura REST com JAVA",
   "titulo": "Diferenciando bibliotecas, APIs e frameworks",
   "blocos": [
    {
     "t": "p",
     "html": "Neste vídeo, apresentaremos os conceitos de bibliotecas, APIs e frameworks, abordando as similaridades e diferenças entre eles."
    },
    {
     "t": "h3",
     "html": "Bibliotecas, APIs e frameworks"
    },
    {
     "t": "p",
     "html": "Em sistemas computacionais, temos um grande conjunto de estruturas de dados, funções e procedimentos, que podem ser organizados em módulos, disponibilizando operações para algum domínio de utilização específico. Esses módulos, denominados <em>bibliotecas</em>, constituem o ferramental de reuso mais comum no mundo da programação."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Existem muitas bibliotecas no mercado, para as mais diversas plataformas, como a JQuery, amplamente utilizada na construção de front-end para Web; a Retrofit, que facilita a construção de clientes Java ou Kotlin para Web Services; e a Panda, usada para análise de dados no ambiente do Python e entre outras. Os <em>frameworks</em>, por sua vez, definem soluções completas, customizáveis para determinados domínios de utilização. Ao contrário das bibliotecas, que apenas disponibilizam os recursos de forma passiva, os frameworks controlam a maioria das operações necessárias, permitindo que o programador se preocupe apenas com os aspectos específicos do negócio. Por exemplo, com a utilização do angular,"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p39_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "temos a construção de front-end do tipo SPA (single page application) em Type Script, com ótimos recursos de vinculação de dados, enquanto o Spring Web permite criar Web Services baseados em classes Java comuns, configuradas por meio de anotações. A <em>API (application program interface)</em> pode ser definida como a exposição de um conjunto de funcionalidades de determinado sistema para ferramentas externas. Um bom exemplo é a API de um sistema operacional, que viabiliza a programação com múltiplas threads em programas criados na linguagem C, bem como a automatização do uso de Word e Excel, ambos produtos da Microsoft, com base em Java Script. Atualmente, os Web Services constituem um dos melhores exemplos de API, pois permitem a definição de conjuntos de serviços, com base em formatos de texto interoperáveis, enquanto sustentam complexos sistemas, ocultos do ambiente exterior. Logo, podem ser considerados como interfaces para programação de aplicativos, já que as chamadas disponibilizadas ativarão diversos processos internos para a conclusão das operações relacionadas."
    }
   ]
  },
  {
   "id": "aumentando-a-produtividade",
   "modulo": "Módulo 4 · Consumo Web Services por meio da arquitetura REST com JAVA",
   "titulo": "Aumentando a produtividade",
   "blocos": [
    {
     "t": "h3",
     "html": "Injeção de dependências e inversão de controle"
    },
    {
     "t": "p",
     "html": "Na definição de um framework, <em>injeção de dependências e inversão de controle</em> são recursos que permitem grande aumento da produtividade na construção de sistemas. Ambos fornecem um meio simples para configurar o relacionamento das classes com o framework e delegar atividades para execução no núcleo comum do ambiente. Quando trabalhamos com bibliotecas, nós as importamos e efetuamos as chamadas para as funções necessárias no fluxo de execução do programa. Porém, quando usamos um framework, temos um container que se responsabiliza pela execução de boa parte do processo, o que é definido como inversão de controle."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Uma das vantagens do uso de um framework é o baixo acoplamento, uma vez que o container pode ser substituído facilmente, sem causar impacto no código do sistema, além de permitir que o programador se preocupe exclusivamente com a lógica do negócio. Outra funcionalidade oferecida pelos frameworks é a inclusão de recursos do container, como serviços e conexões com bancos de dados, nos objetos do sistema, com base em metodologias simples, o que é conhecido como <em>injeção de dependência</em>. Podemos citar como exemplos a injeção de serviços nas classes Type Script do Angular, a partir dos parâmetros do construtor, ou o uso de objetos do tipo Model, nos controladores Web do Spring, para a captura automática dos dados de um formulário a partir de uma chamada HTTP. Agora vamos construir uma API no estilo REST, com base no framework Spring, executando no modo Spring Boot, que não requer um servidor pré-instalado. Nosso passo inicial será a criação do projeto Maven, utilizando o Spring Initializr."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p40_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Configuração inicial do projeto no Spring Initializr.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Utilizaremos projeto do tipo Maven, linguagem Java e versão 2.7.5 do Spring. Também vamos definir o grupo como com.tarefasapi, artefato TarefasAPI e nome com mesmo valor. Após definirmos as características principais do projeto, vamos adicionar a dependência para criar nosso Web Service RESTful. Para isso, devemos clicar em ADD DEPENDENCIES e, em seguida, escolher o módulo Spring Web no diálogo que será aberto."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p41_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Acréscimo do módulo Spring Web ao projeto.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Por fim, podemos efetuar algumas configurações opcionais, como a descrição do sistema e o pacote principal, onde será criada a classe de inicialização do Spring Boot, além de escolher o empacotamento como JAR e a versão do Java. Concluídas as configurações, precisamos apenas clicar em GENERATE para efetuar o download do projeto, compactado no formato ZIP."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p41_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Configurações finais e geração do projeto.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Agora vamos descompactar nosso projeto e efetuar sua abertura no NetBeans, escolhendo a opção Open Project e selecionando o diretório extraído."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p41_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Abertura do projeto no NetBeans.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Precisaremos de uma classe para representar o formato de dados, a qual será gerada com o nome <em>Tarefa</em>, definindo uma tarefa genérica, no pacote principal do projeto. A classe é criada com o clique do botão direito sobre o pacote e escolha da opção New, seguida de Java Class."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p42_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Criação da classe Tarefa.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Nossa classe terá apenas os atributos para definição de <em>código</em>, <em>título</em> e <em>descrição</em>, como pode ser observado na listagem apresentada a seguir."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "public class Tarefa {\npublic String codigo;\npublic String titulo;\npublic String descricao;\n}"
    },
    {
     "t": "p",
     "html": "Com nossa unidade de informação definida, vamos acrescentar uma nova classe, com o nome <em>TarefaController</em>, ao pacote principal, utilizando o código da listagem seguinte. Essa classe será responsável pela definição da API REST de nosso sistema."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "@RestController\n@RequestMapping(&quot;tarefa&quot;)\n@CrossOrigin(&quot;*&quot;)\npublic class TarefaController {\nprivate static final HashMap tarefas =\nnew HashMap&lt;&gt;();\n@GetMapping\npublic List obterTarefas(){\nreturn new ArrayList&lt;&gt;(tarefas.values());\n}\n@PostMapping\npublic void incluirTarefa(@RequestBody Tarefa tarefa){\ntarefas.put(tarefa.codigo, tarefa);\n}\n@DeleteMapping(&quot;{codigo}&quot;)\npublic void excluirTarefa(@PathVariable String codigo ){\ntarefas.remove(codigo);\n}\n}"
    },
    {
     "t": "p",
     "html": "Em termos práticos, temos apenas uma classe comum, com o repositório estático do sistema, denominado tarefas, baseado em um HashMap. Para gerenciar o repositório, a classe fornece os métodos obterTarefas, que retornam as tarefas em um ArrayList: incluirTarefa, para adicionar uma tarefa, e excluirTarefa, para remoção a partir do código. A inversão de controle é configurada por meio de anotações, a começar por RestController, que transforma a classe em um Web Service RESTful; Requestmapping, usada para definir a rota principal de acesso; e CrossOrigin, que viabiliza o acesso a partir de outros domínios. A recepção das chamadas via HTTP é configurada nos métodos da classe, por meio das anotações GetMapping, PostMapping e DeleteMapping, associadas aos métodos GET, POST e DELETE do protocolo. Temos ainda a anotação RequestBody no parâmetro tarefa de incluirTarefa, visando à recepção dos dados que serão enviados no corpo da requisição. A anotação PathVariable, no parâmetro código de excluirTarefa, obtém o código da tarefa que será removida a partir do segmento da rota. Por se tratar de um projeto do tipo Maven, é necessário baixar as dependências definidas no arquivo pom.xml, o que é feito com o clique do botão direito sobre o projeto e escolha da opção Build with Dependencies."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p43_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Compilação com download de dependências.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "No passo seguinte, devemos escolher a classe principal do aplicativo servidor, com o clique do botão direito sobre o projeto e escolha da opção Properties. Na janela aberta, vamos navegar para a divisão Run, clicar em Browse, e selecionar TarefasApiApplication."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p43_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Escolha da classe principal do projeto no NetBeans.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Ao trabalhar com Spring Boot, não precisamos de um servidor, como GlassFish ou JBoss, pois temos o Tomcat embarcado no próprio sistema, atuando como um aplicativo Java de linha de comando. Com tudo pronto, vamos executar o projeto, por meio da opção <em>Run</em>, e observar a saída do console na divisão Output."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p44_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Execução do aplicativo servidor.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Ao trabalhar com uma API, não temos uma interface de usuário constituída, apenas um conjunto de serviços disponibilizados para outras plataformas. Para testar as APIs do tipo REST, sem a criação de um aplicativo cliente, podemos utilizar o Postman ou o plugin Boomerang, do navegador Chrome, devido à sua praticidade. Inicialmente, devemos efetuar a inclusão de algumas tarefas no repositório, com a criação de uma requisição pela opção New Request, escolha do endereço http://localhost:8080/tarefa, no modo Post, e modificação do formato de Body para JSON. Os dados da nova tarefa devem ser digitados e, com o clique na opção Send, o código 200 do HTTP indicará sucesso."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p44_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Inclusão de tarefa através do boomerang.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Os dados de cada tarefa devem ser fornecidos no formato JSON, como no exemplo da listagem seguinte, sendo necessário o fornecimento dos valores para todos os atributos da classe."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n{\n&quot;codigo&quot;: &quot;A002&quot;,\n&quot;titulo&quot;: &quot;Geração de Gráficos&quot;,\n&quot;descricao&quot;: &quot;Criar gráficos estatísticos com o Google Charts&quot;\n}"
    },
    {
     "t": "p",
     "html": "Após inserir algumas tarefas, repetindo o processo anterior com a modificação dos dados que serão enviados, vamos criar uma requisição para o mesmo endereço, em modo Get, e corpo vazio. Ao clicar em Send, devemos ter, além do indicador de sucesso, o retorno de todas as tarefas enviadas, na forma de um vetor JSON."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p44_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Consulta de tarefas através do boomerang.",
     "destaque": true
    }
   ]
  },
  {
   "id": "criando-clientes-java-para-web-services-rest",
   "modulo": "Módulo 4 · Consumo Web Services por meio da arquitetura REST com JAVA",
   "titulo": "Criando clientes Java para Web Services REST",
   "blocos": [
    {
     "t": "h3",
     "html": "Interoperabilidade"
    },
    {
     "t": "p",
     "html": "Em meados da década de 90, com a expansão dos sistemas computacionais, começaram a ser oferecidas diferentes formas padronizadas para armazenar, recuperar e processar dados. Com base em conversores de dados, os arquivos de um fabricante eram convertidos para determinado formato, de modo que outro fabricante pudesse ler. Esse processo surgiu da necessidade de compartilhamento de dados entre aplicativos distintos. Ao longo do tempo, diferentes formas de compartilhamento de informação surgiram, tendo como elementos relevantes os <em>bancos de dados e protocolos de rede</em> padronizados. Bancos de dados, como MySQL e Oracle, podem ser acessados por plataformas distintas simultaneamente, e protocolos, como RPC (remote procedure call), viabilizaram a execução de procedimentos em máquinas remotas, não importando a plataforma do cliente. Surge então o conceito de interoperabilidade."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "O conceito de interoperabilidade define a capacidade de um sistema de oferecer recursos e serviços para outros sistemas, com independência de plataforma, baseada em meios padronizados de comunicação. A criação de uma API deve ser guiada pela interoperabilidade, já que o objetivo é oferecer funcionalidades para cliente distintos a partir do sistema existente. Atualmente, a interoperabilidade é garantida pela utilização de formatos de dados padronizados, como XML e JSON. Isso porque esses formatos adotam modo texto, podendo ser processados facilmente em qualquer plataforma cliente. Nossos Web Services, tanto SOAP quanto RESTful, definem APIs com serviços baseados nessa estratégia de interoperabilidade, muito adequada ao ambiente de rede, no qual temos grande heterogeneidade e necessidade de transparência frente aos firewalls."
    },
    {
     "t": "h3",
     "html": "Clientes Retro fi t para Web Services"
    },
    {
     "t": "p",
     "html": "O uso de métodos como PUT e DELETE, além da adoção de JSON para os dados, pode dificultar testes tradicionais, baseados em formulários HTML. Porém, existem muitas soluções viáveis, como o uso do aplicativo Postman, ou de chamadas AJAX a partir de bibliotecas JQuery. No entanto, a forma mais eficaz para verificar a funcionalidade da solução é a criação de um aplicativo Java, com a transformação dos dados recebidos em objetos. Bibliotecas como Axios, no ambiente NodeJS, e Retrofit, para a plataforma Java, permitem o uso de todos os métodos do HTTP de forma simplificada. Mais que isso, o Retrofit trabalha com diversos conversores, alguns deles capazes de efetuar o mapeamento automático dos dados no formato JSON para objetos Java. Vamos iniciar a definição de nosso cliente com a criação de um projeto no NetBeans, com base no modelo Java Application, a partir do grupo Java with Maven, como pode ser observado na imagem seguinte. Esse tipo de projeto tem todas as configurações no arquivo pom.xml."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p46_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Escolha de projeto baseado no Maven.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Utilizaremos o nome TarefasClient e grupo com.tarefasapi, como pode ser observado a seguir."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p46_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Configuração do projeto TarefasClient.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "O próximo passo será o acréscimo das dependências do Retrofit e do Jackson Converter no arquivo pom.xml, que pode ser encontrado na divisão Project Files. O conteúdo do arquivo é apresentado a seguir, já com as inclusões necessárias."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n4.0.0\ncom.tarefasapi.tarefasclient\nTarefasClient\n1.0-SNAPSHOT\nUTF-8\n17\n17\ncom.tarefasapi.tarefasclient.TarefasClient\ncom.squareup.retrofit2\nretrofit\n2.9.0\ncom.squareup.retrofit2\nconverter-jackson\n2.9.0"
    },
    {
     "t": "p",
     "html": "Utilizando o Jackson Converter, teremos a transformação dos dados, no formato JSON, para objetos Java. Como estamos no ambiente Java, podemos copiar a classe Tarefa, definida no projeto de nosso servidor, para o pacote com.tarefasapi.tarefasclient do novo projeto. Se utilizássemos Kotlin, iríamos definir uma estrutura do tipo data class, e no Java Script poderíamos usar diretamente o formato JSON, ou seja, os dados são capturados em uma estrutura do cliente. Após copiar a classe de entidade, vamos definir uma interface, com o nome TarefaAPIClient, de acordo com a listagem seguinte."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "public interface TarefaAPIClient {\n@GET(&quot;tarefa&quot;)\nCall&gt; obterTarefas();\n@POST(&quot;tarefa&quot;)\nCall incluirTarefa(@Body Tarefa tarefa);\n@DELETE(&quot;tarefa/{codigo}&quot;)\nCall excluirTarefa(@Path(&quot;codigo&quot;) String codigo);\n}"
    },
    {
     "t": "p",
     "html": "As anotações GET, POST, PUT e DELETE irão definir o tipo de método HTTP utilizado, além da rota de acesso ao recurso, colocada entre parênteses. No caso de caminhos com identificação do recurso, como na obtenção de uma tarefa pelo código, o trecho identificador é colocado entre <em>chaves</em>, sendo relacionado a um parâmetro do método através da anotação Path, algo que pode ser observado no método excluirTarefa. Além das características citadas, para enviar dados JSON no corpo da requisição, basta definir um parâmetro do tipo da entidade, no caso Tarefa, anotado com Body, e todos os métodos encapsulam o retorno em um objeto genérico Call. O encapsulamento do tipo de retorno serve para trabalhar tanto no modelo síncrono, com a invocação feita via execute, quanto de forma assíncrona, por meio de uma chamada enqueue e a criação de um objeto CallBack. Para que a interface de serviços seja implementada de forma automática, deve ser instanciado um cliente Retrofit, onde o conversor de JSON será especificado. A criação do cliente segue o padrão de desenvolvimento Builder, permitindo efetuar diversas configurações de uma forma muito dinâmica e simples. Vamos modificar o conteúdo da classe principal, com o nome TarefasClient, para aquele que é apresentado a seguir."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "public class TarefasClient {\npublic static void main(String[] args) throws IOException {\nRetrofit cliente = new Retrofit.Builder()\n.baseUrl(&quot;http://localhost:8080&quot;)\n.addConverterFactory(JacksonConverterFactory.create())\n.build();\nTarefaAPIClient tarefaCli = cliente.create(TarefaAPIClient.class);\nfor(Tarefa t: tarefaCli.obterTarefas().execute().body()){\nSystem.out.println(t.codigo+&quot; :: &quot;+t.titulo);\nSystem.out.println(&quot;==&gt;&quot;+t.descricao);\nSystem.out.println();\n}\n}\n}"
    },
    {
     "t": "p",
     "html": "Nossas configurações para o Retrofit incluem o endereço de base das chamadas REST e a classe para conversão dos dados, que no caso é a JacksonConverterFactory. Com o cliente instanciado, a interface é implementada a partir de uma chamada do tipo create. As chamadas efetuadas para o serviço são muito semelhantes à execução padrão de métodos Java, mas todas seguidas de execute, pois estamos utilizando o modo síncrono dos objetos do tipo Call. Temos ainda a captura do retorno, já na forma de objetos e coleções Java, encadeando uma chamada para body. Considerando que nosso servidor ainda esteja em execução, com os dados adicionados por meio do plugin Boomerang, podemos executar o novo projeto, obtendo uma saída similar àquela observada na imagem a seguir."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-06/fig-p48_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Execução do cliente no NetBeans.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Para incluir uma tarefa, teríamos um trecho de código similar ao que é apresentado a seguir."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "Tarefa t1 = new Tarefa();\nt1.codigo = &quot;A001&quot;;\nt1.titulo = &quot;Análise de Dados&quot;;\nt1.descricao = &quot;Utilizar o R Studio para verificação dos valores&quot;;\ntarefaCli.incluirTarefa(t1).execute();"
    },
    {
     "t": "p",
     "html": "Nesse caso, a exclusão seria ainda mais simples, como podemos observar a seguir."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "tarefaCli.excluirTarefa(&quot;A001&quot;).execute();"
    },
    {
     "t": "p",
     "html": "Analisando os exemplos, chegamos à conclusão de que o uso de Retrofit permite a criação de clientes REST de forma simples, abstraindo completamente de detalhes como o conhecimento acerca do protocolo HTTP, bem como do processo de conversão entre os formatos JSON e Java."
    },
    {
     "t": "h3",
     "html": "Criação de API REST e cliente com Java"
    },
    {
     "t": "p",
     "html": "Neste vídeo, abordaremos a construção de aplicativo cliente-servidor, adotando a arquitetura REST, com base no Spring Boot e cliente Retrofit."
    }
   ]
  },
  {
   "id": "modulo-4-quiz",
   "modulo": "Módulo 4 · Consumo Web Services por meio da arquitetura REST com JAVA",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Com o Spring Boot, podemos definir uma API REST de forma simples, sem a necessidade de um servidor, como GlassFish ou JBoss. Por meio de anotações, a implementação de toda a funcionalidade relacionada à exposição de serviços e captura de requisições é delegada para o framework Spring, segundo uma técnica denominada:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Interoperabilidade."
      },
      {
       "letra": "B",
       "html": "Inversão de controle."
      },
      {
       "letra": "C",
       "html": "Polimorfismo."
      },
      {
       "letra": "D",
       "html": "Sobrecarga."
      },
      {
       "letra": "E",
       "html": "Injeção de dependência."
      }
     ],
     "correta": "B",
     "explicacao": "Ao trabalhar com um framework, temos um container que se responsabiliza pela execução de boa parte do processo, o qual é denominado inversão de controle. Podemos ainda utilizar algum recurso do container na programação, por meio da injeção de dependência. Quanto às demais opções, sobrecarga é a possibilidade de criar funções e método com o mesmo nome, desde que os parâmetros sejam diferentes. Polimorfismo representa a habilidade de modificar a programação de um método herdado, e interoperabilidade é a capacidade que um sistema tem de oferecer serviços para plataformas externas."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "A biblioteca Retrofit permite a criação de clientes para o protocolo HTTP, incluindo APIs do tipo REST, de forma muito simples, especificando as chamadas disponíveis por meio de interfaces Java ou Kotlin. Ao definir um método da interface, qual anotação seria escolhida para utilizar um parâmetro no segmento do endereço de acesso?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Body"
      },
      {
       "letra": "B",
       "html": "GET"
      },
      {
       "letra": "C",
       "html": "POST"
      },
      {
       "letra": "D",
       "html": "Path"
      },
      {
       "letra": "E",
       "html": "DELETE"
      }
     ],
     "correta": "D",
     "explicacao": "As anotações GET, POST, PUT e DELETE definem o tipo de método HTTP utilizado, além da rota de acesso ao recurso, colocada entre parênteses. No caso de caminhos com identificação do recurso via segmento do endereço, o trecho do identificador é colocado entre chaves, sendo relacionado a um parâmetro do método através da anotação Path. Temos ainda a anotação Body, que efetua o preenchimento do corpo da requisição com os dados do objeto Java no formato JSON, quando adotado um conversor como o Jackson Converter."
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
     "html": "Ao longo deste estudo, foram descritos os conceitos teóricos relativos aos Web Services e, especificamente, ao protocolo SOAP e à arquitetura REST. Além disso, tais conceitos foram aplicados, de forma prática, na construção de aplicações provedoras e consumidoras (clientes) de serviços nas tecnologias em questão, permitindo, assim, ao aluno empregar o conhecimento adquirido. Ao final, discorremos sobre a aplicabilidade de Web Services como agentes de software em cenários do mundo real."
    },
    {
     "t": "callout",
     "titulo": "Podcast",
     "html": "Ouça agora um bate-papo sobre o conceito de Web Services em Java, sua importância para o desenvolvimento web e as principais tendências da área."
    },
    {
     "t": "callout",
     "titulo": "Explore +",
     "html": "Para saber mais sobre os assuntos tratados neste conteúdo, pesquise: • Sobre especificações dos padrões WS -*, no site do W3C. • Sobre utilização do AJAX em Web Services e sobre o CORS (Cross-Origin Resource Sharing), pesquise a folha anexa em <em>arquivo PDF</em>."
    },
    {
     "t": "h3",
     "html": "Referências"
    },
    {
     "t": "p",
     "html": "JACOBSON, D.; BRAIL, G.; WOODS, D. <em>APIs</em>: A Strategy Guide. California: O’Reilly, 2012."
    },
    {
     "t": "p",
     "html": "KALIN, M. <em>Java Web Services</em>: Up and Running. 2. ed. California: O’Reilly, 2013."
    },
    {
     "t": "p",
     "html": "PRESSMAN, R.; MAXIM, B. <em>Engenharia de Software</em>: Uma abordagem profissional. Porto Alegre: McGraw-Hill –Artmed, 2016."
    },
    {
     "t": "p",
     "html": "W3C. <em>W3C Working Group Note 11</em>. In: W3C ‒ Web Services Architecture. Publicado na internet em: fev. 2014."
    }
   ]
  }
 ],
 "capa": "imagens/backend-tema-06/fig-p3_1.jpg"
};
