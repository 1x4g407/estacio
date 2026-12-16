window.TEMAS = window.TEMAS || {};
window.TEMAS["backend-tema-03"] = {
 "disciplina": "Desenvolvimento de Back-end",
 "tema": "Tema 3 - Programação Servidor com Java",
 "subtitulo": "A criação de sistemas Java para o ambiente Web, com descrição do ambiente de execução e construção de exemplos de sistemas com tecnologias Servlet, JSP e acesso a banco de dados.",
 "autor": "Prof. Denis Gonçalves Cople | Colaboração Prof. Kleber de Aguiar",
 "online": "https://conteudo.ensineme.com.br/ti/00905?brand=estacio",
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
     "html": "Elaborar sistemas para o ambiente Web, com utilização de tecnologia Java, e definir soluções que funcionem através do protocolo HTTP, com o acesso a partir de navegadores ou plataformas móveis, indo ao encontro das demandas de um mercado em que a conectividade se tornou uma necessidade primária."
    },
    {
     "t": "h3",
     "html": "Preparação"
    },
    {
     "t": "p",
     "html": "Antes de iniciar o conteúdo deste tema, é necessário configurar o ambiente, com a instalação do JDK e Apache NetBeans, definindo a plataforma de desenvolvimento. Também é necessário instalar o Web Server Tomcat e o Application Server GlassFish, definindo o ambiente de execução e testes. Sugere-se configurar a porta do servidor Tomcat como 8084 para evitar conflitos com o GlassFish na porta 8080."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "ul",
     "items": [
      "Identificar as características de Web Servers no ambiente Java.",
      "Identificar as características de Application Servers no ambiente Java.",
      "Empregar as tecnologias Servlet e JSP na construção de aplicativos servidores.",
      "Empregar a tecnologia JDBC para viabilizar o acesso ao banco de dados."
     ]
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "No contexto do ambiente de desenvolvimento de sistemas Web, vamos analisar os princípios funcionais de sistemas cliente-servidor, no modelo Web, e veremos como são configurados os servidores Tomcat e GlassFish, bem como os aplicativos que executam nas duas plataformas. Após compreender o ambiente de execução, iremos estudar os componentes Servlet e JSP, definindo aplicativos servidores, e adicionaremos o acesso ao banco de dados nos sistemas criados, com o uso de JDBC (Java Database Connectivity)."
    }
   ]
  },
  {
   "id": "o-protocolo-http-e-o-ambiente-servidor",
   "modulo": "Módulo 1 · Web Servers",
   "titulo": "O protocolo HTTP e o ambiente servidor",
   "blocos": [
    {
     "t": "h3",
     "html": "Protocolo HTTP"
    },
    {
     "t": "p",
     "html": "Neste vídeo, apresentaremos o protocolo HTTP. Vamos lá?"
    },
    {
     "t": "p",
     "html": "O protocolo <em>HTTP</em> (Hypertext Transfer Protoccol) pertence à camada de aplicação do modelo <em>OSI</em> (Open System Interconnection), definido originalmente para suportar páginas de hipertexto baseadas na sintaxe <em>HTML</em> (Hypertext Markup Language)."
    },
    {
     "t": "p",
     "html": "As informações transitam de diversas formas no protocolo HTTP, definidas a partir da escolha do método de transmissão utilizado. Os dois métodos mais comuns são <em>GET</em>, por meio do qual a informação é transmitida junto ao endereço, e <em>POST</em>, com a informação enviada para o servidor em background, de forma que não fique exposta para o usuário."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p3_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Modo de trabalho do protocolo HTTP.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Considerando o objetivo inicial, tudo que tínhamos eram conjuntos de páginas com conteúdo estático e a possibilidade de navegar entre elas a partir de hiperlinks, logo, o máximo de dinamismo possível era a execução de rotinas em JavaScript, ou a obtenção de dados via Sockets, com a utilização de Applets Java."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Com a evolução da internet, as necessidades mudaram, e o processamento no servidor levou a um novo patamar na criação de sistemas para Web. Passamos a gerar respostas dinamicamente, com a possibilidade de utilização dos dados disponíveis no ambiente servidor, como tabelas dos bancos de dados, repositórios de arquivos, ou até mesmo informações obtidas por canais de comunicação com outras plataformas. Como as funcionalidades foram ampliadas, o perfil dos dados utilizados na comunicação também se diversificou. Atualmente, temos a adoção de <em>XML</em> (Extended Markup Language) e <em>JSON</em> (Java Script Object Notation), entre outros formatos, utilizados principalmente na representação de dados, como em operações cadastrais ou financeiras."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "De acordo com a metodologia mais aceita, atualmente, no que se refere à construção de páginas, a estruturação do conteúdo utiliza HTML, dados transitam nos formatos XML ou JSON, e a formatação tipográfica é baseada em CSS (Cascading Style Sheets). Como vamos gerar o conteúdo a partir de processamento efetuado no servidor, as respostas deverão ser constituídas com o uso dessas sintaxes e criadas por meio da linguagem de programação utilizada pelo servidor, como: <em>Java</em>, <em>Perl</em>, <em>PHP</em> ou <em>C#</em>."
    },
    {
     "t": "h3",
     "html": "Ambiente servidor para web"
    },
    {
     "t": "p",
     "html": "Neste vídeo, iremos nos aprofundar no ambiente servidor para web. Vamos lá?"
    },
    {
     "t": "p",
     "html": "Quando enviamos os dados para alguma tecnologia servidora, temos uma requisição <em>HTTP</em>, que poderá iniciar algum processamento no servidor e que, ao final, retornará uma resposta, normalmente com conteúdo <em>HTML</em> ou <em>XML</em>. Dentro do modelo de requisição e resposta, proporcionado pelo HTTP, o conteúdo recebido constitui um ambiente independente do anterior, no qual ocorreu a chamada, ou seja:"
    },
    {
     "t": "p",
     "html": "É um protocolo que não oferece a manutenção de estados.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Se utilizássemos um servidor HTTP simples, teríamos apenas um repositório de páginas e recursos de mídia, de forma geral, com todo o processamento ocorrendo no cliente, mas servidores como Apache <em>Tomcat</em> e <em>IIS</em> (Internet Information Services) irão permitir o processamento no servidor. Em geral, temos a requisição do cliente, a interceptação do servidor, a captura de possíveis dados enviados, a execução de alguma rotina na linguagem adotada, a construção da resposta e o retorno para o cliente. Utilizaremos, no ambiente Java, uma implementação da interface <em>HttpServletRequest</em>, normalmente denominada <em>request</em>, para capturar os dados enviados pela requisição HTTP, efetuando qualquer tipo de processamento com esses dados, como a inserção em banco de dados ou as validações de segurança. A resposta, por sua vez, é encapsulada em uma implementação de <em>HttpServletResponse</em>, frequentemente com o nome <em>response</em>, que deverá emitir o conteúdo gerado através do canal de saída padrão da conexão."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "int a = Integer.parseInt(request.getParameter(&quot;valor&quot;));\nresponse.getWriter().println(&quot;Valor Enviado: &quot;+a+\n&quot;&quot;);"
    },
    {
     "t": "p",
     "html": "No fragmento de código apresentado, temos a recuperação de um parâmetro de nome <em>valor</em>, enviado através do protocolo HTTP, sendo recuperado no formato texto, a partir do método <em>getParameter</em> do objeto <em>request</em>, mas que teve a conversão para o formato inteiro com a chamada para <em>parseInt</em>. Em seguida, temos a escrita do conteúdo no canal de saída, através do objeto <em>response</em>, utilizando a sintaxe HTML."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Algo que devemos ter em mente, com relação ao modelo Web, é a grande diferença do modelo desktop, no que se refere à gestão de estado de objetos. No modelo desktop, temos a armazenagem de objetos em um espaço de memória local, permitindo que os dados sejam mantidos durante toda a execução do sistema, mesmo que ocorra a troca de janelas, o que viabiliza a manutenção de estados, enquanto no modelo Web, a cada requisição e resposta, todos os objetos são recriados e o estado não pode ser mantido. Uma solução primária para a manutenção de estados no HTTP é o uso de cookies, algo que pode ser explorado por meio do Java Script. Com o uso do modelo de cookies, temos a desvantagem de trabalhar com recursos locais da máquina do usuário, ficando sujeitos a bloqueios efetuados no navegador."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "function setUser(login) {\nvar d = new Date();\nd.setTime(d.getTime() + (24 * 3600 * 1000)); // 24 horas\ndocument.cookie = &quot;username=&quot; + login + &quot;;expires=&quot; +\nd.toUTCString() + &quot;;path=/&quot;;\n}\nfunction getUSer() {\nvar userStr = &quot;username=&quot;;\nvar ca = document.cookie.split(&#x27;;&#x27;);\nfor(var i = 0; i &lt; ca.length; i++) {\nvar c = ca[i].trim();\nif (c.indexOf(usrStr) == 0)\nreturn c.substring(usrStr.length, c.length);\n}\nreturn &quot;&quot;;\n}"
    },
    {
     "t": "p",
     "html": "Nas funções de exemplo, com sintaxe Java Script, temos o uso do atributo <em>cookie</em>, no objeto <em>document</em>, para armazenar o usuário logado de forma local. O momento para expiração da informação é calculado em milissegundos, sendo definido um prazo total de 24 horas, a partir do qual teremos a invalidação do cookie."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Cookie",
       "html": "É um pequeno arquivo de computador ou pacote de dados enviado por um site de internet para o navegador do usuário. Cada vez que o usuário visita o site novamente, o navegador envia o cookie de volta para o servidor para notificar atividades prévias do usuário."
      }
     ]
    },
    {
     "t": "callout",
     "titulo": "Dica",
     "html": "Com base em uma tecnologia servidora, a melhor solução para manter os estados será a utilização de sessões, que correspondem a objetos alocados ao servidor, fazendo referência a dada conexão. Enquanto o usuário se mantiver no site, todos os dados atribuídos serão mantidos, sendo eliminados na perda da conexão. No ambiente Java, um objeto da classe <em>HttpSession</em>, que costuma se chamar <em>session</em>, permite a gerência de sessões HTTP, mas é sempre importante lembrar que ocorre consumo de memória no servidor, e a prática deve ficar restrita a finalidades específicas."
    }
   ]
  },
  {
   "id": "o-servidor-web-tomcat",
   "modulo": "Módulo 1 · Web Servers",
   "titulo": "O servidor web Tomcat",
   "blocos": [
    {
     "t": "p",
     "html": "Quando nos referimos ao <em>Tomcat</em>, estamos tratando de um projeto da Apache Software Foundation voltado para a definição de um servidor <em>Web</em>, ou <em>Web Server</em>, com código aberto e uso de tecnologias Java, como Java Server Pages (JSPs), Servlets, WebSockets e Java Expression Language."
    },
    {
     "t": "p",
     "html": "O conjunto de tecnologias adotado pelo Tomcat oferece um ambiente consistente para responder às chamadas HTTP, além de prover suporte a <em>Servlets</em> e <em>JSPs</em> de forma nativa no <em>contêiner</em> <em>Web</em>. Por ser um produto de código aberto, acabou se tornando o padrão para hospedagem de sistemas Java para Web, oferecendo a possibilidade de executar de modo totalmente independente, ou atuando como módulo plugável em servidores de aplicativos Java, uma estratégia adotada tanto pelo <em>JBoss</em> quanto pelo <em>GlassFish</em>."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Contêiner",
       "html": "Ambiente de execução fechado voltado para tipos específicos de componentes."
      }
     ]
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Um componente que implemente a interface Servlet é uma classe que permite ampliar as funcionalidades básicas de um servidor, ou seja, na prática é um aplicativo plugável, que deve ser executado em ambiente específico, como o contêiner Web oferecido pelo Tomcat. Por meio de um Servlet, temos o processamento no servidor, permitindo a geração dinâmica de conteúdo para a resposta HTTP. Quanto às páginas <em>JSP</em>, elas permitem uma sintaxe em que a porção estática da resposta é definida com base em <em>HTML</em> ou <em>XML</em>, e trechos dinâmicos são intercalados através de fragmentos de código Java denominados <em>Scriptlets</em>, que são executados no servidor. Apenas a forma de escrita é modificada, pois as páginas JSP são"
    },
    {
     "t": "p",
     "html": "transformadas em Servlets pelo contêiner Web, quando ocorre o primeiro acesso, o que nos leva ao entendimento de que servidores como o Tomcat sempre utilizam Servlets para a geração de conteúdo dinâmico."
    },
    {
     "t": "p",
     "html": "A complexidade da arquitetura do <em>Tomcat</em> é refletida na grande quantidade de arquivos e diretórios gerados na instalação padrão. Os principais diretórios do Web Server Tomcat servidor podem ser:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "bin",
       "html": "Binários estruturais do servidor, agrupados em arquivos no formato jar, e scripts para inicialização ou término da execução."
      },
      {
       "t": "cartao",
       "titulo": "conf",
       "html": "Arquivos de configuração, como server.xml, que guardam os parâmetros gerais do Tomcat, incluindo a porta utilizada para comunicação."
      },
      {
       "t": "cartao",
       "titulo": "lib",
       "html": "Bibliotecas de inicialização do servidor, no formato jar, que também ficam disponíveis para todos os aplicativos do ambiente."
      },
      {
       "t": "cartao",
       "titulo": "logs",
       "html": "Arquivos de log, extremamente úteis para a identificação dos erros que ocorreram durante a execução do servidor."
      },
      {
       "t": "cartao",
       "titulo": "webapps",
       "html": "Diretório de base para a instalação dos aplicativos Java Web, ou seja, define a raiz do site. Cada aplicativo corresponderá a um subdiretório."
      }
     ]
    },
    {
     "t": "p",
     "html": "O <em>servidor Tomcat</em> pode ser utilizado como um serviço, executado a partir do ambiente do NetBeans, ou chamado diretamente pela linha de comando. Para executar na linha de comando, é necessário apontar a variável de ambiente <em>JAVA_HOME</em> para o local do <em>JDK</em> e executar o arquivo <em>startup.bat</em>, no Windows, ou <em>startup.sh</em>, para sistemas UNIX."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "set JAVA_HOME=&quot;C:\\\\Java\\\\jdk\\\\jdk1.7.0_80&quot;\nstartup.bat"
    },
    {
     "t": "p",
     "html": "Com o servidor em execução, ele pode ser testado facilmente com a abertura de um navegador e a chamada para localhost:8080. Com a abertura da página inicial do Tomcat, sabemos que a inicialização se completou corretamente e o servidor está disponível para a inclusão de aplicativos. O término da execução ocorrerá com a chamada para <em>shutdown.bat</em>, no Windows, ou <em>shtdown.sh</em>, em sistemas com base no UNIX. Veja a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p8_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Página inicial do Tomcat.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "No arquivo <em>server.xml</em>, do diretório <em>conf</em>, temos a possibilidade de alterar muitas das configurações do servidor, como o sistema de autenticação e a porta utilizada para a comunicação. A alteração da porta de conexão é feita no atributo com o nome <em>port</em>, presente nos elementos <em>Connector</em>, lembrando que o valor padrão é <em>8080</em>."
    },
    {
     "t": "p",
     "html": "Outro arquivo de grande importância, com o nome <em>tomcat-users.xml</em>, está presente no diretório <em>conf</em>. Para a autenticação padrão, podemos definir os usuários, as senhas e os perfis do servidor com o uso desse arquivo."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "p",
     "html": "Na configuração inicial, temos apenas o usuário padrão do Tomcat, com utilização dos perfis, ou regras (<em>roles</em>), que liberam as funções administrativas apenas em modo texto. Podemos efetuar uma alteração muito interessante no arquivo <em>tomcat-users.xml</em>, acrescentando os perfis <em>manager-gui</em> e <em>admin-gui</em> ao usuário <em>tomcat</em>."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "p",
     "html": "Com a alteração efetuada, podemos acessar os <em>gestores gráficos</em>, clicando em alguns dos links presentes na página inicial do servidor, como <em>Manager App</em> e <em>Host Manager</em>."
    },
    {
     "t": "p",
     "html": "Interface administrativa do TOMCAT Por meio dos gestores gráficos, é possível criar servidores virtuais, gerenciar os aplicativos, implantar novos aplicativos, entre diversas outras funções administrativas, sem que haja a necessidade de alterar diretamente os arquivos XML de configuração.",
     "destaque": true
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p8_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    }
   ]
  },
  {
   "id": "aplicativos-web-para-o-tomcat",
   "modulo": "Módulo 1 · Web Servers",
   "titulo": "Aplicativos web para o Tomcat",
   "blocos": [
    {
     "t": "h3",
     "html": "Estrutura do aplicativo web"
    },
    {
     "t": "p",
     "html": "Os aplicativos que criaremos deverão obedecer à estrutura exigida pelo Tomcat, que é composta por um diretório de base, ou raiz, com o nome do aplicativo, contendo um subdiretório de nome WEB -INF e outro com o nome META -INF. Vejamos na figura a seguir como se organiza a estrutura de um aplicativo Web Java:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p9_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Estrutura de aplicativo Web Java.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Vamos compreender melhor a seguir:"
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
       "titulo": "Diretório raiz",
       "html": "Temos páginas <em>JSP</em>, <em>HTML</em>, <em>XML</em>, e outros formatos interpretados, além de podermos acrescentar subdiretórios para a organização geral do conteúdo. É comum, por exemplo, definir diretórios para imagens, folhas de estilo e arquivos de código Java Script, permitindo que as bibliotecas e os temas utilizados sejam isolados em diretórios próprios, como no caso do <em>JQuery</em>, o que facilita a atualização de versões e a mudança do aspecto geral do sistema. 2"
      },
      {
       "t": "cartao",
       "titulo": "Diretório WEB -INF",
       "html": "Encontramos o arquivo de configuração com o nome <em>web.xml</em>, um subdiretório com o nome classes para os arquivos compilados do Java e um subdiretório <em>lib</em> com as bibliotecas nos formatos jar e zip. Quando criamos um <em>Servlet</em>, o arquivo compilado da classe Java é copiado para <em>classes</em>, obedecendo à estrutura de diretórios definida pelo pacote, e o reconhecimento pelo servidor pode ser configurado, com a utilização do mapeamento correto, no arquivo <em>web.xml</em>."
      },
      {
       "t": "cartao",
       "titulo": "Diretório META -INF",
       "html": "3 São definidas as configurações de ambiente, com recursos oferecidos para o aplicativo a partir do contêiner Web. Podemos ter arquivos como <em>context.xml</em>, com informações gerais de contexto, incluindo o pool de conexões com o banco de dados. Vejamos alguns elementos fundamentais para a configuração do servidor. Área do manager app para implantação de aplicativos Toda a estrutura criada pode ser compactada em um arquivo com"
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p10_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "extensão war, que significa <em>Web Archive</em>, podendo ser implantado no servidor, com o simples upload na divisão <em>WAR file to deploy</em> do aplicativo <em>Manager App</em>. De acordo com a configuração utilizada no servidor, quando temos a opção de <em>hot deployment</em> ativada, podemos copiar o arquivo war, ou toda a estrutura aberta, para um diretório específico, normalmente chamado de <em>webapps</em> ou <em>deploy</em>, conforme a distribuição, e o aplicativo será expandido, ficando disponível para os usuários.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Área do manager app para acompanhamento de aplicativos",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Com a configuração de hot deployment ativada, a desinstalação de um aplicativo ocorre por meio da simples remoção do diretório ou do arquivo war. Também é possível efetuar a desinstalação do aplicativo através da opção Undeploy de Manager App.",
     "destaque": true
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p10_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Acréscimo do servidor à interface do NETBEANS",
     "destaque": true
    },
    {
     "t": "p",
     "html": "A interface oferecida pelo <em>NetBeans</em> permite iniciar e parar o servidor, ou ainda remover os aplicativos implantados, por meio de uma interface gráfica simples, oferecida na aba <em>Services</em>, opção <em>Servers</em>. Caso o servidor não esteja configurado na plataforma, basta adicioná-lo, indicando diretório de instalação, usuário e senha.",
     "destaque": true
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p10_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Gerenciamento de servidores por meio do NETBEANS",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Com o servidor configurado, basta clicar com o botão direito e escolher a opção <em>Start</em>, iniciando a execução e permitindo acessar e remover os aplicativos implantados, o que também é feito a partir do clique com o botão direito. A implantação do aplicativo, por sua vez, ocorre a partir da execução de um projeto do tipo Web.",
     "destaque": true
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p10_4.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Con fi guração do Web Server Tomcat"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo a seguir para saber mais sobre o ambiente Java e a instalação e funcionalidades do Web Server Tomcat."
    }
   ]
  },
  {
   "id": "modulo-1-quiz",
   "modulo": "Módulo 1 · Web Servers",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Quando criamos um aplicativo Web na plataforma Java, o Tomcat é muito utilizado como Web Server, e a preferência é justificada por algumas de suas características estruturais e funcionais. Qual das opções apresentadas NÃO pode ser considerada uma característica do Tomcat?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Suporte a diversas tecnologias Java, incluindo Servlets e JSPs."
      },
      {
       "letra": "B",
       "html": "Uso de código fechado."
      },
      {
       "letra": "C",
       "html": "Apresenta uma configuração muito flexível, a partir de arquivos XML."
      },
      {
       "letra": "D",
       "html": "Pode trabalhar como módulo plugável de outros servidores, como o GlassFish."
      },
      {
       "letra": "E",
       "html": "É o padrão para hospedagem de sistemas Java para web."
      }
     ],
     "correta": "B",
     "explicacao": "O servidor Apache Tomcat é uma implementação de código aberto das tecnologias Java Servlet, Java Server Pages, Java Expression Language e Java WebSocket."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Uma característica do protocolo HTTP é a de que não ocorre manutenção de estados entre chamadas sucessivas, mas trabalhando em um ambiente servidor, temos um recurso específico para manter valores entre chamadas sucessivas, sem utilização de persistência no cliente. Qual o nome do recurso descrito?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Requisição"
      },
      {
       "letra": "B",
       "html": "Resposta"
      },
      {
       "letra": "C",
       "html": "Cookie"
      },
      {
       "letra": "D",
       "html": "Sessão"
      },
      {
       "letra": "E",
       "html": "Retorno"
      }
     ],
     "correta": "D",
     "explicacao": "Quando trabalhamos com uma tecnologia servidora, podemos utilizar um recurso de sessão (<em>session</em>) para guardar valores, referentes à conexão, na memória do servidor, o que é diferente do uso de cookies, quando temos apenas uma persistência de dados simples ocorrendo no cliente."
    }
   ]
  },
  {
   "id": "visao-geral",
   "modulo": "Módulo 2 · Application Servers",
   "titulo": "Visão geral",
   "blocos": [
    {
     "t": "h3",
     "html": "Servidores de aplicativos"
    },
    {
     "t": "p",
     "html": "Para começar, assista ao vídeo a seguir para aprender mais sobre servidores de aplicativos."
    },
    {
     "t": "p",
     "html": "Quando nos referimos a servidores de aplicativos, ou <em>Application Servers</em>, estamos considerando plataformas capazes de suportar o perfil de processamento necessário para projetos de grande porte, com alto nível de conectividade, processamento paralelo e distribuído, pools de recursos compartilhados, serviços de autenticação e autorização, entre diversos outros elementos comuns para um ambiente empresarial complexo. Entre os componentes necessários, é comum encontrar os <em>Web Servers</em>, que nesse caso atuam como módulos internos dos <em>Application Servers</em>."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "O objetivo primário de um servidor de aplicativos é prover um ambiente que trate das necessidades comuns do ambiente de execução, como segurança, balanceamento de carga, alta disponibilidade, gerenciamento de exceções e controle transacional, entre outras. Esses servidores oferecem uma arquitetura e um conjunto de contêineres, permitindo ao programador se concentrar apenas nas regras de negócio e deixando para o servidor a responsabilidade sobre a gerência de recursos e funcionalidades comuns. Servidores de aplicativos podem trabalhar de forma conjunta, com base em protocolos voltados para o processamento distribuído, o que traz mais dificuldades na gerência de <em>exceções</em>, já que podem ocorrer de forma local ou remota. Com a possibilidade da ocorrência de exceções em vários locais distintos, dentro de um mesmo processo, o controle transacional também precisa englobar esses locais, levando à necessidade de bibliotecas para a gerência de <em>transações distribuídas</em>."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Uma transação é um processo atômico e isolado, que deve ser executado de forma consistente e com resultados duráveis. Uma necessidade básica do ambiente corporativo é a gerência da <em>segurança</em>, exigindo ferramentas robustas para a <em>autenticação</em> de usuários e <em>autorização</em> para o uso de recursos e funcionalidades. Além de gerenciar o acesso, nosso servidor deve ser capaz de oferecer protocolos seguros, como <em>TLS</em> (Transport Layer Security)."
    },
    {
     "t": "p",
     "html": "Como os servidores de aplicativos devem lidar com diversos fluxos de dados que fazem parte do ambiente corporativo, incluindo <em>bases de dados</em> relacionais e <em>mensagerias</em>, um requisito primário é a presença de um grande conjunto de bibliotecas de middleware, garantindo a interoperabilidade com diversos outros sistemas. É com base nas opções de middleware que são definidos alguns componentes, como pools de conexões com o banco de dados e canais de comunicação com mensagerias, entre outros."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Devido à grande quantidade de componentes e recursos compartilhados, é natural que haja a necessidade de individualização, o que deve ser feito com o uso de nomes únicos, gerenciados por serviços de nomes e diretórios. Para servidores criados na plataforma Java, o JNDI (Java Naming and Directory Interface) gerencia os serviços para registro e localização de recursos, funcionando como um canal de identificação comum entre os aplicativos, tanto internamente quanto para acessos externos, além de centralizar toda a integração com serviços de nomes e diretórios de outras plataformas. Temos diversas opções de servidores de aplicativos criados no ambiente Java, como JBoss, <em>GlassFish</em>, WebSphere, Oracle Application Server e WebLogic, sempre com base no <em>JEE</em> (Java Enterprise Edition), uma arquitetura de referência para a implementação de ambientes de execução corporativos, com suporte a objetos distribuídos."
    }
   ]
  },
  {
   "id": "objetos-distribuidos-e-o-glassfish",
   "modulo": "Módulo 2 · Application Servers",
   "titulo": "Objetos distribuídos e o Glassfish",
   "blocos": [
    {
     "t": "h2",
     "html": "Objetos distribuídos e o Glass fi sh"
    },
    {
     "t": "h3",
     "html": "Tecnologias de objetos distribuídos"
    },
    {
     "t": "p",
     "html": "Vamos entender mais sobre tecnologias de objetos distríbuidos? Assista ao vídeo a seguir."
    },
    {
     "t": "p",
     "html": "Um ponto central, na grande maioria dos <em>Application Servers</em>, é a presença de sistemas de <em>objetos</em> <em>distribuídos</em>, como <em>CORBA</em> (), ou Microsoft <em>DCOM</em> (<em>Distributed</em> <em>Common Object Request Broker Architecture</em> <em>Component Object Model</em>). No caso do Java, temos os componentes do tipo <em>EJB</em> (<em>Enterprise Java Bean</em>)."
    },
    {
     "t": "p",
     "html": "Quando nos referimos a processamento distribuído, estamos considerando serviços que são oferecidos de forma remota, ou distribuída, usando protocolos próprios, como <em>RPC</em> (Remote ProcedureCall) e <em>RMI</em> (Remote Method Invocation). Qualquer que seja a tecnologia para processamento distribuído, alguns elementos são comuns para a definição da maioria das arquiteturas:"
    },
    {
     "t": "ul",
     "items": [
      "Protocolo de comunicação",
      "Serviço de registro e localização",
      "Descritor de serviçoes"
     ]
    },
    {
     "t": "p",
     "html": "Um exemplo comum de processamento distribuído, no mercado de desenvolvimento, são os <em>Web Services</em>, como o tipo <em>SOAP</em> (<em>Simple Object Access Protocol</em>), que utiliza um protocolo de mesmo nome, <em>WSDL</em> (<em>Web</em> <em>Service Description Language</em>) para descrever os serviços e <em>UDDI</em> (<em>Universal Description, Discovery and</em> <em>Integration</em>) nas tarefas de registro e localização. Algo muito interessante sobre os elementos citados é que todos trabalham com <em>XML</em>, garantindo a interoperabilidade em todos os níveis da arquitetura. Quando consideramos os objetos distribuídos, temos o mesmo tipo de fornecimento de serviços, de forma distribuída, mas agora com a execução efetuada a partir de pools de objetos nos servidores. Por exemplo, no CORBA temos a utilização do protocolo de rede <em>IIOP</em> (<em>Internet Inter-ORB Protocol</em>), descritor <em>IDL</em> (<em>Interface</em> <em>Definition Language</em>), além de registro e localização via <em>COS Naming</em>, lembrando que COS significa CORBA <em>Object Services</em>."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "O registro dos EJBs, no ambiente Java, utiliza JNDI, e a comunicação utiliza o protocolo misto RMI -IIOP. Quanto ao descritor de serviços, utilizamos interfaces Java, mas pode ser gerado o IDL a partir das interfaces. A utilização dos serviços distribuídos segue um fluxo comum: • Localizar o serviço ou objeto distruído a partir do serviço de nomes. • Recuperar o descritor a partir da localização encontrada. • Gerar o cliente de comunicação a partir do descritor. • Transmitir as solicitações, através do cliente, com base no protocolo. Com a utilização da ferramenta correta, o cliente é gerado de forma automática a partir do descritor, permitindo que nossas chamadas ao cliente se assemelhem a solicitações locais, enquanto toda a comunicação remota ocorre de forma transparente. Durante a execução dos objetos, no pool do servidor, o contêiner irá fornecer todos os recursos necessários em termos de autenticação, autorização, acesso a <em>middleware</em>, controle transacional, entre outras funcionalidades. Com base em um contêiner, temos a execução controlada e robusta dos processos de negócio do nosso sistema. Confira a seguir os <em>componentes arquiteturais</em> para alguns dos serviços distribuídos mais comuns. <em>TECNOLOGIA</em> <em>REGISTRO E LOCALIZAÇÃO</em> <em>CORBA</em> <em>DESCRITOR</em> <em>PROTOCOLO</em> COS Naming <em>SOAP</em> IDL IIOP UDDI <em>RMI</em> WSDL SOAP JNDI <em>EJB</em> Interface Java RMI JNDI Interface Java RMI -IIOP Tabela: Componentes arquiteturais para serviços distribuídos. Denis Gonçalves Cople"
    },
    {
     "t": "h3",
     "html": "Application server Glass fi sh"
    },
    {
     "t": "h3",
     "html": "Ferramentas do servidor de aplicações Glass fi sh"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo a seguir para saber mais sobre a instalação e as principais ferramentas do console administrativo do servidor de aplicações Glassfish. Enquanto o Tomcat suporta, de forma nativa, apenas Servlets e JSPs, atuando como um <em>Web Server</em>, o <em>GlassFish</em> vai além, oferecendo suporte às tecnologias Java de objetos distribuídos, no caso os <em>EJBs</em>, sendo classificado como <em>Application Server</em>. É importante mencionar que o Tomcat é utilizado pelo GlassFish como módulo interno, delegando para o <em>Web</em> <em>Server</em> as tarefas de comunicação no protocolo HTTP e tratamento de Servlets e JSPs, enquanto os outros componentes da arquitetura do GlassFish tratam das diversas tecnologias do <em>JEE</em> (Java Enterprise Edition)."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p16_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Arquitetura enterprise",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Com base no GlassFish, somos capazes de criar sistemas mais complexos, com uso de EJBs e transações distribuídas, além de obtermos ferramentas para gerenciamento de componentes corporativos, como mensagerias. O servidor também disponibiliza um ambiente de testes simplificado para <em>Web Services</em> do tipo SOAP."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Seguindo a arquitetura JEE, o ponto central do servidor é o contêiner EJB, que gerencia o ciclo de vida dos objetos distribuídos, além de intermediar a utilização de recursos do ambiente. A disponibilização de recursos para os EJBs é configurada através de arquivos XML e anotações de código, sempre por meio de identificadores no JNDI. Como todas as bibliotecas de middleware são gerenciadas pelo servidor, o processo é o mesmo para a grande maioria dos recursos. De modo geral, temos a criação do recurso, como um pool de conexões, por exemplo, e o registro no <em>JNDI</em>, em um primeiro instante, e a localização e utilização pelo contêiner, a partir das configurações definidas para os EJBs, no momento da execução do aplicativo. Entre as bibliotecas e os elementos gerais de middleware do GlassFish, podemos destacar a presença do <em>JDBC</em> (Jaca Database Connectivity), intermediando o acesso aos bancos de dados, e do <em>JMS</em> (Java Message Service), gerenciando o uso de mensagerias a partir de canais e filas, além de bibliotecas para o controle de transações locais e distribuídas, como <em>JTA</em> (Java Transaction API) e <em>JTS</em> (Java Transaction Service). Além dos componentes do GlassFish, e do Tomcat como módulo, a distribuição padrão inclui o serviço de mensageria <em>GlassFish Message Queue</em>, o banco de dados <em>Derby</em>, que também é conhecido como <em>Java DB</em>, e uma ferramenta de inicialização pelo console."
    },
    {
     "t": "p",
     "html": "Vejamos a seguir os níveis de diretórios do <em>Application Server GlassFish</em>:"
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
       "titulo": "bin",
       "html": "Contém apenas a ferramenta asadmin para inicialização pelo console e representa a divisão descrita. 2"
      },
      {
       "t": "cartao",
       "titulo": "glassfish",
       "html": "Diretório do servidor de aplicativos, com os componentes estruturais, arquivos de configuração e domínios estabelecidos. 3"
      },
      {
       "t": "cartao",
       "titulo": "javadb",
       "html": "Corresponde a uma distribuição do banco de dados Derby, contendo os subdiretórios bin e lib, com scripts de gerenciamento e bibliotecas. 4"
      },
      {
       "t": "cartao",
       "titulo": "mq",
       "html": "Contém os componentes da mensageria GlassFish MQ, além de diversos exemplos de utilização, disponibilizados no subdiretório examples."
      }
     ]
    },
    {
     "t": "p",
     "html": "Ao trabalhar com o <em>servidor GlassFish</em>, precisamos definir <em>domínios</em>, que são ambientes completos e independentes para a instalação e execução de aplicativos. Fazendo uma comparação com sistemas de gerenciamento de bancos de dados, como o Oracle, temos o equivalente a <em>instâncias</em> de execução."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Instalação do Glassfish",
       "html": "Um domínio padrão, com o nome <em>domain1</em>, é criado, e podemos iniciar o"
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p17_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "servidor a partir da linha de comando com o uso de <em>asadmin</em>, tendo como parâmetros a opção <em>start-domain</em> e o nome do domínio.",
     "destaque": true
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Tela inicial do Glassfish",
       "html": "Com o servidor iniciado, podemos acessar o domínio por meio da"
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p17_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "chamada para <em>localhost</em> na porta configurada, com o valor padrão <em>8080</em>, através de um navegador, enquanto o console administrativo utiliza a porta <em>4848</em>. Para encerrar a execução, basta invocar o mesmo programa (asadmin), com a utilização do parâmetro <em>stop-domain</em>, sendo ainda possível consultar os domínios cadastrados por meio da opção <em>list-</em> <em>domains</em>.",
     "destaque": true
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Interface administrativa do Glasfish",
       "html": "Observando a árvore de diretórios do servidor, temos subdiretórios para"
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p18_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "bibliotecas compartilhadas, módulos estruturais e programas administrativos (<em>bin</em>), entre outros. O mais importante para nós será o subdiretório <em>domains</em>, onde são definidas as estruturas de domínio do servidor. Entre os subdiretórios do domínio, temos um para a definição de configurações (<em>config</em>), podendo ser observado o arquivo <em>domain.xml</em>, com a definição de características gerais, como as portas de conexão utilizadas. Basicamente, apenas as portas de conexão precisam ser modificadas de forma manual para o domínio, ao nível do elemento <em>network-listeners</em>, de <em>domain.xml</em>, sendo todas as demais configurações efetuadas através do console administrativo, na porta <em>4848</em>. Por meio da interface administrativa, é possível executar diversas tarefas, como implantar os aplicativos, criar os pools de conexão com o banco de dados, gerenciar filas e canais da mensageria, definir identificadores JNDI, entre outras.",
     "destaque": true
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Gerenciamento de Clusters no Glassfish",
       "html": "Por meio da árvore de navegação, iniciada em <em>Common Tasks</em>, temos"
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p18_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "acesso rápido a todas as tarefas administrativas, como o gerenciamento de <em>Clusters</em>, por exemplo.",
     "destaque": true
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Gerenciamento do Glassfish por meio do Netbeans",
       "html": "Assim como no Tomcat, podemos acessar e configurar elementos"
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p18_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "básicos do GlassFish a partir do <em>NetBeans</em> por meio da aba <em>Services</em>.",
     "destaque": true
    }
   ]
  },
  {
   "id": "aplicativo-corporativo",
   "modulo": "Módulo 2 · Application Servers",
   "titulo": "Aplicativo corporativo",
   "blocos": [
    {
     "t": "p",
     "html": "Um aplicativo corporativo comporta elementos como <em>EJBs</em>, <em>Servlets</em> e <em>JSPs</em>. De forma geral, os objetos de negócio e as classes de acesso ao banco de dados são compactados em um arquivo <em>jar</em>, enquanto a interface Web é organizada em um arquivo <em>war</em>, sendo os dois arquivos compactados em um terceiro, com extensão <em>ear</em> (Enterprise Archive). A estrutura padrão para implantação é obedecida pelo NetBeans, quando criamos um projeto do tipo <em>Enterprise Application</em>. Na prática, são criados um projeto principal, com extensão <em>ear</em>, e dois projetos internos, com as extensões <em>jar</em> e <em>war</em>. Para implantar e testar o aplicativo, devemos utilizar sempre o projeto principal, representado por um triângulo. Uma estratégia simples de programação, dentro da arquitetura imposta pelo servidor, envolve a programação de classes <em>DAO</em> (Deta Access Object) para acesso ao banco de dados, e <em>EJBs</em>, com as regras de negócio, no projeto <em>jar</em>. Como o projeto trata da camada de negócios do sistema, não devem ser definidos elementos de interface neste nível."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Com a camada de negócios completa, ao nível do jar, podemos implementar a interface Web no projeto war, com a criação de elementos como Servlets e JSPs. Os elementos de interface não podem conter inteligência de negócios, funcionando como um simples canal de comunicação com o usuário e direcionador das solicitações efetuadas para a camada de negócios. Projetos mais simples, que não envolvem os <em>EJBs</em> e demais elementos corporativos, não precisam de um modelo tão robusto e podem ser definidos em termos de um simples aplicativo para Web, com extensão <em>war</em>. Nesse caso, os objetos de negócios e as classes de acesso ao banco de dados ficam no mesmo projeto, junto aos Servlets e JSPs."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Criação de aplicativo web no Netbens",
       "html": "Para a criação de um aplicativo Web simples, que pode ser executado"
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p19_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "tanto no Tomcat quanto no GlassFish, utilizamos um projeto do tipo <em>Web</em> <em>Application</em>. Ao executar um projeto Web ou corporativo, ele é implantado no servidor e exibido no navegador após a implantação. Se o servidor não estiver ativo, o NetBeans irá iniciá-lo automaticamente, antes de implantar o aplicativo.",
     "destaque": true
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Implantação de aplicativo no console do Glassfish",
       "html": "Para também implantar o aplicativo em um servidor externo, pode-se"
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p19_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "usar o console de administração do GlassFish, com o uso da opção <em>Deploy an Application</em>. Tudo o que precisamos fazer, na tela, é escolher o arquivo, com extensão <em>ear</em> ou <em>war</em>, e com o clique no botão <em>OK</em> será efetuada a implantação.",
     "destaque": true
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Gerenciamento de aplicativos no console do Glassfish",
       "html": "Para verificar os aplicativos instalados, basta acessar a opção"
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p19_4.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "<em>Applications</em> na árvore de navegação, onde são listados todos os nossos aplicativos, sendo possível ainda efetuar a remoção deles. Em termos práticos, devido à funcionalidade do <em>autodeploy</em>, temos a implantação do aplicativo com o simples <em>upload</em> de um arquivo, e a remoção ocorre com a exclusão do arquivo no servidor.",
     "destaque": true
    }
   ]
  },
  {
   "id": "modulo-2-quiz",
   "modulo": "Módulo 2 · Application Servers",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Em um ambiente corporativo, os objetos distribuídos são muito importantes para garantir a robustez do sistema, com o uso colaborativo de funcionalidades processadas de forma distribuída. Como estamos lidando com elementos em servidores distintos, é necessário um protocolo adequado, como no caso do CORBA, que utiliza o protocolo:",
     "alternativas": [
      {
       "letra": "A",
       "html": "IIOP"
      },
      {
       "letra": "B",
       "html": "SOAP"
      },
      {
       "letra": "C",
       "html": "RMI"
      },
      {
       "letra": "D",
       "html": "RMI -IIOP"
      },
      {
       "letra": "E",
       "html": "RPC"
      }
     ],
     "correta": "A",
     "explicacao": "A tecnologia CORBA foi uma das primeiras opções de objetos distribuídos aceita comercialmente. No ambiente CORBA, temos o descritor de serviços do tipo IDL, o registro e a localização pelo COS Naming, e o protocolo IIOP."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Quando utilizamos um servidor GlassFish, obtemos acesso a um grande conjunto de tecnologias Java, disponibilizado por meio de contêineres próprios. Dentre as diversas tecnologias presentes, qual delas é voltada para a comunicação com mensagerias?",
     "alternativas": [
      {
       "letra": "A",
       "html": "JDBC"
      },
      {
       "letra": "B",
       "html": "JMS"
      },
      {
       "letra": "C",
       "html": "JTA"
      },
      {
       "letra": "D",
       "html": "JTS"
      },
      {
       "letra": "E",
       "html": "JEE"
      }
     ],
     "correta": "B",
     "explicacao": "A tecnologia JMS (<em>Java Message Service</em>) constitui o <em>middleware</em> do ambiente Java para acesso a recursos de mensagerias. É um tipo de <em>middleware</em> que recebe a denominação MOM, ou <em>Message Oriented</em> <em>Middleware</em>."
    }
   ]
  },
  {
   "id": "aplicativos-web-no-netbeans",
   "modulo": "Módulo 3 · Aplicativos servidores com Servlet e JSP",
   "titulo": "Aplicativos web no Netbeans",
   "blocos": [
    {
     "t": "p",
     "html": "Neste vídeo, vamos aprender sobre os aplicativos web no Netbeans."
    },
    {
     "t": "p",
     "html": "Em nosso contexto de estudos, um aplicativo corporativo não será necessário, já que estamos analisando tecnologias voltadas para a camada Web. Precisaremos apenas de um aplicativo Web, com extensão <em>war</em>, e o uso de um servidor, como <em>Tomcat</em> ou <em>GlassFish</em>. Vamos criar um <em>projeto de testes</em>, conforme os passos apresentados a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p22_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Passo 1",
       "html": "Escolha o projeto do tipo <em>Web Application</em>, na categoria <em>Java Web</em>."
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p22_4.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p22_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Passo 2",
       "html": "Defina o nome do projeto (<em>WebTeste001</em>)."
      },
      {
       "t": "cartao",
       "titulo": "Passo 3",
       "html": "Escolha o servidor (<em>GlassFish</em>) e a versão do JEE (<em>Java EE 8 Web</em>)."
      }
     ]
    },
    {
     "t": "p",
     "html": "Ao término da execução desses passos, o novo projeto será apresentado na aba <em>Projects</em> do NetBeans. Pode ser necessário acrescentar manualmente a biblioteca <em>Java EE 8 API</em>, caso não esteja instalada. Observe que o arquivo <em>web.xml</em> não é apresentado na estrutura do projeto, o que se deve ao fato de termos utilizado o <em>JEE versão 8</em>, onde as configurações são efetuadas, em sua grande maioria, através de anotações no código Java. A seguir, apresentaremos algumas informações adicionais:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p23_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Web Pages",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Elementos interpretados, como <em>XHTML</em>, <em>JSP</em> (<em>Java Server Pages</em>), bibliotecas <em>Java Script</em> e folhas de estilo <em>CSS</em>. Estrutura do projeto"
    },
    {
     "t": "p",
     "html": "Source Packges",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Elementos compilados, definidos em temos de pacotes e classes Java, incluindo nossos <em>Servlets</em>."
    },
    {
     "t": "p",
     "html": "Libraries",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Bibliotecas Java requeridas pelo aplicativo Web.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Configuration Files",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Arquivos de configuração, como <em>MANIFEST.MF</em> e <em>web.xml</em>.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Agora podemos começar a criar os elementos constituintes de nosso sistema, incluindo <em>Servlets</em> e <em>JSPs</em>, e executar o projeto. Na execução, teremos a geração do arquivo <em>war</em>, o servidor será iniciado, caso ainda não esteja ativo, e o arquivo compilado será copiado para o diretório de <em>autodeploy</em>, ocorrendo a implantação do aplicativo e abertura do navegador no endereço correspondente ao <em>index.html</em>."
    }
   ]
  },
  {
   "id": "tecnologias-servlets-e-jsps",
   "modulo": "Módulo 3 · Aplicativos servidores com Servlet e JSP",
   "titulo": "Tecnologias Servlets e JSPS",
   "blocos": [
    {
     "t": "h3",
     "html": "Tecnologia de Servlets"
    },
    {
     "t": "p",
     "html": "Vamos aprender mais sobre tecnologia de Servlets? Assista ao vídeo a seguir."
    },
    {
     "t": "p",
     "html": "Podemos dizer que <em>Servlet</em> é um componente para a criação de serviços remotos, que estendem a funcionalidade de algum servidor específico. A tecnologia de Servlets foi criada como uma solução genérica para a definição de aplicativos hospedados em servidores, quaisquer que fossem os protocolos utilizados por eles, mas a especialização para o <em>HTTP</em> foi a que se tornou mais popular"
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "A classe HttpServlet, filha de GenericServlet, integra-se ao ambiente de execução do servidor através do contêiner Web, tirando proveito das tecnologias Java presentes ali, como pools de conexão, controle transacional e ferramentas de segurança. Quanto à comunicação com o usuário, a classe HttpServlet apresenta métodos para responder às chamadas dos tipos GET e POST no protocolo HTTP. Tudo que precisamos fazer é criar um descendente da classe <em>HttpServlet</em>, herdando toda a integração já existente com o ambiente, e alterar os métodos <em>doGet</em> e <em>doPost</em> para, através do polimorfismo, personalizar as respostas em nosso aplicativo às chamadas dos tipos <em>GET</em> e <em>POST</em>, respectivamente. Para definir um <em>Servlet no NetBeans</em>, adicione um <em>novo arquivo</em> e siga os passos apresentados:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p24_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Passo 1",
       "html": "Escolha o arquivo do tipo <em>Servlet</em> na categoria <em>Web</em>."
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p24_4.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p24_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Passo 2",
       "html": "Defina o nome do Servlet (<em>ServCalc</em>) e do pacote (<em>servlets</em>)."
      },
      {
       "t": "cartao",
       "titulo": "Psso 3",
       "html": "Finalize sem adicionar as informações ao arquivo <em>web.xml</em>."
      }
     ]
    },
    {
     "t": "p",
     "html": "Teremos o código de <em>ServCalc</em> no <em>editor de código</em> do NetBeans e devemos observar alguns detalhes, como o <em>código oculto</em> (editor-fold), que trata de um trecho de código escondido por meio de comentários no início e fim do bloco, com a visualização alternada através do clique sobre o sinal de <em>adição</em>, próximo à margem esquerda. O código oculto, para ServCalc, engloba os métodos <em>doGet</em> e <em>doPost</em>, responsáveis pela recepção de chamadas <em>HTTP</em> dos tipos <em>GET</em> e <em>POST</em>, respectivamente. No código gerado, ambos os métodos redirecionam para <em>processRequest</em>, fazendo com que GET e POST sejam tratados da mesma forma, algo que nem sempre é interessante, pois temos situações, como no processo de login, em que não devemos aceitar chamadas GET. O próximo passo será a alteração do método <em>processRequest</em>, para que corresponda ao processamento necessário em nosso aplicativo."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "protected void processRequest(HttpServletRequest request,\nHttpServletResponse response)\nthrows ServletException, IOException {\nresponse.setContentType(&quot;text/html;charset=UTF-8&quot;);\ntry (PrintWriter out = response.getWriter()) {\nint a = new Integer(request.getParameter(&quot;a&quot;));\nint b = new Integer(request.getParameter(&quot;b&quot;));\nout.println(&quot;&quot;);\nout.println(&quot;A soma de &quot; + a + &quot; e &quot; + b + &quot; será &quot; +\n(a + b));\nout.println(&quot;&quot;);\n}\n}"
    },
    {
     "t": "p",
     "html": "A assinatura do método <em>processRequest</em>, assim como ocorre em <em>doGet</em> e <em>doPost</em>, traz dois tipos de parâmetros:"
    },
    {
     "t": "p",
     "html": "Tipo HttpServletRequest"
    },
    {
     "t": "p",
     "html": "Com o nome request, para receber a requisição do usuário. Tipo HttpServletResponse",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Com o nome response, que será responsável pela resposta HTTP.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Iniciamos a implementação de <em>processRequest</em> com a definição do tipo de saída, que no caso é <em>HTML</em>, com codificação <em>UTF</em> <em>-</em><em>8</em>. Em seguida, iniciamos um bloco protegido, do tipo <em>try with resources</em>, em que o objeto de nome <em>out</em> recebe o canal de saída de <em>response</em>. Em meio ao bloco protegido, temos a recuperação dos parâmetros <em>a</em> e <em>b</em>, por meio do método <em>getParameter</em>, com a conversão para as variáveis inteiras de mesmo nome, o que é feito com base na classe <em>Integer</em>. Como o protocolo <em>HTTP</em> trabalha com valores do tipo texto, qualquer outro formato exigirá conversões ao nível do Java. Após a <em>recuperação</em> e a <em>conversão dos parâmetros da requisição</em>, efetuamos a montagem da resposta através do canal de saída, com base em chamadas ao método <em>println</em>, como se estivéssemos enviando a informação para o console. Nossa resposta será uma página <em>HTML</em> simples, com a presença da frase com a soma dos valores fornecidos. Para testar nosso Servlet, devemos executar o projeto e efetuar a chamada correta a partir do navegador, como no exemplo seguinte:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p25_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo de localhost:8080/WebTeste001/ServCalc?a=10&amp;b=15.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Devemos compreender como ocorre o direcionamento de fluxo, no protocolo HTTP, para a classe <em>ServCalc</em>. No formato original de mapeamento, deveríamos acrescentar uma entrada no arquivo <em>web.xml</em>, mas como estamos lidando com uma versão mais recente do contêiner, uma anotação <em>WebServlet</em>, aplicada à classe ServCalc, definirá o mapeamento necessário."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "@WebServlet(name = &quot;ServCalc&quot;, urlPatterns = {&quot;/ServCalc&quot;}) public class ServCalc extends\nHttpServlet {"
    },
    {
     "t": "p",
     "html": "A anotação <em>WebServlet</em> requer o <em>nome</em> do Servlet e o padrão de escrita da <em>URL</em> para o redirecionamento. Embora, tradicionalmente, sejam utilizados textos correspondentes ao nome da classe em si, essa não é uma regra, permitindo até mesmo a utilização de endereços dinâmicos na URL, com base em coringas, como no caso de &quot; <em>*.jsf</em> &quot;. Para que não seja necessário escrever o endereço completo a cada chamada, podemos alterar o arquivo <em>index.html</em>."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "p",
     "html": "Finalizando a modificação do <em>index</em> e executando novamente o aplicativo, teremos um formulário para a entrada dos valores e o botão de envio para o Servlet."
    },
    {
     "t": "h3",
     "html": "Tecnologia de JSPS"
    },
    {
     "t": "h3",
     "html": "Demonstração dos artefatos do JSP"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo a seguir para saber mais sobre a criação de página JSP."
    },
    {
     "t": "p",
     "html": "A criação de <em>Servlets</em> seria suficiente para prover as necessidades de todo e qualquer aplicativo Java Web, porém a construção de páginas diretamente no código pode se tornar desconfortável para os profissionais de design. O problema foi solucionado com um novo modelo de programação, em que os códigos Java são escritos dentro do conteúdo <em>HTML</em> ou <em>XML</em> por meio da tecnologia <em>JSP</em> (Java Server Pages). O processo para a criação de uma página <em>JSP</em> envolve apenas a adição de um arquivo, do tipo <em>JSP</em> na categoria <em>Web</em>. É necessário definir o nome do arquivo, <em>sem</em> acrescentar a extensão, e o novo componente ficará disponível na divisão <em>Web</em> Divisão Web Pages <em>Pages</em> do projeto, ou em um subdiretório especificado nela. Vamos criar uma <em>página JSP simples</em>, utilizando o nome <em>ListaCores</em>. Ela não irá fornecer nenhuma funcionalidade relevante para o sistema, mas permitirá que analisemos os elementos estruturais principais das páginas JSP."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p26_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n&lt;%@page contentType=&quot;text/html&quot; pageEncoding=&quot;UTF-8&quot;%&gt;\n&lt;%\nString[] cores = {&quot;vermelho&quot;,&quot;verde&quot;,&quot;azul&quot;};\nfor(String x: cores) {\nout.println(&quot;\n• &quot;+x+&quot;\n&quot;);\n}\n%&gt;"
    },
    {
     "t": "p",
     "html": "Vamos agora compreender melhor Diretivas, HTML e Scriptlet a seguir:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Diretivas",
       "html": "A primeira linha deste código é uma <em>diretiva</em>, no caso indicando o tipo de conteúdo e a página de acentuação que será adotada. Diretivas também são utilizadas para importar bibliotecas e definir a página de erro, entre diversas outras opções."
      },
      {
       "t": "cartao",
       "titulo": "HTML",
       "html": "Nas <em>linhas seguintes</em>, temos código <em>HTML</em> padrão, que irá compor a saída sem requerer interpretação no servidor. O que temos aqui é a definição da estrutura básica da página HTML e a inclusão de uma lista, com o uso do marcador <em>UL</em>."
      },
      {
       "t": "cartao",
       "titulo": "Scriptlet",
       "html": "Internamente ao marcador de lista, temos um bloco iniciado com os símbolos de menor e percentual e terminado com os símbolos de percentual e maior, definindo um trecho que é executado no servidor, com utilização de sintaxe Java, e que é conhecido como <em>Scriptlet</em>. No trecho de código do exemplo, temos a definição de um vetor de texto com nomes de cores, as quais serão impressas no conteúdo da página através do objeto <em>out</em>, implícito nas páginas <em>JSP</em>, como itens de lista."
      }
     ]
    },
    {
     "t": "p",
     "html": "Para testar nossa página JSP, vamos executar o projeto e efetuar a chamada correta a partir do navegador, como no exemplo seguinte. Estando tudo correto, teremos uma <em>página de resposta</em>."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p27_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Os objetos <em>request</em> e <em>response</em> também são implícitos para as páginas <em>JSP</em>, podendo ser utilizados da mesma forma que nos métodos doGet e doPost dos Servlets. Inclusive, devemos nos lembrar de que a página JSP é convertida em Servlet no primeiro acesso, logo o que muda é a forma de programar, e não a funcionalidade original."
    }
   ]
  },
  {
   "id": "controle-de-sessoes",
   "modulo": "Módulo 3 · Aplicativos servidores com Servlet e JSP",
   "titulo": "Controle de sessões",
   "blocos": [
    {
     "t": "p",
     "html": "As <em>sessões</em> HTTP são de grande utilidade no ambiente Web, provendo uma forma de manutenção de <em>estados</em> na troca de páginas, pois ao contrário dos sistemas desktop, com valores mantidos na alternância de janelas, a cada página temos um novo conjunto de variáveis, desconsiderando-se todas as existentes antes da requisição ser efetuada. Podemos controlar sessões de forma muito simples, com o uso da classe <em>HttpSession</em>, e um exemplo típico de utilização é no controle de login. Normalmente, temos um <em>Servlet</em> para a verificação do login, e a sessão deve ser obtida a partir do objeto de requisição, com a invocação do método <em>getSession</em>."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Nas páginas JSP, o controle de sessões é feito com o uso do objeto implícito session, da classe HttpSession. Para demonstrar o processo de login, vamos criar uma página <em>JSP</em>, que receberá o nome &quot; <em>Segura.jsp</em> &quot; e representará um recurso com acesso autenticado."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n&lt;%@page contentType=&quot;text/html&quot; pageEncoding=&quot;UTF-8&quot;%&gt;\n&lt;%\nif(session.getAttribute(&quot;usuario&quot;)==null)\nresponse.sendRedirect(&quot;Login.jsp&quot;);\nelse {\n%&gt;"
    }
   ]
  },
  {
   "id": "esta-e-uma-pagina-protegida",
   "modulo": "Módulo 3 · Aplicativos servidores com Servlet e JSP",
   "titulo": "Esta é uma página protegida!",
   "blocos": [
    {
     "t": "codigo",
     "linguagem": "",
     "html": "O usuário &lt;%=session.getAttribute(&quot;usuario&quot;)%&gt;\nestá logado.\n&lt;% } %&gt;"
    },
    {
     "t": "p",
     "html": "Enquanto os <em>parâmetros</em> da requisição HTTP assumem apenas valores do tipo texto, os <em>atributos</em> da sessão permitem guardar qualquer tipo de objeto. Embora seja possível a utilização de estruturas mais complexas, iremos utilizar apenas um elemento de texto. Na primeira parte do arquivo <em>JSP</em>, temos o teste para a existência do atributo &quot;usuário&quot; na sessão, e se ele não existir, isto significa que não há um usuário autenticado, devendo ocorrer o redirecionamento para a página de <em>login</em> através de <em>sendRedirect</em>. A seguir, temos os dois métodos de <em>redirecionamento</em> do Java para Web."
    },
    {
     "t": "p",
     "html": "Método sendRedirect"
    },
    {
     "t": "p",
     "html": "Possui a interface Envia um sinal de HttpServletResponse redirecionamento para o. Método forward"
    },
    {
     "t": "p",
     "html": "Possui a interface Redirecionamento ao nível RequestDispatcher do servidor., que ocorre de forma interna, com a navegador, gerando uma manutenção da requisição nova requisição. original e suas informações.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Ainda observando o código da página JSP, podemos notar que a instrução else é aberta antes do início do código HTML e fechada apenas no final, logo após a tag de finalização, significando que a página de resposta será processada apenas se o atributo usuário estiver presente na sessão, ou seja, se existir alguém autenticado no sistema. Quando ocorre a montagem da página, temos um retorno bastante simples, com a exibição do login corrente, obtido através de <em>getAttribute</em>, e um botão para efetuar o logout, ou desconexão, por meio de uma chamada para <em>ServletLogin</em>. Agora precisamos criar a <em>página de login</em>, que receberá o nome &quot; <em>Login.jsp</em> &quot;, e o Servlet responsável pelo controle das ações referentes aos processos de conexão e desconexão, que será chamado de <em>ServletLogin</em>."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n&lt;%@page contentType=&quot;text/html&quot; pageEncoding=&quot;UTF-8&quot;%&gt;"
    }
   ]
  },
  {
   "id": "acesso-ao-sistema",
   "modulo": "Módulo 3 · Aplicativos servidores com Servlet e JSP",
   "titulo": "Acesso ao Sistema",
   "blocos": [
    {
     "t": "codigo",
     "linguagem": "",
     "html": "Login:\nSenha:\n&lt;%\nif(request.getAttribute(&quot;erro&quot;)!=null) {\n%&gt;\nOcorreu um erro: &lt;%=request.getAttribute(&quot;erro&quot;)%&gt;\n&lt;%\n}\n%&gt;"
    },
    {
     "t": "p",
     "html": "Na primeira parte de <em>Login.jsp</em>, temos um formulário <em>HTML</em> bastante simples, contendo as informações que deverão ser enviadas para <em>ServletLogin</em> no processo de verificação, enquanto na segunda parte apresentamos mensagens de erro de autenticação. Note que a segunda parte será apresentada apenas se o <em>atributo</em> de <em>erro</em> estiver presente na chamada ao JSP, e que, por se tratar de um atributo, e não de um parâmetro, não permite o envio a partir do protocolo HTTP, mas apenas por meio do código do Servlet."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "@WebServlet(name = &quot;ServletLogin&quot;,\nurlPatterns = {&quot;/ServletLogin&quot;})\npublic class ServletLogin extends HttpServlet {\n@Override\nprotected void doPost(HttpServletRequest request,\nHttpServletResponse response)\nthrows ServletException, IOException {\nString acao = request.getParameter(&quot;acao&quot;);\nif(acao==null)\nthrow new ServletException(&quot;Parâmetro Requerido&quot;);\nHttpSession session = request.getSession();\nswitch(acao){\ncase &quot;conectar&quot;:\nif(request.getParameter(&quot;login&quot;).equals(&quot;admin&quot;)&amp;&amp;\nrequest.getParameter(&quot;senha&quot;).equals(&quot;123&quot;)){\nsession.setAttribute(&quot;usuario&quot;, &quot;Administrador&quot;);\nresponse.sendRedirect(&quot;Segura.jsp&quot;);\n} else {\nrequest.setAttribute(&quot;erro&quot;,&quot;Dados inválidos.&quot;);\nRequestDispatcher rd =\nrequest.getRequestDispatcher(&quot;Login.jsp&quot;);\nrd.forward(request,response);\n}\nbreak;\ncase &quot;desconectar&quot;:\nsession.invalidate();\nresponse.sendRedirect(&quot;index.html&quot;);\nbreak;\ndefault:\nthrow new ServletException(&quot;Parâmetro incorreto&quot;);\n}\n}\n}"
    },
    {
     "t": "p",
     "html": "Aqui estamos tratando de um processo de login muito simples, mas que, por se tratar de uma autenticação de usuário, deverá adotar apenas o método <em>doPost</em>. O parâmetro <em>acao</em>, indicando a solicitação de conexão ou desconexão, é obrigatório, sendo gerada uma exceção caso ele não seja fornecido. A partir de uma instrução <em>switch</em>, com base no parâmetro <em>acao</em>, temos a implementação da autenticação e da desconexão do sistema. Observe que o Java permite uso de texto para os desvios de fluxo do switch, mas apenas nas versões atuais da plataforma. Para responder à ação &quot; <em>conectar</em> &quot; é feito um teste, em que apenas o login &quot; <em>admin</em> &quot; e a senha com valor &quot; <em>123</em> &quot; permitirão a autenticação. Fornecidos os valores corretos, temos o acréscimo do atributo <em>usuario</em> à sessão, contendo o valor &quot; <em>Administrador</em> &quot;, e ocorre o redirecionamento para a página <em>Segura.jsp</em>."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Caso sejam fornecidas credenciais diferentes das estipuladas, será definido o atributo erro para a requisição, com a mensagem &quot;Dados Inválidos&quot;, e ocorrerá o retorno para Login.jsp, por meio de um redirecionamento interno. Quanto à resposta para a ação &quot;desconectar&quot;, temos um processo bem mais simples, com a chamada para o método invalidate, do objeto session, e o redirecionamento para a página index.hml. Com a utilização do método invalidate, a sessão atual é fechada, e os atributos associados à conexão do usuário são removidos da memória do servidor. Agora basta adicionar uma chamada para a página Segura.jsp em index.html. &lt;a href=&quot;Segura.jsp&quot;&gt;Pagina Segura&lt;/a &gt; As imagens a seguir apresentam o fluxo de execução do aplicativo, que normalmente ocorreria em uma tentativa de acesso à página segura."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p31_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Página Segura",
       "html": "Aplicativo com link para acesso a página segura."
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p31_4.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p31_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Acesso ao sistema",
       "html": "Página de login."
      },
      {
       "t": "cartao",
       "titulo": "Esta é uma página protegida",
       "html": "Login bem-sucedido na página protegida."
      }
     ]
    },
    {
     "t": "p",
     "html": "Embora seja um processo de autenticação muito simples, com valores prefixados, você pode alterá-lo facilmente para utilizar uma base de dados e senhas criptografadas."
    }
   ]
  },
  {
   "id": "modulo-3-quiz",
   "modulo": "Módulo 3 · Aplicativos servidores com Servlet e JSP",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Nas primeiras versões do servidor Tomcat, executávamos o mapeamento de Servlets através de arquivos XML. No entanto, as versões atuais de aplicativos Java Web usam a anotação WebServlet para efetuar o mapeamento. Qual atributo da anotação define o endereço Web para acessar o Servlet?",
     "alternativas": [
      {
       "letra": "A",
       "html": "name"
      },
      {
       "letra": "B",
       "html": "class"
      },
      {
       "letra": "C",
       "html": "urlPatterns"
      },
      {
       "letra": "D",
       "html": "link"
      },
      {
       "letra": "E",
       "html": "Location"
      }
     ],
     "correta": "C",
     "explicacao": "Por meio do atributo urlPatterns, é definido o endereço, ou conjunto de endereços, através de coringas, a partir de onde o fluxo de execução será direcionado para os métodos de resposta do Servlet."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "A tecnologia de páginas JSP permite mesclar HTML e Java em meio ao mesmo código, constituindo uma opção particularmente interessante para a definição do design. Qual o nome utilizado para os trechos de código escritos em Java nas páginas?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Diretiva"
      },
      {
       "letra": "B",
       "html": "Expression"
      },
      {
       "letra": "C",
       "html": "Comentário"
      },
      {
       "letra": "D",
       "html": "Scriptlet"
      },
      {
       "letra": "E",
       "html": "Componente"
      }
     ],
     "correta": "D",
     "explicacao": "Os trechos de código escritos em Java são chamados de Scriptlets, e os conteúdos são transcritos diretamente para o Servlet gerado pelo contêiner, diferentemente da parte HTML, que é transformada em instruções do tipo out.print."
    }
   ]
  },
  {
   "id": "o-conceito-de-middleware",
   "modulo": "Módulo 4 · Acesso a banco de dados com JDBC",
   "titulo": "O conceito de middleware",
   "blocos": [
    {
     "t": "h3",
     "html": "Middleware"
    },
    {
     "t": "p",
     "html": "Neste vídeo, vamos aprender sobre middleware."
    },
    {
     "t": "p",
     "html": "Para definirmos middleware, devemos entender os conceitos de:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Front-end",
       "html": "É a camada de software responsável pelo interfaceamento do sistema, com o uso de uma linguagem de programação. Aqui temos os aplicativos Java Web como opção de front-end."
      },
      {
       "t": "cartao",
       "titulo": "Back-end",
       "html": "Compreende o conjunto de tecnologias que pode ser acessado a partir de nosso front-end, mas que não pertence ao mesmo ambiente, como os bancos de dados e as mensagerias. Para nossos exemplos, iremos adotar o <em>banco de dados</em> Derby como back-end, com a consulta e manipulação de dados ocorrendo através do envio de comandos \\lta class=&quot;links&quot; title=&quot;&quot; data-toggle=&quot;tooltip&quot; dataoriginal-title=&quot;Structured Query Language&quot; &gt;;\\ltu &gt;;SQL\\lt/u &gt;;\\lt/a &gt;;, a partir do front-end. Vejamos um exemplo:"
      }
     ]
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "As mensagerias são outro bom exemplo de back-end, com uma arquitetura voltada para a comunicação assíncrona entre sistemas, efetuada por meio da troca de mensagens. Essa é uma tecnologia crucial para diversos sistemas corporativos, como os da rede bancária. Um grande problema, enfrentado pelas linguagens de programação mais antigas, é que deveríamos ter versões específicas do programa para acesso a cada tipo de servidor de banco de dados, como <em>Oracle</em>, <em>Informix</em>, <em>DB2</em> e <em>SQL Server</em>, entre diversos outros, o que também ocorria com relação aos sistemas de mensagerias, como, por exemplo, <em>MQ Series</em>, <em>JBoss MQ</em>, <em>Active MQ</em> e <em>Microsoft MQ</em>."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Com diferentes componentes para acesso e modelos de programação heterogêneos, a probabilidade de ocorrência de erros é simplesmente enorme, levando à necessidade de uma camada de software intermediária, responsável por promover a comunicação entre o front-end e o back-end. Foi definido o termo middleware para a classificação desse tipo de tecnologia, que permite integração de forma transparente e mudança de fornecedor com pouca ou nenhuma alteração de código. Podemos dizer que o <em>JDBC</em> (Java Database Connectivity) é o middleware do ambiente Java para acesso a bancos de dados. Ele permite que utilizemos produtos de diversos fornecedores, sem modificações no código do aplicativo, desde que os bancos de dados aceitem o uso de <em>SQL ANSI</em>. Entre as diversas opções de repositórios"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p35_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "existentes, temos o <em>Derby</em>, ou <em>Java DB</em>, um banco de dados relacional construído totalmente com tecnologia Java, que não depende de um servidor e faz parte da distribuição padrão do <em>JDK</em>. Apache Derby é um Lista de repositórios subprojeto do Apache DB, disponível sob licença Apache, e que pode ser embutido em programas Java, bem como utilizado para transações on-line. Podemos gerenciar nossos <em>bancos de dados Derby</em> de forma muito simples, através da aba <em>Services</em> do <em>NetBeans</em>, na divisão Databases."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Passo 1",
       "html": "Para criarmos um banco de dados, precisamos clicar com o botão direito"
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p35_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "sobre o driver <em>Java DB</em>, selecionável com a abertura da árvore de <em>Databases</em>, seguido da escolha da opção <em>Create Database</em>, no menu de contexto. Na janela que será aberta, efetuaremos o preenchimento do nome de nosso novo banco de dados com o valor &quot; <em>loja</em> &quot;, bem como usuário e senha, podendo também utilizar o valor &quot; <em>loja</em> &quot; para ambos.",
     "destaque": true
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Passo 2",
       "html": "Ao clicar no botão de confirmação, o banco de dados será criado e ficará"
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p35_4.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "disponível para conexão, através do driver <em>JDBC</em>. A conexão é identificada por sua <em>Connection String</em>, tendo como base o endereço de rede (<em>localhost</em>), a porta padrão (<em>1527</em>) e a instância que será utilizada (<em>loja</em>). A conexão é aberta com o duplo clique sobre o identificador, ou o clique com o botão direito e a escolha da opção <em>Connect</em>. Com o banco de dados aberto, podemos criar uma tabela, navegando até a divisão <em>Tables</em>, no esquema <em>LOJA</em>, e utilizando o clique com o botão direito para acessar a opção <em>Create Table</em> no menu de contexto.",
     "destaque": true
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Passo 3",
       "img": "imagens/backend-tema-03/fig-p36_1.jpg",
       "html": "Na janela que se abrirá, iremos configurar uma tabela de nome Produto, com os campos definidos de acordo com o quadro seguinte."
      },
      {
       "t": "cartao",
       "titulo": "Passo 4",
       "html": "Definindo o nome da tabela e adicionando os campos, teremos a"
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p36_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "configuração que pode ser observada a seguir, com o processo sendo finalizado através do clique em <em>OK</em>. Cada campo deve ser adicionado individualmente, com o clique em <em>Add Column</em>.",
     "destaque": true
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Passo 5",
       "html": "A tabela criada será acessada através de um novo nó, na árvore de"
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p36_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "navegação, abaixo de <em>Tables</em>, com o nome <em>Produto</em>. Utilizando o clique com o botão direito sobre o novo nó e escolhendo a opção <em>View Data</em>, teremos a abertura de uma área para execução de <em>SQL</em> e visualização de dados no editor de código, sendo possível acrescentar registros de forma visual com o uso de <em>ALT+I</em>, ou clique sobre o ícone referente. Nesta tela de inserção, podemos preencher os valores do novo registro, e se quisermos mais de um registro, basta clicar em <em>Add Row</em>. Ao final do preenchimento dos dados, clicamos em <em>OK</em> e o NetBeans executará os comandos <em>INSERT</em> necessários.",
     "destaque": true
    }
   ]
  },
  {
   "id": "acesso-ao-banco-de-dados-no-java",
   "modulo": "Módulo 4 · Acesso a banco de dados com JDBC",
   "titulo": "Acesso ao banco de dados no Java",
   "blocos": [
    {
     "t": "p",
     "html": "Assista ao vídeo abaixo para entender o acesso ao banco de dados no Java."
    },
    {
     "t": "p",
     "html": "Com relação à codificação Java, os componentes do <em>JDBC</em> estão presentes no pacote <em>java.sql</em>, e o processo para utilização segue quatro passos simples:"
    },
    {
     "t": "ul",
     "items": [
      "Instanciar a classe do driver de conexão.",
      "Obter uma conexão (<em>Connection</em>) a partir da Connection String, usuário e senha.",
      "Instanciar um executor de SQL (<em>Statement</em>).",
      "Executar os comandos <em>DML</em> (linguagem de manipulação de dados)."
     ]
    },
    {
     "t": "p",
     "html": "Para o comando de seleção existe mais um detalhe, que seria a recepção da consulta em um <em>ResultSet</em>, o que pode ser observado no trecho de código seguinte, no qual, com base na tabela criada anteriormente, efetuamos uma consulta aos dados inseridos."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "ArrayList listaDescricoes = new ArrayList&lt;&gt;();\n// passo 1\nClass.forName(&quot;org.apache.derby.jdbc.ClientDriver&quot;);\n// passo 2\nConnection c1 = DriverManager.getConnection(\n&quot;jdbc:derby://localhost:1527/loja&quot;,\n&quot;loja&quot;, &quot;loja&quot;);\n// passo 3\nStatement st = c1.createStatement();\n// passo 4 e recepção no ResultSet\nResultSet r1 = st.executeQuery(&quot;SELECT * FROM PRODUTO&quot;);\nwhile(r1.next())\nlistaDescricoes.add(&quot;Produto &quot; + r1.getInt(&quot;codigo&quot;)+\n&quot;: &quot; + r1.getString(&quot;nome&quot;));\nr1.close();\nst.close();\nc1.close();"
    },
    {
     "t": "p",
     "html": "No início do código, temos o driver Derby sendo instanciado a partir a partir de uma chamada para o método <em>forName</em>. Com o driver instanciado, ele fica disponível para o aplicativo, permitindo abrir as conexões com o banco de dados através de <em>JDBC</em>. Em seguida, é instanciada a conexão, por meio da chamada ao método <em>getConnection</em>, da classe <em>c1</em> <em>DriverManager</em>, e os parâmetros fornecidos são a <em>Connection String</em>, o <em>usuário</em> e a <em>senha</em>. Quanto à Connection String, ela pode variar muito, sendo iniciada pelo driver utilizado, seguido dos parâmetros específicos para aquele driver, que, no caso do Derby, são o endereço de rede, a porta e o nome do banco de dados. A partir da conexão c1, é gerado um executor de SQL de nome <em>st</em>, com a chamada para o método <em>createStatement</em>. Com o executor instanciado, realizamos uma consulta ao banco, através da invocação do método <em>executeQuery</em>, recebendo um <em>ResultSet</em>."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "As consultas ao banco são feitas com a utilização de executeQuery, mas os comandos para manipulação de dados são executados através de executeUpdate. Após a recepção da consulta no objeto de nome <em>r1</em>, podemos nos movimentar pelos registros, com o uso de <em>next</em>, e acessar cada campo pelo nome para a obtenção do valor, sempre lembrando de utilizar o método correto para o tipo do campo, como <em>getString</em> para texto e <em>getInt</em> para valores numéricos inteiros. Ao efetuar a consulta, o ResultSet fica posicionado antes do primeiro registro, na posição <em>BOF</em> (Beginning of File), e com o uso do comando <em>next</em> podemos mover para as posições seguintes, até atingir o final da consulta, na posição <em>EOF</em> (End of File). A cada registro visitado, adicionamos a descrição do produto ao ArrayList. Na parte final, devemos fechar os componentes JDBC, na ordem inversa daquela em que foram criados, já que existe dependência sucessiva entre eles."
    },
    {
     "t": "p",
     "html": "Caso a biblioteca JDBC,para o tipo de banco de dados escolhido não esteja presente no servidor, devemos adicioná-la ao projeto, ou ocorrerá erro durante a execução.",
     "destaque": true
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p38_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Para o nosso exemplo, podemos adicionar a biblioteca <em>Java</em> <em>DB Driver</em> clicando com o botão direito na divisão <em>Libraries</em> e usando a opção <em>Add Library</em>. Biblioteca",
     "destaque": true
    }
   ]
  },
  {
   "id": "dao-e-aplicativos-web",
   "modulo": "Módulo 4 · Acesso a banco de dados com JDBC",
   "titulo": "DAO e aplicativos web",
   "blocos": [
    {
     "t": "h3",
     "html": "Demonstração de uso de componentes JDBC"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo a seguir para saber mais sobre os aplicativos web com uso de DAO."
    },
    {
     "t": "h3",
     "html": "Data access object (DAO)"
    },
    {
     "t": "p",
     "html": "Agora que sabemos efetuar as operações sobre o banco de dados, seria interessante organizar a forma de programar, pois é fácil imaginar a dificuldade de manutenção em um sistema com dezenas de milhares de linhas de código Java, contendo diversos comandos SQL espalhados ao longo das linhas. A <em>linguagem Java</em> é orientada a objetos, e torna-se mais fácil representar uma tabela através de uma classe, onde suas instâncias corresponderão aos registros existentes."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "public class Produto {\npublic int codigo;\npublic String nome;\npublic int quantidade;\npublic Produto(){ }\npublic Produto(int codigo, String nome, int quantidade) {\nthis.codigo = codigo;\nthis.nome = nome;\nthis.quantidade = quantidade;\n}\n}"
    },
    {
     "t": "p",
     "html": "Com base na observação de que o SQL espalhado ao longo do código traz grandes dificuldades, foi desenvolvido o padrão DAO, com o objetivo de concentrar as instruções SQL em um único tipo de classe, o que permite o agrupamento e a reutilização dos diversos comandos relacionados ao banco de dados. Normalmente, temos uma classe DAO para cada classe de entidade relevante para o sistema."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "public class ProdutoDAO {\nprivate Connection getConnection() throws Exception{\nClass.forName(&quot;org.apache.derby.jdbc.ClientDriver&quot;);\nreturn DriverManager.getConnection(\n&quot;jdbc:derby://localhost:1527/loja&quot;,\n&quot;loja&quot;, &quot;loja&quot;);\n}\nprivate Statement getStatement() throws Exception{\nreturn getConnection().createStatement();\n}\nprivate void closeStatement(Statement st) throws Exception{\nst.getConnection().close();\n}\npublic List obterTodos(){\nArrayList lista = new ArrayList&lt;&gt;();\ntry {\nResultSet r1 = getStatement().executeQuery(\n&quot;SELECT * FROM PRODUTO&quot;);\nwhile(r1.next())\nlista.add(new Produto(r1.getInt(&quot;codigo&quot;),\nr1.getString(&quot;nome&quot;),r1.getInt(&quot;quantidade&quot;)));\ncloseStatement(r1.getStatement());\n}catch(Exception e){\n}\nreturn lista;\n}\n}"
    },
    {
     "t": "p",
     "html": "Inicialmente, criamos os métodos <em>getStatement</em> e <em>closeStatement</em> com o objetivo de gerar executores de SQL e eliminá-los, efetuando também as conexões e desconexões nos momentos necessários. Outro método é o <em>getConnection</em>, utilizado apenas para encapsular o processo de conexão com o banco."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "O método obterTodos irá retornar todos os registros da tabela Produto no formato de um ArrayList de entidades do tipo Produto. Primeiramente, é executado o SQL necessário para a consulta e, para cada registro obtido no cursor, é gerado um novo objeto da classe Produto e adicionado à lista de retorno. Podemos alterar o código de <em>ListaCores.jsp</em> para exibir o nome de cada produto."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n&lt;%@page import=&quot;model.Produto&quot;%&gt;\n&lt;%@page import=&quot;model.ProdutoDAO&quot;%&gt;\n&lt;%@page contentType=&quot;text/html&quot; pageEncoding=&quot;UTF-8&quot;%&gt;\n&lt;%\nProdutoDAO dao = new ProdutoDAO();\nfor (Produto p : dao.obterTodos()) {\nout.println(&quot;\n• &quot; + p.nome + &quot;\n&quot;);\n}\n%&gt;"
    },
    {
     "t": "p",
     "html": "A princípio, foi necessário importar as classes <em>Produto</em> e <em>ProdutoDAO</em>, com a utilização da diretiva <em>page</em>, viabilizando o uso delas no <em>Scriptlet</em>. A partir daí, bastou instanciar o <em>DAO</em>, efetuar a chamada para <em>obterTodos</em> e percorrer a coleção, acrescentando os itens de lista para cada produto recebido."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p40_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Agora que testamos o acesso ao banco de dados no ambiente Web, vamos acrescentar os métodos para efetuar a <em>inclusão</em> e a <em>exclusão</em> de produtos na classe <em>ProdutoDAO</em>."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "public void excluir(int codigo){\ntry {\nStatement st = getStatement();\nst.executeUpdate(\n&quot;DELETE FROM PRODUTO WHERE CODIGO = &quot;+\ncodigo);\ncloseStatement(st);\n}catch(Exception e){\n}\n}"
    },
    {
     "t": "p",
     "html": "Podemos observar que a exclusão utiliza um <em>Statement</em>, apenas com a observação de que em vez de utilizar <em>executeQuery</em>, como nas seleções de dados, adotamos o método <em>executeUpdate</em>, por se tratar de um comando DML. Com base no código fornecido, um comando SQL é montado, visando à exclusão do produto identificado pelo código."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "public void incluir(Produto p){\ntry {\nPreparedStatement ps = getConnection().prepareStatement(\n&quot;INSERT INTO PRODUTO VALUES(?,?,?)&quot;);\nps.setInt (1, p.codigo);\nps.setString(2, p.nome);\nps.setInt (3, p.quantidade);\nps.executeUpdate();\ncloseStatement(ps);\n}catch(Exception e){\n}\n}"
    },
    {
     "t": "p",
     "html": "Na inclusão, foi utilizado um elemento do tipo <em>PreparedStatement</em>, que permite a construção de comandos SQL parametrizados. O uso de parâmetros facilita a escrita do comando SQL, sem a preocupação com o uso de apóstrofe ou outro delimitador, sendo particularmente útil quando tivermos de trabalhar com datas."
    },
    {
     "t": "callout",
     "titulo": "Dica",
     "html": "Para definir os parâmetros, utilizamos pontos de interrogação, que assumem valores posicionais, a partir de um, o que é um pouco diferente da indexação dos vetores, que começa em zero. Os parâmetros são preenchidos com a chamada ao método correto de acordo com seus tipos, como <em>setInt</em> para inteiro e <em>setString</em> para texto. Após o preenchimento, devemos executar o comando SQL, com a chamada para <em>executeUpdate</em> no caso das instruções <em>INSERT</em>, <em>UPDATE</em> e <em>DELETE</em>, ou <em>executeQuery</em> para a instrução <em>SELECT</em>. Com a codificação completa para as classes Produto e ProdutoDAO, estamos preparados para implementar nossa interface cadastral com o uso de <em>Servlets</em> e <em>JSPs</em>."
    },
    {
     "t": "h3",
     "html": "Aplicativos web com uso de DAO"
    },
    {
     "t": "p",
     "html": "A construção de nosso aplicativo irá se concentrar na melhor utilização de <em>Servlets</em> e <em>JSPs</em>, ou seja, teremos o <em>Servlet</em> como um conversor de formatos e redirecionador de fluxo, enquanto o <em>JSP</em> será responsável pela construção da interface com o usuário."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p41_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Estrutura de construção",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Nosso sistema seguirá o padrão de desenvolvimento <em>Front Controller</em>, em que todas as requisições serão recebidas no Servlet, onde ocorrerão as conversões e os processamentos necessários, com o redirecionamento para a visualização correta ao final. Tendo como base o comportamento descrito, fica clara a necessidade de um parâmetro que permita diferenciar qual fluxo deverá ser executado, ao qual daremos o nome de “ <em>acao</em> ”. Vamos começar pela parte mais simples, acrescentando um arquivo do tipo <em>HTML File</em>, na categoria <em>HTML5/</em> <em>JavaScript</em>, com o nome <em>ProdutoDados</em>."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p42_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Arquivos",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Nossa página <em>HTML</em> será constituída apenas de um formulário, com campos de entrada para os atributos de <em>Produto</em>, além de um campo escondido (<em>hidden</em>) para definir o valor de <em>acao</em> como &quot; <em>inserirX</em> &quot;. Após o usuário preencher os dados e clicar no botão <em>incluir</em>, ocorrerá o envio pelo método <em>post</em> para o <em>Servlet</em>."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nCodigo:\nNome:\nQuantidade:"
    },
    {
     "t": "p",
     "html": "Em seguida, vamos adicionar um arquivo do tipo <em>JSP</em>, na categoria <em>Web</em>, com o nome <em>ProdutoLista</em>. A nova página será responsável pela exibição dos dados emitidos a partir do Servlet, além de apresentar links para inclusão e exclusão de produtos."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n&lt;%@page import=&quot;model.Produto&quot;%&gt;\n&lt;%@page import=&quot;java.util.ArrayList&quot;%&gt;\n&lt;%@page contentType=&quot;text/html&quot; pageEncoding=&quot;UTF-8&quot;%&gt;\nIncluir Produto\n&lt;%\nArrayList lista = (ArrayList)\nrequest.getAttribute(&quot;listaProduto&quot;);\nfor(Produto p: lista) {\n%&gt;\n&lt;% } %&gt;\ncodigo\nnome\nquantidade\nOpções\n&lt;%=p.codigo%&gt;\n&lt;%=p.nome%&gt;\n&lt;%=p.quantidade%&gt;\nexcluir"
    },
    {
     "t": "p",
     "html": "Na parte inicial da página, temos um link para a inclusão de produto, com a chamada para o Servlet, tendo o parâmetro <em>acao</em> com valor &quot; <em>incluir</em> &quot;. No nível do Servlet, o acesso corresponderá a um redirecionamento direto para a página <em>HTML</em> de cadastro. Em seguida, temos a criação de uma tabela para a exibição dos dados de cada produto, a partir de uma lista fornecida em um atributo da requisição. A tabela apresenta uma linha inicial com os nomes dos campos, e as demais linhas, com os valores, são criadas dinamicamente através do código do <em>Scriptlet</em>."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Como os atributos podem ser de qualquer tipo de objeto, é necessário efetuar o type cast ao recebê-los, via método getAttribute. Após resgatar a lista, executamos um <em>loop</em> do tipo <em>for each</em> para visitar todos os produtos da lista, e para cada um é executado o bloco de repetição. Note que o bloco, delimitado com o uso de chaves, contém elementos <em>HTML</em> e <em>Scriptlets</em>, uma técnica muito interessante, que nos permite aproveitar a melhor forma de escrita a cada ponto. Dentro do bloco, temos a construção de uma linha da tabela HTML, onde as colunas são preenchidas com o valor dos campos por meio de etiquetas de substituição, demarcadas com o uso dos símbolos de percentual e igual. Em termos práticos, a utilização de uma etiqueta de substituição equivale a um <em>Scriptlet</em> com o comando <em>out.print</em>."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n&lt;%-- Formas Equivalentes --%&gt;\n&lt;%= p.codigo %&gt;\n&lt;% out.print(p.codigo); %&gt;"
    },
    {
     "t": "p",
     "html": "Podemos observar como a combinação entre <em>HTML</em> e <em>etiquetas de substituição</em> é muito fluida, principalmente na montagem do link, em que cada linha terá um código diferente, fazendo referência ao produto corrente. O link de exclusão utiliza o parâmetro <em>acao</em> com valor &quot; <em>excluirX</em> &quot;, enquanto o parâmetro <em>codigo</em> recebe o valor dinamicamente. Agora chegou o momento de criar o <em>Servlet</em>, orquestrando a funcionalidade de nossas páginas e executando os processos necessários para cada chamada. Vamos adicionar um Servlet com o nome <em>ServletProduto</em>."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n@WebServlet(name = &quot;ServletProduto&quot;,\nurlPatterns = {&quot;/ServletProduto&quot;})\npublic class ServletProduto extends HttpServlet {\nprotected void processRequest(HttpServletRequest request,\nHttpServletResponse response)\nthrows ServletException, IOException {\nString acao = request.getParameter(&quot;acao&quot;);\nif(acao==null) acao=&quot;listar&quot;;\nString paginaDestino = (acao.equals(&quot;incluir&quot;))?\n&quot;ProdutoDados.html&quot; : &quot;ProdutoLista.jsp&quot;;\nProdutoDAO dao = new ProdutoDAO();\nswitch(acao){\ncase &quot;incluirX&quot;:\nint codigo = new Integer(request.getParameter(&quot;codigo&quot;));\nString nome = request.getParameter(&quot;nome&quot;);\nint quantidade = new Integer(\nrequest.getParameter(&quot;quantidade&quot;));\ndao.incluir(new Produto(codigo,nome,quantidade));\nbreak;\ncase &quot;excluirX&quot;:\ndao.excluir(new Integer(request.getParameter(&quot;codigo&quot;)));\nbreak;\n}\nif(!acao.equals(&quot;incluir&quot;)){\nrequest.setAttribute(&quot;listaProduto&quot;, dao.obterTodos());\n}\nrequest.getRequestDispatcher(paginaDestino).\nforward(request, response);\n}\n// O restante do código foi omitido\n}"
    },
    {
     "t": "p",
     "html": "O primeiro passo, na execução do Servlet, é a captura do parâmetro <em>acao</em>, e se ele não é fornecido, assumimos o valor padrão &quot; <em>listar</em> &quot;. Com base nesse parâmetro, teremos a escolha da página de destino, que será <em>ProdutoDados.html</em> para o início do processo de inclusão e <em>ProdutoLista.jsp</em> para as demais ações. Em seguida, é instanciado um objeto do tipo <em>ProdutoDAO</em>, com o nome <em>dao</em>, para dar suporte aos processos que devem ser iniciados nas ações. Para <em>acao</em> com o valor &quot; <em>incluirX</em> &quot;, capturamos os valores fornecidos via <em>HTTP</em>, efetuando a conversão para inteiro, quando necessário, e invocamos o método incluir, do objeto <em>dao</em>, com a passagem de uma instância de <em>Produto</em>, inicializada com os valores obtidos. Para o valor &quot; <em>excluirX</em> &quot;, resgatamos o valor do parâmetro <em>codigo</em>, convertendo para inteiro, e efetuamos uma chamada para o método <em>excluir</em>."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "A finalização do processo de inclusão, após o preenchimento dos dados e envio pelo usuário, bem como a exclusão de um registro e a simples listagem, direciona para a página ProdutoLista.jsp, onde deve ser resgatado o atributo listaProduto. Com base na necessidade, temos a chamada para setAttribute, no nível do Servlet, para qualquer ação que seja diferente do início da inclusão. Ao final, temos o redirecionamento para a página correta, com o método <em>forward</em>, e a construção da resposta ficará a cargo dela, completando o ciclo de resposta. Agora só precisamos efetuar a chamada correta"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-03/fig-p45_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "para o Servlet."
    },
    {
     "t": "p",
     "html": "A tela de listagem será apresentada, fornecendo também os links necessários para efetuar a inclusão e exclusão de produtos. Tela de listagem"
    }
   ]
  },
  {
   "id": "modulo-4-quiz",
   "modulo": "Módulo 4 · Acesso a banco de dados com JDBC",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "De modo geral, quando criamos uma classe DAO, temos a necessidade de criar os comandos SQL de inserção, alteração ou exclusão de forma dinâmica, tendo como base os atributos presentes nas entidades. Para evitar uma grande quantidade de conversões e concatenações ao longo do SQL, podemos trabalhar com uma classe do tipo:",
     "alternativas": [
      {
       "letra": "A",
       "html": "PreparedStatement"
      },
      {
       "letra": "B",
       "html": "ResultSet"
      },
      {
       "letra": "C",
       "html": "Statement"
      },
      {
       "letra": "D",
       "html": "Connection"
      },
      {
       "letra": "E",
       "html": "Exception"
      }
     ],
     "correta": "A",
     "explicacao": "A classe PreparedStatement permite definir comandos SQL parametrizados, sendo os parâmetros definidos de forma posicional, através de interrogações, e os valores preenchidos já no formato correto, com base em métodos como setInt e setString, evitando a necessidade de conversões manuais ou concatenações."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Um padrão de desenvolvimento muito utilizado na construção de sistemas Web é a concentração das chamadas em um ponto único, onde são feitas as conversões necessárias, a execução de métodos de negócios e o redirecionamento para a visualização correta. Qual o nome desse padrão de desenvolvimento?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Session Facade"
      },
      {
       "letra": "B",
       "html": "DAO"
      },
      {
       "letra": "C",
       "html": "Flyweight"
      },
      {
       "letra": "D",
       "html": "Front Controller"
      },
      {
       "letra": "E",
       "html": "Composite"
      }
     ],
     "correta": "D",
     "explicacao": "No ambiente Java Web, é comum a utilização do padrão Front Controller, que tem o objetivo de centralizar as chamadas efetuadas para o sistema, sendo frequente a utilização de Servlets na implementação."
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
     "html": "Neste estudo, analisamos dois servidores de grande relevância para a plataforma Java: o <em>Web Server</em> Tomcat e o <em>Application Server</em> GlassFish. Observamos como eles podem ser configurados e utilizados, além de compreender o formato correto para a geração de aplicativos para os servidores. Vimos que as tecnologias Servlet e JSP oferecem o suporte necessário para responder às solicitações do protocolo HTTP, além de permitirem a gerência de sessões, uma solução ao nível do servidor para a gerência de estados. Finalmente, entendemos o funcionamento do <em>middleware JDBC</em>, permitindo a criação de <em>sistema Java Web</em> com acesso a bancos de dados, implementando um exemplo que serve de base para a construção de sistemas cadastrais baseados em <em>Servlets</em> e <em>JSPs</em>."
    },
    {
     "t": "callout",
     "titulo": "Podcast",
     "html": "Agora, encerramos nosso estudo abordando um pouco mais sobre programação Servidor com Java."
    },
    {
     "t": "callout",
     "titulo": "Explore +",
     "html": "Para se aprofundar mais neste tema, sugerimos as seguintes leituras: • Manual do Application Server GlassFish, de 2017. • Tutorial de Servlet e JSP, apresentado pelo Journal Dev. • Introdução ao Desenvolvimento de Aplicações Web, disponível na página do NetBeans. • O que é JDBC: Drivers, Connections e consultas SQL, de Marco Behler."
    },
    {
     "t": "h3",
     "html": "Referências"
    },
    {
     "t": "p",
     "html": "CASSATI, J. P. <em>Programação servidor em sistemas web</em>. Rio de Janeiro: Estácio, 2016. CORNELL, G; HORSTMANN, C. <em>Core Java</em>. 8 ed. São Paulo: Pearson, 2010. DEITEL, P; DEITEL, H. AJAX. <em>Rich Internet Applications e Desenvolvimento Web para Programadores</em>. São Paulo: Pearson Education, 2009. DEITEL, P; DEITEL, H. JAVA. <em>Como programar</em>. 8 ed. São Paulo: Pearson, 2010. FONSECA, E. <em>Desenvolvimento de Software</em>. Rio de Janeiro: Estácio, 2015. MONSON -HAEFEL, R; BURKE, B. <em>Enterprise Java Beans 3.0</em>. 5th ed. USA: O’Reilly, 2006. SANTOS, F. <em>Programação I</em>. Rio de Janeiro: Estácio, 2017."
    }
   ]
  }
 ],
 "capa": "imagens/backend-tema-03/fig-p3_2.jpg"
};
