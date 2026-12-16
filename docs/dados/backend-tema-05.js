window.TEMAS = window.TEMAS || {};
window.TEMAS["backend-tema-05"] = {
 "disciplina": "Desenvolvimento de Back-end",
 "tema": "Tema 5 - Serviços de Mensageria",
 "subtitulo": "Tecnologias relacionadas à comunicação de sistemas para fins de integração, com ênfase em sistemas de mensageria.",
 "autor": "Prof. Ricardo Sant’Ana",
 "online": "https://conteudo.ensineme.com.br/ti/04465?brand=estacio",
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
     "html": "O conhecimento de tecnologias relacionadas à integração de sistemas, especificamente, a comunicação entre sistemas por serviços de mensageria, é fundamental para essa nova realidade na qual mais e mais sistemas de software são desenvolvidos e precisam ser integrados para trazer mais valor para o usuário."
    },
    {
     "t": "h3",
     "html": "Preparação"
    },
    {
     "t": "p",
     "html": "É necessário instalar o Python 3.6 ou superior, ambiente de desenvolvimento Java versão 18 ou superior, e uma máquina (virtual ou física) Linux para instalação do RabbitMQ."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "ul",
     "items": [
      "Reconhecer as vantagens e desvantagens de um sistema de mensageria.",
      "Aplicar a tecnologia JMS para integração de sistemas desenvolvidos em Java por meio de serviços de mensageria.",
      "Identificar a vantagem de utilização do servidor de mensagerias RabbitMQ como solução na integração de sistemas.",
      "Reconhecer as principais aplicações do GraphQL na integração de sistemas."
     ]
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "É notória a crescente necessidade por integração de sistemas das mais diversas tecnologias. No passado, diversos sistemas foram desenvolvidos e agora, com o intuito de trazer maior valor para o cliente ou até mesmo para a organização, há a necessidade de que sistemas conversem com sistemas. Portanto, este conteúdo é fundamental para a compreensão dos principais desafios na área de integração de sistemas."
    }
   ]
  },
  {
   "id": "introducao-e-tipos-de-comunicacao-entre-sistemas",
   "modulo": "Módulo 1 · Comunicação entre serviços utilizando mensageria",
   "titulo": "Introdução e tipos de comunicação entre sistemas",
   "blocos": [
    {
     "t": "h3",
     "html": "Comunicação de sistemas"
    },
    {
     "t": "p",
     "html": "Confira os detalhes da comunicação de sistemas!"
    },
    {
     "t": "p",
     "html": "Uma das motivações para se aprofundar nos conhecimentos da comunicação entre sistemas é a crescente utilização da arquitetura de microsserviços. Mas o que são <em>microsserviços</em> ? Conforme a arquitetura dos sistemas evolui e mais complexidade é adicionada aos sistemas, muitas vezes faz sentido separar responsabilidades entre vários serviços, chamados de microsserviços."
    },
    {
     "t": "callout",
     "titulo": "Saiba mais",
     "html": "Uma arquitetura de microsserviço pode ser definida como um padrão de arquitetura que organiza um aplicativo como uma coleção de serviços de baixa granularidade e fracamente acoplados, comunicandose por meio de protocolos “leves”. Ao dizer que é um <em>padrão de arquitetura</em>, estamos dizendo que é uma forma de organizar algo. Nesse caso, o algo é um aplicativo. E essa forma de organizar é como coleção de serviços de baixa granularidade e fracamente acoplados. Ou seja, cada serviço será responsável por uma funcionalidade preferencialmente simples (baixa granularidade) e independente de outras (fracamente acoplados)."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Um dos objetivos dos microsserviços é que as equipes possam desenvolver e implantar seus serviços independentemente de outras equipes. Isso é alcançado pela redução de várias dependências na base de código, permitindo que os desenvolvedores evoluam seus serviços de forma independente. Nessa separação, é comum que os novos serviços sejam organizados por domínios, de forma que cada um tenha apenas uma responsabilidade e que consiga ser o mais independente possível. Por esse motivo, os contextos delimitados costumam ser ótimos candidatos a se tornarem esses novos serviços, veja:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-05/fig-p4_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Visão de domínios para microsserviços.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Mas você pode estar se perguntando: <em>como</em> ? Simples, microsserviços geralmente se comunicam por mensageria!"
    },
    {
     "t": "h3",
     "html": "Tipos de comunicação"
    },
    {
     "t": "p",
     "html": "Confira os tipos de comunicação de sistemas!"
    },
    {
     "t": "p",
     "html": "A utilização de microsserviços tem se tornado mais comum, e, ao adotar essa estratégia, o primeiro grande desafio que aparece é responder a seguinte pergunta:"
    },
    {
     "t": "p",
     "html": "Como lidar com a comunicação entre serviços?",
     "destaque": true
    },
    {
     "t": "p",
     "html": "O que antes era uma simples chamada de métodos de outras classes utilizando uma linguagem de programação orientada a objetos, agora passa a ser uma comunicação entre sistemas que podem, potencialmente, ser implementados com tecnologias bem diferentes!"
    },
    {
     "t": "h3",
     "html": "Comunicação síncrona"
    },
    {
     "t": "p",
     "html": "O jeito mais simples e comum de resolver esse desafio é usando uma <em>abordagem síncrona</em>. Nesse caso, o <em>serviço A</em> faz uma requisição para o <em>serviço B</em>, que responde imediatamente à requisição, indicando <em>sucesso</em> ou <em>falha</em>. Esse cenário é muito similar a uma simples chamada de métodos, mas adiciona uma complexidade extra, porque a requisição e a resposta são trafegadas pela rede, veja:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-05/fig-p4_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Requisição síncrona.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Podemos observar que a comunicação síncrona entre serviços é simples, mas possui algumas <em>desvantagens</em>:"
    },
    {
     "t": "ul",
     "items": [
      "Aquele que faz a requisição precisa, no mínimo, conhecer bem o serviço que está chamando, como qual é o endereço do serviço, os seus parâmetros e seus formatos.",
      "O requisitante do serviço também precisa conseguir lidar com qualquer tipo de erro que possa acontecer durante a requisição, como respostas erradas ou inesperadas, serviço lento, serviço fora do ar.",
      "É preciso saber lidar com problemas de desempenho: quando a requisição do serviço A para o serviço B depende de o B fazer outras requisições para outros serviços, que fazem outras requisições também, a resposta do serviço A só virá depois que todas as outras requisições se completarem, podendo demorar consideravelmente.",
      "Qualquer erro em qualquer chamada intermediária de requisições pode desencadear um erro no sistema como um todo."
     ]
    },
    {
     "t": "h3",
     "html": "Comunicação assíncrona"
    },
    {
     "t": "p",
     "html": "Uma forma de lidar com as desvantagens da comunicação síncrona entre sistemas é se comunicando assincronamente, em que as respostas <em>não são imediatas</em>. Nesse tipo de comunicação, o serviço faz a requisição da mesma forma que na comunicação síncrona, mas com uma grande diferença: o requisitante não espera até que o serviço receba a resposta. Ele pode prosseguir com o processamento de outras informações. Do mesmo modo, a resposta da requisição assíncrona deve ser enviada de forma assíncrona."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Uma das formas de se enviar uma requisição assíncrona e receber a resposta é por meio de mensagens. Nesse caso, cada requisição (ou mensagem) é enviada por meio de um sistema intermediário, chamado de <em>message broker</em> ou <em>message bus</em>, que entrega a mensagem ao(s) sistema(s) interessado(s), veja:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-05/fig-p5_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Comunicação assíncrona com um message broker.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Nesse exemplo, o serviço A envia uma mensagem ao serviço B por meio do message broker realizando uma solicitação. Nesse momento, A sabe que sua requisição foi enviada e, portanto, pode tomar providências. Uma possível providência seria avisar ao usuário que a requisição está em processamento, mensagem comum em diversas aplicações atualmente, principalmente se você já realizou pagamentos via cartão de crédito. Observe as seguintes etapas:"
    },
    {
     "t": "ul",
     "items": [
      "Assim que o message broker recebe a requisição de A, ele pode repassá-la para o serviço B. Após receber requisição do message broker, o serviço B sabe que deve começar a processar tal requisição.",
      "A resposta desse processamento será encapsulada em uma resposta a ser enviada para o serviço A, então B envia uma mensagem para A por meio do message broker.",
      "O message broker recebe a resposta de B e envia essa resposta para A. Quando o serviço A receber essa resposta, ele pode, por exemplo, atualizar o usuário sobre a situação da requisição."
     ]
    },
    {
     "t": "p",
     "html": "Observe que tanto a requisição oriunda do serviço A como a resposta oriunda do serviço B são mensagens. A comunicação assíncrona apresenta as seguintes <em>desvantagens</em>:"
    },
    {
     "t": "ul",
     "items": [
      "Complexidade para implementar o message broker.",
      "Inconsistência eventual: existe um período de tempo em que um mesmo dado que exista em mais de um sistema estará atualizado em um e ainda não atualizado no outro."
     ]
    }
   ]
  },
  {
   "id": "mensageria",
   "modulo": "Módulo 1 · Comunicação entre serviços utilizando mensageria",
   "titulo": "Mensageria",
   "blocos": [
    {
     "t": "p",
     "html": "Confira alguns detalhes e entenda o que é mensageria!"
    },
    {
     "t": "h3",
     "html": "O que é mensageria?"
    },
    {
     "t": "p",
     "html": "Podemos definir mensageria como uma abordagem de <em>desenvolvimento de software</em> que utiliza mensagens como forma de comunicação e integração (síncrona ou assíncrona) entre aplicações, usando como middleware (que fica no meio!) um message broker. <em>Mas afinal, o que é um message broker?</em> É simplesmente um servidor (infraestrutura) que serve para processar e suportar o envio, recebimento, redirecionamento e monitoria das mensagens trocadas pelos diversos sistemas que passam por ele."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Curiosidade",
       "html": "Por se comunicarem apenas por meio do message broker, os serviços A e B precisam apenas saber o formato das mensagens recebidas e enviadas para o message broker, ou seja, os serviços que se comunicam não precisam se conhecer, trazendo um desacoplamento real que permite maior independência entre eles."
      }
     ]
    },
    {
     "t": "p",
     "html": "E por que ele é importante? Bom, imagine a comunicação entre 3 serviços: A, B e C. Imagine ainda que cada serviço se comunique com todos os outros (isso é apenas um exemplo!), conforme ilustrado na imagem, em que a seta representa a comunicação entre o serviço e a cor, a interface. Veja:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-05/fig-p7_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo de 3 serviços que se comunicam entre si.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Assim, para se acionar o serviço A, o serviço C faz uma chamada (seta verde de C para A). Para acionar o mesmo serviço A, o serviço B faz uma chamada (seta verde de B para A)."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Imagine que o serviço A precise mudar. Nesse momento, a implementação de B e C também deverão mudar, pois a chamada ao serviço A mudou. Imagine a mesma situação para 50 serviços que utilizem o serviço A. Se você, ao contrário de fazer a comunicação direta entre os serviços, fizer por meio de um message broker, o serviço A apenas receberá solicitações do message broker e todos os outros serviços farão solicitações para o message broker caso queiram acionar o serviço A. Logo, uma mudança na interface do serviço A pode não afetar os outros serviços, pois o message broker faria a adaptação."
    },
    {
     "t": "h3",
     "html": "Protocolos para mensageria"
    },
    {
     "t": "p",
     "html": "Veja alguns dos principais protocolos de mensageria disponíveis no mercado. A lista não é completa, mas dará a você uma boa noção das opções:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Java Message Service (JMS)",
       "html": "API (Application Programming Interface) da linguagem Java para middleware orientado a mensagens. Muito usado em Servidores de Aplicação onde aplicações corporativas desenvolvidas em Java são implantadas. API é um software intermediário que permite que aplicações se comuniquem sem a necessidade de conhecer a implementação."
      },
      {
       "t": "cartao",
       "titulo": "Advanced Message Queuing Protocol (AMQP)",
       "html": "Protocolo comumente utilizado em mensagens cliente/servidor e no gerenciamento de dispositivos IoT. Padrão de código aberto para mensagens assíncronas que permite mensagens criptografadas e interoperáveis entre organizações e aplicativos."
      },
      {
       "t": "cartao",
       "titulo": "Message Queue Telemetry Transport (MQTT)",
       "html": "Protocolo “leve” de mensagens para uso em casos em que os clientes precisam de um pequeno espaço de código e estão conectados a redes não confiáveis ou redes com recursos de banda limitados, como IoTs. Com esse protocolo, fica mais fácil a implementação de objetos para se comunicarem em rede e enviarem mensagens, seja entre objetos ou mesmo para outros sistemas que precisam de notificações desses dispositivos."
      },
      {
       "t": "cartao",
       "titulo": "Simple/Streaming Text Oriented Messaging Protocol (STOMP)",
       "html": "Protocolo que tem como foco o streaming de dados, os quais são serializados e a informação é entregue praticamente em tempo real para os consumidores."
      },
      {
       "t": "cartao",
       "titulo": "Microsoft Message Queuing (MSMQ)",
       "html": "Protocolo que é uma implementação Microsoft, bastante usado em aplicações desenvolvidas em linguagem proprietária da empresa. Seu uso é bastante restrito à plataforma Microsoft."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Principais brokers de mercado"
    },
    {
     "t": "p",
     "html": "A seguir, vamos apresentar as principais implementações de brokers do mercado e relacionar com o protocolo por ele utilizado:"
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
       "titulo": "IBM MQ Series",
       "html": "Broker da IBM que suporta apenas o protocolo JMS. 2"
      },
      {
       "t": "cartao",
       "titulo": "ActiveMQ",
       "html": "Suporta tanto o JMS quanto o AMQP, ou seja, pode ser usado tanto por aplicações Java quanto por aplicações que são mais atuais e usam protocolo multilinguagem. 3"
      },
      {
       "t": "cartao",
       "titulo": "RabbitMQ",
       "html": "Comumente utilizado em projetos que implementam o protocolo AMQP. Mais famoso por ser de fácil uso e bom desempenho. 4"
      },
      {
       "t": "cartao",
       "titulo": "Kafka",
       "html": "Utilizado em projetos de alto desempenho por meio do protocolo STOMP."
      }
     ]
    }
   ]
  },
  {
   "id": "modelos-de-integracao-por-mensageria",
   "modulo": "Módulo 1 · Comunicação entre serviços utilizando mensageria",
   "titulo": "Modelos de integração por mensageria",
   "blocos": [
    {
     "t": "p",
     "html": "Confira como fazer a integração de sistemas utilizando mensageria!"
    },
    {
     "t": "h3",
     "html": "Modelo ponto a ponto"
    },
    {
     "t": "p",
     "html": "Agora veremos as arquiteturas mais comuns que utilizam mensageria como base para sua implementação, iniciando pelo ponto a ponto. Cada arquitetura é chamada de modelo – mas no Java é conhecida como domínio."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Nesse modelo, a troca de informações entre os serviços é baseada em filas: a mensagem é enviada por uma aplicação, denominada produtor, e consumida por uma ou mais aplicações, denominadas consumidores, que “ficam ouvindo” (listening) a fila! No processamento na fila é feita uma mensagem por vez, ou seja, somente uma mensagem por consumidor (one-to-one). Dessa forma, ainda que existam vários consumidores escutando uma mesma fila, cada consumidor recebe uma <em>única mensagem</em> por vez. A imagem a seguir apresenta o modelo ponto a ponto. O produtor enviou a mensagem 1 e 2 que se destinam ao consumidor 1. Da mesma forma, o produtor enviou a mensagem 3 que se destina ao consumidor 2. Cada mensagem tem um único produtor e um único destino (one-to-one)."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-05/fig-p9_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Representação do modelo ponto a ponto.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Modelo publish/subscribe"
    },
    {
     "t": "p",
     "html": "Nesse modelo, as mensagens são enviadas pela aplicação produtora e entregues para quaisquer aplicações consumidoras que assinaram o tópico da mensagem. Vamos supor que o produtor produza, ou publica (publish), mensagens relacionadas a “registros de eventos de falha de autenticação” (tópico → assunto). Assim, se o consumidor 1 deseja receber mensagens desse tópico, basta ele se inscrever (assinar) na fila desse tipo de mensagem. Esse modelo permite que uma mensagem seja entregue para vários consumidores (one-to-many), ou seja, todos os consumidores que assinaram determinado tópico receberão as mensagens produzidas. Veja agora o modelo publish/subscribe. O consumidor 1 e 2 assinaram mensagens do tópico A (vermelho). Da mesma forma, o consumidor 2 assinou também mensagens do tópico B (amarelo). Observe que ambos os consumidores recebem as mensagens do tópico A."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-05/fig-p10_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Representação do modelo publish/subscribe.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Dead letter queue (DLQ)"
    },
    {
     "t": "p",
     "html": "Na dead letter queue (DLQ), quando não é possível entregar uma mensagem, teremos uma fila na qual as mensagens não entregues serão adicionadas de forma que alguém tome uma ação, ou seja, não é um modelo independente, mas uma abordagem para lidar com mensagens não entregues ou não consumidas. Assim, a DLQ é responsável por receber mensagens não entregues ou não consumidas."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Usar a DLQ para enviar mensagens de erro de integração é equivocado. Observe um exemplo de uma mensagem que não foi consumida por ninguém e, portanto, foi enviada para DLQ para providências:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-05/fig-p10_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo da Dead letter queue.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Mensageria em microsserviços"
    },
    {
     "t": "p",
     "html": "A comunicação por mensageria está muito presente em projetos relacionados à arquitetura de microsserviços. Cada microsserviço deve ser independente um do outro, e ainda assim precisa compartilhar ou enviar dados para outro serviço. Ao utilizar mensageria, permitimos a comunicação com baixo acoplamento entre os serviços, o que é desejável."
    }
   ]
  },
  {
   "id": "modulo-1-quiz",
   "modulo": "Módulo 1 · Comunicação entre serviços utilizando mensageria",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Com relação aos modelos ou domínios de fila utilizadas em serviços de mensageria, assinale a alternativa correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "No modelo ponto a ponto, para que uma informação seja enviada a dois consumidores, é preciso enviar a mensagem duas vezes, uma para cada consumidor."
      },
      {
       "letra": "B",
       "html": "No modelo ponto a ponto é possível enviar uma mensagem para mais de um consumidor, para isso, basta que cada consumidor leia a informação da fila."
      },
      {
       "letra": "C",
       "html": "No modelo publish/subscribe, assim que uma mensagem é enviada para a fila, ela é distribuída para o primeiro consumidor que fizer a requisição na fila."
      },
      {
       "letra": "D",
       "html": "No modelo publish/subscribe, os consumidores devem “assinar” a fila na qual desejam receber mensagens. No entanto, a assinatura somente funciona se nenhuma mensagem foi enviada para a fila."
      },
      {
       "letra": "E",
       "html": "Ambos os modelos ponto a ponto e publish/subscribe são similares, a diferença está no conteúdo da mensagem que é enviada."
      }
     ],
     "correta": "A",
     "explicacao": "O modelo ponto a ponto tem uma característica marcante que é o &quot;one-to-one&quot;, ou seja, um para um. Uma mensagem é criada pelo produtor e enviada a um único consumidor. Assim, se desejamos enviar a mesma informação por meio desse modelo, teremos que enviar a mensagem duas vezes: uma para cada consumidor."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Com relação à comunicação assíncrona por meio de um message broker, assinale a alternativa correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "A utilização do message broker permite que os sistemas fiquem mais acoplados, ou seja, que um sistema tenha maior conhecimento sobre o outro, o que é uma vantagem na integração de sistemas."
      },
      {
       "letra": "B",
       "html": "O message broker geralmente é uma estrutura complexa, mas que permite o desacoplamento entre os sistemas e dá maior independência a cada sistema da integração."
      },
      {
       "letra": "C",
       "html": "O message broker é uma estrutura similar a um banco de dados, ou seja, o sistema A envia informações para serem armazenadas. O sistema B consome as informações e as exclui do message broker para permitir que novas informações sejam enviadas."
      },
      {
       "letra": "D",
       "html": "Na comunicação assíncrona, o serviço A aguarda que o processamento seja feito pelo serviço B para dar prosseguimento ao seu próprio processamento."
      },
      {
       "letra": "E",
       "html": "Existem dois tipos de message broker: os que utilizam filas e os que não utilizam filas."
      }
     ],
     "correta": "B",
     "explicacao": "O message broker realmente é uma estrutura complexa e, exatamente por isso, diversos fornecedores possuem soluções que podem ser utilizadas na integração de sistemas. Isso faz com que o desenvolvimento de software para integração seja facilitado, pois a complexidade é assumida pelo fornecedor da solução. Se dois serviços A e B precisam se comunicar por meio de um message broker, eles precisam apenas saber o formato das mensagens recebidas e enviadas, trazendo um desacoplamento real que permite maior independência entre eles."
    }
   ]
  },
  {
   "id": "a-api-jms-e-seus-conceitos-basicos",
   "modulo": "Módulo 2 · Java message service",
   "titulo": "A API JMS e seus conceitos básicos",
   "blocos": [
    {
     "t": "p",
     "html": "Confira os conceitos fundamentais da API JMS!"
    },
    {
     "t": "h3",
     "html": "O que é a API JMS?"
    },
    {
     "t": "p",
     "html": "O Java Message Service (JMS) é uma API Java que permite que os aplicativos criem, enviem, recebam e leiam mensagens. Essa API define um conjunto comum de interfaces que permitem que programas escritos na linguagem de programação Java se comuniquem com outras implementações de mensagens."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "A JMS é uma API Java que minimiza a quantidade de conceitos que você deve conhecer, mas permite que sejam desenvolvidas soluções sofisticadas de mensageria. Ela admite uma comunicação fracamente acoplada e assíncrona. Mas existiu um esforço em desenvolver também uma API confiável, que evite a perda de mensagens ou o recebimento de mensagens duplicadas."
    },
    {
     "t": "h3",
     "html": "Quando utilizar a API JMS?"
    },
    {
     "t": "p",
     "html": "Grande parte dos servidores de aplicação Java suporta a API JMS nativamente, facilitando a vida do desenvolver de aplicações. Algumas boas práticas de programação para soluções de grande porte (Java chama de aplicações corporativas –enterprise applications) já foram consideradas quando escolheram o JMS, pois uma aplicação corporativa não deve ter uma API fortemente acoplada e, por isso, você deve evitar o uso de soluções como o remote procedure call (RPC), ou chamada de procedimento remoto, nas seguintes situações:"
    },
    {
     "t": "ul",
     "items": [
      "Deseja-se que os componentes não dependam de informações sobre as interfaces de outros componentes, para que os componentes possam ser facilmente substituídos.",
      "Deseja-se que o aplicativo seja executado independentemente de todos os componentes estarem ou não em execução simultaneamente.",
      "Deseja-se que o modelo de negócios do aplicativo permita que um componente envie informações para outro e continue operando sem receber uma resposta imediata."
     ]
    },
    {
     "t": "p",
     "html": "Java tem a fama de ser uma linguagem com curva de aprendizado lenta, pois os desenvolvedores da linguagem incorporaram as mesmas diversas boas práticas e padrões de projeto de modo a direcionar o desenvolvedor a implementar de forma correta. Por isso, em um primeiro momento, pode parecer estranho que os desenvolvedores Java tenham já decidido incorporar o JMS nos servidores de aplicação de forma nativa, mas é porque eles sabem que aplicações corporativas comumente necessitam de soluções de mensageria. Assim, quando a API JMS foi introduzida em 1998, seu propósito era permitir que aplicativos Java acessassem sistemas de middleware orientado a mensagens (MOM) já existentes, como o MQSeries da IBM. Desde então, muitos fornecedores adotaram e implementaram a API JMS, de modo que o JMS agora é uma solução completa de mensageria para soluções corporativas."
    },
    {
     "t": "h3",
     "html": "Conceitos básicos da API JMS"
    },
    {
     "t": "p",
     "html": "Uma <em>aplicação JMS</em> é composta das seguintes partes:"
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
       "titulo": "Provedor JMS",
       "html": "Um sistema de mensageria que implementa as interfaces JMS e fornece recursos administrativos e de controle. Uma implementação da plataforma Java EE inclui um provedor JMS nativamente. 2"
      },
      {
       "t": "cartao",
       "titulo": "Clientes JMS",
       "html": "Programas ou componentes, escritos na linguagem de programação Java, que produzem e consomem mensagens. Qualquer componente de aplicativo Java EE pode atuar como um cliente JMS. 3"
      },
      {
       "t": "cartao",
       "titulo": "Mensagens",
       "html": "Os objetos que comunicam as informações entre clientes JMS. 4"
      },
      {
       "t": "cartao",
       "titulo": "Objetos administrados",
       "html": "Objetos JMS pré-configurados criados por um administrador para uso por clientes. Os dois tipos de objetos administrativos JMS são destinos (destinations) e fábricas de conexão (connection factories)."
      }
     ]
    },
    {
     "t": "p",
     "html": "Veja a seguir a maneira como essas partes interagem. As ferramentas administrativas permitem que você vincule (bind) destinos e fábricas de conexão em um namespace Java naming and directory interface (JNDI). Basicamente, os componentes ganharão um “nome” e poderão ser encontrados por outros serviços."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-05/fig-p14_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Interação entre os componentes de uma aplicação JMS.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Um cliente JMS pode então usar a injeção de recursos para acessar os objetos administrados no namespace criado e, em seguida, estabelecer uma conexão lógica com os mesmos objetos por meio do provedor JMS. Basicamente, esse processo permite que objetos, destinos e fábricas de conexão sejam utilizados por clientes JMS! Você não precisa se preocupar com os detalhes relacionados ao namespace, JNDI e injeção de recursos!"
    },
    {
     "t": "h3",
     "html": "Domínios de mensageria"
    },
    {
     "t": "p",
     "html": "Antes da existência da API JMS, a maioria dos produtos de mensageria suportava tanto a abordagem ponto a ponto como a publish/subscribe. A especificação JMS fornece um domínio separado para cada abordagem e define uma conformidade para cada domínio. Assim, um provedor de JMS pode implementar um ou ambos os domínios. Um provedor Java EE (Enterprise Edition) deve implementar ambos os domínios. Na verdade, a maioria das implementações da API JMS suporta ambos os domínios, e alguns clientes JMS utilizam ambos os domínios em um único aplicativo. Dessa forma, a API JMS fornece maiores flexibilidades aos aplicativos de mensageria."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Além disso, a especificação JMS vai um passo além: ela fornece interfaces comuns que permitem usar a API JMS de uma forma que não é específica para nenhum dos domínios. Ou seja, você desenvolverá códigos muito similares para ambos os domínios! O que é ideal, sem precisar decorar detalhes de implementação de um domínio ou de outro. Assim é possível usar um mesmo código para enviar e receber mensagens no domínio ponto a ponto ou publish/subscribe. Os destinos que você usa permanecem específicos do domínio e o comportamento do aplicativo dependerá em parte se você estiver usando uma fila (ponto a ponto) ou um tópico (publish/ subscribe). Já o seu código é o mesmo a ambos os domínios, tornando seus aplicativos flexíveis e reutilizáveis."
    },
    {
     "t": "h3",
     "html": "Principais conceitos da API JMS"
    },
    {
     "t": "p",
     "html": "Confira os principais conceitos que envolvem a API JMS!"
    }
   ]
  },
  {
   "id": "o-modelo-de-programacao-da-api-jms-parte-1",
   "modulo": "Módulo 2 · Java message service",
   "titulo": "O modelo de programação da API JMS (parte 1)",
   "blocos": [
    {
     "t": "p",
     "html": "Vamos agora nos aprofundar um pouco nos blocos de construção básicos de um aplicativo JMS."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-05/fig-p15_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Relação entre os componentes. Podemos indicar os blocos de construção básicos da seguinte forma:",
     "destaque": true
    },
    {
     "t": "ul",
     "items": [
      "Objetos administrativos: fábricas de conexão e destinos",
      "Conexões",
      "Sessões",
      "Produtores de mensagens",
      "Consumidores de mensagens",
      "Mensagens"
     ]
    },
    {
     "t": "h3",
     "html": "Objetos administrativos"
    },
    {
     "t": "p",
     "html": "Existem dois tipos de objetos administrativos: <em>destinos</em> e <em>fábricas de conexão</em>. Eles são melhor mantidos administrativamente em vez de programaticamente: isso significa que você realizará algumas configurações ao invés de definir parâmetros via código! A forma de configurar esses objetos varia de implementação para implementação, mas apresentaremos a seguir alguns exemplos concretos. Os clientes JMS acessam esses objetos por meio de interfaces e, portanto, um aplicativo cliente pode ser executado com pouca ou nenhuma alteração em mais de uma implementação da API JMS. Normalmente, um administrador configura objetos administrativos em um namespace do JNDI e os clientes JMS os acessam usando injeção de recursos. Por exemplo, no <em>servidor de aplicação GlassFish</em>, você pode utilizar o seguinte comando:"
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "$ asadmin create-jms-resource"
    },
    {
     "t": "p",
     "html": "Alternativamente, você também pode acessar o Administration Console para criar estes mesmos objetos administrados JMS na forma de recursos de conector ou pode especificar os recursos em um arquivo chamado <em>GlassFish-resources.xml</em> que pode ser agrupado com um aplicativo."
    },
    {
     "t": "h3",
     "html": "Fábricas de conexão JMS"
    },
    {
     "t": "p",
     "html": "Uma fábrica de conexão é um padrão de projeto na forma de um objeto que é utilizado pelo cliente para criar a conexão para um provedor."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Na verdade, internamente, a fábrica de conexão encapsula um conjunto de parâmetros de configuração definido pelo administrador (ao criar o recurso). Cada conexão é uma instância de interface <em>ConnectionFactory</em>, <em>QueueConnectionFactory</em> (ponto a ponto) ou <em>TopicConnectionFactory</em> (publish/subscribe). No início de um programa cliente JMS, você normalmente injeta um recurso de fábrica de conexão no objeto ConnectionFactory. Por exemplo, o trecho de código a seguir especifica um recurso que tem o nome JNDI “jms/ConnectionFactory” e o atribui a um objeto ConnectionFactory. Vejamos:"
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "@Resource(lookup = &quot;jms/ConnectionFactory&quot;)\nprivate static ConnectionFactory connectionFactory;"
    },
    {
     "t": "p",
     "html": "A primeira linha é onde acontece a injeção de recursos e a segunda cria uma fábrica de conexões “apontando” para esse recurso."
    },
    {
     "t": "h3",
     "html": "Destinos JMS"
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Um destino (destination) é o objeto que o cliente utiliza para especificar o destino das mensagens que ele produz e a fonte das mensagens que ele consome. No domínio de mensageria ponto a ponto, os destinos são chamados de filas. No domínio de mensageria publish/subscribe, os destinos são chamados de tópicos. Uma aplicação JMS pode utilizar múltiplas filas ou tópicos, ou ambos! Para criar um destino usando o servidor de aplicação GlassFish, você precisa apenas criar um recurso JSM destino que especifica um nome JNDI para o destino! A seguir, temos um exemplo do comando do <em>GlassFish</em> para criar uma fila chamada <em>PhysicalQueue</em>:"
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "asadmin&gt; create-jmsdest --desttype queue --property User=public:Password=public\nPhysicalQueue\nCommand create-jmsdest executed successfully."
    },
    {
     "t": "p",
     "html": "Na implementação do servidor de aplicação GlassFish, cada recurso de destino refere-se a um destino físico. Você pode criar um destino físico explicitamente, mas se não o fizer, o servidor de aplicação cria quando necessário e o exclui quando você exclui o recurso de destino. Além de injetar um recurso de fábrica de conexão em um programa cliente, você normalmente injeta um recurso de destino. Ao contrário das fábricas de conexão, os destinos são específicos para um domínio ou outro. Para criar um aplicativo que permite usar o mesmo código para tópicos e filas, você atribui o destino a um objeto Destination. O código a seguir especifica dois recursos: uma <em>fila</em> e um <em>tópico</em>."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "@Resource(lookup = &quot;jms/Queue&quot;)\nprivate static Queue queue;\n@Resource(lookup = &quot;jms/Topic&quot;)\nprivate static Topic topic;"
    },
    {
     "t": "p",
     "html": "Com as interfaces disponíveis, você pode misturar ou combinar fábricas de conexão e destinos. Ou seja, além de usar a interface ConnectionFactory, você pode injetar um recurso QueueConnectionFactory e usá-lo com um Topic, e pode injetar um recurso TopicConnectionFactory e usá-lo com um Queue."
    }
   ]
  },
  {
   "id": "o-modelo-de-programacao-da-api-jms-parte-2",
   "modulo": "Módulo 2 · Java message service",
   "titulo": "O modelo de programação da API JMS (parte 2)",
   "blocos": [
    {
     "t": "h3",
     "html": "Programando com a API JMS"
    },
    {
     "t": "p",
     "html": "Confira como programar utilizando a API JMS!"
    },
    {
     "t": "h3",
     "html": "Conexões JMS"
    },
    {
     "t": "p",
     "html": "Uma conexão encapsula uma conexão virtual com um provedor JMS. Por exemplo, uma conexão (que é um objeto) pode representar uma conexão TCP/IP aberta entre um cliente e um daemon de serviço do provedor. Ou seja, você usa uma conexão para abrir o canal de comunicação com o provedor! As conexões implementam a interface de Connection. Quando você tem um objeto ConnectionFactory, você pode usá-lo para criar um objeto Connection."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "Connection connection = connectionFactory.createConnection();"
    },
    {
     "t": "p",
     "html": "Mas atenção, antes que um aplicativo seja concluído, você deve fechar todas as conexões criadas. A falha ao fechar uma conexão pode fazer com que os recursos não sejam liberados pelo provedor JMS. Fechar uma conexão também fecha suas sessões e seus produtores e consumidores de mensagens."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "connection.close();"
    },
    {
     "t": "p",
     "html": "Outro detalhe importante: antes que sua aplicação consuma mensagens, você deve chamar o método start da sua conexão. Se você quiser parar de enviar temporariamente mensagens sem fechar a conexão, use o método stop."
    },
    {
     "t": "h3",
     "html": "Sessões JMS"
    },
    {
     "t": "p",
     "html": "Uma sessão é um contexto de thread único para produzir e consumir mensagens, sendo usada para criar:"
    },
    {
     "t": "ul",
     "items": [
      "Produtores de mensagens",
      "Consumidores de mensagens",
      "Mensagens",
      "Navegadores de fila",
      "Filas e tópicos temporários"
     ]
    },
    {
     "t": "p",
     "html": "Uma sessão fornece um contexto transacional onde se agrupa um conjunto de envios e recebimentos em uma unidade atômica de trabalho, similar ao conceito em banco de dados: toda a <em>sequência de instruções</em> dentro de uma transação é considerada única! As sessões implementam a interface Session. Depois de criado o objeto Connection, você irá utilizá-lo para criar o objeto Session."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "Session session = connection.createSession(false, Session.AUTO_ACKNOWLEDGE);"
    },
    {
     "t": "p",
     "html": "O primeiro argumento significa que a sessão não é transacional; o segundo significa que a sessão reconhece automaticamente as mensagens quando elas são recebidas com sucesso. Como exemplo, para criar uma sessão transacional, faríamos:"
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "Session session = connection.createSession(true, 0);"
    },
    {
     "t": "p",
     "html": "Aqui, o primeiro argumento significa que a sessão é transacional; o segundo indica que o reconhecimento de mensagem não está especificado para sessões transacionadas. Não se apegue aos detalhes, o importante é você entender uma visão geral de cada objeto e seu uso no contexto de uma implementação de solução de mensageria."
    },
    {
     "t": "h3",
     "html": "Produtor de mensagens JMS"
    },
    {
     "t": "p",
     "html": "Um produtor de mensagens é um objeto criado pela sessão e utilizado para enviar mensagens para um destinatário. Ele implementa a interface MessageProducer. Você usa o objeto Session para criar um MessageProducer para um destino. A seguir, temos alguns exemplos que mostram como criar um produtor para um objeto Destination, Queue e Topic."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "MessageProducer producer = session.createProducer(dest);\nMessageProducer producer = session.createProducer(queue);\nMessageProducer producer = session.createProducer(topic);"
    },
    {
     "t": "p",
     "html": "Você pode criar um produtor não identificado, ou seja, utilizando null como argumento. Nesse caso, você somente especificará o destino quando for enviar a mensagem. Seria algo assim:"
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "producer.send(message);"
    },
    {
     "t": "p",
     "html": "Outro exemplo:"
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "MessageProducer a = session.createProducer(null);\na.send(dest, message);"
    },
    {
     "t": "p",
     "html": "Nesse caso, quando chamamos o método send, especificamos o destino e a mensagem a ser enviada."
    },
    {
     "t": "h3",
     "html": "Consumidor de mensagens JMS"
    },
    {
     "t": "p",
     "html": "Um consumidor de mensagem é um objeto criado por uma Session e usado para receber mensagens enviadas a um destino e implementar a interface MessageConsumer. Um consumidor de mensagem permite que um cliente JMS registre interesse em um destino com um provedor JMS. O provedor JMS gerencia a entrega de mensagens de um destino para os consumidores registrados do destino. Similar ao produtor de mensagens, temos os seguintes exemplos:"
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "MessageConsumer consumer = session.createConsumer(dest);\nMessageConsumer consumer = session.createConsumer(queue);\nMessageConsumer consumer = session.createConsumer(topic);"
    },
    {
     "t": "p",
     "html": "Você usa o método <em>Session.createDurableSubscriber</em> para criar um assinante de tópico “durável”. Esse método só é válido se você estiver usando um Topic. Depois de criar um consumidor de mensagem, ele se torna ativo e você pode usá-lo para receber mensagens, porém a entrega de mensagens não começa até que você inicie a conexão chamando o <em>método start</em>. Para tornar o consumidor de mensagem inativo, é necessário empregar o método close. Você usa o <em>método receive</em> para consumir uma mensagem de forma síncrona e pode utilizar esse método a qualquer momento depois de chamar o método start:"
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "connection.start();\nMessage m = consumer.receive();\nconnection.start();\nMessage m = consumer.receive(1000);"
    },
    {
     "t": "p",
     "html": "O parâmetro 1000 na última linha é o timeout."
    }
   ]
  },
  {
   "id": "o-modelo-de-programacao-da-api-jms-parte-3",
   "modulo": "Módulo 2 · Java message service",
   "titulo": "O modelo de programação da API JMS (parte 3)",
   "blocos": [
    {
     "t": "h3",
     "html": "Listeners JMS"
    },
    {
     "t": "p",
     "html": "O listener de mensagens é um objeto que atua como um manipulador de eventos assíncrono para mensagens. Esse objeto implementa a interface MessageListener, que contém um <em>método, onMessage</em>, em que você define as ações a serem tomadas quando uma mensagem chega."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Você registra o listener de mensagens com um MessageConsumer específico usando o método setMessageListener. Por exemplo, se você definir uma classe chamada listener que implementa a interface MessageListener, você pode registrar o listener de mensagens da seguinte forma:"
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "Listener myListener = new Listener();\nconsumer.setMessageListener(myListener);"
    },
    {
     "t": "p",
     "html": "Depois de registrar o listener de mensagens, você chama o método start no Connection para iniciar a entrega de mensagens."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Se você chamar o start antes de registrar o listener de mensagens, provavelmente você perderá mensagens! Quando a entrega da mensagem começa, o provedor JMS chama automaticamente o método onMessage do Listener da mensagem. O método onMessage recebe um argumento do tipo Message, em que sua implementação do método pode converter em qualquer um dos outros tipos de mensagem."
    },
    {
     "t": "h3",
     "html": "Exemplo de uma fi la"
    },
    {
     "t": "p",
     "html": "Agora que tivemos uma visão geral dos principais componentes, classes e interfaces do JMS, vamos fazer um exemplo de uma fila (Queue). Isso vai te ajudar a entender melhor cada um dos componentes citados."
    },
    {
     "t": "h3",
     "html": "Criando os recursos"
    },
    {
     "t": "p",
     "html": "Para criar uma fila, primeiro é preciso instalar um servidor de aplicação. No nosso caso, instalamos o GlassFish. Agora, criaremos <em>dois JNDI</em>:"
    },
    {
     "t": "ul",
     "items": [
      "Uma fábrica de conexão chamada de myQueueConnectionFactory.",
      "Um recurso destination chamado myQueue."
     ]
    },
    {
     "t": "p",
     "html": "Vejamos o passo a passo de como criar a fábrica de conexão e a destination:"
    },
    {
     "t": "ul",
     "items": [
      "Abra o console de administrador (geralmente localhost:4848) e vá em JMS Resource -&gt; Connection Factories -&gt; New.",
      "Defina pool name como myQueueConnectionFactory e Resource Type como QueueConnectionFactory. Clique em OK.",
      "Vá em JMS Resource -&gt; Destination Resources -&gt; New. Coloque JNDI Name como myQueue. Physical Destination Name pode ser abc e Resource Type javax.jms.Queue. Clique OK.",
      "Pronto, a fábrica de conexão e a destination estão criadas."
     ]
    },
    {
     "t": "h3",
     "html": "Código do remetente"
    },
    {
     "t": "p",
     "html": "A seguir, temos o código do remetente da mensagem. Criamos inicialmente um objeto ctx do tipo Context para que possa fazer uma procura pelo recurso que criamos no servidor da aplicação GlassFish. Alternativamente, poderíamos utilizar a injeção de recursos."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "import java.io.BufferedReader;\nimport java.io.InputStreamReader;\nimport javax.naming.*;\nimport javax.jms.*;\npublic class MySender {\npublic static void main(String[] args) {\ntry\n{\nInitialContext ctx=new InitialContext();\nQueueConnectionFactory f=(QueueConnectionFactory)\nctx.lookup(&quot;myQueueConnectionFactory&quot;);\nQueueConnection con=f.createQueueConnection();\ncon.start();\nQueueSession ses=con.createQueueSession(false, Session.AUTO_ACKNOWLEDGE);\nQueue t=(Queue)ctx.lookup(&quot;myQueue&quot;);\nQueueSender sender=ses.createSender(t);\nTextMessage msg=ses.createTextMessage();\nString s=”Minha Mensagem!”;\nmsg.setText(s);\nsender.send(msg);\nSystem.out.println(&quot;Messagem enviada com sucesso&quot;);\n}\ncon.close();\n}catch(Exception e){System.out.println(e);}\n}\n}"
    },
    {
     "t": "p",
     "html": "Na linha 11, criamos uma instância de nossa fábrica de conexões (myQueueConnectionFactory) e, a partir dela, criamos nossa conexão com a fila (linha 12). Na linha 13, iniciamos a conexão. Reveja a imagem Relação entre os componentes! Ela vai fazer mais sentido agora! Na linha 15, criamos a sessão que reconhece automaticamente as mensagens quando elas são recebidas com sucesso (segundo argumento). Nas linhas 17, 18 e 19 criamos uma fila (Queue) a partir do recurso destination que criamos no GlassFish, um remetente de fila (QueueSender) e um TextMessage (é um tipo de mensagem). Aqui, novamente, poderíamos ter utilizado a injeção de recursos ao invés do lookup da linha 17. Criamos uma String com a mensagem desejada (linha 20). Na linha 21, definimos a mensagem utilizando o método setText de msg (que é uma TextMessage). Finalmente, enviamos a mensagem utilizando o método send do QueueSender (linha 22)."
    },
    {
     "t": "h3",
     "html": "Código do receptor"
    },
    {
     "t": "p",
     "html": "A seguir, temos o código do receptor da mensagem. Criamos inicialmente um objeto ctx do tipo Context (linha 6) para que possa fazer uma procura pelo recurso myQueueConnectionFactory. Criamos a conexão a partir desse recurso (linha 8) e iniciamos a conexão (linha 9)."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "import javax.jms.*;\nimport javax.naming.InitialContext;\npublic class MyReceiver {\npublic static void main(String[] args) {\ntry{\nInitialContext ctx=new InitialContext();\nQueueConnectionFactory f=(QueueConnectionFactory)\nctx.lookup(&quot;myQueueConnectionFactory&quot;);\nQueueConnection con=f.createQueueConnection();\ncon.start();\nQueueSession ses=con.createQueueSession(false, Session.AUTO_ACKNOWLEDGE);\nQueue t=(Queue)ctx.lookup(&quot;myQueue&quot;);\nQueueReceiver receiver=ses.createReceiver(t);\nMyListener listener=new MyListener();\nreceiver.setMessageListener(listener);\nSystem.out.println(&quot;Receptor pronto!&quot;);\nSystem.out.println(&quot;press Ctrl+c to shutdown...&quot;);\nwhile(true){\nThread.sleep(1000);\n}\n}catch(Exception e){System.out.println(e);}\n}\n}"
    },
    {
     "t": "p",
     "html": "Na linha 11, criamos a sessão a partir de conexão con. Criamos uma fila (Queue) a partir do recurso que criamos no GlassFish chamado MyQueue (linha 13). Na linha 14, criamos um receiver, que nada mais é do que um receptor de mensagens a partir da nossa sessão (ses) e passando como parâmetro a Fila (neste caso t). Nas linhas 15 e 16, criamos um listener e registramos em nosso receptor receiver. Pronto, agora o programa fica em loop infinito (linhas 19 a 21), aguardando uma mensagem. Quando uma mensagem for recebida, o método onMessage do nosso listener (classe MyListener a seguir) será acionado automaticamente. Vejamos agora o código da nossa implementação do myListener. Nela, temos definido o método onMessage que recebe como parâmetro um objeto de Message."
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "import javax.jms.*;\npublic class MyListener implements MessageListener {\npublic void onMessage(Message m) {\ntry{\nTextMessage msg=(TextMessage)m;\nSystem.out.println(&quot;Mensagem recebida:&quot;+msg.getText());\n}catch(JMSException e){System.out.println(e);}\n}\n}"
    },
    {
     "t": "p",
     "html": "Na linha 6, é feito um casting, ou seja, convertemos o objeto do tipo Message para TextMessage (ver código do remetente). Na linha 8, apresentamos na tela a mensagem recebida utilizando o método getText() do objeto msg."
    }
   ]
  },
  {
   "id": "modulo-2-quiz",
   "modulo": "Módulo 2 · Java message service",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "A API JMS deve ser utilizada",
     "alternativas": [
      {
       "letra": "A",
       "html": "quando os componentes que devem ser integrados possuem um forte acoplamento."
      },
      {
       "letra": "B",
       "html": "quando todos os componentes a serem integrados estão em execução."
      },
      {
       "letra": "C",
       "html": "quando um componente envia uma informação para o outro e pode continuar operando."
      },
      {
       "letra": "D",
       "html": "quando os componentes utilizam diversas linguagens de programação como Java, PHO, Python etc."
      },
      {
       "letra": "E",
       "html": "quando a quantidade de componentes a ser integrada é maior que 3."
      }
     ],
     "correta": "C",
     "explicacao": "A API JMS é baseada na utilização de um provedor JMS, ou seja, um componente intermediário que recebe mensagens do produtor e as mantém em uma fila até que o consumidor as solicite. É ideal quando o produtor (componente) pode continuar operando sem a necessidade de aguardar a resposta do consumidor (componente)."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Com relação ao modelo de programação da API do JMS, assinale a alternativa correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Os objetos administrativos são as fábricas de conexão e as sessões."
      },
      {
       "letra": "B",
       "html": "Os destinos podem ser do tipo fila ou tópico."
      },
      {
       "letra": "C",
       "html": "As conexões JMS realizam a comunicação entre o consumidor e o produtor da mensagem."
      },
      {
       "letra": "D",
       "html": "Existe somente um tipo de mensagem na API JMS que é a TextMessage."
      },
      {
       "letra": "E",
       "html": "O listener é utilizado somente na comunicação síncrona."
      }
     ],
     "correta": "B",
     "explicacao": "Existem dois tipos de destinations: a fila (queue), quando o domínio escolhido é o ponto a ponto, e o tópico, quando o domínio escolhido é o publish/subscribe. No primeiro caso, a mensagem será enviada para um único consumidor e, no segundo caso, para todos os consumidores que assinaram aquele tópico (topic)."
    }
   ]
  },
  {
   "id": "introducao-ao-rabbitmq",
   "modulo": "Módulo 3 · RabbitMQ",
   "titulo": "Introdução ao RabbitMQ",
   "blocos": [
    {
     "t": "p",
     "html": "Confira o que é o RabbitMQ e como utilizá-lo!"
    },
    {
     "t": "p",
     "html": "O RabbitMQ é um software de fila de mensagens de código aberto escrito em Erlang. Ele suporta vários protocolos como AMQP, STOMP, MQTT e HTTP e pode ser executado em diferentes ambientes de nuvem e sistemas operacionais. O produtor e consumidor de mensagens do RabbitMQ podem ser desenvolvidos em linguagens de programação como Python e Java."
    },
    {
     "t": "h3",
     "html": "Funcionamento geral do RabbitMQ"
    },
    {
     "t": "p",
     "html": "Imagine um aplicativo Web que permite usuários enviem informações e que, em seguida, essas informações gerem um PDF. Se essa capacidade de gerar o PDF fosse realizada por outro servidor, o RabbitMQ poderia funcionar como forma de comunicação entre o servidor Web e o servidor que gera o PDF, veja:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-05/fig-p26_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Visão geral do uso do RabbitMQ.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Agora confira o passo a passo representado pelos números ilustrados na imagem:"
    },
    {
     "t": "ul",
     "items": [
      "Um usuário envia suas informações que serão usadas para gerar o PDF para o aplicativo da Web.",
      "O aplicativo Web (produtor), envia uma mensagem ao RabbitMQ que contém as informações do usuário e que é para gerar o PDF.",
      "Dentro do RabbitMQ, uma exchange (que recebe mensagens e as encaminha), recebe a mensagem e a direciona para a fila certa. Essa exchange é um conceito novo implementado no RabbitMQ.",
      "Um consumidor (que se chama Gera PDF) recupera a mensagem da fila e começa a processar o PDF."
     ]
    },
    {
     "t": "h3",
     "html": "Instalação do RabbitMQ"
    },
    {
     "t": "p",
     "html": "Veja agora os passos para a instalação do RabbitMQ em um sistema Ubuntu. No geral, a instalação é bastante simples. Como super usuário, atualize o sistema e instale os pacotes necessários."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n# apt-get update\n# apt-get install apt-transport-https wget gnupg curl"
    },
    {
     "t": "p",
     "html": "Em seguida, instale o servidor."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n# apt-get install rabbitmq-server"
    },
    {
     "t": "p",
     "html": "Agora, habilitaremos o serviço de forma que ele inicie automaticamente durante o boot."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n# systemctl enable rabbitmq-server"
    },
    {
     "t": "p",
     "html": "Inicializaremos o serviço."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n# systemctl start rabbitmq-server"
    },
    {
     "t": "p",
     "html": "Para verificar se tudo está correto, use o comando <em>netstat</em> e busque informações na <em>porta 5672</em>, veja:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n# netstat -nl | grep -E -i &quot;proto|5672&quot;"
    },
    {
     "t": "p",
     "html": "Em seguida, você irá obter a seguinte saída:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nProto Recv-Q Send-Q Local Address Foreign Address State\ntcp 0 0 0.0.0.0:25672 0.0.0.0:* LISTEN\ntcp6 0 0 :::5672 :::* LISTEN"
    },
    {
     "t": "h3",
     "html": "Con fi guração do RabbitMQ"
    },
    {
     "t": "p",
     "html": "Para configurar a interface Web do RabbitMQ, vamos criar um usuário admin, dar permissão de administrador para ele e ajustar as permissões. Utilizaremos o comando <em>rabbitmqctl</em>."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n# rabbitmqctl add_user admin 123\n# rabbitmqctl set_user_tags admin administrator\n# rabbitmqctl set_permissions -p / admin &quot;.*&quot; &quot;.*&quot; &quot;.*&quot;"
    },
    {
     "t": "p",
     "html": "Vamos habilitar o <em>plugin de gerenciamento</em> do RabbitMQ."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n# rabbitmq-plugins enable rabbitmq_management"
    },
    {
     "t": "p",
     "html": "A saída desse comando será algo similar a:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nEnabling plugins on node rabbit@ubuntu20:\nrabbitmq_management\nThe following plugins have been configured:\nrabbitmq_management\nrabbitmq_management_agent\nrabbitmq_web_dispatch\nApplying plugin configuration to rabbit@ubuntu20...\nThe following plugins have been enabled:\nrabbitmq_management\nrabbitmq_management_agent\nrabbitmq_web_dispatch\nstarted 3 plugins."
    },
    {
     "t": "p",
     "html": "Agora podemos acessar a interface Web. Abra seu navegador e coloque o IP da instalação do RabbitMQ (aqui utilizaremos 192.168.56.101) na porta 15672 e aparecerá a seguinte tela de autenticação:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-05/fig-p28_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Tela de autenticação do RabbitMQ.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Autentique-se no sistema com username admin e senha 123 e veja a tela inicial da interface Web do RabbitMQ após a autenticação:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-05/fig-p28_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Tela inicial da interface Web do RabbitMQ",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Para instalar em outros ambientes, como em containers, sistema operacional Windows, outras distribuições de Linux, consulte o sítio do RabbitMQ. O RabbitMQ é uma solução comumente utilizada, com as seguintes vantagens:"
    },
    {
     "t": "ul",
     "items": [
      "Reconhecimentos e confirmações de entrega de mensagens que aumentam a confiabilidade da fila de mensagens, reduzindo a perda de mensagens.",
      "Roteamento flexível que permite a entrega de mensagens específicas a filas específicas e consumidores específicos (lembre-se de que quem recebe as mensagens são as exchange).",
      "Vários tipos de exchanges que permitem diferentes maneiras de direcionar mensagens para os consumido",
      "Facilmente implantado em nuvens corporativas e públicas porque é leve."
     ]
    },
    {
     "t": "p",
     "html": "Devemos ainda considerar algumas desvantagens do RabbitMQ:"
    },
    {
     "t": "ul",
     "items": [
      "Aspectos muito técnicos, especialmente para iniciantes.",
      "Incapacidade de visualizar as filas e as mensagens na fila.",
      "Mensagens de erro vagas, que dificultam o diagnóstico de falhas."
     ]
    }
   ]
  },
  {
   "id": "desenvolvendo-um-produtor-consumidor-em-python-p",
   "modulo": "Módulo 3 · RabbitMQ",
   "titulo": "Desenvolvendo um produtor/consumidor em Python para RabbitMQ",
   "blocos": [
    {
     "t": "h2",
     "html": "Desenvolvendo um produtor/consumidor em Python para"
    },
    {
     "t": "p",
     "html": "Confira os métodos para desenvolver um produtor/consumir utilizando Python para RabbitMQ!"
    },
    {
     "t": "h3",
     "html": "Olá, mundo em Python!"
    },
    {
     "t": "p",
     "html": "Como em todo “bom” exemplo de código em linguagem de programação, construiremos uma aplicação em Python bem simples. Para isso, é preciso instalar uma biblioteca que dê suporte à comunicação com um servidor RabbitMQ."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n$ pip install pika –upgrade"
    },
    {
     "t": "p",
     "html": "Essa biblioteca facilita o desenvolvimento de produtores e consumidores de mensagens ao abstrair para o programador grande parte dos detalhes da comunicação com o servidor RabbitMQ."
    },
    {
     "t": "h3",
     "html": "Produtor em Python"
    },
    {
     "t": "p",
     "html": "O objetivo do código send.py, apresentado a seguir, é enviar uma mensagem de “Ola Mundo!” para o servidor RabbitMQ."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "#!/usr/bin/env Python\nimport pika\ncredentials = pika.PlainCredentials(&#x27;admin&#x27;, &#x27;123&#x27;)\nconnection = pika.BlockingConnection(pika.ConnectionParameters(&#x27;192.168.56.101&#x27;,\n5672,&#x27;/&#x27;,credentials))\nchannel = connection.channel()\nchannel.queue_declare(queue=&#x27;hello&#x27;)\nchannel.basic_publish(exchange=&#x27;&#x27;,routing_key=&#x27;hello&#x27;, body=&#x27;Ola Mundo!&#x27;)\nprint(&quot; [x] Enviado &#x27;Ola Mundo!&#x27;&quot;)\nconnection.close()"
    },
    {
     "t": "p",
     "html": "Na linha 4, criamos um objeto com as credenciais de acesso, as mesmas credenciais já utilizadas. Na linha 5, criamos uma conexão com o Rabbit, passando como parâmetros o IP do servidor RabbitMQ (<em>192.168.56.101</em>), a porta padrão (5672), o virtual host (não se preocupe com isso!), e o objeto credentials já criado. A partir da conexão criada, criamos um objeto channel, que é uma classe que fornece um wrapper para interagir com o RabbitMQ implementando os métodos e comportamentos para um canal que utiliza o protocolo AMQP. Em seguida, antes de enviar, precisamos garantir que a fila de destinatários exista. Se enviarmos uma mensagem para um local não existente, o RabbitMQ apenas descartará a mensagem. Criamos uma fila “hello” para a qual a mensagem será entregue (linha 9). Nesse ponto, estamos prontos para enviar uma mensagem. Nossa primeira mensagem conterá apenas uma string “Ola Mundo!” e queremos enviá-lo para nossa fila “hello”. No RabbitMQ uma mensagem nunca pode ser enviada diretamente para a fila, ela sempre precisa passar por uma exchange. O que precisamos saber agora é como utilizar a exchange default identificada por uma string vazia. Assim, na linha 11, definimos para qual exchange a mensagem irá, a fila e a mensagem (body). Na linha 14 fechamos a conexão."
    },
    {
     "t": "h3",
     "html": "Consumidor em Python"
    },
    {
     "t": "p",
     "html": "O objetivo do código receive.py, apresentado a seguir, é consumir mensagens que estejam no exchange padrão e na fila “hello” do servidor RabbitMQ."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "#!/usr/bin/env Python\nimport pika, sys, os\ndef main():\ncredentials = pika.PlainCredentials(&#x27;admin&#x27;, &#x27;kamisama123&#x27;)\nconnection = pika.BlockingConnection(pika.ConnectionParameters(&#x27;192.168.56.101&#x27;,\n5672,&#x27;/&#x27;,credentials))\nchannel = connection.channel()\nchannel.queue_declare(queue=&#x27;hello&#x27;)\ndef callback(ch, method, properties, body):\nprint(&quot; [x] Recebido %r&quot; % body)\nchannel.basic_consume(queue=&#x27;hello&#x27;,\non_message_callback=callback, auto_ack=True)\nprint(&#x27; [*] Aguardando Mensagens. Para sair pressione CTRL+C&#x27;)\nchannel.start_consuming()\nif __name__ == &#x27;__main__&#x27;:\ntry:\nmain()\nexcept KeyboardInterrupt:\nprint(&#x27;Interrupted&#x27;)\ntry:\nsys.exit(0)\nexcept SystemExit:\nos._exit(0)"
    },
    {
     "t": "p",
     "html": "Inicialmente, definimos uma função main (linha 4) que será chamada por padrão (linha 22). Da linha 5 a linha 9, seguimos os mesmos passos já vistos no código em Python do produtor de mensagens. Ou seja, criamos um objeto credentials com as credenciais de acesso ao servidor RabbitMQ. Criamos um objeto connection com os parâmetros IP, porta, virtual host e credenciais e que faz a conexão com o servidor. A partir do objeto de conexão, criamos um canal e informamos a fila de interesse, nesse caso, “hello”."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Agora definimos uma função de callback (os parâmetros dessa função são padrão) que será executado quando a fila receber alguma mensagem a ser consumida (linha 11 e 12). As informações de mensagem da fila serão atribuídas ao parâmetro body. A seguir, definimos no objeto channel a fila a ser consumida e qual função deve ser chamada quando uma mensagem chegar na fila (on_message_callback). Nesse caso, a função se chama callback. Finalmente, chamamos channel.start_consuming() para fazer com que o código fique em loop infinito verificando se alguma mensagem chega na fila do servidor RabbitMQ."
    },
    {
     "t": "h3",
     "html": "Executando os códigos em Python"
    },
    {
     "t": "p",
     "html": "Agora, colocaremos tudo para funcionar. Inicialmente, execute o <em>receive.py</em> para que o consumidor de mensagens fique monitorando a fila “hello”."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n$ Python receive.py\n[*] Aguardando Mensagens. Para sair pressione CTRL+C"
    },
    {
     "t": "p",
     "html": "Em outro terminal, execute o send.py:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n$ Python send.py\n[x] Enviado &#x27;Ola Mundo!&#x27;"
    },
    {
     "t": "p",
     "html": "Nesse momento, se observarmos o terminal do consumidor, teremos:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n$ Python receive.py\n[*] Aguardando Mensagens. Para sair pressione CTRL+C\n[x] Recebido b&#x27;Ola Mundo!&#x27;"
    },
    {
     "t": "p",
     "html": "Você pode ainda testar enviar a mensagem “Ola Mundo!” mais vezes, observe:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n$ Python send.py\n[x] Enviado &#x27;Ola Mundo!&#x27;\n$ Python send.py\n[x] Enviado &#x27;Ola Mundo!&#x27;\n$ Python send.py\n[x] Enviado &#x27;Ola Mundo!&#x27;\nplain-text\n$ Python receive.py\n[*] Aguardando mensagens. Para sair pressione CTRL+C\n[x] Recebido b&#x27;Ola Mundo!&#x27;\n[x] Recebido b&#x27;Ola Mundo!&#x27;\n[x] Recebido b&#x27;Ola Mundo!&#x27;"
    },
    {
     "t": "p",
     "html": "Esse é um exemplo simples, mas ele demonstra como a biblioteca pika e o servidor RabbitMQ abstraem boa parte da complexidade técnica de um servidor de mensageria, deixando a cargo do programador apenas a lógica do negócio a ser modelada."
    }
   ]
  },
  {
   "id": "desenvolvendo-um-produtor-consumidor-em-java-par",
   "modulo": "Módulo 3 · RabbitMQ",
   "titulo": "Desenvolvendo um produtor/consumidor em Java para RabbitMQ",
   "blocos": [
    {
     "t": "h2",
     "html": "Desenvolvendo um produtor/consumidor em Java para"
    },
    {
     "t": "p",
     "html": "Confira os métodos para desenvolver um produtor/consumidor para RabbitMQ utilizando Java!"
    },
    {
     "t": "h3",
     "html": "Olá, mundo em Java!"
    },
    {
     "t": "p",
     "html": "Assim como em outras linguagens de programação, o Java dá suporte ao RabbitMQ utilizando a biblioteca <em>amqp-client</em>. Você pode usar o Maven ou o Gradle como ferramenta de gerenciamento de dependências, em ambas é possível configurar para que essa biblioteca possa ser inserida em seu projeto. Baixar o arquivo jar na versão 5.16.0 de um repositório na Web."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "A biblioteca amqp-client depende de outras duas bibliotecas: SLF4J API e SLF4J Simple que podem ser baixadas de repositórios na Web. No projeto do eclipse, adicione os 3 arquivos .jar no projeto de forma que façam parte das bibliotecas referenciadas, conforme imagem a seguir. Se você utilizar outra IDE de desenvolvimento em Java, basta que seu projeto faça referências a esses 3 arquivos jar."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-05/fig-p33_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Estrutura do projeto no Eclipse.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Pronto! Estamos preparados para desenvolver o código dos arquivos Produtor.java (que enviará mensagem para a fila) e o Consumidor.java (que consumirá mensagem da fila)."
    },
    {
     "t": "h3",
     "html": "Produtor em Java"
    },
    {
     "t": "p",
     "html": "O objetivo do código Produtor.java é enviar uma mensagem de “Ola Mundo!” para o nosso servidor RabbitMQ! Veja:"
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "package app;\nimport com.rabbitmq.client.ConnectionFactory;\nimport com.rabbitmq.client.Connection;\nimport com.rabbitmq.client.Channel;\nimport java.io.IOException;\nimport java.util.concurrent.TimeoutException;\npublic class Produtor {\npublic static void main(String[] args) {\nConnectionFactory factory = new ConnectionFactory();\nfactory.setUsername(&quot;admin&quot;);\nfactory.setPassword(&quot;123&quot;);\nfactory.setHost(&quot;192.168.56.101&quot;);\ntry (Connection connection = factory.newConnection()) {\nChannel channel = connection.createChannel();\nchannel.queueDeclare(&quot;hello&quot;, false, false, false, null);\nString mensagem = &quot;Ola Mundo!&quot;;\nchannel.basicPublish(&quot;&quot;, &quot;hello&quot;, null, mensagem.getBytes(&quot;UTF-8&quot;));\n} catch (IOException | TimeoutException e) {\ne.printStackTrace();\n}\n}\n}"
    },
    {
     "t": "p",
     "html": "Nas linhas 1 a 6, definimos o pacote de nosso código e importamos as classes necessárias para comunicar com o RabbitMQ, além de classes de exceção (erros) que devem ser tratados em Java. Nas linhas 11 a 14, criamos a factory e configuramos ela com os parâmetros, como o username e password do servidor RabbitMQ (linhas 12 e 13), e o endereço IP do servidor (linha 14). Na linha 15, tentamos abrir uma conexão com o servidor RabbitMQ, se houver alguma falha, a exceção será tratada nas linhas 21 a 22. Se tudo der certo, conseguimos a conexão com o servidor e o objeto connection representa essa conexão. Na linha 16, criamos um objeto channel a partir de conexão e na linha 17 informamos que a mensagem será enviada para a fila “hello”. Criamos a string que contém a mensagem (linha 18). Na linha 19, enviamos a mensagem para a exchange default, que é representada por “” no primeiro parâmetro do método basicPublish de channel. Pronto! O código deve ser capaz de enviar a mensagem “Ola Mundo” para a exchange default, fila “hello” do nosso servidor RabbitMQ."
    },
    {
     "t": "h3",
     "html": "Consumidor em Java"
    },
    {
     "t": "p",
     "html": "O objetivo é desenvolver um código que consuma mensagens da fila “hello” do nosso servidor RabbitMQ, veja:"
    },
    {
     "t": "codigo",
     "linguagem": "java",
     "html": "package app;\nimport com.rabbitmq.client.ConnectionFactory;\nimport com.rabbitmq.client.Consumer;\nimport com.rabbitmq.client.DefaultConsumer;\nimport com.rabbitmq.client.Envelope;\nimport com.rabbitmq.client.Connection;\nimport java.io.IOException;\nimport java.util.concurrent.TimeoutException;\nimport com.rabbitmq.client.AMQP;\nimport com.rabbitmq.client.Channel;\npublic class Consumidor {\npublic static void main(String[] args) {\nConnectionFactory factory = new ConnectionFactory();\nfactory.setUsername(&quot;admin&quot;);\nfactory.setPassword(&quot;123&quot;);\nfactory.setHost(&quot;192.168.56.101&quot;);\ntry (Connection connection = factory.newConnection()) {\nChannel channel = connection.createChannel();\nchannel.queueDeclare(&quot;hello&quot;, false, false, false, null);\nConsumer consumer = new DefaultConsumer(channel) {\n@Override\npublic void handleDelivery(String consumerTag, Envelope envelope,\nAMQP.BasicProperties properties, byte[] body) throws IOException {\nString mensagem = new String(body, &quot;UTF-8&quot;);\nSystem.out.println(&quot;Mensagem recebida: &quot; + mensagem);\n}\n};\nchannel.basicConsume(&quot;hello&quot;, true, consumer);\n} catch (IOException | TimeoutException e) {\ne.printStackTrace();\n}\n}\n}"
    },
    {
     "t": "p",
     "html": "O código pode parecer complexo, mas a complexidade é da linguagem Java, e não do uso da amqp-client! Nas linhas 1 a 10, definimos o pacote de nossa classe e realizamos os imports necessários. Nas linhas 13 a 16, criamos um objetivo connection que representa a conexão com o servidor RabbitMQ e configuramos os parâmetros relacionados com o servidor. Na linha 17, tentamos realizar a conexão com o servidor. Caso aconteça algum problema, o erro será tratado nas linhas 28 a 30. Na linha 18 e 19, criamos um objeto channel que informa ao servidor que utilizará a file “hello”. Agora sim, a partir da <em>linha 18</em> temos a parte mais complexa do Java. Na linha 18, criamos um objeto consumer a partir de channel. As chaves que abrimos na linha 20 e fechamos na linha 26 informam ao Java que faremos “algo” nesse objeto da classe Consumer. Esse “algo” nada mais é que sobrescrever o método handleDelivery, que é o método chamado automaticamente quando uma mensagem chega na exchange default, fila “hello” do nosso servidor. Basicamente, na implementação do método handleDelivery (linha 23 e 24), estamos recuperando a mensagem (que foi passada por parâmetro para handleDelivery) e imprimimos na tela a mensagem."
    },
    {
     "t": "h3",
     "html": "Executando os códigos em Java"
    },
    {
     "t": "p",
     "html": "Vamos executar cada um dos códigos. Inicialmente, você deve se certificar de que o servidor RabbitMQ está executando. Em seguida, executamos o Produtor.java. Ele não produz nenhuma mensagem, mas envia a mensagem “Ola Mundo!” para o servidor. Em seguida, executamos o Consumidor.java e obtemos:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nMensagem recebida: Ola Mundo!"
    }
   ]
  },
  {
   "id": "desenvolvendo-modelo-publish-subscribe-em-python",
   "modulo": "Módulo 3 · RabbitMQ",
   "titulo": "Desenvolvendo modelo publish/subscribe em Python",
   "blocos": [
    {
     "t": "p",
     "html": "Confira o desenvolvimento do modelo publish/subscribe em Python!"
    },
    {
     "t": "p",
     "html": "Agora que desenvolvemos dois exemplos simples de consumidor/produtor para uma fila (Queue) em Python e Java, vamos avançar um pouco mais e ver um modelo publish/subscribe em Python. Assim, para que os exemplos de código funcionem, será preciso instalar a biblioteca pika do Python. No modelo que desenvolveremos, vamos entregar uma mensagem para múltiplos consumidores, que é o padrão publish/subscribe. Para isso, construiremos um sistema de registros de eventos (logs) que consiste em dois programas:"
    },
    {
     "t": "p",
     "html": "O primeiro Que emitirá mensagens de registro. O segundo Que receberá as mensagens de registro e imprimirá na tela."
    },
    {
     "t": "p",
     "html": "Nesse sistema, qualquer “cópia” do receptor é capaz de consumir as mensagens. Dessa forma, poderemos executar duas cópias do nosso receptor (ou consumidor): uma enviará os registros para a tela e o outro para o sistema de arquivos. Vamos além! dessa vez utilizaremos melhor a exchange. Para isso, vamos rever alguns conceitos:"
    },
    {
     "t": "ul",
     "items": [
      "Um produtor é uma aplicação que envia mensagens.",
      "Um receptor ou consumidor é uma aplicação que recebe mensagens.",
      "Uma fila é um “buffer” que armazena mensagens."
     ]
    },
    {
     "t": "p",
     "html": "A ideia central no modelo de mensagens do RabbitMQ é que o produtor <em>nunca</em> envia mensagens diretamente para uma fila. Na verdade, muitas vezes o produtor nem sabe se uma mensagem será entregue em alguma fila."
    },
    {
     "t": "h3",
     "html": "Exchanges"
    },
    {
     "t": "p",
     "html": "Na implementação do RabbitMQ, o produtor só pode enviar mensagens para uma Exchange, que recebe as mensagens e encaminha para as filas. A exchange deve saber exatamente o que fazer com uma mensagem que recebe. O tipo de exchange que define se ela encaminhará a mensagem para uma fila específica ou a muitas filas, ou mesmo será descartada. Existem poucos tipos de exchanges disponíveis:"
    },
    {
     "t": "ul",
     "items": [
      "direct",
      "topic",
      "headers",
      "fanout"
     ]
    },
    {
     "t": "p",
     "html": "Aqui utilizaremos apenas a exchange fanout, que é muito simples. Ela apenas transmite todas as mensagens que recebe para todas as filas que conhece. É exatamente isso que precisamos. O código em Python para definir uma exchange como fanout é o seguinte:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "channel.exchange_declare(exchange=&#x27;logs&#x27;,\nexchange_type=&#x27;fanout&#x27;)"
    },
    {
     "t": "h3",
     "html": "Executando"
    },
    {
     "t": "p",
     "html": "Para publicar nesse exchange, faremos:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "channel.basic_publish(exchange=&#x27;logs&#x27;,\nrouting_key=&#x27;&#x27;,\nbody=message)"
    },
    {
     "t": "h3",
     "html": "Filas temporárias"
    },
    {
     "t": "p",
     "html": "Estávamos usando filas que tinham nomes específicos, como a “hello”. Dar um nome a uma fila é importante quando você deseja compartilhar a fila entre produtores e consumidores. Mas esse não é o caso no nosso sistema de registro. Queremos ouvir sobre todas as mensagens de log, não apenas um subconjunto delas. Também estamos interessados apenas nas mensagens que circulam atualmente, e não nas antigas. Para resolver isso, precisamos de duas coisas:"
    },
    {
     "t": "h3",
     "html": "Primeira"
    },
    {
     "t": "p",
     "html": "Sempre que nos conectamos ao servidor do RabbitMQ, precisamos de uma fila nova e vazia. Para fazer isso, poderíamos criar uma fila com um nome aleatório ou deixar o servidor escolher um nome de fila aleatório para nós, atribuindo o valor “” para queue_declare. Assim temos:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "result = channel.queue_declare(queue=&#x27;&#x27;)"
    },
    {
     "t": "p",
     "html": "Nesse ponto, result.method.queue contém um nome de fila aleatório. Por exemplo, pode parecer amq.gen- JzTY20BRgKO -HjmUJj0wLg."
    },
    {
     "t": "h3",
     "html": "Segunda"
    },
    {
     "t": "p",
     "html": "Uma vez que a conexão do consumidor é fechada, a fila deve ser excluída. Para isso, utilizamos exclusive=True. Sendo assim, temos:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "result = channel.queue_declare(queue=&#x27;&#x27;, exclusive=True)"
    },
    {
     "t": "h3",
     "html": "Código em Python"
    },
    {
     "t": "p",
     "html": "A seguir, temos o código do produtor de mensagens (<em>produtor.py</em>)."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "#!/usr/bin/env Python\nimport pika\nimport sys\ncredentials = pika.PlainCredentials(&#x27;admin&#x27;, &#x27;123&#x27;)\nconnection = pika.BlockingConnection(pika.ConnectionParameters(&#x27;192.168.56.101&#x27;,\n5672,&#x27;/&#x27;,credentials))\nchannel = connection.channel()\nchannel.exchange_declare(exchange=&#x27;logs&#x27;, exchange_type=&#x27;fanout&#x27;)\nmessage = &#x27; &#x27;.join(sys.argv[1:]) or &quot;info: Hello World!&quot;\nchannel.basic_publish(exchange=&#x27;logs&#x27;, routing_key=&#x27;&#x27;, body=message)\nprint(&quot; [x] Sent %r&quot; % message)\nconnection.close()"
    },
    {
     "t": "p",
     "html": "A única mudança em relação ao que já foi visto em códigos anteriores é a linha 10, que define a exchange como fanout. A seguir, temos o código do consumidor de mensagens (consumidor.py)."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "#!/usr/bin/env Python\nimport pika\ncredentials = pika.PlainCredentials(&#x27;admin&#x27;, &#x27;123&#x27;)\nconnection = pika.BlockingConnection(pika.ConnectionParameters(&#x27;192.168.56.101&#x27;,\n5672,&#x27;/&#x27;,credentials))\nchannel = connection.channel()\nchannel.exchange_declare(exchange=&#x27;logs&#x27;, exchange_type=&#x27;fanout&#x27;)\nresult = channel.queue_declare(queue=&#x27;&#x27;, exclusive=True)\nqueue_name = result.method.queue\nchannel.queue_bind(exchange=&#x27;logs&#x27;, queue=queue_name)\nprint(&#x27; [*] Waiting for logs. To exit press CTRL+C&#x27;)\ndef callback(ch, method, properties, body):\nprint(&quot; [x] %r&quot; % body)\nchannel.basic_consume(queue_name, on_message_callback=callback, auto_ack=True)\nchannel.start_consuming()"
    },
    {
     "t": "p",
     "html": "Aqui, a diferença em relação ao que já foi visto em código anterior está nas linhas 9 e 11. Na linha 9, definimos a exchange como fanout, e na 11 utilizamos o exclusive=True, para que a fila seja deletada após o uso."
    },
    {
     "t": "h3",
     "html": "Executando"
    },
    {
     "t": "p",
     "html": "Para executar o código em Python, lembre-se de verificar se o servidor RabbitMQ está funcionando. Inicialmente, execute as instâncias do consumidor. A primeira enviará as mensagens para um arquivo (file.log) e a outra apresentará as mensagens na tela."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n$ Python consumidor.py &gt; file.log\n$ Python consumidor.py"
    },
    {
     "t": "p",
     "html": "Finalmente, podemos executar o produtor.py."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n$ Python consumidor.py"
    },
    {
     "t": "p",
     "html": "Você deverá observar que a mensagem gerada pelo produtor.py é consumida por ambas as instâncias de consumidor.py."
    }
   ]
  },
  {
   "id": "modulo-3-quiz",
   "modulo": "Módulo 3 · RabbitMQ",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Com relação ao message broker RabbitMQ, assinale a alternativa verdadeira.",
     "alternativas": [
      {
       "letra": "A",
       "html": "As mensagens enviadas para o RabbitMQ são recebidas do consumidor e colocadas diretamente na fila."
      },
      {
       "letra": "B",
       "html": "O papel da exchange no RabbitMQ é verificar se alguém consumiu uma mensagem e, caso contrário, enviar essa mensagem para dead letter queue."
      },
      {
       "letra": "C",
       "html": "A RabbitMQ permite a comunicação por diversos protocolos e os consumidores/produtores podem ser desenvolvidos em diversas tecnologias."
      },
      {
       "letra": "D",
       "html": "Os componentes (produtor/consumidor) em RabbitMQ devem ser desenvolvidos em Python."
      },
      {
       "letra": "E",
       "html": "Os componentes (produtor/consumidor) em RabbitMQ devem ser desenvolvidos em Java."
      }
     ],
     "correta": "C",
     "explicacao": "Além de ser open-source, o RabbitMQ implementa diversos protocolos, como AMQP, STOMP, MQTT e HTTP para comunicação, permitindo que os componentes (consumidor ou produtor) possam ser desenvolvidos em diversas tecnologias, contanto que implementem esses protocolos."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Sobre as exchanges do RabbitMQ, assinale a alternativa verdadeira.",
     "alternativas": [
      {
       "letra": "A",
       "html": "As exchanges verificam as credenciais do consumidor ou produtor."
      },
      {
       "letra": "B",
       "html": "Um produto de mensagens em Python não pode enviar uma mensagem para um consumidor em Java, pois a exchange em Python é diferente da exchange em Java."
      },
      {
       "letra": "C",
       "html": "Existe uma única exchange no RabbitMQ que é excluída e criada toda vez que uma nova mensagem é enviada para o servidor."
      },
      {
       "letra": "D",
       "html": "As queues recebem as mensagens e enviam para a exchange correta de forma que o consumidor possa recebê-la."
      },
      {
       "letra": "E",
       "html": "Para escolher a exchange default, em Python, utilizamos o valor da string vazia &quot;&quot;."
      }
     ],
     "correta": "E",
     "explicacao": "De fato, as exchanges são responsáveis por receber toda e qualquer mensagem de um produtor. É possível selecionar a exchange default para enviar as mensagens, que geralmente, é representada como uma string sem conteúdo em Python e Java."
    }
   ]
  },
  {
   "id": "limitacoes-do-rest",
   "modulo": "Módulo 4 · GraphQL",
   "titulo": "Limitações do REST",
   "blocos": [
    {
     "t": "p",
     "html": "Confira as principais limitações do REST!"
    },
    {
     "t": "h3",
     "html": "Motivação"
    },
    {
     "t": "p",
     "html": "O GraphQL (<em>Graph Query Language</em>) foi introduzido pelo Facebook em 2012 (e lançado publicamente em 2015). A funcionalidade que o Facebook estava desenvolvendo era apresentar para o usuário uma lista de posts. Para cada post deveria vir uma lista de usuários que curtiram o post. Para cada usuário deveria vir um conjunto de informações como a foto de perfil, o link para o Facebook do usuário e se o usuário já era amigo de quem estava acessando a funcionalidade."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Essa é a descrição da funcionalidade quando acessada via navegador. Mas se acessada pela aplicação de celular, as informações mais detalhadas de cada usuário não aparecem. Isso porque o celular geralmente usa a rede 3G ou 4G, que é mais limitada quanto à largura de banda. Na programação convencional, teríamos duas implementações de funcionalidades bem similares: A primeira Retorna mais informações para quem usa computador. A segunda Retorna menos informações para quem acessa via aplicativo de celular. Aqui entra o GraphQL: ao invés de criar várias APIs similares, durante a solicitação você enviará quais dados deseja e somente estas serão enviadas de volta. Tudo isso utilizando a <em>mesma API</em>."
    },
    {
     "t": "h3",
     "html": "Entendendo o problema"
    },
    {
     "t": "p",
     "html": "A forma como uma aplicação se comunica com a outra evoluiu no tempo. A linha do tempo a seguir apresenta a evolução da forma de comunicação entre sistemas."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "1981",
       "html": "RPC (Remote Procedure Call)."
      },
      {
       "t": "cartao",
       "titulo": "1991",
       "html": "CORBA (The Common Object Request Broker Architecture)."
      },
      {
       "t": "cartao",
       "titulo": "1998",
       "html": "SOAP (Simple Object Access Protocol)."
      },
      {
       "t": "cartao",
       "titulo": "2000",
       "html": "REST (Representational State Transfer)."
      },
      {
       "t": "cartao",
       "titulo": "2012",
       "html": "GraphQL (Graph Query Language)."
      }
     ]
    },
    {
     "t": "p",
     "html": "O que você precisa saber é que o REST (2000) ainda é a forma de comunicação entre sistemas mais utilizada para o desenvolvimento de APIs. O GraphQL foi uma abordagem desenvolvida pelo Facebook para suplantar certas barreiras do REST."
    },
    {
     "t": "h3",
     "html": "Entendendo o REST"
    },
    {
     "t": "p",
     "html": "REST é uma API de transferência de estado representacional (Representational Sate Tranfer) e cada “chamada” é denominada endpoint. A seguir, temos um exemplo de uma <em>API REST</em> e sua descrição."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "GET /user",
       "html": "Busca uma lista de todos os usuários."
      },
      {
       "t": "cartao",
       "titulo": "GET /user/:id",
       "html": "Busca um único usuário :id."
      },
      {
       "t": "cartao",
       "titulo": "GET /user/:id/projects",
       "html": "Busca todos os projetos de um usuário."
      }
     ]
    },
    {
     "t": "p",
     "html": "O REST é um conceito de arquitetura de software baseado em rede e que não possui um conjunto de ferramentas oficial ou nenhuma especificação, podendo utilizá-lo com o protocolo HTTP ou AMQP. A ideia por trás do REST é desacoplar uma API do cliente e, por sua simplicidade, ele foi adotado por grandes empresas, como o Twitter. Agora, vamos compreender o problema do REST. Considere os cards anteriores nos quais há 3 endpoints e considere se precisássemos dos projetos e atividades relacionados a esse projeto de um usuário. Veja que o endpoint “ <em>GET /user/:id/projects</em> ” traz apenas as informações dos projetos de um usuário, isto é, ele retorna para o cliente apenas a lista de projetos para determinado usuário, mas não retorna as tarefas/atividades relacionadas aos projetos. Para atender a essa necessidade, a equipe de desenvolvimento teria algumas alternativas: GET /users:id/projects?include=tasks"
    },
    {
     "t": "p",
     "html": "Incluir uma consulta e depois retornar as tarefas para cada projeto.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "GET /projects?userid=:id&amp;include=tasks",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Separar o endpoint considerando o projeto e pedir a um aplicativo cliente a filtragem de consulta com base no id do usuário."
    },
    {
     "t": "p",
     "html": "GET /tasks?userid=:id",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Incluir todos os dados possíveis associados ao usuário em um único endpoint.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Não importa qual vai ser a abordagem, um novo trabalho em uma nova funcionalidade no back-end que processe a solução escolhida (uma das 3 anteriores, por exemplo) é necessário."
    },
    {
     "t": "h3",
     "html": "Conceito de over-fetching e under-fetching"
    },
    {
     "t": "p",
     "html": "Esses são dois conceitos importantes quando desejamos entender melhor a aplicabilidade do GraphQL. <em>Over-</em> <em>fetching</em> ou excesso de dados ocorre quando o resultado de uma solicitação possui mais dados do que o necessário."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Você deseja a lista de atividades de determinado projeto e o endpoint (supondo que seja uma solução REST) retorna todas as atividades de todos os projetos. Já o <em>under-fetching</em> ou dados insuficientes é quando o resultado de uma solicitação retorna apenas parte da informação necessária."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Nesse caso você precisa da lista de todos os projetos de todos os usuários, mas o endpoint retorna apenas o projeto de um único usuário. Então, é necessário fazer um programa que leia a lista de todos os usuários e itere um a um nesse endpoint para obter a lista de todos os projetos de todos os usuários."
    }
   ]
  },
  {
   "id": "visao-geral-do-graphql",
   "modulo": "Módulo 4 · GraphQL",
   "titulo": "Visão geral do GraphQL",
   "blocos": [
    {
     "t": "p",
     "html": "Confira um resumo do GraphQL!"
    },
    {
     "t": "h3",
     "html": "GraphQL"
    },
    {
     "t": "p",
     "html": "GraphQL é uma linguagem de consulta (<em>query language</em>), especificação e coleção de ferramentas desenvolvida para operar sobre um único endpoint por meio do HTTP, que otimiza o desempenho e a flexibilidade, minimizando os problemas do REST. Mas não se pode dizer que é melhor ou pior que o REST, depende da natureza do seu projeto. Basicamente, o REST é o padrão convencional para o desenvolvimento de APIs e o GraphQL é uma linguagem de consulta que ajuda a resolver problemas com as APIs. Confira as diferenças!"
    },
    {
     "t": "p",
     "html": "GraphQL Linguagem voltada ao cliente. Sua arquitetura permite que o aplicativo frontend determine quais dados devem ser pesquisados e a quantidade de dados que deve ser retornada ao servidor. REST De fi ne como as solicitações chegarão ao endpoint e o resultado que será retornado. Tudo é projetado no servidor."
    },
    {
     "t": "p",
     "html": "Observe a seguir o exemplo de uma requisição GraphQL. O requisitante informa quais campos ele deseja e a resposta é exatamente o que é solicitado."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-05/fig-p44_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Requisição e resposta no GraphQL.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "E aqui está a força do GraphQL: permitir definir exatamente o que é necessário para o cliente! Observação: Na imagem anterior, o <em>Schema</em> que representa os dados poderia ter muitos outros campos além de startBlocking, currentBlocking e highestBlocking, tantos outros quanto forem necessários!"
    },
    {
     "t": "h3",
     "html": "Motivos para usar o GraphQL"
    },
    {
     "t": "p",
     "html": "Devemos usar o GraphQL a fim de resolver os problemas com o REST, além de garantir algumas vantagens:"
    },
    {
     "t": "ul",
     "items": [
      "Ideal para quando desejamos melhorar o desempenho de rede ao enviar menos dados ou somente informações necessárias e relevantes aos clientes.",
      "Ideal para que o cliente tenha controle dos dados que devem ser retornados.",
      "Ideal para atender a uma gama de clientes que precisam dos mesmos tipos de informação, mas de forma diferente. Por exemplo, você armazena as informações de usuários, projetos e atividades de projetos. Um cliente precisa da lista de todas as atividades por projeto e outro precisa de todas as atividades por usuário."
     ]
    },
    {
     "t": "h3",
     "html": "Estrutura geral e termos do GraphQL"
    },
    {
     "t": "p",
     "html": "Veja a forma como uma consulta (query) é estruturada em GraphQL. É possível identificar 3 partes principais:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-05/fig-p45_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Estrutura geral de uma solicitação GraphQL.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Existem diversas implementações de GraphQL em diversas linguagens de programação como JavaScript, Python, JAVA, Go, entre outras. Cada linguagem de programação tem sua própria implementação de GraphQL, mas você não precisa se preocupar com os detalhes de cada implementação. Entretanto, existe uma padronização de certos termos utilizados nas implementações. É interessante que você conheça esses termos, pois eles ajudarão a compreender a forma de utilizar a implementação escolhida. Confira:"
    },
    {
     "t": "p",
     "html": "Types (tipos)",
     "destaque": true
    },
    {
     "t": "p",
     "html": "O modelo de dados é representado em types, que são fortemente tipados (typed). Parece redundante, mas não é! Deve existir um mapeamento one-to-one entre seus modelos e os códigos do GraphQL.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Queries (consultas)",
     "destaque": true
    },
    {
     "t": "p",
     "html": "As queries definem quais consultas você pode executar seu GraphQL. Por convenção, deve haver um RootQuery, que contém todas as consultas existentes."
    },
    {
     "t": "p",
     "html": "Mutations (mudanças de conteúdo)",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Se as consultas (queries) são solicitações GET, as mudanças de conteúdo podem ser vistas como solicitações POST | PATCH | PUT | DELETE que modificam os dados. Um exemplo de mutation de “getUser” (obter usuário) seria “createUser” (criar usuário), “updateUser” (atualizar usuário), “removeUser” (remover usuário)."
    },
    {
     "t": "p",
     "html": "Input",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Tipo de objeto que agrupa um conjunto de parâmetros e pode ser utilizado como argumento em outro campo."
    },
    {
     "t": "p",
     "html": "Resolvers",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Função responsável por popular um único campo do seu schema. Schema",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Definido por meio de tipos, consultas e mudanças de conteúdo, sendo o que o endpoint do GraphQL expõe para os clientes."
    },
    {
     "t": "p",
     "html": "Você pode ter ficado confuso com todos esses conceitos, mas eles ficarão mais claros daqui para frente!"
    }
   ]
  },
  {
   "id": "graphql-em-python",
   "modulo": "Módulo 4 · GraphQL",
   "titulo": "GraphQL em Python",
   "blocos": [
    {
     "t": "p",
     "html": "Confira como utilizar GraphQL em Python!"
    },
    {
     "t": "h3",
     "html": "Graphene"
    },
    {
     "t": "p",
     "html": "Graphene é uma biblioteca que fornece ferramentas para implementar uma API GraphQL em Python usando uma abordagem code-first. <em>Mas o que é isso?</em>"
    },
    {
     "t": "p",
     "html": "Para entender melhor, compare a abordagem de code-first do Graphene para criar uma API GraphQL com abordagens de first-schema, como Apollo Server (JavaScript) ou Ariadne (Python). Na abordagem first-schema, primeiro se define qual o <em>schema</em> dos dados na forma de uma estrutura utilizando a linguagem de definição de schema (schema definition language). A título apenas de exemplo, uma definição de schema em Ariadne:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nfrom ariadne import gql, load_schema_from_path\nschema = load_schema_from_path(&quot;schema.graphql&quot;)\nschema = load_schema_from_path(&quot;schema&quot;)\nschema = gql(&quot;&quot;&quot;\ntype Query {\nuser: User\n}\ntype User {\nid: ID\nusername: String!\n}\n&quot;&quot;&quot;)"
    },
    {
     "t": "p",
     "html": "Na abordagem schema-first é exatamente isso: definir o schema de dados em primeiro lugar. Já na abordagem code-first, primeiro escrevemos código Python para descrever os dados fornecidos pelo seu servidor. Graphene é compatível com os principais frameworks Web para fins de integração. Além disso, o Graphene produz esquemas aderentes com a especificação GraphQL."
    },
    {
     "t": "h3",
     "html": "Construindo um exemplo com Graphene"
    },
    {
     "t": "p",
     "html": "Vamos inicialmente, criar um schema GraphQL para dizer “ola” e “adeus” em Graphene. A solicitação será uma query solicitando apenas um campo “ola” e especificando um valor para o atributo “nome”. Observe:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n{\nola(nome: &quot;amigo&quot;)\n}"
    },
    {
     "t": "p",
     "html": "A partir dessa requisição, a resposta (Response) contendo apenas os dados solicitados (nesse caso, as informações relacionadas ao campo “adeus” não serão enviadas)."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n{\n&quot;data&quot;: {\n&quot;ola&quot;: &quot;Ola amigo!&quot;\n}\n}"
    },
    {
     "t": "p",
     "html": "Antes de iniciarmos qualquer código, precisamos instalar o Graphene. Nos exemplos a seguir, estamos utilizando a versão 3.6.10 do Python."
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\n$ pip install graphene"
    },
    {
     "t": "p",
     "html": "Vamos criar um Schema básico! Mas, e aí? Vamos começar pelo schema? Por que o Graphene não é schema-first? Simples, estamos definindo o schema na forma de código Python!"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "from graphene import ObjectType, String, Schema\nclass Query(ObjectType):\nola = String(nome=String(default_value=&quot;estranho&quot;))\nadeus = String()\ndef resolve_ola(root, info, nome):\nreturn f&#x27;Ola {nome}!&#x27;\ndef resolve_adeus(root, info):\nreturn &#x27;Adeus!&#x27;\nschema = Schema(query=Query)"
    },
    {
     "t": "p",
     "html": "Um Schema GraphQL descreve cada campo (Field) no modelo de dados disponibilizados pelo servidor usando tipos escalares, como String, int e Enum, e tipos compostos, como List e Object. Nosso Schema também pode definir qualquer quantidade de atributos (Argument) para nossos campos (Field). Essa é uma maneira simples para uma Query descrever exatamente os requisitos de dados para cada campo (Field). No código definimos o modelo de dados com dois campos: <em>ola</em> e <em>adeus</em> (linhas 3 e 4). O campo (Field) “ola” é um String com um atributo (Argument), nome que também é String e com valor padrão “estranho”. O campo (Field) adeus é uma String."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Para cada campo (Field) em nosso Schema, devemos escrever um método Resolver para buscar os dados solicitados pela Query do cliente usando o contexto atual (root, info) e os atributos (Argument) (nome). Assim, o Resolver resolver_ola (linha 5) recebe como parâmetro root, info e nome, e retorna a “Ola” concatenado com o valor do atributo nome passado. Se não houver, ele utiliza “estranho” (linha 3). O mesmo raciocínio pode ser aplicado ao campo adeus. No entanto, para o campo adeus não foram definidos atributos (Argument). Com essa visão geral do código em Python, podemos entender por que o graphene é considerado code-first: porque o schema e detalhes do schema são definimos programaticamente na classe (classe Query). Se estivéssemos em uma biblioteca schema-first, primeiro definiríamos o schema. No nosso caso, e para título de comparação, o schema de nossos dados é o seguinte:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\ntype Query {\nola(nome: String = “estranho”): String)\nadeus: String\n}"
    },
    {
     "t": "p",
     "html": "No nosso código em Python, estamos retornando as informações sem acessar nenhum tipo de fonte de dados como banco de dados, árvore de diretórios ou sistema de arquivos. Estamos apenas retornando informação estática (que se encontra no código). Finalmente, desejamos agora realizar uma query. Para isso, vamos agora analisar o código completo, acrescentando as linhas 11 a 18 ao código apresentado anteriormente."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "from graphene import ObjectType, String, Schema\nclass Query(ObjectType):\nola = String(nome=String(default_value=&quot;estranho&quot;))\nadeus = String()\ndef resolve_ola(root, info, nome):\nreturn f&#x27;Ola {nome}!&#x27;\ndef resolve_adeus(root, info):\nreturn &#x27;Adeus!&#x27;\nschema = Schema(query=Query)\nquery_string = &#x27;{ ola }&#x27;\nresult = schema.execute(query_string)\nprint(result.data[&#x27;ola&#x27;])\nquery_with_argument = &#x27;{ ola(nome: &quot;Aluno&quot;) }&#x27;\nresult = schema.execute(query_with_argument)\nprint(result.data[&#x27;ola&#x27;])"
    },
    {
     "t": "p",
     "html": "Nas linhas 12 a 14, estamos realizando uma query, solicitando o campo “ola”. Em seguida chamamos o schema.execute passando a query. O resultado esperado é “Ola estranho!”. Observe que nesse caso não estamos passando nenhum atributo (Argument) na query (linha 12). Nas linhas 16 a 18, estamos realizando uma query passando um atributo (Argument) como parâmetro. Da mesma forma, executamos a query por meio da chamada do schema.execute (linha 17). Finalmente, apresentamos o resultado na tela. Aqui, o resultado esperado é “Ola Aluno!”."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "$ Python exemplo.py\nOla estranho!\nOla Aluno!"
    }
   ]
  },
  {
   "id": "modulo-4-quiz",
   "modulo": "Módulo 4 · GraphQL",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Com relação ao GraphQL, assinale a alternativa verdadeira.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Over-fetching é quando o resultado de uma solicitação é insuficiente para o cliente."
      },
      {
       "letra": "B",
       "html": "Under-fetching é quando o servidor está livre para receber mais requisições do tipo GraphQL."
      },
      {
       "letra": "C",
       "html": "GraphQL utiliza o REST para realizar as requisições."
      },
      {
       "letra": "D",
       "html": "O GraphQL utiliza o protocolo HTTP para se comunicar."
      },
      {
       "letra": "E",
       "html": "A troca de mensagens realizada pelo GraphQL é feita usando XML."
      }
     ],
     "correta": "D",
     "explicacao": "O GraphQL é uma linguagem que permite que, nas solicitações realizadas, seja enviado exatamente o que se deseja como resposta. Nesse sentido, a comunicação é, comumente, mas não exclusivamente, realizada por meio do protocolo HTTP."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Considerando os motivos para se utilizar o GraphQL, assinale a alternativa que descreve um cenário ideal para sua utilização.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Quando o consumidor e produtor foram desenvolvidos utilizando a mesma tecnologia."
      },
      {
       "letra": "B",
       "html": "Quando o cliente quer definir quais dados ele deseja de uma solicitação."
      },
      {
       "letra": "C",
       "html": "Quando o produto, por questões de desempenho, quer responder somente a determinadas requisições."
      },
      {
       "letra": "D",
       "html": "Quando as requisições são realizadas por meio de POST e GET."
      },
      {
       "letra": "E",
       "html": "Quando estamos limitados ao desenvolvimento de uma solução de comunicação na linguagem de programação Python."
      }
     ],
     "correta": "E",
     "explicacao": "A ideia do GraphQL é exatamente permitir que cada cliente defina exatamente que dados precisa de uma solicitação sem que seja necessário criar diversos endpoint distintos para atender cada cliente. Dessa forma, ele resolve o problema principal do REST, que é exatamente o de responder com os dados definidos em uma interface, independentemente do cliente."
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
     "html": "Como vimos, as tecnologias disponíveis para resolver o problema de comunicação entre sistemas de software na integração de sistemas são as mais diversas. Muitas delas facilitam o trabalho do programador/ desenvolvedor ao encapsular detalhes da complexidade da solução. Outras permitem que sistemas desenvolvidos com tecnologias diferentes se comuniquem entre si. Com isso, o trabalho de integração fica bastante facilitado, o que é imperativo com a crescente demanda pela integração de sistemas."
    },
    {
     "t": "callout",
     "titulo": "Podcast",
     "html": "Para encerrar, ouça sobre o uso dos serviços de mensageria como ferramenta para integração de sistemas, os recursos existentes, suas vantagens e desvantagens."
    },
    {
     "t": "callout",
     "titulo": "Explore +",
     "html": "O site da rabbitmq.com possui muito material sobre o RabbitMQ, inclusive tutoriais e diversas soluções, além de documentação completa sobre essa solução."
    },
    {
     "t": "h3",
     "html": "Referências"
    },
    {
     "t": "p",
     "html": "RABBITMQ. <em>Documentation</em>: Table of Contents. Consultado na Internet em: 07 dez. 2022."
    },
    {
     "t": "p",
     "html": "RICHARDS, M.; MONSON -HAEFEL, R.; CHAPPELL, D. A. <em>Java message service</em>: creating distributed enterprise applications. O&#x27;Reilly Media, Inc., 2009."
    },
    {
     "t": "p",
     "html": "ROY, G. M. <em>RabbitMQ in depth</em>. Simon and Schuster, 2017."
    },
    {
     "t": "p",
     "html": "SHANNON, C. E. <em>The mathematical theory of communication</em> by CE Shannon (and recent contributions to the mathematical theory of communication), W. Weaver. Champaign, IL, USA: University of Illinois Press, 1949."
    }
   ]
  }
 ],
 "capa": "imagens/backend-tema-05/fig-p4_1.jpg"
};
