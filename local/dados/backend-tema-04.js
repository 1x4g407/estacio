window.TEMAS = window.TEMAS || {};
window.TEMAS["backend-tema-04"] = {
 "disciplina": "Desenvolvimento de Back-end",
 "tema": "Tema 4 - Persistência com Spring Data",
 "subtitulo": "Utilização do framework Spring para persistência de dados em bases relacionais e NoSQL, com base em exemplos do PostgreSQL e do MongoDB dentro da arquitetura MVC.",
 "autor": "Prof. Denis Cople",
 "online": "https://conteudo.ensineme.com.br/ti/04464?brand=estacio",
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
     "html": "A criação de sistemas com persistência em bancos de dados PostgreSQL e MongoDB, por meio do Spring Data, e de APIs REST como meios para a manipulação e consulta aos dados."
    },
    {
     "t": "h3",
     "html": "Preparação"
    },
    {
     "t": "p",
     "html": "Você precisa configurar o ambiente com a instalação do JDK e do Spring Tools Suite, além de fazer o download dos projetos desenvolvidos neste conteúdo."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "ul",
     "items": [
      "Descrever o funcionamento do framework Spring e do Spring Data.",
      "Empregar o Spring na construção de serviços REST para bases relacionais.",
      "Empregar o Spring na construção de serviços REST para bases NoSQL.",
      "Aplicar o Spring Boot para a construção de aplicativo com acesso a serviços REST."
     ]
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "Neste conteúdo, vamos abordar os elementos de persistência do framework Spring com base em Spring Data e JPA, utilizando o Spring Tools Suite. Inicialmente, veremos as características básicas do Spring e aprenderemos a construir um sistema Web padrão, baseado em rotas e controladores, persistindo os dados em base H2. Também demonstraremos a utilização do Postman para o teste de APIs REST e o uso de Retrofit para a comunicação com os serviços a partir do Java. Teremos a definição de uma camada de integração, englobando clientes para todas as APIs desenvolvidas, e criaremos um aplicativo Web, demonstrando a importância dos elementos de interoperabilidade na definição de arquiteturas complexas que envolvem múltiplos aplicativos em ambientes heterogêneos."
    }
   ]
  },
  {
   "id": "modulo-1",
   "modulo": "Módulo 1 · Spring framework",
   "titulo": "Spring framework",
   "blocos": [
    {
     "t": "h2",
     "html": "Características gerais"
    },
    {
     "t": "h3",
     "html": "Framework Spring e Spring Data"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e confira os principais pontos sobre este tópico."
    },
    {
     "t": "h3",
     "html": "Modularização do framework"
    },
    {
     "t": "p",
     "html": "Baseado em <em>código aberto</em>, o framework <em>Spring</em> é uma ferramenta de grande utilização no mercado de desenvolvimento para <em>Web</em> com base na plataforma <em>Java</em>. Além disso, implementa a <em>inversão de controle</em>, em que parte do fluxo de execução não é definido no código, mas efetuado a partir de um container no servidor. Ao utilizar essa abordagem, ocorre uma minimização do <em>acoplamento</em> no sistema e do esforço de programação necessário. A imagem a seguir ilustra os componentes do framework <em>Spring</em>:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p3_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Módulos do framework Spring."
    },
    {
     "t": "p",
     "html": "A base do núcleo é o <em>Core Container</em>, no qual temos as classes estruturais, suporte à injeção de dependências, acesso ao contexto de execução e comunicação com os componentes. Também é definida a sintaxe da Spring Expression Language (<em>SpEL</em>), utilizada na consulta e manipulação de componentes. Para acesso a diferentes tipos de middleware, como bancos de dados, temos o <em>Data Access/Integration</em>, que também oferece suporte ao controle transacional e mapeamento objeto-relacional. No módulo <em>Web</em>, temos componentes como Servlets e Portlets, para construir sistemas cliente-servidor baseados no protocolo HTTP, adotando sempre uma arquitetura MVC."
    },
    {
     "t": "h3",
     "html": "Construção de componentes X con fi guração do contexto de execução"
    },
    {
     "t": "p",
     "html": "No Spring, temos uma divisão clara entre a construção de componentes e a configuração do contexto de execução. De forma geral, os <em>componentes</em> são definidos por meio de <em>classes anotadas</em>, enquanto as <em>configurações</em> necessárias são definidas por meio de arquivos no formato <em>XML</em>. Podemos observar um arquivo de configuração utilizado pelo framework, no qual é preparado o <em>middleware</em> para a conexão com o <em>Derby Database</em>: Derby Database Apache Derby é um sistema de gerenciamento de banco de dados relacional Java que pode ser embutido em programas Java e usado para processamento de transações on-line."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "p",
     "html": "Aqui, temos a configuração de um gestor de <em>persistência</em>. É necessário dar atenção ao uso de <em>namespaces</em>. Após incluir todos os namespaces necessários, há as configurações. A mais simples é o contexto, com a definição do pacote a partir do qual os <em>beans</em> (componentes) serão pesquisados. Adotamos o valor <em>exemplo01</em>. A conexão com o banco de dados tem como base a classe <em>DriverManagerDataSource</em>. As propriedades necessárias são o driver do Derby, a URL de conexão, usuário e senha. A conexão é utilizada pela fábrica de gerenciadores, do tipo <em>LocalContainerEntityManagerFatoryBean</em>, fazendo a ponte com o driver JPA por meio da classe <em>EclipseLinkJpaVendorAdapter</em>. As <em>entidades</em> deverão ser criadas no pacote <em>exemplo01.model</em>, bem como os elementos que controlam a persistência. Por trabalhar com o JPA, o controle transacional será baseado na classe <em>JpaTransactionManager</em>."
    },
    {
     "t": "h3",
     "html": "Arquitetura de implementação"
    },
    {
     "t": "p",
     "html": "Observe que a camada <em>Model</em> será definida no pacote <em>exemplo01.model</em>, onde as entidades são criadas com o mapeamento <em>objeto-relacional</em> do <em>JPA</em>. Na entidade <em>Produto</em>, a anotação <em>Entity</em> garante a persistência em uma tabela de mesmo nome, e <em>Id</em> é o campo <em>chave primária</em>. Veja:"
    },
    {
     "t": "p",
     "html": "@Entity public class Produto { @Id public Integer codigo; public String nome; public Integer quantidade; public Produto() {} public Produto(Integer codigo, String nome, Integer quantidade){ this.codigo = codigo; this.nome = nome; this.quantidade = quantidade; } }"
    },
    {
     "t": "p",
     "html": "Implementaremos a persistência no padrão <em>DAO</em> (Data Access Object), segundo duas estratégias possíveis: a primeira seria uma <em>classe</em> definida como um <em>bean</em>, com a implementação dos métodos necessários, e a segunda utiliza uma interface <em>JpaRepository</em>, delegando para o Spring a criação desses métodos. Tendo como base a primeira estratégia, os componentes de persistência são <em>classes anotadas</em>, que utilizam o middleware de forma <em>automática</em>, como na classe <em>ProdutoConcreteDAO</em>, criada no pacote <em>exemplo01.model</em>. Veja:"
    },
    {
     "t": "p",
     "html": "@Component public class ProdutoConcreteDAO { @PersistenceContext private EntityManager em; public void save(Produto produto) { em.persist(produto); } public List fi ndAll() { return em.createQuery(&quot;SELECT p FROM Produto p&quot;).getResultList(); } }"
    },
    {
     "t": "p",
     "html": "Enquanto a anotação <em>Component</em> coloca a classe no contexto do Spring, ou seja, transforma-a em um <em>bean</em>, a anotação <em>PersistenceContext</em> obtém o gerenciador de entidades por meio da fábrica configurada anteriormente. O gerenciador será utilizado para consultar as entidades ou manipulá-las, como nos métodos <em>findAll</em> e <em>persist</em>. Na segunda estratégia, definimos uma <em>interface</em> de persistência e deixamos o Spring cuidar do resto. A nova abordagem diminui o esforço de programação, já que as ações comuns são criadas automaticamente. A interface <em>ProdutoDAO</em> demonstra a simplicidade do processo:"
    },
    {
     "t": "p",
     "html": "public interface ProdutoDAO extends JpaRepository { }"
    },
    {
     "t": "p",
     "html": "Nossa interface descende de <em>JpaRepository</em>, tendo como parâmetros de tipo a classe <em>Produto</em>, que representa a entidade, e a classe <em>Integer</em>, para a chave primária, sendo criada no pacote <em>exemplo01.model</em>. Agora, crie o controlador, utilizando o DAO e gerenciando as <em>transações</em>:"
    },
    {
     "t": "p",
     "html": "@Component public class GerenciadorProduto { @Autowired private ProdutoDAO produtoDAO; @Transactional public void add(Produto produto){ produtoDAO.persist(produto); } @Transactional(readOnly = true) public List fi ndAll(){ return produtoDAO. fi ndAll(); } }"
    },
    {
     "t": "p",
     "html": "A classe <em>GerenciadorProduto</em> pertence à camada <em>Controller</em>, no pacote <em>exemplo01.controller</em>. Utilizando a anotação <em>Autowired</em>, configuramos automaticamente nosso DAO. <em>Transactional</em> define uma transação gerenciada pelo contexto, podendo ser configurada como somente leitura, quando não modificamos valores. Agora, crie a <em>classe principal</em>, representada por:"
    },
    {
     "t": "p",
     "html": "public class ExemploSpring001 { public static void main(String[] args) { ClassPathXmlApplicationContext ctx = new ClassPathXmlApplicationContext(&quot;classpath:/spring.xml&quot;); GerenciadorProduto gerenciador = ctx.getBean(GerenciadorProduto.class); gerenciador.add(new Produto(&quot;A001&quot;,&quot;Caneta&quot;, 100)); gerenciador.add(new Produto(&quot;A002&quot;,&quot;Lapis&quot;, 230)); for(Produto p: gerenciador. fi ndAll()) System.out.println(p.getNome()); ctx.close(); } }"
    },
    {
     "t": "p",
     "html": "O <em>contexto</em> do Spring é recuperado, a partir do arquivo de configuração, na variável <em>ctx</em>, o que nos permite obter os <em>beans</em>. Note que, ao instanciar <em>GerenciadorProduto</em>, teremos a inclusão automática de <em>ProdutoDAO</em>, garantindo a persistência."
    },
    {
     "t": "h2",
     "html": "Spring Tools Suite"
    },
    {
     "t": "h3",
     "html": "Arquitetura MVC com Spring Framework"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e confira os principais pontos sobre este tópico."
    },
    {
     "t": "h3",
     "html": "Instalação e criação do projeto Persistencia001"
    },
    {
     "t": "p",
     "html": "Podemos criar aplicativos Spring no <em>Spring Tools Suite</em>, com base no <em>Eclipse</em>, que será baixado a partir do endereço <em>https://spring.io/tools</em>, com a instalação via <em>jar</em> executável, efetuando uma simples extração de arquivos. Temos a inclusão das dependências no arquivo <em>pom.xml.</em> Agora, crie o projeto na opção de menu <em>File (SpringToolSuite4.exe)</em>, seguida de <em>New</em> e <em>Spring Starter Project</em>, adotando o nome <em>Persistencia001</em>. Veja:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p6_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Criação de projeto Spring Boot."
    },
    {
     "t": "p",
     "html": "Clicando no botão <em>Next</em>, selecione os pacotes <em>Spring Data JPA</em> e <em>H2 Database</em>, que serão adicionados ao arquivo de configuração <em>pom.xml</em>:"
    },
    {
     "t": "p",
     "html": "H2 Database Banco de dados Open Source, que funciona em memória, com um console acessível pelo browser dentro do contexto da aplicação."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p6_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Escolha dos pacotes utilizados no projeto."
    },
    {
     "t": "p",
     "html": "Clique em <em>Finish</em>, e você terá um projeto <em>Spring Boot</em> bem estruturado, com inclusão do modelo objeto-relacional do JPA e banco de dados do tipo <em>H2</em>. Na execução padrão do Spring Boot, há um servidor na porta <em>8080</em>."
    },
    {
     "t": "h3",
     "html": "Implementação das camadas Model e Controller"
    },
    {
     "t": "p",
     "html": "Precisamos cuidar das camadas <em>Model</em> e <em>Controller</em>, adicionando a classe <em>Produto</em> e a interface <em>ProdutoDAO</em>, descritas anteriormente, ao pacote <em>com.persistencia.model</em>, além de copiar a classe <em>GerenciadorProduto</em> para o pacote <em>com.persistencia.controller</em>. Vejamos:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p7_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Estrutura do projeto Persistencia001."
    },
    {
     "t": "p",
     "html": "Observe que temos um banco em memória. Então precisamos alimentá-lo, criando o arquivo <em>import.sql</em>, em <em>src/main/resources</em>:"
    },
    {
     "t": "p",
     "html": "INSERT INTO PRODUTO(CODIGO,NOME,QUANTIDADE) VALUES (1,&#x27;BANANA&#x27;,1000); INSERT INTO PRODUTO(CODIGO,NOME,QUANTIDADE) VALUES (2,&#x27;MORANGO&#x27;,200); INSERT INTO PRODUTO(CODIGO,NOME,QUANTIDADE) VALUES (3,&#x27;LARANJA&#x27;,700);"
    },
    {
     "t": "p",
     "html": "Precisamos alterar a classe principal com o nome <em>Persistencia001Application</em>, em que é definido o aplicativo <em>Spring Boot</em>:"
    },
    {
     "t": "p",
     "html": "@SpringBootApplication public class Persistencia001Application { @Autowired GerenciadorProduto controle; public static void main(String[] args) { SpringApplication.run(Persistencia001Application.class, args); } @Bean public CommandLineRunner commandLineRunner(ApplicationContext ctx){ return args -&gt; { System.out.println(&quot;&lt;&lt;&lt; Veri fi cação da base de dados &gt;&gt;&gt;&quot;); controle.add(new Produto(101,&quot;ABACATE&quot;,2000)); for(Produto p: controle. fi ndAll()) { System.out.println(p.nome); } }; } }"
    },
    {
     "t": "p",
     "html": "A classe <em>Persistencia001Application</em> já estava anotada como <em>SpringBootApplication</em> na versão inicial, caracterizando-a como um aplicativo Spring Boot, o qual é iniciado no método <em>main</em> com a chamada para <em>run</em>, da classe <em>SpringApplication</em>. Segundo o comportamento padrão, temos um servidor embarcado na porta <em>8080</em>."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Como queremos testar as camadas Model e Controller, precisamos do controlador no contexto do Spring, mediante a anotação Autowired, e de um direcionamento para a linha de comando. Para alterar a execução, precisamos do método commandLineRunner, anotado como Bean, assumindo um processamento sequencial. Por meio da implementação <em>funcional</em>, o parâmetro <em>args</em> recebe uma sequência de comandos onde um produto é incluído, seguido da listagem dos nomes. O método <em>add</em> incluiu o produto, enquanto o método <em>findAll</em> retornou todos os produtos da base. Teste o projeto: clique com o <em>botão direito</em> sobre ele no <em>Package Explorer</em>, com a divisão esquerda do ambiente, e escolha <em>Run As</em>, seguido da opção <em>Spring Boot App</em>:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p8_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Acompanhamento da execução no Console. Temos uma camada na forma de. Redefiniremos a camada no modelo, com base em páginas <em>HTML</em>. <em>View</em> <em>linha de comando</em> <em>View</em> <em>Web</em>"
    },
    {
     "t": "h2",
     "html": "Rotas e controladores"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e confira os principais pontos sobre este tópico."
    },
    {
     "t": "h3",
     "html": "Criação do projeto Persistencia002"
    },
    {
     "t": "p",
     "html": "Crie o projeto, com os pacotes <em>com.persistencia</em>, <em>H2 Database</em>, <em>Spring Data JPA</em>, <em>Spring Web</em> e <em>Thymeleaf</em>. Observe: <em>Persistencia002</em> Bibliotecas utilizadas em Persistencia002."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p8_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "A biblioteca <em>Spring Web</em> permitirá a criação de controladores HTTP, e as páginas para resposta serão definidas em modelos do <em>Thymeleaf</em>. Podemos efetuar um teste, executando o projeto como <em>Spring Boot Application</em>, e o servidor ficará ativo na porta 8080. Como não há <em>rotas</em> definidas, a chamada ao endereço de base (<em>localhost:</em> <em>8080</em>) retornará um erro."
    },
    {
     "t": "p",
     "html": "rotas Endereços que iniciam ações nos controladores com subsequente redirecionamento para a página de resposta. Essa é uma estratégia adotada no Express, um servidor minimalista construído com NodeJS, sistemas Web com ASP.NET, e no Spring Boot, entre outros."
    },
    {
     "t": "h3",
     "html": "Implementação dos controladores"
    },
    {
     "t": "p",
     "html": "Adicione o pacote <em>com.persistencia.model</em> com a classe <em>Produto</em> e a interface <em>ProdutoDAO</em>, do exemplo anterior, aproveitando também o arquivo <em>import.sql</em>, no diretório <em>resources</em>. Em seguida, crie <em>ProdutoWebController</em> no pacote <em>com.persistencia.controller</em>. Veja:"
    },
    {
     "t": "p",
     "html": "@Controller @RequestMapping(&quot;/web/produtos&quot;) @EnableTransactionManagement public class ProdutoWebController { @Autowired ProdutoDAO dao; @RequestMapping(value=&quot;/dadosProduto&quot;, method=RequestMethod.GET) public ModelAndView dadosProduto() { return new ModelAndView(&quot;dadosProduto&quot;,&quot;produto&quot;, new Produto()); } @RequestMapping(value = &quot;/dadosProduto/{codigo}&quot;, method = RequestMethod.GET) public ModelAndView dadosProduto(@PathVariable(value=&quot;codigo&quot;) Integer codigo) { return new ModelAndView(&quot;dadosProduto&quot;,&quot;produto&quot;, dao. fi ndById(codigo).get()); } @RequestMapping(value=&quot;/dadosProduto&quot;, method=RequestMethod.POST) public String salvarProduto(@ModelAttribute Produto produto, ModelMap model) { dao.save(produto); model.addAttribute(&quot;produtos&quot;, dao. fi ndAll()); return &quot;listaProdutos&quot;; } @RequestMapping(value=&quot;/removeProduto&quot;, method=RequestMethod.GET) public String delProduto(@RequestParam(name=&quot;codigo&quot;) Integer codigoProduto, ModelMap model) { dao.deleteById(codigoProduto); model.addAttribute(&quot;produtos&quot;, dao. fi ndAll()); return &quot;listaProdutos&quot;; } @RequestMapping(value = &quot;/listaProdutos&quot;, method = RequestMethod.GET) public String listaProdutos(ModelMap model) { model.addAttribute(&quot;produtos&quot;, dao. fi ndAll()); return &quot;listaProdutos&quot;; } }"
    },
    {
     "t": "p",
     "html": "A anotação <em>Controller</em> define um controlador Web capaz de responder às solicitações <em>GET</em> e <em>POST</em> que serão utilizadas. <em>EnableTransactionManagement</em> habilita transações via container do Spring, e <em>RequestMapping</em> define a rota inicial de acesso. Como atributo, há apenas uma instância de <em>ProdutoDAO</em>, colocada no contexto do Spring pela anotação <em>Autowired</em>."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Ao adotar EnableTransactionManagement, as transações serão gerenciadas pelo contexto do Spring de forma automática. Cada método do controlador tem uma rota relativa para o acesso, bem como o método HTTP utilizado. Uma rota relativa é complementada pela inicial, como no método <em>listaProdutos</em>, com a rota de mesmo nome, resultando em <em>http://localhost:8080/web/produtos/listaProdutos</em>."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Há dois métodos sobrecarregados com o nome dadosProduto, ambos com rotas de mesmo nome, em modo GET, mas, no segundo, a rota é complementada com o código do produto. Para ambos, teremos a apresentação de um formulário HTML baseado em um template que também recebe o nome dadosProduto e que é preenchido com uma entidade vazia, no caso da inserção, ou com os dados da entidade atual, no caso da alteração. Observe o retorno utilizado, do tipo <em>ModelAndView</em>, em que temos o nome do <em>template</em>, <em>apelido</em> da entidade que será recuperada, e a <em>instância</em> da entidade. No caso da inserção, há apenas uma instância vazia, enquanto na alteração ocorre a consulta via <em>findById</em>, com o código da rota, recuperado via <em>PathVariable</em>. No método <em>salvarProduto</em>, que também responde na rota <em>dadosProduto</em>, mas, agora, via <em>POST</em>, fornecemos a resposta para o formulário anterior. Os dados enviados são recuperados no objeto produto devido ao uso de <em>ModelAttribute</em>, permitindo persistir a entidade recebida por meio do método <em>save</em>."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "A lista de produtos, obtida via findAll, é fornecida com o apelido produtos para o template por meio de um ModelMap. Para esse método, o retorno é o nome do template, que se chamará listaProdutos. O método para exclusão, que recebeu o nome <em>delProduto</em>, responderá na rota <em>removeProduto</em>, utilizando o modo <em>GET</em>, e terá como parâmetro da requisição o código da entidade. O parâmetro da requisição é associado a <em>codigoProduto</em> através de <em>RequestParam</em>, causando a exclusão do registro na chamada para <em>deleteById</em>. O restante do método preenche a lista de entidades e direciona para o template <em>listaProdutos</em>. Nosso último método tem o nome <em>listaProdutos</em>, respondendo na rota de mesmo nome, via modo <em>GET</em>, com a recuperação dos produtos e direcionamento para o template. Note que ele corresponde ao final do fluxo de execução dos métodos salvarProduto e delProduto."
    },
    {
     "t": "h2",
     "html": "Interface com Thymeleaf"
    },
    {
     "t": "h3",
     "html": "Sintaxe básica"
    },
    {
     "t": "p",
     "html": "Em nosso sistema, como estamos adotando, serão utilizados templates HTML para a construção da interface. Precisamos entender os <em>símbolos</em> usados no <em>Thymeleaf</em> Thymeleaf, segundo o padrão da <em>Standard Expression Syntax</em>. Vejamos a seguir os símbolos utilizados na sintaxe do Thymeleaf:"
    },
    {
     "t": "h3",
     "html": "${...}"
    },
    {
     "t": "p",
     "html": "Acessa o valor de uma variável, que pode ser local ou fornecida no Model."
    },
    {
     "t": "h3",
     "html": "*{...}"
    },
    {
     "t": "p",
     "html": "Seleciona o campo de um objeto."
    },
    {
     "t": "h3",
     "html": "#{...}"
    },
    {
     "t": "p",
     "html": "Recupera mensagens configuradas em um arquivo com extensão properties."
    },
    {
     "t": "h3",
     "html": "@{...}"
    },
    {
     "t": "p",
     "html": "Transforma o endereço da rota em uma URL válida."
    },
    {
     "t": "h3",
     "html": "~{...}"
    },
    {
     "t": "p",
     "html": "Insere o conteúdo de um fragmento HTML, viabilizando reuso no template."
    },
    {
     "t": "p",
     "html": "Uma característica positiva do Thymeleaf é a possibilidade de criar <em>templates</em> de fácil integração com Spring na sintaxe <em>HTML</em>."
    },
    {
     "t": "h3",
     "html": "Página inicial"
    },
    {
     "t": "p",
     "html": "Para resolver o problema na chamada para a <em>raiz</em>, vamos adicionar a classe <em>HomeController</em> ao pacote <em>com.persistencia.controller</em>:"
    },
    {
     "t": "p",
     "html": "@Controller public class HomeController { @GetMapping(&quot;/&quot;) public String showHome() { return &quot;home_tl&quot;; } } Temos o direcionamento para o template <em>home_tl</em> quando a <em>raiz</em> do site é requisitada no modo <em>GET</em>. Para criar o template, utilizamos o botão direito sobre o diretório <em>templates</em>, dentro de <em>resources</em>, seguido de <em>New</em> e <em>File</em>. Nesse caso, adotamos o nome <em>home_tl.html</em>. A extensão deve ser digitada, e o conteúdo do arquivo é apresentado a seguir:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "h2",
     "html": "Produtos"
    },
    {
     "t": "p",
     "html": "No início do template, utilizamos o namespace <em>th</em> para a inclusão da sintaxe empregada pelo <em>Thymeleaf</em>. A página conta apenas com um link para a listagem de produtos, no qual a rota é fornecida via <em>th:href</em> e corrigida pelo uso de <em>arroba</em>. Veja:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p11_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Estrutura parcial do projeto Persistencia002."
    },
    {
     "t": "p",
     "html": "Teste a exibição da página inicial pela opção <em>relaunch</em>, na barra de ferramentas da IDE, com um ícone mesclando os símbolos <em>stop</em> e <em>run</em>. Acesse o endereço <em>http://</em> <em>localhost:8080</em>:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p11_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Página inicial do sistema Persistencia002."
    },
    {
     "t": "h3",
     "html": "Implementação da interface Lista Produtos"
    },
    {
     "t": "p",
     "html": "Os controladores sempre fazem a associação com um modelo (<em>template</em>) para a construção da resposta no <em>retorno</em> do método, ou como primeiro parâmetro do construtor de um <em>ModelAndView</em>."
    },
    {
     "t": "p",
     "html": "Inicie a implementação dos modelos, criando os arquivos no diretório <em>templates</em>, a começar por <em>listaProdutos.html</em>. Observe:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "h2",
     "html": "Produtos"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "Novo Produto"
    },
    {
     "t": "p",
     "html": "valor Código: valor Quantidade: valor",
     "destaque": true
    },
    {
     "t": "p",
     "html": "O primeiro link aponta para a rota <em>/web/produtos/dadosProduto</em>, sem a complementação com o código, para iniciar o formulário em modo de inclusão. Em seguida, temos uma divisão da classe <em>container</em>, responsável por organizar os painéis que exibirão os dados."
    },
    {
     "t": "p",
     "html": "Para criar os painéis de dados, usamos <em>th:each</em>, com a definição da variável <em>produto</em>, que recebe cada uma das entidades do conjunto <em>produtos</em>, fornecido pelo controlador. Para cada ocorrência, temos o valor dos campos em elementos do tipo <em>span</em>."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "O texto é substituído pelo valor do campo, com a utilização de th:text, tendo ainda os links para a exclusão, com o código fornecido pelo parâmetro na requisição, e para a inclusão, em que acrescentamos o código do produto ao final da rota, por meio da variável de associação com o nome cod. Note que o uso de arroba é necessário para a conversão de todos os endereços. Com a utilização de uma folha de estilos, o visual da página ficará muito fluido, baseado em um container <em>flex</em>, que organizará as divisões de dados segundo um fluxo horizontal, com a quebra ocorrendo de acordo com as dimensões da janela. Para as divisões de dados, foi definida a classe <em>pnlProduto.</em> Teste a listagem antes, reinicie o servidor e clique sobre o link da página inicial. Veja:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p13_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Tela de listagem de produtos."
    },
    {
     "t": "h3",
     "html": "Implementação da interface Cadastro de Produto"
    },
    {
     "t": "p",
     "html": "Agora, vamos definir a tela de cadastramento, mas, antes, precisamos alterar a classe <em>Produto</em>, encapsulando seus atributos por meio de <em>getters</em> e <em>setters</em> – uma exigência para os <em>formulários</em>. Vamos lá:"
    },
    {
     "t": "p",
     "html": "@Entity public class Produto { @Id private Integer codigo; private String nome; private Integer quantidade; public Produto(){} public Produto(Integer codigo, String nome, Integer quantidade){ this.codigo = codigo; this.nome = nome; this.quantidade = quantidade; } public Integer getCodigo() { return codigo; } public void setCodigo(Integer codigo) { this.codigo = codigo; } public String getNome() { return nome; } public void setNome(String nome) { this.nome = nome; } public Integer getQuantidade() { return quantidade; } public void setQuantidade(Integer quantidade) { this.quantidade = quantidade; } }"
    },
    {
     "t": "p",
     "html": "Agora, vamos definir o modelo para cadastro, criando o arquivo <em>dadosProduto.html</em> no diretório <em>templates</em>:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "h2",
     "html": "Dados do Produto"
    },
    {
     "t": "p",
     "html": "Código"
    },
    {
     "t": "p",
     "html": "codigo"
    },
    {
     "t": "p",
     "html": "Nome"
    },
    {
     "t": "p",
     "html": "Quantidade"
    },
    {
     "t": "p",
     "html": "Salvar",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Aqui, temos um formulário integrado ao Spring, com base no objeto <em>produto</em>, que foi enviado a partir do controlador e recuperado através de <em>th:object</em>. A rota de destino para os dados será, no modo, associada via e corrigida para o endereço certo com a utilização de <em>arroba</em>. <em>/web/produtos/dadosProduto</em> <em>POST</em>"
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "<em>th:action</em> Definido o objeto do formulário, os campos de entrada são associados a seus atributos por meio da notação de asterisco, com a especificação do atributo entre chaves, juntamente com o uso de th:field. A configuração utilizada aqui efetuará o preenchimento automático dos dados, bem como associará corretamente os nomes dos campos para envio ao servidor. A chave primária não pode ser alterada. Como não há autoincremento, ela será digitada apenas na inserção, levando a uma exibição condicional. Por meio do uso de <em>th:if</em>, determinamos que um <em>input</em> do tipo <em>number</em> será exibido se o código do produto for nulo (<em>inserção</em>), enquanto para a <em>alteração</em> teremos o <em>span</em> contendo um elemento <em>hidden</em> e o código obtido via <em>th:text</em>. Aplicando o CSS, temos o formulário a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p14_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Tela de cadastro nos modos de inserção e alteração."
    }
   ]
  },
  {
   "id": "modulo-1-quiz",
   "modulo": "Módulo 1 · Spring framework",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "A arquitetura MVC é considerada um padrão de grande relevância no desenvolvimento de aplicativos cadastrais e é organizada de forma estrutural no framework Spring. Segundo o padrão arquitetural, qual camada deveria conter os componentes do tipo DAO?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Controller"
      },
      {
       "letra": "B",
       "html": "Abstraction"
      },
      {
       "letra": "C",
       "html": "Presentation"
      },
      {
       "letra": "D",
       "html": "View"
      },
      {
       "letra": "E",
       "html": "Model"
      }
     ],
     "correta": "E",
     "explicacao": "Como o DAO concentra as operações sobre o banco de dados, a camada Model, relacionada à persistência, seria a correta. A camada Controller concentra os objetos de negócio, e a camada View agrupa os elementos da interface de usuário. As camadas Presentation e Abstraction fazem parte de outro padrão arquitetural, denominado PAC (Presentation, Abstraction e Controller)."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "O framework Spring permite a inclusão de funcionalidades nas classes de forma simples, com base em anotações, as quais são reconhecidas pelo ferramental, gerando o código necessário para obter o funcionamento desejado. Qual anotação coloca o componente DAO no contexto de execução do Spring?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Controller"
      },
      {
       "letra": "B",
       "html": "Autowired"
      },
      {
       "letra": "C",
       "html": "Component"
      },
      {
       "letra": "D",
       "html": "RequestMapping"
      },
      {
       "letra": "E",
       "html": "Transactional"
      }
     ],
     "correta": "B",
     "explicacao": "Quando utilizamos Component para anotar uma classe, temos um elemento que pode se relacionar com o contêiner facilmente, por meio da anotação Autowired, que coloca um componente qualquer, como o DAO, no contexto de execução do Spring. Controller transforma a classe em um controlador, com as rotas para seus métodos mapeadas através de RequestMapping. Para habilitar o gerenciamento de transações, nosso controlador deve ser anotado com EnableTransactionManagement."
    }
   ]
  },
  {
   "id": "banco-de-dados-postgresql",
   "modulo": "Módulo 2 · Criação de um servidor REST para manipulação de dados",
   "titulo": "Banco de dados PostgreSQL",
   "blocos": [
    {
     "t": "h3",
     "html": "Modelo relacional"
    },
    {
     "t": "p",
     "html": "Na prática, um banco de dados relacional é um <em>repositório</em>. Utilizando a SQL, vamos criar a tabela <em>produto</em>:"
    },
    {
     "t": "p",
     "html": "CREATE TABLE PRODUTO(CODIGO INTEGER NOT NULL PRIMARY KEY, NOME VARCHAR(20), QUANTIDADE INTEGER);"
    },
    {
     "t": "p",
     "html": "Após a definição da estrutura de armazenamento, podemos utilizar os comandos para a <em>manipulação</em> de <em>registros</em>, como na <em>inclusão</em> do produto, efetuada por meio do <em>IN</em> <em>SERT</em>. Veja:"
    },
    {
     "t": "p",
     "html": "INSERT INTO PRODUTO (CODIGO, NOME, QUANTIDADE) VALUES (2, &quot;Morango&quot;, 200);"
    },
    {
     "t": "p",
     "html": "No ambiente de programação orientado a objetos, é necessário efetuar o mapeamento <em>objeto-relacional</em>, em que os conjuntos de registros são expressos como coleções de objetos – técnica que já utilizamos ao trabalhar com <em>Spring Data</em> e <em>JPA</em>."
    },
    {
     "t": "h3",
     "html": "Instalação do PostgreSQL"
    },
    {
     "t": "h3",
     "html": "Instalação do PostgreSQL e PGAdmin"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e confira os principais pontos sobre este tópico."
    },
    {
     "t": "p",
     "html": "Por que o PostgreSQL? Temos um servidor de <em>código aberto</em> com ampla utilização no mercado, que apresenta <em>opções avançadas</em>, como gatilhos e procedimentos armazenados."
    },
    {
     "t": "p",
     "html": "Acesse o endereço <em>https://www.postgresql.org/</em>, selecione um link para download de acordo com o sistema operacional, além da versão – aqui, utilizamos a 14.4. Durante a instalação, deve ser definida a senha do usuário <em>postgres</em> – sugerimos <em>admin123</em> – bem como a acentuação padrão, que será modificada para &quot; <em>Portuguese,</em> <em>Brazil</em> &quot;. Observe:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p18_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Tela do instalador grá fi co para o PostgreSQL."
    },
    {
     "t": "p",
     "html": "No, selecione o servidor que foi instalado, clique em e selecione a opção, na divisão <em>Database Drivers</em>, para fornecer suporte ao Java. Veja: <em>Stack Builder</em> <em>Next</em> <em>pgJDBC</em> Tela do instalador de complementos do PostgreSQL."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p18_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Ferramenta PGAdmin"
    },
    {
     "t": "p",
     "html": "A ferramenta administrativa do PostgreSQL é o <em>pgAdmin</em>. Para criar o banco, clique com o botão direito na divisão <em>Databases</em>, escolha a opção <em>Create</em>, seguida de <em>Datab</em> <em>ase</em>, e forneça o nome do banco – que, no caso, será <em>loja</em>:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p18_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Criação do banco de dados no pgAdmin."
    },
    {
     "t": "p",
     "html": "Utilize o usuário <em>postgres</em>. Com o banco <em>loja</em> selecionado na árvore de navegação (divisão <em>Databases</em>), escolha <em>Query Tool</em>, digitando, em seguida, o comando para criação de <em>PRODUTO</em>, do tópico anterior, e executando com <em>F5</em>."
    },
    {
     "t": "p",
     "html": "Podemos acionar o <em>Query Tool</em> a partir do menu <em>Tools</em>, utilizando o clique do botão direito sobre <em>loja</em> ou clicando no <em>ícone</em> da barra de ferramentas:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p18_4.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Indicação do ícone de abertura do Query Tool. Depois, utilize o comando <em>INSERT</em> para alimentar a tabela com alguns dados ou o conteúdo do arquivo <em>import.sql</em>, sempre com o uso de <em>F5</em> para execução. Por fim, utilize o comando <em>SELECT</em> para verificar a inclusão dos dados."
    },
    {
     "t": "p",
     "html": "Agora, crie a tabela <em>MOVIMENTO</em> para registrar as movimentações dos produtos:"
    },
    {
     "t": "p",
     "html": "CREATE TABLE MOVIMENTO (ID INTEGER NOT NULL PRIMARY KEY, CODIGO INTEGER NOT NULL REFERENCES PRODUTO(CODIGO), QUANTIDADE INTEGER, TIPO CHAR(1), DIA DATE);"
    },
    {
     "t": "p",
     "html": "O campo Tipo pode ser <em>E</em> (Entrada) ou <em>S</em> (Saída)."
    }
   ]
  },
  {
   "id": "tecnologia-rest",
   "modulo": "Módulo 2 · Criação de um servidor REST para manipulação de dados",
   "titulo": "Tecnologia REST",
   "blocos": [
    {
     "t": "h3",
     "html": "Criação do projeto Persistencia003"
    },
    {
     "t": "p",
     "html": "Vamos criar outro projeto, do tipo, adotando o nome <em>Persistencia003</em> e pacote <em>com.persistencia</em> – mesmo padrão utilizado nos exemplos <em>Spring Starter Project</em> anteriores. Para o novo projeto, selecionaremos as bibliotecas <em>Spring Data JPA</em>, <em>Spring Web</em> e <em>PostgreSQL Driver</em>."
    },
    {
     "t": "p",
     "html": "Crie o pacote <em>com.persistencia.model</em> no novo projeto, e copie para ele as classes <em>Produto</em> e <em>ProdutoDAO</em> do projeto <em>Persistencia002</em>. Posteriormente, nossa classe Produto sofrerá uma modificação, devido ao relacionamento com a nova classe, com o nome <em>Movimento</em>, que deverá ser criada no pacote <em>com.persistencia.model</em>. Observe:"
    },
    {
     "t": "p",
     "html": "@Entity @JsonIgnoreProperties({&quot;hibernateLazyInitializer&quot;,&quot;handler&quot;, &quot;produto&quot;}) public class Movimento { @Id @GeneratedValue(strategy = GenerationType.TABLE, generator = &quot;idGen&quot;) @TableGenerator(name = &quot;idGen&quot;, table = &quot;TAB_IDS&quot;) private Integer id; @ManyToOne @JoinColumn(name = &quot;codigo&quot;) private Produto produto; private Integer quantidade; private Character tipo; private Date dia; // Getters e Setters public Integer getId() { return id; } public void setId(Integer id) { this.id = id; } public Produto getProduto() { return produto; } public void setProduto(Produto produto) { this.produto = produto; } public Integer getQuantidade() { return quantidade; } public void setQuantidade(Integer quantidade) { this.quantidade = quantidade; } public Character getTipo() { return tipo; } public void setTipo(Character tipo) { this.tipo = tipo; } public Date getDia() { return dia; } public void setDia(Date dia) { this.dia = dia; } }"
    },
    {
     "t": "p",
     "html": "A nova entidade utiliza uma chave <em>autoincrementada</em>, no campo inteiro <em>id</em>, adotando estratégia baseada em tabela. O gerador, de nome <em>idGen</em>, define a tabela <em>TAB_IDS</em> como repositório de identificadores, por meio da anotação <em>TableGenerator</em>, ocorrendo a associação com o campo via <em>GeneratedValue</em>. Essa abordagem independe do tipo de banco de dados, já que não utiliza recursos de incremento ao nível da DDL ou sequências."
    },
    {
     "t": "p",
     "html": "Temos o <em>relacionamento</em> com a tabela <em>PRODUTO</em> por meio de um campo do tipo da entidade, com o nome <em>produto</em>. A anotação <em>ManyToOne</em> define a relação vista pelo lado do movimento, com a escolha do campo que determina o valor via <em>JoinColumn</em>. Há ainda uma anotação <em>JsonIgnoreProperties</em> para evitar a recursividade na relação bilateral, na qual instruímos o Hibernate (driver utilizado pelo JPA) a ignorar o campo <em>produto</em> nas consultas com retorno no formato <em>JSON</em> – algo que será necessário para implementar as respostas via <em>REST</em>."
    },
    {
     "t": "p",
     "html": "Altere a classe <em>Produto</em> de forma a incluir o relacionamento, acrescentando o campo <em>movimentos</em>:"
    },
    {
     "t": "p",
     "html": "@Entity @JsonIgnoreProperties({&quot;hibernateLazyInitializer&quot;,&quot;handler&quot;, &quot;movimentos&quot;}) public class Produto { @Id private Integer codigo; private String nome; private Integer quantidade; // Inclusão do relacionamento - Inicio @OneToMany(fetch = FetchType.LAZY, mappedBy = &quot;produto&quot;) private List movimentos; public List getMovimentos(){ return movimentos; } // Inclusão do relacionamento - Final public Produto(){} public Produto(Integer codigo, String nome, Integer quantidade){ this.codigo = codigo; this.nome = nome; this.quantidade = quantidade; } // Getters e Setters public Integer getCodigo() { return codigo; } public void setCodigo(Integer codigo) { this.codigo = codigo; } public String getNome() { return nome; } public void setNome(String nome) { this.nome = nome; } public Integer getQuantidade() { return quantidade; } public void setQuantidade(Integer quantidade) { this.quantidade = quantidade; } }"
    },
    {
     "t": "p",
     "html": "A relação exige uma anotação <em>OneToMany</em> sobre uma coleção de entidades do tipo <em>Movimento</em>, referenciada no campo <em>movimentos</em> e mapeada para o campo <em>produto</em> dos dependentes. Com a configuração <em>LAZY</em>, os valores são carregados apenas quando solicitados, e o encapsulamento em um <em>getter</em> garantirá que teremos somente leitura para a coleção. Novamente, utilizamos <em>JsonIgnoreProperties</em>, agora apontando para a coleção do relacionamento."
    },
    {
     "t": "p",
     "html": "Precisamos de um DAO para Movimento, que será criado em <em>com.persistencia.model</em>, com o nome <em>MovimentoDAO</em>, descendendo de <em>JpaRepository</em>:"
    },
    {
     "t": "p",
     "html": "public interface MovimentoDAO extends JpaRepository{ }"
    },
    {
     "t": "p",
     "html": "Você precisa alterar a conexão padrão com o banco de dados em <em>application.properties</em>, no diretório <em>resources</em>:"
    },
    {
     "t": "p",
     "html": "spring.jpa.database=POSTGRESQL spring.sql.init.platform=postgres spring.jpa.show-sql=true spring.jpa.hibernate.ddl-auto=update spring.datasource.url=jdbc:postgresql://localhost:5432/loja spring.datasource.username=postgres spring.datasource.password=admin123"
    },
    {
     "t": "p",
     "html": "<em>Atenção para sua password do postGreSQL.</em>"
    },
    {
     "t": "p",
     "html": "Além das duas opções iniciais, que definem o servidor como, temos a exibição dos comandos SQL no console do servidor (<em>show-sql</em>), estratégia para <em>PostgreSQL</em> criação de tabelas (<em>ddl-auto</em>) escolhida como <em>update</em>, url de conexão apontando para <em>loja</em>, no servidor local, nome do usuário e senha."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Algo que merece cuidado é a estratégia de criação, na qual o uso de create apaga e cria as tabelas a partir dos campos das entidades JPA, update cria as estruturas inexistentes, e none apenas utiliza as tabelas do banco. Podemos executar o servidor, que não terá páginas de acesso ainda, mas permitirá verificar se alguma configuração relacionada ao banco ou às entidades JPA está incorreta, já que o console apresentaria os erros. Como as tabelas <em>PRODUTO</em> e <em>MOVIMENTO</em> já existem no banco de dados, apenas a tabela de identificadores, com o nome <em>TAB_IDS</em>, será gerada na execução, podendo ser verificada com um comando <em>SELECT</em> sobre a nova tabela no <em>pgAdmin</em>."
    },
    {
     "t": "h3",
     "html": "Fundamentos do REST"
    },
    {
     "t": "h3",
     "html": "Fundamentos do REST e a ferramenta Postman"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e confira os principais pontos sobre este tópico."
    },
    {
     "t": "p",
     "html": "Ao contrário de um aplicativo Web, um serviço Web ou <em>Web Service</em> visa apenas o trânsito de dados entre cliente e servidor, sem a construção de uma interface de usuário."
    },
    {
     "t": "p",
     "html": "Os serviços do tipo <em>SOAP</em> (Simple Object Acces Protocol) se baseiam no protocolo de mesmo nome, com uso do formato <em>XML</em>."
    },
    {
     "t": "p",
     "html": "Já no tipo <em>RESTful</em>, os métodos do HTTP são utilizados para representar as operações efetuadas, segundo a arquitetura <em>REST</em> (Representational State Transfer), em que as entidades devem ser transmitidas no formato <em>JSON</em>."
    },
    {
     "t": "p",
     "html": "Para o REST, <em>GET</em> é utilizado para efetuar <em>consultas</em>, podendo ocorrer o retorno de uma entidade ou uma coleção."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "O endereço http://localhost:8080/produto retornaria todos os produtos da base, enquanto http://localhost:8080/produto/101 forneceria apenas o produto cujo código tem valor 101, devido ao acréscimo da chave no final do endereço. Na exclusão, é utilizado o método <em>DELETE</em>, com o identificador anexado ao final do endereço; ou seja, a chamada <em>http://localhost:8080/produto/101</em>, adotando o modo <em>D</em> <em>ELETE</em>, removeria o produto com código <em>101</em> da tabela. A captura do segmento final da rota, com o valor da chave, segue o padrão adotado anteriormente, com a utilização de <em>PathVariable</em>."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Tanto a inclusão quanto a alteração precisam de uma entidade fornecida no formato JSON, no corpo da chamada, sendo recuperada no controlador através de um parâmetro anotado como RequestBody. Em algumas implementações do REST, ambas as ações utilizam o endereço de base do serviço, ou seja, <em>http://localhost:8080/produto</em>. O método <em>POST</em> é utilizado para a inclusão de uma entidade, e <em>PUT</em>, para efetuar uma alteração. Mas outras incluem o identificador, no segmento final da chamada, para a alteração, da mesma forma que ocorre para a remoção, trazendo uma <em>semântica</em> mais adequada. A seguir observe as rotas de um serviço no modelo REST: /produto Modo: GET Objetivo: Consulta Exemplo de chamada: http://localhost:8080/produto"
    },
    {
     "t": "p",
     "html": "/produto/{codigo}"
    },
    {
     "t": "p",
     "html": "Modo: GET Objetivo: Consulta Exemplo de chamada: http://localhost:8080/produto/101",
     "destaque": true
    },
    {
     "t": "p",
     "html": "/produto"
    },
    {
     "t": "p",
     "html": "Modo: POST Objetivo: Inclusão Exemplo de chamada: http://localhost:8080/produto",
     "destaque": true
    },
    {
     "t": "p",
     "html": "/produto/{codigo}"
    },
    {
     "t": "p",
     "html": "Modo: PUT Objetivo: Alteração Exemplo de chamada: http://localhost:8080/ produto/101",
     "destaque": true
    },
    {
     "t": "p",
     "html": "/produto/{codigo}"
    },
    {
     "t": "p",
     "html": "Modo: DELETE Objetivo: Exclusão Exemplo de chamada: http://localhost:8080/ produto/101",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Ferramenta para Web Services RESTful – Postman"
    },
    {
     "t": "p",
     "html": "Um aplicativo interessante para Web Services RESTful é o <em>Postman</em>, que permite o uso de <em>todos</em> os métodos do HTTP. Ele deverá ser baixado no endereço <em>https://</em> <em>www.postman.com/downloads</em>."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p24_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Teste de serviços por meio do aplicativo Postman."
    },
    {
     "t": "p",
     "html": "Ao trabalhar com Postman, o primeiro passo é a criação de uma área de trabalho (<em>Workspace</em>), agrupando coleções de requisições. Após abrir o Workspace, devem ser definidas as <em>coleções</em>, adicionando as <em>requisições</em> relacionadas a cada uma delas."
    },
    {
     "t": "p",
     "html": "Ao nível de uma chamada específica, podemos efetuar as configurações necessárias, a começar pelo <em>método</em> HTTP utilizado, e clicar no botão <em>Send</em> para executar a requisição."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "O conceito de API ou Application Programming Interface pode ser descrito como um conjunto de funcionalidades oferecidas pelo sistema para programadores que desejam utilizá-las, o que garante o acesso controlado a determinadas funcionalidades. Quando definimos um <em>Web Service</em>, é comum termos um grande sistema por trás da interface de chamadas disponibilizada, permitindo o uso das informações e serviços sem a exposição dos métodos internos. Se os Web Services são do tipo <em>RESTful</em>, estamos construindo uma <em>API REST</em>. Você precisa compreender a sintaxe JSON! Por exemplo, os produtos da base de dados poderiam ser expressos no seguinte documento <em>JSON</em>, no qual a sintaxe nos fornece uma interpretação natural da estrutura:"
    },
    {
     "t": "p",
     "html": "{ &quot;produtos&quot;: [ {&quot;codigo&quot;: 1, &quot;nome&quot;: &quot;Lápis&quot;, &quot;quantidade&quot;: 500}, {&quot;codigo&quot;: 2, &quot;nome&quot;: &quot;Caneta&quot;, &quot;quantidade&quot;: 350}, {&quot;codigo&quot;: 3, &quot;nome&quot;: &quot;Borracha&quot;, &quot;quantidade&quot;: 400} ], &quot;total&quot;: 3 }"
    }
   ]
  },
  {
   "id": "api-rest-com-o-banco-de-dados-postgresql",
   "modulo": "Módulo 2 · Criação de um servidor REST para manipulação de dados",
   "titulo": "API REST com o banco de dados PostgreSQL",
   "blocos": [
    {
     "t": "h3",
     "html": "API REST para o PostgreSQL"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e confira os principais pontos sobre este tópico."
    },
    {
     "t": "h3",
     "html": "De fi nição da camada Controller"
    },
    {
     "t": "p",
     "html": "Agora, vamos à camada <em>Controller!</em> Inicie pela criação de <em>ProdutoService</em>, no pacote <em>com.persistencia.controller</em>:"
    },
    {
     "t": "p",
     "html": "@RestController @EnableTransactionManagement public class ProdutoService { @Autowired ProdutoDAO dao; @GetMapping(&quot;/produto&quot;) public List obterTodos(){ return dao. fi ndAll(); } @GetMapping(&quot;/produto/{codigo}&quot;) public Produto obterProduto(@PathVariable(value=&quot;codigo&quot;) Integer codigo){ return dao. fi ndById(codigo).get(); } @PostMapping(&quot;/produto&quot;) public void incluir(@RequestBody Produto produto){ dao.save(produto); } @PutMapping(&quot;/produto/{codigo}&quot;) public void alterar(@PathVariable(value=&quot;codigo&quot;) Integer codigo, @RequestBody Produto produto){ if( (dao. fi ndById(codigo).get()!=null) &amp;&amp; (produto.getCodigo()==codigo) ) dao.save(produto); } @DeleteMapping(&quot;/produto/{codigo}&quot;) public void remover(@PathVariable(value=&quot;codigo&quot;) Integer codigo){ dao.deleteById(codigo); } }"
    },
    {
     "t": "p",
     "html": "Ao utilizar <em>RestController</em>, definimos a classe como um Web Service <em>RESTful</em>, permitindo mapear rotas para seus métodos. O retorno desses métodos é transformado automaticamente para <em>JSON</em>."
    },
    {
     "t": "p",
     "html": "A transformação de JSON para Java, e vice-versa, atua sobre propriedades e atributos <em>públicos</em>. Nesse caso, é aconselhável o uso de <em>getters</em> e <em>setters</em>, de acordo com as boas práticas de programação, mas o uso de atributos simples não impediria a conversão necessária."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Para transformar atributos em propriedades, podemos clicar com o botão direito sobre o código, no editor, e escolher Source, seguido de Generate Getters and Setters. Como os métodos <em>obterTodos</em> e <em>obterProduto</em> são de consulta, foram configurados para o modo <em>GET</em>. O primeiro retorna o conjunto completo de produtos, por meio de uma chamada para <em>findAll</em>, enquanto o segundo retorna apenas um produto. A rota de <em>obterProduto</em> inclui o código no segmento final do endereço, com a captura do valor através da anotação <em>PathVariable</em>, permitindo a utilização na chamada para <em>findById</em>. O método <em>remover</em> utiliza a mesma rota de <em>obterProduto</em>, mas, agora, no modo <em>DELETE</em> do protocolo HTTP. Da mesma forma que para o método anterior, o código do produto é capturado e utilizado na remoção da base por meio da chamada para <em>deleteById</em>."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Como o JpaRepository permite tratar a alteração e a inclusão usando o mesmo comando – que, no caso, é o save –, os métodos alterar e incluir capturarão a entidade fornecida no corpo da requisição, por meio da anotação RequestBody, e invocarão o comando citado. Mas enquanto a inclusão ocorre na rota de base, com uso do modo <em>POST</em>, na alteração temos o código do produto no segmento final do endereço, no modo <em>PUT</em>. O código fornecido servirá apenas para validar a entidade na alteração, antes de persistir, evitando que ocorra uma inclusão indevida. Os métodos para manipulação de dados são do tipo <em>void</em>, ou seja, não retornam valores para o cliente, mas a execução bem-sucedida retorna uma resposta de código <em>2</em> <em>00</em> ou <em>HTTP OK</em>. Quanto aos métodos de consulta, no modo <em>GET</em> a resposta inclui os valores de retorno no corpo, adotando o formato <em>JSON</em>."
    },
    {
     "t": "h3",
     "html": "Teste do serviço utilizando Postman"
    },
    {
     "t": "h3",
     "html": "Coleção de requisições Produtos"
    },
    {
     "t": "p",
     "html": "Crie no Postman o grupo de trabalho <em>RestSpring</em>, em <em>Workspaces</em>, no qual utilizamos a opção <em>New Workspace</em>:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p26_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Gerência de Workspaces no Postman."
    },
    {
     "t": "p",
     "html": "Após, ative-o e crie uma coleção de requisições com o nome <em>Produtos</em>, clicando no sinal de <em>adição</em>:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p27_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Gerência de coleções de requisições no Postman."
    },
    {
     "t": "p",
     "html": "A criação da requisição é efetuada com a escolha da coleção <em>Produtos</em>. Clique no botão para opções adicionais, com o símbolo de <em>reticências</em>, seguido da opção <em>Add</em> <em>request</em>:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p27_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Adição de requisição na coleção."
    },
    {
     "t": "p",
     "html": "Para as chamadas de consulta e exclusão, toda informação necessária estará no endereço de acesso, enquanto inserção e alteração exigirão o fornecimento dos dados, no formato <em>JSON</em>, através do corpo da requisição."
    },
    {
     "t": "p",
     "html": "Como dados de teste, consideraremos o fragmento de código a seguir, que representa um <em>produto</em>, segundo a sintaxe <em>JSON</em>. Criaremos uma requisição com o nome <em>Incl</em> <em>usão</em>, apontando para o endereço <em>http://localhost:8080/produto</em>, no modo <em>POST</em>, e digitaremos os dados de nossa entidade na divisão <em>Body</em>, escolhendo o formato <em>raw</em> e tipo <em>JSON</em>. Veja:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "p",
     "html": "{ &quot;codigo&quot;: 4, &quot;nome&quot;: &quot;MANGA&quot;, &quot;quantidade&quot;:"
    },
    {
     "t": "p",
     "html": "Após iniciar a execução de nosso servidor (no Spring Tool –Persistencia003), basta efetuar a chamada da nova requisição, com o clique no botão <em>Send</em>. Teremos como retorno apenas uma resposta do tipo <em>Http 200 Ok</em> e um corpo vazio. É possível verificar a inclusão no PostgreSQL por meio do <em>pgAdmin</em>."
    },
    {
     "t": "p",
     "html": "Vamos criar a requisição com o nome <em>Consulta</em>, baseada no endereço <em>http://localhost:8080/produto</em>, modo <em>GET</em>, sem dados no corpo. Clicando no botão <em>Send</em>, teremos o retorno de todos os produtos, no formato <em>JSON</em>. Para obter um produto específico, basta adicionar o código ao endereço."
    },
    {
     "t": "p",
     "html": "Com relação à alteração, podemos criar uma requisição com o nome <em>Alteração</em>, no modo <em>PUT</em>, apontando para <em>http://localhost:8080/produto/4</em>, com a mesma configuração de <em>Inclusão</em> na divisão <em>Body</em>. Altere algum dos valores do código JSON original, clique no botão <em>Send</em>, e faça uma nova consulta para verificar como a alteração foi efetivada no banco de dados."
    },
    {
     "t": "p",
     "html": "Finalmente, a exclusão pode ser testada a partir de uma requisição com o nome <em>Exclusão</em>, que apontará para <em>http://localhost:8080/produto/4</em>, no modo <em>DELETE</em>, causando a remoção do produto de teste adicionado anteriormente."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Salve cada requisição, clicando no botão Save."
    },
    {
     "t": "h3",
     "html": "Coleção de requisições Movimentos"
    },
    {
     "t": "p",
     "html": "Agora, vamos tratar da movimentação de produtos. Para isso, crie a classe de dados <em>MovimentoVO</em> para sinalizar o sucesso ou a falha de cada operação de movimentação, no pacote <em>com.persistencia.controller</em>:"
    },
    {
     "t": "p",
     "html": "public class MovimentoVO { public Integer codigo; public Integer quantidade; public Character tipo; public Boolean sucesso = true; }"
    },
    {
     "t": "p",
     "html": "A classe será utilizada pelo controlador com o nome <em>MovimentoService</em>, que será criado no pacote <em>com.persistencia.controller</em>:"
    },
    {
     "t": "p",
     "html": "@RestController @EnableTransactionManagement public class MovimentoService { @Autowired ProdutoDAO prodDAO; @Autowired MovimentoDAO dao; @GetMapping(&quot;/movimento/{cod_prod}&quot;) public List obterMovimentos(@PathVariable(value=&quot;cod_prod&quot;) Integer codigo){ return prodDAO. fi ndById(codigo).get().getMovimentos(); } @PostMapping(&quot;/movimento&quot;) public MovimentoVO incluirMovimento(@RequestBody MovimentoVO dados){ Produto produto = prodDAO. fi ndById(dados.codigo).get(); if((dados.tipo==&#x27;S&#x27;)&amp;&amp;(dados.quantidade&gt;produto.getQuantidade())) dados.sucesso=false; else { dados.sucesso=true; produto.setQuantidade(produto.getQuantidade()+ dados.quantidade*(dados.tipo==&#x27;S&#x27;?-1:1)); Movimento movimento = new Movimento(); movimento.setDia(new Date()); movimento.setProduto(produto); movimento.setQuantidade(dados.quantidade); movimento.setTipo(dados.tipo); prodDAO.save(produto); dao.save(movimento); } return dados; } @DeleteMapping(&quot;/movimento/{cod_prod}/{id_mov}&quot;) public MovimentoVO excluirMovimento(@PathVariable(value=&quot;cod_prod&quot;) Integer codigo, @PathVariable(value=&quot;id_mov&quot;) Integer id){ Produto produto = prodDAO. fi ndById(codigo).get(); Movimento movimento = dao. fi ndById(id).get(); MovimentoVO dados = new MovimentoVO(); dados.codigo = codigo; dados.quantidade = movimento.getQuantidade(); dados.tipo = movimento.getTipo(); if((dados.tipo==&#x27;E&#x27;)&amp;&amp;(produto.getQuantidade()"
    },
    {
     "t": "p",
     "html": "Observe que um movimento de saída deve ser executado apenas se existirem produtos suficientes, e uma entrada só poderá ser excluída se não tornar a quantidade de produtos negativa."
    },
    {
     "t": "p",
     "html": "Note que temos dois gestores para persistência no serviço: o principal é um <em>MovimentoDAO</em>, e o secundário é do tipo <em>ProdutoDAO</em>, já que lidamos com ambas as tabelas."
    },
    {
     "t": "p",
     "html": "O método de consulta <em>obterMovimentos</em> responderá no modo <em>GET</em>, a partir de endereços no formato <em>http://localhost:8080/movimento/{cod_prod}</em>, onde <em>cod_prod</em> é o código do produto."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Como temos uma relação do tipo OneToMany em Produto, a forma mais simples de obter as movimentações é por meio de getMovimentos, ou seja, a partir do código do produto efetuamos a busca via prodDAO e retornamos seus movimentos."
    },
    {
     "t": "p",
     "html": "No caminho <em>http://localhost:8080/movimento</em>, em modo <em>POST</em>, ocorrerá o redirecionamento para <em>incluirMovimento</em>. Nesse caso, deve ser fornecido um <em>MovimentoVO</em>, no formato <em>JSON</em>, no <em>corpo</em> da requisição, tendo como <em>retorno</em> os dados de entrada, mas com o indicativo de sucesso ou falha da operação alimentado adequadamente."
    },
    {
     "t": "p",
     "html": "A partir do parâmetro <em>dados</em>, no método <em>incluirMovimento</em>, recuperamos o produto. Se for uma entrada ou existir quantidade suficiente para uma saída, o campo sucesso receberá <em>true</em>. Assim:"
    },
    {
     "t": "ul",
     "items": [
      "uma instância de Movimento é criada, utilizando os dados fornecidos e a data"
     ]
    },
    {
     "t": "p",
     "html": "corrente;"
    },
    {
     "t": "ul",
     "items": [
      "a quantidade de produtos é modi fi cada;",
      "tanto o produto quanto o movimento são persistidos."
     ]
    },
    {
     "t": "p",
     "html": "Com relação ao método <em>excluirMovimento</em>, que recebe, a partir do endereço de chamada, o código do produto e o <em>id</em> da movimentação, ocorrerá o acionamento no modo <em>DELETE</em>, para os endereços no formato <em>http://localhost:8080/movimento/{cod_prod}/{id_mov}</em>."
    },
    {
     "t": "p",
     "html": "O produto e o movimento são recuperados da base. Um objeto de <em>resposta</em> é instanciado e configurado com os dados da <em>movimentação</em>, iniciando-se a verificação da <em>co</em> <em>nsistência</em> em seguida."
    },
    {
     "t": "p",
     "html": "Novamente, podemos efetuar os testes através do <em>Postman</em>, agora com uma segunda coleção, adotando o nome <em>Movimentos</em>."
    },
    {
     "t": "p",
     "html": "Iniciaremos testando uma saída, criando a requisição de nome <em>Inclusão</em> no endereço <em>http://localhost:8080/movimento</em>, modo <em>POST</em>, e incluindo no corpo os dados de <em>Mo</em> <em>vimentoVO</em>, no formato <em>JSON</em>, com a operação de saída para um produto. Note que o indicador de sucesso é fornecido, mas terá o valor real indicado apenas no retorno. Assim, teremos:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "p",
     "html": "{ &quot;codigo&quot;: 1, &quot;quantidade&quot;: 100, &quot;tipo&quot;: &quot;S&quot;, &quot;sucesso&quot;: true }"
    },
    {
     "t": "p",
     "html": "Podemos verificar a alteração na quantidade de produtos a partir da chamada <em>Consulta</em>, na coleção <em>Produtos</em>, ou por meio do <em>pgAdmin</em>."
    },
    {
     "t": "p",
     "html": "Quanto à movimentação, vamos criar uma requisição <em>Consulta</em>, na coleção <em>Movimentos</em>, com endereço <em>http://localhost:8080/movimento/1</em>, modo <em>GET</em>, onde o número ao final representa o código do produto, para que o clique em <em>Send</em> retorne todos os movimentos para o produto."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Para testar a remoção do movimento, vamos criar a requisição de nome Exclusão, na coleção Movimentos, apontando para um endereço como http:// localhost:8080/movimento/1/101, no modo DELETE. Segundo a rota, o penúltimo segmento tem o código do produto, e o último tem o <em>id</em> do movimento. Mas como esse <em>id</em> é gerado automaticamente, será necessário executar a consulta para saber qual número utilizar na chamada. Agora, temos uma API REST completa para o controle de produtos e movimentações, com base em dois serviços, os quais podem ser utilizados por qualquer tecnologia com suporte ao HTTP, garantindo a <em>interoperabilidade</em> de nosso sistema."
    }
   ]
  },
  {
   "id": "modulo-2-quiz",
   "modulo": "Módulo 2 · Criação de um servidor REST para manipulação de dados",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Nos bancos de dados relacionais, como o PostgreSQL, a principal característica apresentada é a manutenção de relacionamentos de maneira consistente, com base em chaves estrangeiras, de forma a manter a integridade referencial. Ao nível do JPA, qual anotação define a relação do lado da entidade dependente?",
     "alternativas": [
      {
       "letra": "A",
       "html": "@ManyToOne"
      },
      {
       "letra": "B",
       "html": "@Entity"
      },
      {
       "letra": "C",
       "html": "@OneToMany"
      },
      {
       "letra": "D",
       "html": "@Id"
      },
      {
       "letra": "E",
       "html": "@ManyToMany"
      }
     ],
     "correta": "A",
     "explicacao": "Para as entidades JPA, um relacionamento de um-para-muitos deve ser anotado na entidade dependente, como @ManyToOne, com a recepção em uma instância da entidade principal. Já na principal, devemos ter @OneToMany, com uma coleção de dependentes. Com relação às demais, @ManyToMay define um relacionamento de muitos-para-muitos, no qual as duas entidades são fortes, @Entity define uma entidade, e @Id define a chave primária."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Uma API do tipo REST utiliza os métodos do protocolo HTTP e rotas de acesso para a consulta e manipulação de dados, com trânsito de informações preferencialmente no formato JSON. Qual seria o resultado de um acesso ao endereço http:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Consulta aos dados do aluno 101"
      },
      {
       "letra": "B",
       "html": "Inclusão do aluno 101"
      },
      {
       "letra": "C",
       "html": "Consulta aos dados de todos os alunos"
      },
      {
       "letra": "D",
       "html": "Exclusão do aluno 101"
      },
      {
       "letra": "E",
       "html": "Alteração dos dados do aluno 101"
      }
     ],
     "correta": "E",
     "explicacao": "Segundo o padrão REST, o acesso via GET se refere às consultas, POST permite a inclusão de uma entidade, PUT altera os dados da entidade, e DELETE efetua a remoção. A rota, formada pelo endereço de base seguido da chave primária, indicaria que o objetivo do acesso seria a alteração dos dados do aluno 101, com os novos dados enviados no corpo da requisição, utilizando o formato JSON."
    }
   ]
  },
  {
   "id": "banco-de-dados-mongodb",
   "modulo": "Módulo 3 · Implementação de uma API REST com Spring Data e MongoDB",
   "titulo": "Banco de dados MongoDB",
   "blocos": [
    {
     "t": "h3",
     "html": "Bases NoSQL"
    },
    {
     "t": "p",
     "html": "Algo que levou a uma grande popularização das bases NoSQL foi o <em>Big Data</em>, já que a manutenção de relacionamentos consistentes pode ser um problema para <em>grandes</em> <em>massas</em> de dados divididas em <em>clusters</em>."
    },
    {
     "t": "p",
     "html": "Adotando bases de dados NoSQL, comprometemos a consistência em favor da disponibilidade, velocidade, escalabilidade e tolerância ao particionamento, ocorrendo grande <em>heterogeneidade</em> nas estratégias arquiteturais."
    },
    {
     "t": "p",
     "html": "Boa parte das opções não oferece suporte às transações, com as alterações feitas apenas de forma local e repercutidas para os demais nós do cluster posteriormente, após alguns milissegundos."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Enquanto no modelo relacional definimos esquemas fixos para armazenagem, as estruturas de dados podem ser alteradas dinamicamente em bases NoSQL. O MongoDB assume uma arquitetura, na qual uma chave é associada a um documento – que pode ser uma notação de texto, como <em>XML</em> e <em>JSON</em>, ou algum <em>documental</em> formato binário, como <em>PDF</em>. Os documentos armazenados trazem alguma estrutura de <em>metadados</em> associada, levando à classificação dos dados como <em>semiestruturados</em>."
    },
    {
     "t": "h3",
     "html": "Instalação do MongoDB"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e confira os principais pontos sobre este tópico. Para trabalharmos com o <em>MongoDB</em>, vamos baixar e instalar uma <em>versão gratuita</em> no endereço <em>https://www.mongodb.com/try/download/community</em>. Escolha a versão adequada:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p34_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Download do MongoDB."
    },
    {
     "t": "p",
     "html": "Ao final da instalação, teremos o banco de dados instalado como um <em>serviço</em>, além de um aplicativo para gerência com o nome <em>MongoDB Compass</em>."
    },
    {
     "t": "p",
     "html": "Efetue a conexão e crie o banco de dados <em>loja</em>, com a coleção <em>livros</em>. Veja:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p34_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Criação da base no MongoDB por meio do gerenciador Compass."
    },
    {
     "t": "p",
     "html": "Agora, já podemos inserir alguns documentos no formato JSON, navegando até o banco criado na lateral esquerda e escolhendo a coleção <em>livros</em>. Após selecionar a coleção, clicamos na opção <em>Add Data</em>, seguida de <em>Insert Document</em>, abrindo a janela para digitação de documentos, conforme representado a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p34_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Inserção de registro por meio do Compass."
    },
    {
     "t": "p",
     "html": "A única restrição acerca dos documentos criados no MongoDB é a necessidade de um campo identificador com o nome <em>_id</em>, que pode ser um número ou texto definido na inserção, ou um identificador <em>gerado</em> <em>automaticamente</em>:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "p",
     "html": "{ &quot;_id&quot;: 101, &quot;isbn&quot;: &quot;978-8543004792&quot;, &quot;nome&quot;: &quot;Java: Como Programar&quot;, &quot;ano&quot;: 2016, &quot;editora&quot;: &quot;Pearson Universidades&quot;, &quot;autores&quot;: [ &quot;Paul Deitel&quot;, &quot;Harvey Deitel&quot; ] }"
    },
    {
     "t": "p",
     "html": "Podemos efetuar consultas no MongoDB usando a barra de pesquisa, digitando os comandos na sintaxe <em>JSON</em>, com base nos operadores disponíveis, e clicando no botão <em>Find</em>. A seguir, observe alguns operadores oferecidos pelo MongoDB e a utilização de cada um deles:"
    },
    {
     "t": "h3",
     "html": "$gt"
    },
    {
     "t": "p",
     "html": "Retorna quando o campo apresenta valor maior que o especificado.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "$lt"
    },
    {
     "t": "p",
     "html": "Retorna quando o campo apresenta valor menor que o especificado.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "$in"
    },
    {
     "t": "p",
     "html": "Verifica se combina com qualquer dos valores do vetor.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "$nin"
    },
    {
     "t": "p",
     "html": "Verifica se não ocorre combinação com qualquer dos valores do vetor.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "$and"
    },
    {
     "t": "p",
     "html": "Combinação lógica de condições com uso de and.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "$or"
    },
    {
     "t": "p",
     "html": "Combinação lógica de condições com uso de or.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "$exists"
    },
    {
     "t": "p",
     "html": "Retorna os documentos que apresentam determinado campo.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "$all"
    },
    {
     "t": "p",
     "html": "Verifica se todos os valores do vetor estão presentes.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "$size"
    },
    {
     "t": "p",
     "html": "Verifica se o campo, do tipo vetor, tem o tamanho especificado.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "$regex"
    },
    {
     "t": "p",
     "html": "Seleciona os documentos a partir de uma expressão regular.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Como um exemplo simples de pesquisa, poderíamos recuperar todos os livros publicados após o ano 2000, através do operador <em>$gt</em>, desta forma:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "p",
     "html": "{ano: {$gt: 2000}}"
    },
    {
     "t": "p",
     "html": "Devido à disposição dos campos na sintaxe JSON, operadores lógicos são utilizados de forma diferente da adotada nas sintaxes mais comuns. Eles são aplicados a vetores de operandos, e não na conexão entre eles. Podemos observar uma consulta mais complexa a seguir:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "p",
     "html": "{$or: [ {$and: [{ano: {$gt: 2000}}, {ano: {$lt: 2020}}]}, {autores: {$all: [&quot;Harvey Deitel&quot;, &quot;Paul Deitel&quot;]}} ]}"
    },
    {
     "t": "p",
     "html": "Observe o retorno dos livros que foram publicados após o ano 2000 e antes do ano 2020, ou onde todos os nomes do conjunto (<em>$all</em>) aparecem na lista de autores. Para a restrição do período de publicação, foi utilizado o conector <em>$and</em> (ambas condições verdadeiras), enquanto <em>$or</em> exigirá ao menos um filtro aceito."
    }
   ]
  },
  {
   "id": "spring-data-e-mongodb",
   "modulo": "Módulo 3 · Implementação de uma API REST com Spring Data e MongoDB",
   "titulo": "Spring Data e MongoDB",
   "blocos": [
    {
     "t": "h3",
     "html": "Criando um projeto Spring Data para o banco de dados MongoDB"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e confira os principais pontos sobre este tópico."
    },
    {
     "t": "h3",
     "html": "Criação do projeto Persistencia004"
    },
    {
     "t": "p",
     "html": "Visando experimentar o uso de Spring Data para o banco de dados MongoDB, vamos criar o projeto Persistencia004, do tipo Spring Starter Project, com artefato de mesmo nome."
    },
    {
     "t": "p",
     "html": "Para o nome do grupo e do pacote, será utilizado o valor com.persistencia. Também devemos incluir as bibliotecas Spring Data MongoDB e Spring Web. Assim, teremos:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p38_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seleção de bibliotecas para o projeto Persistencia004."
    },
    {
     "t": "p",
     "html": "Inicialmente, vamos configurar a conexão com o banco de dados MongoDB, por meio do arquivo <em>application.properties</em>, no diretório <em>resources</em>:"
    },
    {
     "t": "p",
     "html": "<em>spring.data.mongodb.host=localhost</em> <em>spring.data.mongodb.port=27017</em> <em>spring.data.mongodb.database=loja</em> <em>server.port=8081</em>"
    },
    {
     "t": "p",
     "html": "Temos a <em>conexão</em> com o MongoDB e a alteração da porta do aplicativo Spring Boot, de 8080 para <em>8081</em>, viabilizando sua execução em paralelo com o projeto Persistencia003."
    },
    {
     "t": "p",
     "html": "Crie a classe <em>Livro</em>, no pacote <em>com.persistencia.model</em>, iniciando a construção da camada de persistência:"
    },
    {
     "t": "p",
     "html": "@Document(collection = &quot;livros&quot;) public class Livro { @Transient public static fi nal String SEQUENCE_NAME = &quot;livro_sequence&quot;; @Id public Integer id; public String isbn; public String nome; public Integer ano; public String editora; public List autores = new ArrayList&lt;&gt;(); }"
    },
    {
     "t": "p",
     "html": "Utilizamos as <em>coleções</em> do MongoDB através da anotação <em>Document</em>. Da mesma forma que antes, definimos o identificador através da anotação <em>Id</em>, mas, agora, adotando o nome fixo <em>_id</em> ao nível do banco."
    },
    {
     "t": "p",
     "html": "Também podemos observar um campo estático <em>transiente</em>, ou seja, que não é persistido, com o nome <em>SEQUENCE_NAME</em> e valor <em>livro_sequence</em>. Esse campo será utilizado pela estratégia de geração de chaves autoincrementadas, cuja implementação será iniciada com a criação da classe <em>DataSequence</em> no pacote <em>com.persistencia.</em> <em>model</em>. Logo:"
    },
    {
     "t": "p",
     "html": "@Document(collection = &quot;data_sequences&quot;) public class DataSequence { @Id public String id; public Integer atual; }"
    },
    {
     "t": "p",
     "html": "A nova entidade será persistida na coleção <em>data_sequences</em>, efetuando a gravação do nome da sequência no campo <em>_id</em> e o valor corrente no campo <em>atual</em>. De acordo com uma estratégia de autoincremento baseada em sequências, teremos todas elas armazenadas na coleção descrita."
    },
    {
     "t": "p",
     "html": "Para operacionalizar o sistema de geração de chaves, precisaremos de um serviço para obtenção e atualização do valor da sequência. Crie a classe <em>DataSequenceServic</em> <em>e</em> no pacote <em>com.persistencia.model</em>:"
    },
    {
     "t": "p",
     "html": "@Service public class DataSequenceService { @Autowired private MongoOperations mongo; public Integer getValor(String seqName){ DataSequence contador = mongo. fi ndAndModify(Query.query(Criteria.where(&quot;_id&quot;).is(seqName)), new Update().inc(&quot;atual&quot;,1), FindAndModifyOptions.options().returnNew(true).upsert(true), DataSequence.class); return contador.atual; } }"
    },
    {
     "t": "p",
     "html": "Inicialmente, temos a caracterização da classe como um serviço, através da anotação <em>Service</em>, e instanciamos um executor de operações do tipo <em>MongoOperations</em>, no contexto do Spring. No método <em>getValor</em>, tendo como parâmetro o <em>nome da sequência</em>, podemos observar o executor sendo utilizado."
    },
    {
     "t": "p",
     "html": "A operação <em>FindAndmodify</em> buscará o documento no qual <em>_id</em> contém o nome da sequência, com base em um elemento do tipo <em>CriteriaQuery</em>, seguido da alteração, via <em>U</em> <em>pdate</em>, incrementando o valor do campo <em>atual</em>."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Temos também a opção de geração, em FindAndModifyOptions, quando ainda não existe uma referência para a sequência, e a obtenção como DataSequence. Ao final, teremos o retorno do valor corrente para o campo atual, após a modificação. O último elemento que criaremos, no pacote <em>com.persistencia.model</em>, será a interface com o nome <em>LivroDAO</em>, descendendo de <em>MongoRepository</em>. Vamos a ela:"
    },
    {
     "t": "p",
     "html": "public interface LivroDAO extends MongoRepository{}"
    },
    {
     "t": "h3",
     "html": "API REST para o banco NoSQL MongoDB"
    },
    {
     "t": "h3",
     "html": "API REST para o MongoDB"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e confira os principais pontos sobre este tópico."
    },
    {
     "t": "p",
     "html": "Criaremos a API REST por meio da classe <em>LivroService</em>, no pacote <em>com.persistencia.controller</em>:"
    },
    {
     "t": "p",
     "html": "@RestController @EnableTransactionManagement public class LivroService { @Autowired LivroDAO dao; @Autowired DataSequenceService seqService; @DeleteMapping(&quot;/livro/{id}&quot;) public void remover(@PathVariable(value=&quot;id&quot;) Integer id) { dao.deleteById(id); } @PutMapping(&quot;/livro&quot;) public void alterar(@RequestBody Livro livro) { dao.save(livro); } @PostMapping(&quot;/livro&quot;) public void incluir(@RequestBody Livro livro) { livro.id = seqService.getValor(Livro.SEQUENCE_NAME); dao.save(livro); } @GetMapping(&quot;/livro&quot;) public List obterTodos(){ return dao. fi ndAll(); } @GetMapping(&quot;/livro/{id}&quot;) public Livro obter(@PathVariable(value=&quot;id&quot;) Integer id){ return dao. fi ndById(id).get(); } }"
    },
    {
     "t": "p",
     "html": "Temos a definição do Web Service com controle transacional. Na sequência, instanciamos um gerenciador <em>LivroDAO</em> e um serviço <em>DataSequenceService</em> – ambos no contexto do Spring."
    },
    {
     "t": "p",
     "html": "Os métodos <em>remover</em> e <em>obter</em> trabalham com a mesma rota, em que o <em>id</em> do livro entra no último segmento do endereço e é capturado no parâmetro de mesmo nome através da anotação <em>PathVariable</em>. No entanto, <em>remover</em> responde no modo <em>DELETE</em>, efetuando a exclusão na base, enquanto <em>obter</em> responde a uma chamada <em>GET</em>, com o retorno do livro que corresponde ao <em>id</em>."
    },
    {
     "t": "p",
     "html": "Todas as demais chamadas respondem no endereço de base, sem a inclusão do <em>id</em>, com o retorno do conjunto completo de livros no modo <em>GET</em>, inclusão no modo <em>POST</em> e alteração via <em>PUT</em>."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Os métodos incluir e alterar recuperam os dados do livro através de RequestBody, mas, na inclusão, substituímos o id pelo valor autoincrementado, obtido a partir do serviço. Já podemos testar nossa API, mas, primeiro, precisamos abrir o <em>MongoDB Compass</em> e remover os livros adicionados manualmente. Para a remoção, basta passar o mouse sobre o documento e clicar sobre o ícone de uma lixeira que aparecerá no topo. Vamos abrir o <em>Postman</em>, acrescentar uma coleção de requisições com o nome <em>Livros</em> e adicionar a ela uma requisição do tipo <em>POST</em>, que apontará para <em>http://localhost:</em> <em>8081/livro</em>. O corpo da requisição deverá utilizar a configuração <em>RAW</em> e <em>JSON</em>, adotando o livro de exemplo do tópico acerca do MongoDB, neste mesmo módulo. Veja:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p41_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Con fi guração de chamada para inclusão de livro no Postman."
    },
    {
     "t": "p",
     "html": "Executando nosso servidor e clicando no botão <em>Send</em> do Postman, teremos a inserção do livro no MongoDB, assumindo para <em>_id</em> o valor <em>1</em>. Podemos verificar a criação do documento por meio da ferramenta <em>Compass</em>, bem como a definição de uma nova coleção para as sequências, com o nome <em>data_sequences</em>, gerada de forma automática na chamada do serviço."
    }
   ]
  },
  {
   "id": "modulo-3-quiz",
   "modulo": "Módulo 3 · Implementação de uma API REST com Spring Data e MongoDB",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "O banco de dados MongoDB é um bom exemplo de base NoSQL no modelo documental, com uso do formato JSON, inclusive ao nível dos comandos para busca. Diversos operadores foram definidos para efetuar buscas no ambiente, podendo ser utilizados tanto no modo programado quanto por meio da barra de busca do MongoDB Compass. Qual operador permite retornar os registros que não se encontram em determinado conjunto?",
     "alternativas": [
      {
       "letra": "A",
       "html": "$in"
      },
      {
       "letra": "B",
       "html": "$all"
      },
      {
       "letra": "C",
       "html": "$exists"
      },
      {
       "letra": "D",
       "html": "$nin"
      },
      {
       "letra": "E",
       "html": "$gt"
      }
     ],
     "correta": "D",
     "explicacao": "O operador para a operação requisitada seria $nin, equivalente ao NOT IN dos bancos relacionais, pois retorna o registro caso não ocorra a equivalência com os elementos que se encontram no conjunto (vetor). Para o caso contrário, em que há equivalência, teríamos $in, enquanto $all exige que todos os valores coincidam, e $exists verifica a existência do campo. Com relação a $gt, seria apenas um acrônimo para maior que, ou seja, verifica se o valor do campo é maior que o fornecido para comparação."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Na construção de uma API REST, temos diversas rotas dinâmicas, nas quais os identificadores de uma ou mais entidades são fornecidos através da rota, como nas operações de consulta a partir da chave primária. Qual anotação permite a recuperação do segmento da rota em um parâmetro no método de tratamento ao nível do controlador?",
     "alternativas": [
      {
       "letra": "A",
       "html": "@RequestParam"
      },
      {
       "letra": "B",
       "html": "@RequestMapping"
      },
      {
       "letra": "C",
       "html": "@PathVariable"
      },
      {
       "letra": "D",
       "html": "@RequestBody"
      },
      {
       "letra": "E",
       "html": "@ModelAttribute"
      }
     ],
     "correta": "C",
     "explicacao": "Para recuperar os identificadores fornecidos nos segmentos da rota, precisamos usar a anotação @PathVariable, podendo ser utilizado mais de um identificador para a mesma rota. Quanto às demais, @RequestParam recupera os dados enviados por um formulário padrão, @RequestBody recupera os dados do corpo da requisição, @ModelAttribute obtém os valores a partir do modelo da página, e @RequestMapping define a rota utilizada."
    }
   ]
  },
  {
   "id": "biblioteca-retrofit",
   "modulo": "Módulo 4 · Aplicação Spring Boot acessando uma API REST",
   "titulo": "Biblioteca Retrofit",
   "blocos": [
    {
     "t": "h2",
     "html": "Biblioteca Retro fi t"
    },
    {
     "t": "h3",
     "html": "Cliente REST com Retro fi t"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e confira os principais pontos sobre este tópico."
    },
    {
     "t": "h3",
     "html": "Criação do projeto Persistencia005"
    },
    {
     "t": "p",
     "html": "Embora seja possível utilizar um objeto de conexão padrão para obtenção dos dados, a adoção de bibliotecas como <em>Axios</em>, no ambiente <em>NodeJS</em>, e <em>Retrofit</em>, para a plataforma <em>Java</em>, permite o uso dos métodos do HTTP de forma simplificada. No caso da biblioteca <em>Retrofit</em>, ainda temos conversores do formato utilizado na transmissão, como <em>JSON</em>, para objetos <em>Java</em> ou Kotlin."
    },
    {
     "t": "p",
     "html": "Para efetuar um pequeno teste da biblioteca <em>Retrofit</em>, vamos criar um projeto padrão console, clicando no menu <em>File</em>, seguido de <em>New</em> e <em>Java Project</em>, o que abrirá o assistente de criação, onde deverão ser executados os seguintes passos:"
    },
    {
     "t": "h3",
     "html": "Maven maven- Project archetype- quickstart"
    },
    {
     "t": "p",
     "html": "Escolha a Selecione <em>maven-</em> opção <em>Maven</em> <em>archetype-</em> <em>Project</em>, <em>quickstart</em> dentro do (apache) como grupo modelo Maven, e estrutural do clique em <em>Ne</em> projeto e clique <em>xt</em>, na tela em <em>Next</em>."
    },
    {
     "t": "h3",
     "html": "Finish"
    },
    {
     "t": "p",
     "html": "inicial e na seguinte, chegando na escolha de modelo. Chegando à última tela do assistente, utilize o valor <em>persistenci</em> <em>a</em> para o grupo e <em>P</em> <em>ersistencia005</em> Assim, teremos: para o artefato, clicando em <em>Finish</em> para gerar o projeto."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p45_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Primeiro passo para a criação de aplicativo Maven padrão."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p45_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Segundo passo para a criação de aplicativo Maven padrão."
    },
    {
     "t": "p",
     "html": "Observe também o terceiro passo:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p45_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Terceiro passo para a criação de aplicativo Maven padrão."
    },
    {
     "t": "h3",
     "html": "Inclusão da Biblioteca Retro fi t"
    },
    {
     "t": "p",
     "html": "Agora, crie uma nova versão da entidade <em>Livro</em>, no pacote <em>com.persistencia.model</em>:"
    },
    {
     "t": "p",
     "html": "public class Livro { public Integer id; public String isbn; public String nome; public Integer ano; public String editora; public List autores = new ArrayList&lt;&gt;(); }"
    },
    {
     "t": "p",
     "html": "Depois, você pode criar o cliente para comunicação. Será necessário incluir algumas dependências no arquivo pom.xml na divisão dependencies, onde já teremos o JUnit:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "p",
     "html": "junit junit 4.11 test"
    },
    {
     "t": "p",
     "html": "com.squareup.retro fi t2 retro fi t 2.9.0"
    },
    {
     "t": "p",
     "html": "com.squareup.retro fi t2 converter-jackson 2.9.0 Com a modificação efetuada, incluímos a biblioteca <em>Retrofit</em>, bem como o conversor <em>Jackson</em>. Esses são produtos de código aberto da <em>Square Inc</em> e serão utilizados em nosso cliente."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "As dependências também podem ser incluídas com o clique do botão direito sobre o arquivo pom.xml e a escolha da opção Maven, seguida de Add Dependency. Defina uma interface de acesso aos serviços, com o nome <em>ILivroService</em>, no pacote <em>com.persistencia.service</em>:"
    },
    {
     "t": "p",
     "html": "public interface ILivroService { @GET(&quot;livro&quot;) Call&gt; obterTodos(); @POST(&quot;livro&quot;) Call incluir(@Body Livro livro); @DELETE(&quot;livro/{id}&quot;) Call remover(@Path(&quot;id&quot;) Integer id); }"
    },
    {
     "t": "p",
     "html": "Tudo que temos é uma <em>interface</em> que representa as chamadas necessárias ao serviço, em que cada retorno, incluindo vazio, deve ser encapsulado em um objeto do tipo <em>Call</em>. As assinaturas são as mesmas utilizadas no serviço, com o recebimento de um <em>livro</em> na inclusão e do <em>id</em> na remoção."
    },
    {
     "t": "p",
     "html": "As anotações cuidam do resto, delegando para o <em>Retrofit</em> a responsabilidade de implementar a chamada. As anotações <em>GET</em> e <em>POST</em> apontam para a rota principal (<em>livro</em>). Já para <em>DELETE</em>, há a inclusão do <em>id</em> ao final da rota."
    },
    {
     "t": "p",
     "html": "Note que temos a anotação <em>Body</em>, indicando que o parâmetro <em>livro</em> será utilizado no corpo da requisição, enquanto <em>Path</em> instrui a utilizar o parâmetro <em>id</em> na construção da rota. De forma geral, ocorre uma inversão no sentido da utilização dos parâmetros: no cliente, eles preenchem as informações necessárias e, no servidor, eles capturam os valores enviados."
    },
    {
     "t": "p",
     "html": "Agora, especifique o cliente <em>LivroClient</em>, no mesmo pacote da interface:"
    },
    {
     "t": "p",
     "html": "public class LivroClient { private Retro fi t retro fi t; private ILivroService livroService; public LivroClient() { retro fi t = new Retro fi t.Builder().baseUrl(&quot;http://localhost:8081&quot;).addConverterFactory(JacksonConverterFactory.create()).build(); livroService = retro fi t.create(ILivroService.class); } public List obterLivros() { try { return livroService.obterTodos().execute().body(); }catch(Exception e) { return new ArrayList(); } } public boolean incluirLivro(Livro livro) { try { livroService.incluir(livro).execute(); return true; }catch(Exception e) { return false; } } public boolean excluirLivro(Integer id) { try { livroService.remover(id).execute(); return true; }catch(Exception e) { return false; } } }"
    },
    {
     "t": "p",
     "html": "No construtor, temos a configuração do conector <em>Retrofit</em>, sendo definido o endereço de <em>base</em>, a partir do qual as rotas são calculadas, e o <em>conversor</em> adotado na comunicação entre cliente e servidor. Por meio do <em>JacksonConverterFactory</em>, ocorre a tradução automática de JSON para Java, na recepção da resposta, bem como no sentido contrário, ao efetuar a requisição."
    },
    {
     "t": "p",
     "html": "Aqui, estamos utilizando o modelo síncrono, no qual os métodos da interface cliente são acionados via método <em>execute</em>. Note que, para a <em>inclusão</em> e para a <em>alteração</em>, apenas repassamos os objetos necessários nas chamadas, retornando <em>true</em> para uma execução bem-sucedida, ou <em>false</em>, no caso contrário, o que é testado através do sistema de exceções padrão do Java."
    },
    {
     "t": "p",
     "html": "Com relação à consulta, retornamos o corpo (<em>body</em>) da resposta para o chamador, com os dados recebidos em uma coleção Java."
    },
    {
     "t": "p",
     "html": "Segundo o modelo utilizado em nosso projeto, teremos uma classe <em>App</em>, contendo o código do método <em>main</em>, no qual é definido o fluxo de execução. Vamos alterá-lo para o conteúdo seguinte, onde incluímos um livro e listamos o conjunto completo:"
    },
    {
     "t": "p",
     "html": "public class App { public static void main( String[] args ){ LivroClient cliente = new LivroClient(); Livro novo = new Livro(); novo.nome = &quot;Operating System Concepts&quot;; novo.ano = 2020; novo.autores = Arrays.asList(&quot;Abraham Silberschatz&quot;,&quot;Greg Gagne&quot;); cliente.incluirLivro(novo); for(Livro laux: cliente.obterLivros()){ System.out.println(&quot;Livro: &quot; + laux.id + &quot; :: &quot; + laux.nome); for(String s: laux.autores) System.out.println(&quot;\\tAutor: &quot;+s); } } }"
    },
    {
     "t": "p",
     "html": "Antes de executar nosso novo projeto, devemos iniciar <em>Persistencia004</em>, já que será o provedor de informações."
    },
    {
     "t": "p",
     "html": "Na sequência, execute <em>Persistencia005</em>, escolhendo a opção <em>Run As</em>, seguida de <em>Java Application</em>, e selecionando a classe <em>App</em> para início da execução. Veja o resultado:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p48_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Execução do projeto Persistencia005."
    },
    {
     "t": "p",
     "html": "Na utilização do <em>Retrofit</em>, o encapsulamento do tipo de retorno serve para trabalhar tanto de forma <em>síncrona</em>, com a invocação via <em>execute</em>, quanto de forma <em>assíncrona</em>, através de uma chamada <em>enqueue</em> e a criação de um objeto <em>CallBack</em>. Logo:"
    },
    {
     "t": "p",
     "html": "livroService.obterTodos().enqueue(new Callback&gt;() { public void onResponse(Call&gt; call, Response&gt; response) { for (Livro laux: response.body()) { System.out.println(&quot;Livro: &quot; + laux.id + &quot; :: &quot; + laux.nome); } } public void onFailure(Call&gt; call, Throwable t) { System.out.println(&quot;Falha na comunicação&quot;); } });"
    },
    {
     "t": "p",
     "html": "Para a implementação do objeto de <em>CallBack</em>, temos os métodos <em>onResponse</em>, no qual a informação recebida é disponibilizada no parâmetro response, e <em>onFailure</em>, que possibilita tratar os erros de comunicação ocorridos."
    }
   ]
  },
  {
   "id": "padrao-service-locator",
   "modulo": "Módulo 4 · Aplicação Spring Boot acessando uma API REST",
   "titulo": "Padrão Service Locator",
   "blocos": [
    {
     "t": "h3",
     "html": "Criação do projeto CamadaIntegracao"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e confira os principais pontos sobre este tópico."
    },
    {
     "t": "p",
     "html": "Uma boa prática arquitetural é a separação dos componentes que efetuam a conexão com os servidores da lógica do sistema – algo defendido no padrão <em>Service</em> <em>Locator</em>."
    },
    {
     "t": "p",
     "html": "Para conseguir essa separação e viabilizar o reuso, vamos criar um projeto, com o nome <em>CamadaIntegracao</em>, clicando no menu <em>File</em>, seguido das opções <em>New</em> e <em>Project</em>, além da seleção de <em>Maven Project</em>, na divisão <em>Maven. Agimos</em> da mesma forma como fizemos no projeto Persistencia005, mas, agora, marcando a opção <em>Create Simple</em> <em>Project</em>."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p48_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Criação do projeto CamadaIntegracao."
    },
    {
     "t": "p",
     "html": "Clicando em <em>Next</em>, adotaremos o grupo <em>com.persistencia</em> na tela seguinte, além do nome do projeto e artefato como <em>CamadaIntegracao</em>. Ao clicar em <em>Finish</em>, nessa última tela, teremos um projeto criado e modificaremos o arquivo <em>pom.xml</em>:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "p",
     "html": "4.0.0 com.persistencia CamadaIntegracao 0.0.1-SNAPSHOT CamadaIntegracao Modulo de Integracao"
    },
    {
     "t": "p",
     "html": "com.squareup.retro fi t2 retro fi t 2.3.0"
    },
    {
     "t": "p",
     "html": "com.squareup.retro fi t2 converter-jackson 2.3.0"
    },
    {
     "t": "h3",
     "html": "Implementação dos pacotes"
    },
    {
     "t": "p",
     "html": "Tudo que fizemos foi acrescentar as bibliotecas necessárias para utilizar o <em>Retrofit</em> e o conversor de <em>JSON</em>. Salvando o arquivo, podemos iniciar nossa implementação, a começar pela cópia dos pacotes <em>com.persistencia.model</em> e <em>com.persistencia.service</em> de <em>Persistencia005</em>, incluindo suas respectivas classes e interfaces."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Um erro deverá ocorrer ao nível da entidade Livro, devido ao fato de a inferência de tipo para os genéricos ter sido adicionada em versões mais recentes do compilador. É possível corrigir isso por meio da sugestão oferecida para mudança do nível de código. Essa mudança também pode ser feita com a abertura das propriedades do projeto, a escolha da opção Java Compiler, no menu de navegação esquerdo, e a marcação da opção use compliance from execution environment. Copie o arquivo <em>MovimentoVO</em>, de <em>Persistencia003</em>, encontrado no pacote <em>com.persistencia.controller</em>, para o pacote <em>com.persistencia.model</em> do novo projeto. Crie versões alteradas de Produto e Movimento no pacote <em>com.persistencia.model</em>:"
    },
    {
     "t": "p",
     "html": "public class Produto { private Integer codigo; private String nome; private Integer quantidade; public Produto(){} public Produto(Integer codigo, String nome, Integer quantidade){ this.codigo = codigo; this.nome = nome; this.quantidade = quantidade; } public Integer getCodigo() { return codigo; } public void setCodigo(Integer codigo) { this.codigo = codigo; } public String getNome() { return nome; } public void setNome(String nome) { this.nome = nome; } public Integer getQuantidade() { return quantidade; } public void setQuantidade(Integer quantidade) { this.quantidade = quantidade; } }"
    },
    {
     "t": "p",
     "html": "A classe <em>Movimento</em> adota um acesso mais plano, sem o uso de getters e setters:"
    },
    {
     "t": "p",
     "html": "public class Movimento { public Integer id; public Integer quantidade; public Character tipo; public Date dia; }"
    },
    {
     "t": "p",
     "html": "Agora, é possível criar a interface <em>IProdutoService</em>, no pacote <em>com.persistencia.service</em>, para o acesso aos serviços de Produto:"
    },
    {
     "t": "p",
     "html": "public interface IProdutoService { @GET(&quot;produto&quot;) Call&gt; obterTodos(); @GET(&quot;produto/{codigo}&quot;) Call obterProduto(@Path(value=&quot;codigo&quot;) Integer codigo); @POST(&quot;produto&quot;) Call incluir(@Body Produto produto); @PUT(&quot;produto/{codigo}&quot;) Call alterar(@Path(value=&quot;codigo&quot;) Integer codigo, @Body Produto produto); @DELETE(&quot;produto/{codigo}&quot;) Call remover(@Path(value=&quot;codigo&quot;) Integer codigo); }"
    },
    {
     "t": "p",
     "html": "A construção da interface segue os moldes anteriores com:"
    },
    {
     "t": "ul",
     "items": [
      "encapsulamento em objetos do tipo Call;",
      ""
     ]
    },
    {
     "t": "p",
     "html": "modo como GET ou PUT, especi fi cado por anotação de mesmo nome, juntamente com a rota;"
    },
    {
     "t": "ul",
     "items": [
      "identi fi cadores recuperados via Path;",
      "corpo da resposta recuperado com Body."
     ]
    },
    {
     "t": "p",
     "html": "Usaremos a mesma abordagem para <em>IMovimentoService</em>, no pacote <em>com.persistencia.service</em>:"
    },
    {
     "t": "p",
     "html": "public interface IMovimentoService { @GET(&quot;/movimento/{cod_prod}&quot;) Call&gt; obterMovimentos(@Path(value=&quot;cod_prod&quot;) Integer codigo); @POST(&quot;/movimento&quot;) Call incluirMovimento(@Body MovimentoVO dados); @DELETE(&quot;/movimento/{cod_prod}/{id_mov}&quot;) Call excluirMovimento(@Path(value=&quot;cod_prod&quot;) Integer codigo, @Path(value=&quot;id_mov&quot;) Integer id); }"
    },
    {
     "t": "p",
     "html": "Com as interfaces para os Web Services relacionados a <em>produtos</em> e <em>movimentos</em> especificadas, crie a classe <em>ProdutoClient</em> no pacote <em>com.persistencia.service</em>, englobando ambos os serviços. Aqui, estamos concentrando os serviços que usam a porta <em>8080</em>, enquanto o serviço encapsulado em <em>LivroClient</em> respondia na porta <em>808</em> <em>1</em>. Veja:"
    },
    {
     "t": "p",
     "html": "public class ProdutoClient { private Retro fi t retro fi t; private IProdutoService produtoService; private IMovimentoService movimentoService; public ProdutoClient() { retro fi t = new Retro fi t.Builder().baseUrl(&quot;http://localhost:8080&quot;).addConverterFactory(JacksonConverterFactory.create()).build(); produtoService = retro fi t.create(IProdutoService.class); movimentoService = retro fi t.create(IMovimentoService.class); } // Início das chamadas relacionadas a Produto public List obterProdutos() { try { return produtoService.obterTodos().execute().body(); }catch(Exception e) { return new ArrayList(); } } public Produto obterProduto(Integer codigo) { try { return produtoService.obterProduto(codigo).execute().body(); }catch(Exception e) { return null; } } public boolean incluirProduto(Produto produto) { try { produtoService.incluir(produto).execute(); return true; }catch(Exception e) { return false; } } public boolean alterarProduto(Integer codigo, Produto produto) { try { produtoService.alterar(codigo,produto).execute(); return true; }catch(Exception e) { return false; } } public boolean excluirProduto(Integer codigo) { try { produtoService.remover(codigo).execute(); return true; }catch(Exception e) { return false; } } // Início das chamadas relacionadas a Movimento public List obterMovimentos(Integer codProduto) { try { return movimentoService.obterMovimentos(codProduto).execute().body(); }catch(Exception e) { return new ArrayList(); } } public MovimentoVO incluirMovimento(MovimentoVO dados) { try { return movimentoService.incluirMovimento(dados).execute().body(); }catch(Exception e) { dados.sucesso = false; return dados; } } public MovimentoVO excluirMovimento(Integer codProduto,Integer id){ try { return movimentoService.excluirMovimento(codProduto,id).execute().body(); }catch(Exception e) { MovimentoVO aux = new MovimentoVO(); aux.codigo = 0; aux.sucesso = false; return aux; } } }"
    },
    {
     "t": "p",
     "html": "Temos um objeto <em>Retrofit</em> apontando para a porta <em>8080</em>, e subsequente obtenção das instâncias de acesso baseadas em <em>IProdutoService</em> e <em>IMovimentoService</em>. As chamadas para o Web Service de produtos são similares às que foram utilizadas no cliente anterior, com a substituição da classe <em>Livro</em> pela classe <em>Produto</em>. Com relação às chamadas efetuadas via <em>IMovimentoService</em>, podem ser observadas algumas diferenças, como o retorno do indicador de <em>sucesso</em> por meio de um <em>Movim</em> <em>entoVO</em>, decorrente do comportamento do próprio Web Service."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "O método excluirMovimento, quando executado corretamente ao nível do servidor, retornará sucesso ou falha em decorrência de restrições que podem ocorrer durante o processamento, enquanto uma falha de comunicação causar uma exceção, levando ao retorno de um MovimentoVO com código zero e campo sucesso indicando a falha. Já o método <em>incluirMovimento</em> retornará, em decorrência da falha de comunicação, os próprios valores originais, mas com o campo sucesso alterado para <em>false</em>, indicando a falha. Finalmente, o método <em>obterMovimentos</em>, que recebe o código do produto e retorna a lista com seus movimentos, retornará uma lista vazia quando uma falha de comunicação ocorrer."
    }
   ]
  },
  {
   "id": "criacao-da-interface-web",
   "modulo": "Módulo 4 · Aplicação Spring Boot acessando uma API REST",
   "titulo": "Criação da interface web",
   "blocos": [
    {
     "t": "h3",
     "html": "Criação do projeto PersistenciaFinal"
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e confira os principais pontos sobre este tópico."
    },
    {
     "t": "p",
     "html": "Crie o projeto da, com o nome, artefato de mesmo nome, além de grupo e pacote básico denominados <em>com.persistencia</em>. <em>interface de usuário</em> <em>PersistenciaFinal</em>"
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Já que nossa arquitetura utiliza Web Services RESTful e a camada de integração encapsulou as chamadas necessárias, não incluiremos elementos relacionados à persistência no novo projeto. Será necessária apenas a seleção das bibliotecas Spring Web e Thymeleaf. Inclua <em>CamadaIntegracao</em> como dependência de <em>PersistenciaFinal</em>: clique com o botão direito no novo projeto e escolha a opção <em>Properties</em>. Na janela que será aberta, acesse a divisão <em>Java Build Path</em>, aba <em>Projects</em> e elemento <em>Classpath</em>, clicando depois no botão <em>Add</em>. Uma nova janela será aberta. Selecione <em>CamadaIntegracao</em>. Com o retorno para a janela de propriedades, clique em <em>Apply and Close</em>, para que a inclusão da dependência seja efetiva:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p54_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Inclusão de projeto como dependência."
    },
    {
     "t": "h3",
     "html": "Implementação dos controladores"
    },
    {
     "t": "p",
     "html": "Agora, defina o controlador <em>ProdutoController</em> no pacote <em>com.persistencia.controller</em>:"
    },
    {
     "t": "p",
     "html": "@Controller @RequestMapping(&quot;/web/produto&quot;) public class ProdutoWebController { private ProdutoClient prodc = new ProdutoClient(); private List obterOrdenado(){ List lista = prodc.obterProdutos(); lista.sort(new Comparator() { @Override public int compare(Produto o1, Produto o2) { return o1.getNome().compareToIgnoreCase(o2.getNome()); }}); return lista; } @GetMapping(&quot;listar&quot;) public String obterProdutos(Model model) { model.addAttribute(&quot;produtos&quot;, obterOrdenado()); return &quot;produtoListagem&quot;; } @GetMapping(&quot;excluir/{codigo}&quot;) public String excluirProduto(@PathVariable(&quot;codigo&quot;) Integer codigo, Model model) { String mensagem = (prodc.excluirProduto(codigo))? &quot;Produto excluído com sucesso&quot;:&quot;Erro na exclusão&quot;; if(prodc.obterProduto(codigo)!=null) mensagem = &quot;A exclusão não é possível quando há movimentos&quot;; model.addAttribute(&quot;mensagem&quot;, mensagem); model.addAttribute(&quot;produtos&quot;, obterOrdenado()); return &quot;produtoListagem&quot;; } private String execSalvar(Produto produto, boolean incluir, Model model) { boolean sucesso = (incluir)? prodc.incluirProduto(produto): prodc.alterarProduto(produto.getCodigo(), produto); String mensagem = (sucesso)? &quot;Dados armazenados com sucesso&quot;:&quot;Erro ao salvar os dados&quot;; model.addAttribute(&quot;mensagem&quot;, mensagem); model.addAttribute(&quot;produtos&quot;, obterOrdenado()); return &quot;produtoListagem&quot;; } @PostMapping(&quot;salvar&quot;) public String salvarProduto(@ModelAttribute Produto produto, Model model) { return execSalvar(produto, true, model); } @PostMapping(&quot;salvar/{codigo}&quot;) public String salvarProduto(@PathVariable(&quot;codigo&quot;) Integer codigo, @ModelAttribute Produto produto, Model model) { return execSalvar(produto, true, model); } @GetMapping(&quot;incluir&quot;) public ModelAndView incluirDados() { return new ModelAndView(&quot;produtoDados&quot;,&quot;produto&quot;,new Produto()); } @GetMapping(&quot;alterar/{codigo}&quot;) public ModelAndView alterarDados(@PathVariable(&quot;codigo&quot;) Integer codigo) { return new ModelAndView(&quot;produtoDados&quot;,&quot;produto&quot;,prodc.obterProduto(codigo)); } }"
    },
    {
     "t": "p",
     "html": "Inicialmente, temos uma instância de <em>ProdutoClient</em>, o método privado <em>obterOrdenado</em>, que recupera os produtos a partir da chamada para <em>obterProdutos</em>, ordenando o resultado através do método <em>sort,</em> e um <em>Comparator</em>. Esse método será chamado quando o template de destino for <em>produtoListagem</em>, no qual os produtos serão exibidos em uma tabela HTML."
    },
    {
     "t": "p",
     "html": "Na rota <em>web/produto/listar</em>, em modo <em>GET</em>, teremos apenas a definição do atributo <em>produtos</em>, com base na coleção ordenada de produtos, enquanto a rota <em>web/produto/</em> <em>excluir</em>, acrescida do código do produto, efetuará sua exclusão."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Note que excluirProduto conseguirá detectar apenas erros de conexão. Será necessária uma consulta, após a tentativa de exclusão, para verificar se a integridade referencial não impediu a remoção, de forma a obter a mensagem correta. Em ambos os casos, teremos como destino o template produtoListagem. O método privado <em>execSalvar</em> concentra as ações comuns de persistência para inclusão e alteração, em que o parâmetro <em>incluir</em> define se <em>incluirProduto</em> ou <em>alterarProdut</em> <em>o</em> será invocado, tendo o resultado da execução armazenado em <em>sucesso</em> com o objetivo de definir a <em>mensagem</em> correta para o usuário. A inclusão é efetuada na rota <em>web/produto/salvar</em> enquanto a alteração segue a mesma rota, com o acréscimo do código do produto – ambos os casos no modo <em>POST</em>, tendo como destino o template <em>produtoListagem</em>. Note como <em>ModelAttribute</em> é utilizado para recuperar os dados do produto, enviados a partir de formulário adequado. Para inclusão de dados, foi definida a rota <em>web/produto/incluir</em>, com uso de um produto vazio no modelo, enquanto a rota <em>web/produto/alterar</em>, seguida do código do produto, o pesquisará o e o utilizará no modelo. Em ambos os casos, é usado o modo <em>GET</em>, direcionando para o template <em>produtoDados</em>. O segundo controlador é a classe <em>MovimentoWebController</em>, no pacote <em>com.persistencia.controller</em>:"
    },
    {
     "t": "p",
     "html": "@Controller @RequestMapping(&quot;/web/produto/movimento&quot;) public class MovimentoWebController { private ProdutoClient prodc = new ProdutoClient(); private List obterOrdenado(Integer codigo){ List lista = prodc.obterMovimentos(codigo); lista.sort(new Comparator() { @Override public int compare(Movimento o1, Movimento o2) { return o2.dia.compareTo(o1.dia); }}); return lista; } @GetMapping(&quot;listar/{codigo}&quot;) public String obterMovimentos(@PathVariable(&quot;codigo&quot;) Integer codigo, Model model) { model.addAttribute(&quot;produto&quot;, prodc.obterProduto(codigo)); model.addAttribute(&quot;movimentos&quot;, obterOrdenado(codigo)); return &quot;movimentoListagem&quot;; } @PostMapping(&quot;salvar/{codigo}&quot;) public String salvarMovimento(@PathVariable(&quot;codigo&quot;) Integer codigo, @RequestParam(&quot;quantidade&quot;) Integer quantidade, @RequestParam(&quot;tipo&quot;) Character tipo, Model model) { MovimentoVO movimento = new MovimentoVO(); movimento.codigo = codigo; movimento.quantidade = quantidade; movimento.tipo = tipo; movimento.sucesso = false; MovimentoVO resultado = prodc.incluirMovimento(movimento); String mensagem = (resultado.sucesso)? &quot;Movimentação efetuada&quot;:&quot;Erro na movimentação&quot;; model.addAttribute(&quot;mensagem&quot;, mensagem); model.addAttribute(&quot;produto&quot;, prodc.obterProduto(codigo)); model.addAttribute(&quot;movimentos&quot;, obterOrdenado(codigo)); return &quot;movimentoListagem&quot;; } @GetMapping(&quot;excluir/{codigo}/{id}&quot;) public String excluirMovimento(@PathVariable(&quot;codigo&quot;) Integer codigo, @PathVariable(&quot;id&quot;) Integer id, Model model) { MovimentoVO resultado = prodc.excluirMovimento(codigo,id); String mensagem = (resultado.sucesso)? &quot;Exclusão efetuada&quot;:&quot;Erro na exclusão&quot;; model.addAttribute(&quot;mensagem&quot;, mensagem); return obterMovimentos(codigo,model); } }"
    },
    {
     "t": "p",
     "html": "Para a movimentação do produto, teremos apenas o template <em>movimentoListagem</em>, contendo tanto o formulário de inclusão quanto a exibição do conjunto em tabela. Ele receberá, como atributos do modelo, um <em>produto</em>, os <em>movimentos</em> relacionados a ele e a <em>mensagem</em> informativa opcional, utilizada ao concluir as operações de inclusão e exclusão."
    },
    {
     "t": "p",
     "html": "Assim como para produtos, temos um método privado para obter os movimentos já ordenados a partir do mais recente. Com base na rota <em>web/produto/movimento/</em> <em>listar</em>, com o <em>código</em> do produto no modo <em>GET</em> temos a definição dos atributos para o <em>produto</em> e o conjunto ordenado de <em>movimentos</em>, seguido do direcionamento para o template."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "A inclusão do movimento ocorre na rota web/produto/movimento/salvar, acrescida do código do produto no modo POST, com os dados recuperados via RequestParam: eles são fornecidos a partir de campos individuais. Com base nos dados fornecidos foi definido um <em>MovimentoVO</em>, utilizado na chamada para <em>incluirMovimento</em>, em que o campo <em>sucesso</em>, do retorno, define a <em>mensagem</em> para o usuário."
    },
    {
     "t": "p",
     "html": "Finalmente, a exclusão ocorrerá na rota <em>web/produto/movimento/excluir</em>, acrescida do <em>código</em> do produto e <em>id</em> do movimento, no modo <em>GET</em>. Novamente, o retorno do método – que, aqui, será <em>excluirMovimento</em> – permitirá definir a <em>mensagem</em> que será apresentada ao usuário. Como o final das operações de inclusão e exclusão coincide com o processamento da listagem em <em>obterMovimentos</em>, ele é invocado ao final de cada uma das operações."
    },
    {
     "t": "p",
     "html": "O controlador de <em>livros</em> será bastante simples, tendo apenas a rota <em>web/livro/listar</em>, onde ocorrem a configuração do atributo <em>livros</em> e o retorno do template de exibição (<em>li</em> <em>vroListagem</em>). Vamos criar a classe <em>LivroWebController</em> no pacote <em>com.persistencia.controller</em>:"
    },
    {
     "t": "p",
     "html": "@Controller @RequestMapping(&quot;/web/livro&quot;) public class LivroWebController { private LivroClient livroc = new LivroClient(); @GetMapping(&quot;listar&quot;) public String obterLivros(Model model) { model.addAttribute(&quot;livros&quot;, livroc.obterLivros()); return &quot;livroListagem&quot;; } }"
    },
    {
     "t": "p",
     "html": "Também precisaremos de um controlador para a <em>página inicial</em>, correspondendo à execução do template <em>index</em>. Teremos a classe <em>HomeWebController</em> no pacote <em>com.per</em> <em>sistencia.controller</em>, conforme a seguinte listagem, na qual direcionamos a rota raiz para o template:"
    },
    {
     "t": "p",
     "html": "@Controller public class HomeWebController { @GetMapping(&quot;/&quot;) public String showHome() { return &quot;index&quot;; } }"
    },
    {
     "t": "p",
     "html": "Como o novo aplicativo deverá executar em paralelo aos servidores REST, ele deve ocupar uma porta diferente. Por isso, no diretório <em>resources</em> é necessário alterar o arquivo <em>application.properties</em> para o seguinte conteúdo, de forma a escolher a porta <em>8082</em>:"
    },
    {
     "t": "p",
     "html": "<em>server.port=8082</em>"
    },
    {
     "t": "p",
     "html": "A configuração final de nossa arquitetura será:"
    },
    {
     "t": "h3",
     "html": "Persistencia003"
    },
    {
     "t": "p",
     "html": "Porta: 8080 Característica: API REST para gerenciamento de produtos, com persistência no banco de dados PostgreSQL.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Persistencia004"
    },
    {
     "t": "p",
     "html": "Porta: 8081 Característica: API REST para gerenciamento de livros, com persistência através do banco de dados MongoDB.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "PersistenciaFinal"
    },
    {
     "t": "p",
     "html": "Porta: 8082 Característica: Sistema cadastral no modelo Web, comunicando-se com as APIs por intermédio do projeto <em>CamadaIntegracao</em>.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Utilização do Bootstrap"
    },
    {
     "t": "p",
     "html": "O framework <em>Bootstrap</em> facilita muito a definição do design para páginas HTML. Acesse <em>https://getbootstrap.com</em>:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p59_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Página o fi cial do Bootstrap."
    },
    {
     "t": "p",
     "html": "No projeto PersistenciaFinal, vamos definir os templates HTML de nosso sistema cadastral com as características gráficas configuradas via Bootstrap. Os modelos serão criados no diretório templates, a partir de resources. Ao final, obtemos a seguinte configuração:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p59_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Con fi guração fi nal dos resources de PeristenciaFinal."
    },
    {
     "t": "h3",
     "html": "Utilização do Thymeleaf"
    },
    {
     "t": "p",
     "html": "Como o Thymeleaf permite definir fragmentos reutilizáveis, começaremos criando os modelos que serão incluídos nos templates de resposta. O primeiro fragmento, com o nome inclusoes, será definido no arquivo bsincludes.html, com a inclusão de todas as bibliotecas necessárias:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "h3",
     "html": "Página inicial"
    },
    {
     "t": "p",
     "html": "Outro fragmento será o <em>menuprincipal</em>, no arquivo <em>menu.html</em>, conforme codificação:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "p",
     "html": "Nosso menu se baseia na tag <em>nav</em>, utilizando a formatação escura (<em>bg-dark</em>) do Bootstrap. Os links usarão <em>nav-item</em> e <em>nav-link</em>. Temos caminhos para raiz, listagem de produtos e listagem de livros, sempre com correção via <em>arroba</em> no atributo <em>th:href</em>."
    },
    {
     "t": "p",
     "html": "Observe o acréscimo dinâmico de classes CSS via <em>th:classappend</em>, a partir do <em>índice</em> fornecido para o fragmento, deixando ativo o menu referente à página corrente."
    },
    {
     "t": "p",
     "html": "Falta o <em>cabecalho</em>, definido no arquivo <em>cabecalho.html</em>:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "h2",
     "html": "Sistema Cadastral"
    },
    {
     "t": "p",
     "html": "Como logotipo, podemos utilizar uma figura de sua escolha, do tipo <em>PNG</em>, renomeada para <em>logo.png</em> e colocada no diretório <em>static</em> a partir de <em>resources</em>. O objetivo desse diretório é fornecer recursos de forma pública no site, considerando a rota raiz como base."
    },
    {
     "t": "p",
     "html": "Agora, crie o template <em>index.html</em>, definindo a página inicial:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "h2",
     "html": "Bem-vindo ao sistema de exemplo"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "Nosso sistema trabalha com dois servidores REST e\numa interface no modelo Web"
    },
    {
     "t": "p",
     "html": "Note o uso de <em>th:replace</em> para substituição pelos <em>fragmentos</em>, além de uma div, formatada pelo Bootstrap, contendo as informações de abertura do sistema. Para testar, inicie <em>Persistencia003</em>, <em>Persistencia004</em> e, finalmente, <em>PersistenciaFinal</em>. Acesse o endereço <em>localhost:8082</em>:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p61_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Apresentação da página inicial de PersistenciaFinal."
    },
    {
     "t": "h3",
     "html": "Páginas relacionadas aos produtos"
    },
    {
     "t": "p",
     "html": "Agora, defina o template <em>produtoListagem.html</em>:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    }
   ]
  },
  {
   "id": "produtos-do-estoque",
   "modulo": "Módulo 4 · Aplicação Spring Boot acessando uma API REST",
   "titulo": "Produtos do Estoque",
   "blocos": [
    {
     "t": "p",
     "html": "valor",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "×"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "Incluir Produto"
    },
    {
     "t": "p",
     "html": "Id Nome",
     "destaque": true
    },
    {
     "t": "p",
     "html": "valor Quantidade",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Alterar Excluir valor valor Mover",
     "destaque": true
    },
    {
     "t": "p",
     "html": "A parte inicial da página é similar ao template do index: o título é apresentado no corpo da página. A <em>div</em> da sequência é utilizada para exibir a <em>mensagem</em>, mas, como nem sempre ela é fornecida, temos uma visualização condicionada via <em>th:if</em>."
    },
    {
     "t": "p",
     "html": "Adotamos uma classe <em>alert</em>, com um botão de fechamento (<em>data-dismiss</em>) – tipo de visualização adequada a informações instantâneas."
    },
    {
     "t": "p",
     "html": "O botão de inclusão, definido em um <em>link</em> comum, é formatado pela classe <em>btn-primary</em>. A rota utilizada será <em>web/produto/incluir</em>, corrigida com a aplicação de <em>arroba</em>."
    },
    {
     "t": "p",
     "html": "Finalmente, temos uma tabela onde os títulos são formatados como <em>table-dark</em>. O corpo tem uma tag <em>tr</em>, que se repete para cada produto da coleção (<em>th:each</em>). Os links de alteração, exclusão e movimentação são criados de forma dinâmica, relacionados ao objeto corrente da coleção:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p63_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Listagem de produtos em PersistenciaFinal."
    },
    {
     "t": "p",
     "html": "Clique sobre os botões de inclusão ou alteração. Você será redirecionado para a tela de cadastro, no <em>template produtoDados.html</em>:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    }
   ]
  },
  {
   "id": "dados-do-produto",
   "modulo": "Módulo 4 · Aplicação Spring Boot acessando uma API REST",
   "titulo": "Dados do Produto",
   "blocos": [
    {
     "t": "p",
     "html": "Código Gravar Dados do Produto Nome Quantidade",
     "destaque": true
    },
    {
     "t": "p",
     "html": "codigo",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Após a parte comum, temos o título da página, a linha divisória e um formulário configurado pelas classes <em>form</em> e <em>container</em>. Os dados são enviados para a rota <em>web/</em> <em>produto/salvar</em>, por meio de <em>th:action</em>, com o código adicionado ao final na alteração. A associação ocorre com <em>produto</em> via <em>th:object</em>, relacionando os campos do formulário às propriedades do objeto."
    },
    {
     "t": "p",
     "html": "Na inclusão, há um campo do tipo <em>number</em> para a digitação do código, enquanto a alteração usa um campo <em>hidden</em>, com alternância controlada por <em>th:if</em>."
    },
    {
     "t": "p",
     "html": "As classes <em>form-group</em> e <em>form-control</em> são utilizadas para estilização, e o atributo <em>required</em> torna o preenchimento obrigatório:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p64_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Cadastro de produtos em PersistenciaFinal."
    },
    {
     "t": "h3",
     "html": "Páginas relacionadas às movimentações"
    },
    {
     "t": "p",
     "html": "Para a movimentação, implemente <em>movimentoListagem.html</em>:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    }
   ]
  },
  {
   "id": "movimentacao-do-produto",
   "modulo": "Módulo 4 · Aplicação Spring Boot acessando uma API REST",
   "titulo": "Movimentação do Produto",
   "blocos": [
    {
     "t": "codigo",
     "linguagem": "",
     "html": "Produto: valor\n:: Quantidade Atual:"
    },
    {
     "t": "p",
     "html": "valor",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Quantidade",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "×"
    },
    {
     "t": "p",
     "html": "Executar Movimentação Entrada Saída",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Id Data/Hora Quantidade Tipo",
     "destaque": true
    },
    {
     "t": "p",
     "html": "valor valor valor Entrada Excluir Saída",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Após a parte comum e o título, temos a apresentação dos dados, seguida do mesmo painel de apresentação de <em>mensagens</em> da listagem de produtos."
    },
    {
     "t": "p",
     "html": "O formulário usa <em>form-inline</em> e envia os dados para <em>web/produto/movimento/salvar</em> junto ao <em>código</em> do produto, no modo <em>POST</em>, mas não utiliza um objeto associado. Os elementos <em>radio</em> são formatados pela classe <em>form-check-input</em>, enquanto os textos usam <em>form-check-label</em>. O acréscimo de <em>required</em> em um deles exigirá a escolha de uma opção."
    },
    {
     "t": "p",
     "html": "No segmento final, há uma tabela para listagem dos movimentos, na qual a exibição do tipo de movimento, como <em>Entrada</em> ou <em>Saída</em>, foi condicionada ao valor do campo via <em>th:if</em>. O link de exclusão usa dois parâmetros relacionados ao <em>código</em> do produto e ao <em>id</em> do movimento:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p66_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Listagem de movimentos em PersistenciaFinal."
    },
    {
     "t": "h3",
     "html": "Páginas relacionadas aos livros"
    },
    {
     "t": "p",
     "html": "Agora, só falta o template <em>livroListagem.html</em>:"
    }
   ]
  },
  {
   "id": "livros-da-biblioteca",
   "modulo": "Módulo 4 · Aplicação Spring Boot acessando uma API REST",
   "titulo": "Livros da Biblioteca",
   "blocos": [
    {
     "t": "p",
     "html": "Quantidade atual valor",
     "destaque": true
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "valor",
       "html": ""
      }
     ]
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "ISBN: valor\nAno: valor"
    },
    {
     "t": "p",
     "html": "Para os livros, temos apenas uma exibição no formato cards, na qual o conjunto fica em uma div com classe <em>card-columns</em>. Cada ocorrência em uma div é configurada como <em>card</em>, repetida pelo <em>th:each</em>."
    },
    {
     "t": "p",
     "html": "Antes do grupo de cards, com os dados dos livros, há uma div configurada como <em>badge</em>, em que é exibida a quantidade total de livros, obtida pelo método <em>size</em>. O valor é ressaltado com o uso da classe <em>badge-light</em>, enquanto o restante do painel adota <em>badge-warning</em>. O <em>menu</em>, por meio do valor de <em>índice</em>, indica a tela corrente."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-04/fig-p68_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Listagem de livros em PersistenciaFinal."
    }
   ]
  },
  {
   "id": "modulo-4-quiz",
   "modulo": "Módulo 4 · Aplicação Spring Boot acessando uma API REST",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "A comunicação em rede envolve o conhecimento acerca do protocolo, necessitando do tratamento em classes de fluxo de dados, como InputStream e OutputStream, além de muitas conversões para formatos como JSON e XML. Apesar disso, há bibliotecas que facilitam a implementação desse tipo de tarefa. Qual biblioteca Java permite criar clientes para APIs REST de forma simples, com base em anotações?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Thymeleaf"
      },
      {
       "letra": "B",
       "html": "Bootstrap"
      },
      {
       "letra": "C",
       "html": "Axios"
      },
      {
       "letra": "D",
       "html": "Retrofit"
      },
      {
       "letra": "E",
       "html": "Express"
      }
     ],
     "correta": "D",
     "explicacao": "Na biblioteca Retrofit, a comunicação é determinada por uma interface com anotações para as chamadas que serão efetuadas, com o objeto concreto definido a partir da própria biblioteca, eliminando a necessidade de programações mais complexas. Com relação às demais opções, Thymeleaf permite definir modelos HTML que serão preenchidos a partir dos dados enviados pelo controlador, e Bootstrap facilita a formatação das interfaces de usuário do tipo HTML. Tanto Axios quanto Express são ferramentas para o NodeJS, assumindo papéis similares ao Retrofit e ao Spring Boot."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Com a grande diversidade de plataformas da atualidade, os requisitos de responsividade são essenciais, necessitando de algum esforço em termos de organização de folhas de estilos e boa compreensão acerca dos elementos de usabilidade. Esse esforço pode ser minimizado pelo uso de recursos como o Bootstrap, que define a formatação de maneira simples, baseada em classes CSS. Qual classe deve ser utilizada em um botão para exclusão de registro?",
     "alternativas": [
      {
       "letra": "A",
       "html": "btn-danger"
      },
      {
       "letra": "B",
       "html": "btn-primary"
      },
      {
       "letra": "C",
       "html": "btn-success"
      },
      {
       "letra": "D",
       "html": "btn-info"
      },
      {
       "letra": "E",
       "html": "btn-warning"
      }
     ],
     "correta": "A",
     "explicacao": "As classes citadas definem cores para os botões de acordo com o padrão utilizado no sistema. Nesse caso, devemos utilizar btn-danger, que traz uma cor vermelha, indicando ação perigosa ou irreversível. Quanto às demais opções, btn-primary é a cor padrão, btn-info é usada para informações comuns, btn- warning define uma situação que merece atenção, e btn-success é adotada na conclusão de operações bem-sucedidas."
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
     "html": "O framework Spring, adotado no mercado de forma ampla, desponta como uma ferramenta de grande produtividade, por permitir a construção de sistemas Web na arquitetura MVC, com prazos curtos e garantia da qualidade necessária."
    },
    {
     "t": "p",
     "html": "Em termos de repositórios de dados, o modelo relacional, no qual o PostgreSQL é uma opção de grande aceitação, ainda obtém a preferência na construção de sistemas cadastrais, mas com a chegada do Big Data, bases NoSQL, como o MongoDB, têm se tornado muito comuns."
    },
    {
     "t": "p",
     "html": "A criação de APIs REST, com o trânsito de dados no formato JSON, é uma das opções mais aceitas atualmente, e o uso de Spring Web garante uma implementação simples, integrada aos demais módulos do framework."
    },
    {
     "t": "callout",
     "titulo": "Podcast",
     "html": "Para encerrar, ouça os principais pontos abordados neste estudo."
    },
    {
     "t": "callout",
     "titulo": "Explore +",
     "html": "Verifique a documentação <em>Spring Tutorial</em>, oferecida pelo Baeldung, com uma excelente trilha de aprendizagem para o framework Spring. Leia o artigo <em>Análise de desempenho de banco de dados: PostgreSQL padrão e um Cluster utilizando Postgres-BDR</em>, de Hudson Souza e Roberto Pereira. Confira o guia <em>MongoDB CRUD Operations</em>, na documentação oficial do MongoDB, com uma excelente trilha de aprendizagem para os comandos JSON utilizados no banco de dados. Acesse o artigo <em>JPA – Muitos-para-Um (ManyToOne)</em> e compreenda o relacionamento entre entidades no JPA, a partir de uma sequência de tutoriais e vídeos."
    },
    {
     "t": "p",
     "html": "Acesse a <em>documentação oficial do Bootstrap</em>, navegue pelo menu lateral e aprenda com os exemplos práticos de utilização dos diversos componentes do framework."
    },
    {
     "t": "h3",
     "html": "Referências"
    },
    {
     "t": "p",
     "html": "BOAGLIO, F. <em>Spring Boot</em>. 1. ed. São Paulo: Casa do Código, 2017."
    },
    {
     "t": "p",
     "html": "BRADSHAW, S.; BRAZIL, E.; CHODOROW K. <em>MongoDB</em>: definitive guide. 3. ed. USA: O’Reilly, 2020."
    },
    {
     "t": "p",
     "html": "BURKE, B.; MONSON, R. <em>Enterprise JavaBeans 3.0</em>. 5. ed. São Paulo: Pearson, 2007."
    },
    {
     "t": "p",
     "html": "COSMINA, I.; HARROP, R.; SCHAEFER, C.; HO, C. <em>Pro Spring</em>. 5. ed. USA: Apress, 2017."
    },
    {
     "t": "p",
     "html": "DEITEL, H.; DEITEL P. <em>Java, como programar</em>. 10. ed. São Paulo: Pearson, 2016."
    },
    {
     "t": "p",
     "html": "OBE, R.; HSU, L. <em>PostgreSQL up &amp; running</em>. 3. ed. USA: O’Reilly, 2018."
    },
    {
     "t": "p",
     "html": "PATEL, N. <em>Spring 5.0 projects</em>. 1. ed. Reino Unido: Packt Publishing, 2019."
    },
    {
     "t": "p",
     "html": "TURNQUIST, G. <em>Learning Spring Boot 2.0</em>. 2. ed. Reino Unido: Packt Publishing, 2017."
    },
    {
     "t": "p",
     "html": "VARANASI, B.; BELIDA, S. <em>Spring REST</em>. 1. ed. USA: Apress, 2021."
    },
    {
     "t": "p",
     "html": "WALLS, C. <em>Spring in action</em>. 5. ed. USA: Manning, 2018."
    },
    {
     "t": "p",
     "html": "ZABOT, D. <em>Aplicativos com Bootstrap e angular</em>. 1. ed. São Paulo: Érica, 2020."
    }
   ]
  }
 ],
 "capa": "imagens/backend-tema-04/fig-p3_2.jpg"
};
