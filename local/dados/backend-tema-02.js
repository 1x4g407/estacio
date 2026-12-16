window.TEMAS = window.TEMAS || {};
window.TEMAS["backend-tema-02"] = {
 "disciplina": "Desenvolvimento de Back-end",
 "tema": "Tema 2 - Tecnologias de Transmissão de Dados em Sistemas Web",
 "subtitulo": "Você verá os conceitos de transmissão e consumo de dados em sistemas web, utilizando os formatos XML, JSON e YAML. Esses conceitos são fundamentais para a integração e transmissão de dados entre sistemas. Nesse sentido, trataremos a utilização de tais formatos de dados nos sistemas web.",
 "autor": "Prof. Alexandre de Oliveira Paixão",
 "online": "https://conteudo.ensineme.com.br/ti/00964?brand=estacio",
 "secoes": [
  {
   "id": "itens-iniciais",
   "modulo": "Itens iniciais",
   "titulo": "Introdução",
   "blocos": [
    {
     "t": "h3",
     "html": "Preparação"
    },
    {
     "t": "p",
     "html": "Faça o download dos códigos e use editores de texto compatíveis com linguagens de marcação, como Notepad++ para Windows e Nano para Linux. Para visualizar os exemplos de código com AJAX, é necessário hospedar as páginas HTML em um servidor web. No Windows, o XAMP com o servidor web Apache é recomendado, ou você pode instalar o Apache ou o IIS separadamente. No Linux, os servidores Apache ou Nginx são recomendados."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "ul",
     "items": [
      "Descrever a linguagem de marcação XML e sua aplicabilidade em sistemas web.",
      "Descrever os formatos de transmissão de dados JSON e YAML.",
      "Identificar a forma de utilização de dados nos formatos XML, JSON e YAML em requisições AJAX."
     ]
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "Prepare-se para mergulhar nas tecnologias de transmissão de dados em sistemas web! Neste conteúdo, será abordada a linguagem de marcação XML e sua aplicabilidade, além dos formatos de transmissão de dados JSON e YAML. Você compreenderá como utilizar dados nos formatos XML, JSON e YAML em requisições AJAX, explorando estrutura, semelhanças e diferenças. Assista ao vídeo e aprenda a aproveitar essas tecnologias para criar aplicações web eficientes e interativas."
    },
    {
     "t": "h3",
     "html": "Introdução"
    }
   ]
  },
  {
   "id": "o-que-e-a-linguagem-xml",
   "modulo": "Módulo 1 · Linguagem de marcação XML",
   "titulo": "O que é a linguagem XML?",
   "blocos": [
    {
     "t": "p",
     "html": "A linguagem XML — acrônimo para eXtensible Markup Language – é, a exemplo da HTML, uma linguagem de marcação. Criada pelo W3C (World Wide Web Consortium), em 1996, e transformada em uma recomendação pelo mesmo órgão em 1998, essa linguagem possui algumas importantes diferenças em relação à HTML, visto que foi criada justamente para ser diferente desta — em outras palavras, para estender as funcionalidades da HTML. Neste vídeo, mergulhe na linguagem de marcação XML e sua aplicabilidade em sistemas web. Descubra como XML difere da HTML, sua estrutura de tags definidas pelo usuário e como criar um arquivo XML bem formatado."
    },
    {
     "t": "h3",
     "html": "Linguagem XML"
    },
    {
     "t": "p",
     "html": "É um padrão para a formatação e transmissão de dados de fácil entendimento tanto para humanos quanto para máquinas. Sua principal característica — e diferença para HTML –é ser composta por tags definidas pelo usuário (ou programador). Diferentemente da HTML, na qual todas as tags são predefinidas, em XML, nós mesmos criamos nossas tags."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "A principal função e utilização da XML é transmitir dados por meio da web."
    },
    {
     "t": "h3",
     "html": "Anatomia de um arquivo XML"
    },
    {
     "t": "p",
     "html": "Os documentos XML são constituídos por unidades de armazenamento chamadas entidades, que contêm dados. Esses dados são compostos por caracteres, alguns dos quais formam dados de caracteres enquanto outros formam a marcação (W3C, 2020)."
    },
    {
     "t": "p",
     "html": "Vejamos, a seguir, nosso primeiro arquivo XML. A partir desse arquivo simples, começaremos a entender o seu formato."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "física&lt;\nJosé Maria\n000.000-00\njurídica\nJosé Maria SA\n111.111-11"
    },
    {
     "t": "p",
     "html": "Em termos de sintaxe, observe os seguintes itens:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Primeira linha",
       "html": "Nesta linha, temos a declaração XML, responsável por especificar a versão e por informar ao navegador que se trata de um arquivo XML. Aqui também é definido o charset (conjunto de caracteres utilizados para escrever o documento) do documento."
      },
      {
       "t": "cartao",
       "titulo": "Segunda linha",
       "html": "Nesta linha, representado pela tag &lt;correntistas&gt;, temos o nó principal — ou nó raiz — do documento."
      },
      {
       "t": "cartao",
       "titulo": "Terceira linha",
       "html": "Nesta linha, temos um comentário. Repare que os comentários em um documento XML são iguais aos usados em HTML."
      },
      {
       "t": "cartao",
       "titulo": "Quarta linha",
       "html": "Nesta linha, temos o primeiro elemento filho do nó raiz, o elemento &lt;pessoa&gt;."
      },
      {
       "t": "cartao",
       "titulo": "Quinta, sexta e sétima linhas",
       "html": "Nestas linhas, temos os elementos filhos do elemento &lt;pessoa&gt;."
      },
      {
       "t": "cartao",
       "titulo": "Linhas seguintes",
       "html": "Nestas linhas, temos outro elemento &lt;pessoa&gt; e seus respectivos elementos filhos."
      }
     ]
    },
    {
     "t": "p",
     "html": "Em termos de sintaxe, observe os seguintes itens:"
    },
    {
     "t": "ul",
     "items": [
      "Toda tag deve ser iniciada e fechada.",
      "Há um aninhamento representando hierarquia entre os dados. Por exemplo: as tags , e estão indentadas, aninhadas e englobadas pela tag . Da mesma maneira, todas as tags filhas estão aninhadas dentro do nó principal, ."
     ]
    },
    {
     "t": "p",
     "html": "Na imagem a seguir, veja como o documento XML é <em>renderizado</em> no navegador."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Renderizado",
       "html": "É o processo pelo qual se obtém o produto final de um processamento digital qualquer."
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-02/fig-p5_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Documento XML exibido no navegador web.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Considerando sua sintaxe, dizemos que <em>XML</em> é um documento bem formatado. Logo, deixar de fechar uma tag ou construir um documento sem tag raiz torna o arquivo mal formatado ou inválido."
    },
    {
     "t": "p",
     "html": "Na imagem a seguir, pode ser visto o resultado da renderização no navegador de um documento XML mal formatado – nesse caso, foi removida a tag de fechamento do elemento , do documento XML visto anteriormente."
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-02/fig-p5_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Renderização de XML mal formatado.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Utilizando atributos"
    },
    {
     "t": "p",
     "html": "Veja agora um novo exemplo de documento XML:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "física\nJosé Maria\n000.000-00\njurídica\nJosé Maria SA\n111.111-11"
    },
    {
     "t": "p",
     "html": "Agora, veja sua renderização no browser:"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-02/fig-p6_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo de documento XML contendo atributo.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Em relação ao primeiro documento XML, neste último, no elemento , foi adicionado o atributo “agencia” e um valor para esse atributo. Logo, podemos ter em um documento XML, além dos elementos, atributos. Inclusive, poderíamos modificar o documento anterior, trocando os elementos filhos de por atributos, gerando este novo documento:"
    },
    {
     "t": "p",
     "html": "Perceba que, no lugar de elementos filhos, os dados de cada conta foram armazenados diretamente no elemento , na forma de atributos. Sobre os atributos, como visto no exemplo, é necessário envolvê-los com aspas. Por último, veja que o elemento foi simplificado, sendo aberto e fechado em uma única linha, com a utilização da barra antes do sinal de maior (/&gt;)."
    },
    {
     "t": "p",
     "html": "Em termos conceituais, um arquivo XML é composto pelos seguintes elementos:"
    },
    {
     "t": "ul",
     "items": [
      "Dados de caracteres (sequência de texto).",
      "Instruções de processamento em anotações, normalmente inseridas no cabeçalho do documento.",
      "Comentários, quando necessário.",
      "Declaração de entidade.",
      "Nós — elemento rotulado com um nome ou conjunto de atributos, cada um contendo nome e valor."
     ]
    },
    {
     "t": "h3",
     "html": "Por que utilizar XML?"
    },
    {
     "t": "p",
     "html": "Como vimos, ao tratarmos de sistemas web, a aplicabilidade da XML é servir como formato de transmissão de dados. Nesse sentido, considerando que esse formato foi especificado para ser simples, de fácil leitura por humanos e computadores, temos a principal justificativa quanto à sua adoção em sistemas web."
    },
    {
     "t": "p",
     "html": "Além disso, podemos ainda mencionar as seguintes vantagens de utilização da XML:"
    },
    {
     "t": "ul",
     "items": [
      "XML é autodocumentado, ou seja, seu formato descreve sua estrutura, seus elementos e valores.",
      "XML é independente de plataforma e linguagem de programação.",
      "XML é facilmente interpretado pela maioria das linguagens de programação (nas quais normalmente utilizamos recursos chamados de “parsers”, responsáveis por interpretar a estrutura e os dados do documento).",
      "XML é extensível. Logo, podemos tanto usar entidades criadas por outros quanto criar nossas próprias tags e atributos.",
      "XML possui suporte a Unicode.",
      "XML possui suporte à validação por meio de DTD (Document Type Definition) e Schema."
     ]
    },
    {
     "t": "callout",
     "titulo": "Saiba mais",
     "html": "Unicode é um padrão internacional que permite que todos os caracteres, de qualquer sistema de escrita existente, possam ser entendidos e manipulados por computadores. Schema é uma estrutura predefinida com regras de validação de um documento. Convém também citar algumas desvantagens desse formato para a transmissão de dados por meio da internet em relação a outros disponíveis. Vamos conferir! 1"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Desvantagem 1",
       "html": "Um documento XML possui a sintaxe detalhada e redundante quando comparada a outros formatos baseados em texto, como JSON. 2"
      },
      {
       "t": "cartao",
       "titulo": "Desvantagem 2",
       "html": "Um documento XML não suporta arrays. 3"
      },
      {
       "t": "cartao",
       "titulo": "Desvantagem 3",
       "html": "Um documento XML é menos legível que outros formatos, como JSON e YAML."
      },
      {
       "t": "cartao",
       "titulo": "Desvantagem 4",
       "html": "4 Um documento XML pode gerar arquivos grandes dada a sua sintaxe detalhada."
      }
     ]
    },
    {
     "t": "h3",
     "html": "XML e interface DOM"
    },
    {
     "t": "p",
     "html": "O DOM (Document Object Model) é uma interface de plataforma e linguagem neutra que permite que programas e scripts acessem e atualizem dinamicamente o conteúdo, a estrutura e o estilo de um documento (W3C, 2020)."
    },
    {
     "t": "p",
     "html": "Utilizando a interface DOM, é possível manipular tanto documentos HTML quanto documentos XML. Em ambos, o documento, por meio desse objeto, é representado na forma de árvore."
    },
    {
     "t": "h3",
     "html": "Manipulando um arquivo XML com a interface DOM"
    },
    {
     "t": "p",
     "html": "O XML DOM é um padrão para obter, modificar, adicionar ou remover elementos XML. Por meio dele, é possível acessar todos os elementos de um documento XML. Utilizando o documento XML já apresentado e, novamente, disponibilizado a seguir, veja os dois passos do código no qual, utilizando Javascript, o arquivo em questão é manipulado."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "física\nJosé Maria\n000.000-00\njurídica\nJosé Maria SA\n111.111-11\npython"
    },
    {
     "t": "p",
     "html": "Como visto no código, foi criada uma string JS que, em seguida, foi transformada em um documento XML válido. Estando nesse formato, foi possível manipular o seu conteúdo por meio do DOM. Com o método “getElementsByTagName” e as propriedades “childNodes” e “nodeValue”, foi acessado o conteúdo do primeiro elemento e atribuído o seu valor à tag HTML, para exibição do resultado na tela."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Nos exemplos aqui demonstrados, foi utilizada a linguagem de programação Javascript. Entretanto, conforme já mencionado, é possível usar qualquer linguagem de sua preferência para a manipulação do XML DOM."
    },
    {
     "t": "h3",
     "html": "Propriedades e métodos do XML DOM"
    },
    {
     "t": "p",
     "html": "Vejamos as propriedades do XML DOM:"
    },
    {
     "t": "ul",
     "items": [
      "nodeName",
      "nodeValue",
      "parenteNode",
      "childNodes",
      "attributes"
     ]
    },
    {
     "t": "p",
     "html": "E agora alguns dos métodos para o XML DOM disponíveis:"
    },
    {
     "t": "ul",
     "items": [
      "getElementsByTagName (name)",
      "getAttributeNode (node)",
      "appendChild (node)",
      "removeChild (node)",
      "createElement (name)",
      "createTextNode (value)"
     ]
    },
    {
     "t": "h3",
     "html": "Outras formas de navegar por um documento XML"
    },
    {
     "t": "p",
     "html": "Existem outras formas de navegar pelos elementos e atributos de um documento XML, como:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "XPATH",
       "html": "É uma recomendação do W3C e possui mais de 200 funções prontas para navegar em documentos XML utilizando a sintaxe “path like”."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Recursos avançados"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "XQUERY",
       "html": "É uma linguagem para realização de consultas no formato de queries – representando para o XML o mesmo que o SQL representa para os bancos de dados."
      }
     ]
    },
    {
     "t": "p",
     "html": "Além de tudo o que você aprendeu até aqui, há muito mais para se estudar e aprender a respeito de XML. Por exemplo: DTDs (Document Type Definition), schemas, entidades, notações, tipos de dados (datas, números, strings etc.). Embora o que vimos seja o bastante para utilizar o formato XML para a transmissão de dados em sistemas web, é recomendado que você conheça esses recursos mais avançados caso precise deles."
    },
    {
     "t": "callout",
     "titulo": "Saiba mais",
     "html": "Para maior aprofundamento no assunto, é recomendado que você pesquise sobre a especificação W3C."
    }
   ]
  },
  {
   "id": "atividade",
   "modulo": "Módulo 1 · Linguagem de marcação XML",
   "titulo": "Atividade",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Em relação ao XML DOM, assinale a afirmativa correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "A interface DOM relacionada a documentos XML nada tem a ver com a interface DOM relacionada a documentos HTML, já que ambos são linguagens não relacionadas."
      },
      {
       "letra": "B",
       "html": "Em XML, temos a liberdade de criar nossos próprios métodos dentro da interface DOM para manipulação de um documento, da mesma forma que temos liberdade para criar nossas próprias tags."
      },
      {
       "letra": "C",
       "html": "A interface DOM é um padrão para manusear documentos nos formatos HTML e XML. Por meio dessa interface, podemos acessar os elementos e atributos de um documento através das propriedades e dos métodos por ela disponibilizados."
      },
      {
       "letra": "D",
       "html": "A manipulação de documentos XML por meio do DOM só é possível com a linguagem de programação Javascript."
      },
      {
       "letra": "E",
       "html": "Por meio do padrão XML DOM é possível obter, adicionar ou remover elementos XML, entretanto não há como realizar modificações nos elementos acessados por esse padrão."
      }
     ],
     "correta": "C",
     "explicacao": "O Document Object Model (DOM) é uma interface de plataforma e linguagem neutra. Logo, documentos escritos com linguagens de marcação como HTML e XML podem ser manuseados por meio dessa interface (sendo possível usar a maioria das linguagens de programação) que oferece métodos e propriedades distintos, para cada tipo de documento, que permitem acesso tanto aos seus elementos quanto ao seu conteúdo."
    }
   ]
  },
  {
   "id": "criando-o-primeiro-arquivo-xml",
   "modulo": "Módulo 1 · Linguagem de marcação XML",
   "titulo": "Criando o primeiro arquivo XML",
   "blocos": [
    {
     "t": "p",
     "html": "Após conhecer o que é um arquivo XML e como ele pode ser utilizado, você agora criará um arquivo XML para transmissão de dados, conforme roteiro definido a seguir. Neste vídeo prático, você aprenderá a criar o seu primeiro arquivo XML do zero! Passo a passo, iremos guiar você na criação de um documento XML válido, explicando a estrutura básica, a utilização de tags e atributos, e como organizar os dados. Você terá a oportunidade de colocar em prática todo o conhecimento adquirido sobre a linguagem de marcação XML, dando os primeiros passos na construção de arquivos XML para transmissão de dados em sistemas web. Não perca essa chance de se tornar expert na criação de XMLs!"
    },
    {
     "t": "h3",
     "html": "Roteiro de prática"
    },
    {
     "t": "p",
     "html": "A prática, cujo roteiro será demonstrado logo a seguir, consistirá na criação e validação (em relação à estrutura) de um arquivo XML para transmissão de dados. Tanto os dados a serem inseridos como demais detalhes serão descritos na sequência."
    },
    {
     "t": "p",
     "html": "Para realização do exercício, você precisará de:"
    },
    {
     "t": "ul",
     "items": [
      "Um editor de textos – pode ser o próprio Bloco de Notas do Windows, o Nano Editor do Linux ou algo um pouquinho mais avançado, como o software (livre/gratuito) Notepad++,",
      "Um navegador para visualizar o XML –Google Chrome, Firefox, MS Edge etc.",
      "Uma ferramenta de validação de arquivos XMLs – existem diversas opões disponíveis on-line."
     ]
    },
    {
     "t": "p",
     "html": "Vejamos agora o roteiro da nossa prática:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "1",
       "html": "No editor, crie um arquivo XML para transmissão de dados referentes a uma nota fiscal eletrônica."
      },
      {
       "t": "cartao",
       "titulo": "2",
       "html": "Em relação aos dados, a nota deverá ser composta por cinco seções: • Cabeçalho • Emitente • Destinatário • Item • Rodapé"
      },
      {
       "t": "cartao",
       "titulo": "3",
       "html": "Cada uma das seções acima englobará dados, a saber: • Cabeçalho: UF, descrição da operação, número de série, número da nota fiscal e data/hora de emissão da nota. • Emitente: CNPJ, nome, nome fantasia e inscrição estadual. • Destinatário: CNPJ, nome, e-mail e endereço. Esta última será uma subseção, composta pelos seguintes dados: logradouro, número, bairro, município, UF, CEP, país e telefone. • Item: número do item (considerando que a nota poderá conter mais de um produto, cada item deverá ter um atributo chamado número, cujo valor é a ordenação da inclusão do produto na nota. Ex.: 1, 2, 3...), produto, valor e quantidade. • Rodapé: valor total e valor do ICMS."
      },
      {
       "t": "cartao",
       "titulo": "4",
       "html": "Após salvar o arquivo, com a extensão “.xml”, visualize-o no navegador."
      },
      {
       "t": "cartao",
       "titulo": "5",
       "html": "Por fim, utilizando uma ferramenta on-line, valide o formato do arquivo, para garantir que tudo está certo. Note a resolução do exercício no código seguinte:"
      }
     ]
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "RJ\nVenda prod. do estab.\n1\n992346\n2015-03-27T09:40:00-03:00\n00822602000124\nPlotag Sistemas e Suprimentos Ltda\nPlotag - Localhost\n114489114119\n99999999000191\nNF-E EMITIDA EM AMBIENTE DE HOMOLOGACAO - SEM VALOR FISCAL\nRua Jaragua\n774\nBom Retiro\nSAO PAULO\nSP\n01129000\nBRASIL\n33933501\nemail@yahoo.com.br\nPAPEL MAXPLOT- 170MX250MX56GRS 3&quot;\n138.30\n1\nPAPEL MAX&quot;\n13.80\n1\n0.00\n0.00\nRJ\nVenda prod. do estab.\n1\n992346\n2015-03-27T09:40:00-03:00\n00822602000124\nPlotag Sistemas e Suprimentos Ltda\nPlotag - Localhost\n114489114119\n99999999000191\nNF-E EMITIDA EM AMBIENTE DE HOMOLOGACAO - SEM VALOR FISCAL\nRua Jaragua\n774\nBom Retiro"
    }
   ]
  },
  {
   "id": "atividade-2",
   "modulo": "Módulo 1 · Linguagem de marcação XML",
   "titulo": "Atividade",
   "blocos": [
    {
     "t": "p",
     "html": "Um documento XML é formado por nós e atributos, sendo possível utilizar ambos para armazenar valores. Nesse contexto, analise o XML abaixo:"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nTove\nJani\nReminder\nDon&#x27;t forget me this weekend!"
    },
    {
     "t": "p",
     "html": "A partir desse XML inicial, altere sua formatação para que (apenas) a informação “heading” seja um atributo e não um nó. Acompanhe as opções a seguir."
    },
    {
     "t": "h3",
     "html": "I"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nTove\nJani\nReminder\nDon&#x27;t forget me this weekend!"
    },
    {
     "t": "h3",
     "html": "II"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nTove\nJani\nReminder\nDon&#x27;t forget me this weekend!"
    },
    {
     "t": "h3",
     "html": "III"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nTove\nJani\nDon&#x27;t forget me this weekend!"
    },
    {
     "t": "h3",
     "html": "IV"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text"
    },
    {
     "t": "h3",
     "html": "V"
    },
    {
     "t": "codigo",
     "linguagem": "",
     "html": "plain-text\nTove\nJani\nDon&#x27;t forget me this weekend!\nReminder"
    },
    {
     "t": "p",
     "html": "Assinale a alternativa cujo conteúdo corresponde, em termos de sintaxe, à alteração solicitada."
    },
    {
     "t": "p",
     "html": "A"
    },
    {
     "t": "p",
     "html": "I."
    },
    {
     "t": "p",
     "html": "B"
    },
    {
     "t": "p",
     "html": "II."
    },
    {
     "t": "p",
     "html": "C"
    },
    {
     "t": "p",
     "html": "III."
    },
    {
     "t": "p",
     "html": "D"
    },
    {
     "t": "p",
     "html": "IV."
    },
    {
     "t": "p",
     "html": "E"
    },
    {
     "t": "p",
     "html": "V."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "A alternativa C está correta.",
       "html": "O nó “heading” agora é um atributo do nó “body” e que mantém o seu valor original. As demais alternativas não atendem ao que foi solicitado, além de apresentarem problemas de sintaxe."
      }
     ]
    }
   ]
  },
  {
   "id": "json-e-yaml-como-formatos-de-transmissao-de-dado",
   "modulo": "Módulo 2 · JSON e YAML",
   "titulo": "JSON e YAML como formatos de transmissão de dados",
   "blocos": [
    {
     "t": "p",
     "html": "Por muitos anos, XML foi o principal formato para armazenamento e transmissão de dados na internet. Entretanto, após a sua criação, novos formatos foram e continuam sendo criados. Neste estudo, serão descritos dois formatos entre os mais utilizados — JSON e YAML. Com isso, após conhecer cada um desses três formatos, é esperado que você tenha os subsídios necessários para escolher, frente a cada cenário, qual formato utilizar no desenvolvimento de sistemas web. Neste vídeo, exploraremos os formatos de transmissão de dados JSON e YAML. Abordaremos a sintaxe e estrutura de cada formato, bem como suas aplicações na transmissão de dados na web. Ao final, você terá o conhecimento necessário para escolher o formato adequado ao desenvolver sistemas web."
    },
    {
     "t": "h3",
     "html": "Formato JSON"
    },
    {
     "t": "p",
     "html": "JSON, acrônimo para Javascript Object Notation, é uma sintaxe para armazenamento e troca de dados. Tratase de um formato de texto escrito com notação de objeto Javascript (W3C, 2020)."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Com JSON, é possível representar dados de forma estruturada e transmiti-los na web, enviando e recebendo dados de servidores remotos e exibindo-os em páginas HTML ou em aplicativos. A data de criação desse formato remete ao início dos anos 2000. Em 2001, ele foi apresentado pela primeira vez no site json.org. A especificação mais atual do JSON é a ECMA -4 0 4. Essa especificação define um pequeno conjunto de regras para a representação estruturada de dados e seu principal objetivo é definir a sintaxe de um documento JSON válido."
    },
    {
     "t": "h3",
     "html": "Sintaxe JSON"
    },
    {
     "t": "p",
     "html": "É composta por duas estruturas:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Coleção de pares \"nome:valor\" Lista ordenada de valores",
       "html": "Estrutura que, nas linguagens de programação, Nas linguagens de programação, pode ser pode ser representada por objetos, dicionário, representada como um array, vetor, lista, hash table, array associativo, entre outros. sequência, entre outros."
      }
     ]
    },
    {
     "t": "p",
     "html": "Apresentamos a seguir o JSON correspondente ao XML usado previamente. Após o código, cada elemento JSON será descrito."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "{\n&quot;correntistas&quot;: {\n&quot;conta&quot;:[\n{\n&quot;agencia&quot;: &quot;0123-4&quot;,\n&quot;tipo&quot;: &quot;física&quot;,\n&quot;nome&quot;: &quot;José Maria&quot;,\n&quot;numero&quot;: &quot;000.000-00&quot;\n},\n{\n&quot;agencia&quot;: &quot;5678-9&quot;,\n&quot;tipo&quot;: &quot;jurídica&quot;,\n&quot;nome&quot;: &quot;José Maria SA&quot;,\n&quot;numero&quot;: &quot;111.111-11&quot;\n}\n]\n}\n}"
    },
    {
     "t": "p",
     "html": "O código visto também pode ser chamado de texto ou string JSON. Os dados após as chaves “agencia”, “tipo”, “nome” e “numero” são os valores JSON. O par chave: valor — como “agencia”: “0123 -4 ” — é chamado de objeto JSON. A chave “conta” é um array. Vejamos esses elementos em detalhes!"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Texto JSON",
       "html": "Um texto JSON é uma sequência de tokens formados a partir de código Unicode, em conformidade com a gramática JSON. Esse conjunto de tokens possui seis tokens estruturais: [ (colchetes aberto), ] (colchetes fechado), { (chaves aberta), } (chaves fechada), : (dois pontos) e , (vírgula)."
      },
      {
       "t": "cartao",
       "titulo": "Valores JSON",
       "html": "Um valor JSON pode ser: um objeto, um array, um número, uma string, true, false, null."
      }
     ]
    },
    {
     "t": "p",
     "html": "A estrutura de um objeto JSON é representada como um par de chaves “{“ e “}” que engloba nenhum ou alguns pares de nome/valor, no qual o nome é uma string, seguido de dois pontos (:) que separam o nome do valor. Esse par “nome:valor” pode ou não ser procedido de um ou mais pares nome/valor, devendo esses serem separados por vírgula."
    },
    {
     "t": "callout",
     "titulo": "Dica",
     "html": "A sintaxe JSON não determina nenhuma restrição relacionada às strings utilizadas como nome, assim como não exige que os nomes sejam exclusivos. Além disso, a especificação JSON não define nenhum significado para a ordenação dos pares “nome:valor”."
    },
    {
     "t": "h3",
     "html": "Arrays em JSON"
    },
    {
     "t": "p",
     "html": "Um array, em JSON, é uma estrutura representada por colchetes que englobam nenhum ou alguns conjuntos de pares “nome:valor”, que deverão ser separados por vírgulas. Além disso, a sintaxe JSON não prevê nenhuma forma para ordenar os valores do array. Como mencionado no exemplo anterior, a chave “conta” é um array."
    },
    {
     "t": "h3",
     "html": "JSON na prática"
    },
    {
     "t": "p",
     "html": "Vejamos, analisando alguns códigos, como enviar, receber e armazenar dados em JSON, utilizando a linguagem Javascript."
    },
    {
     "t": "h3",
     "html": "Enviando dados"
    },
    {
     "t": "p",
     "html": "Neste exemplo, é criado um objeto Javascript, que depois é convertido em texto JSON para ser enviado para um servidor remoto, onde poderá ser processado por uma linguagem server side, como Java, PHP etc."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "//Cria um objeto Javacript\nvar objtoJS = {agencia: &quot;5678-9&quot;, tipo: &quot;física&quot;, nome: &quot;Maria José&quot;, numero:\n&quot;222.222-22&quot;};\n//Converte o objeto Javascript em texto JSON\nvar textoJson = JSON.stringify(objtoJS);\n//Redireciona a página para o endereço especificado, passando, via GET, o texto JSON\nwindow.location = &quot;processa/json/?conta=&quot; + textoJson;"
    },
    {
     "t": "h3",
     "html": "Recebendo dados"
    },
    {
     "t": "p",
     "html": "Neste exemplo, será criado um texto JSON, que será convertido em um objeto Javascript e então atribuído a um elemento HTML. Esse exemplo simula a situação em que, por meio de uma requisição AJAX, ou outro tipo de requisição, recebemos como retorno um texto JSON e precisamos manipulá-lo para acessar e utilizar seus dados."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "//Representa um texto JSON (que poderia ter sido recebido de uma requisição, por ex)\nvar textoJson = &#x27;{&quot;agencia&quot;: &quot;5678-9&quot;, &quot;tipo&quot;: &quot;física&quot;, &quot;nome&quot;: &quot;Maria José&quot;,\n&quot;numero&quot;: &quot;222.222-22&quot;}&#x27;;\n//Converte o texto JSON em um objeto Javascript\nvar objtoJS = JSON.parse(textoJson);\n//Exibe na tag html com id=resultado os dados da conta\ndocument.getElementById(&quot;resultado&quot;).innerHTML = &#x27;Agência: &#x27; + objtoJS.agencia + &#x27; Tipo:\n&#x27; + objtoJS.tipo + &#x27; Nome: &#x27; + objtoJS.nome + &#x27; Número: &#x27; + objtoJS.numero;"
    },
    {
     "t": "h3",
     "html": "Armazenando dados"
    },
    {
     "t": "p",
     "html": "O exemplo, a seguir, demonstra como armazenar dados no formato JSON. Para isso, será utilizado um objeto Javascript que será convertido em texto JSON e, em seguida, armazenado. Além disso, também será demonstrado como recuperar os dados armazenados."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "//Cria um objeto Javacript\nvar objtoJS = {agencia: &quot;5678-9&quot;, tipo: &quot;física&quot;, nome: &quot;Maria José&quot;, numero:\n&quot;222.222-22&quot;};\n//Converte o objeto Javascript em texto JSON\nvar textoJson = JSON.stringify(objtoJS);\n//Armazenando os dados no navegador\nlocalStorage.setItem(&quot;stringJSON&quot;, textoJson);"
    },
    {
     "t": "p",
     "html": "Para visualizar os dados armazenados no navegador com o método “localStorage”, após inserir o código acima em uma página HTML e executá-lo, com a página aberta no navegador, abra o inspecionador de elementos, navegue até a aba “Application” e, no menu à esquerda, opção “Storage”, vá até “Local Storage”. Nesse item, será possível ver as chaves e os respectivos valores armazenados (em nosso caso, a chave será “stringJSON”). Para recuperar os dados apresentados, armazenados com “localStorage”, utilize o código a seguir."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "//Cria uma variável para receber o conteúdo armazenado com localStorage\nvar jsonText = localStorage.getItem(&quot;stringJSON&quot;);\n//Converte em um objeto Javascript\njsOBJ = JSON.parse(jsonText);\n//Exibe o conteúdo do objeto JS com o alert\nalert(&#x27;Agência: &#x27; + jsOBJ.agencia + &#x27; Tipo: &#x27; + jsOBJ.tipo + &#x27; Nome: &#x27; + jsOBJ.nome + &#x27;\nNúmero: &#x27; + jsOBJ.numero);"
    },
    {
     "t": "h3",
     "html": "YAML"
    },
    {
     "t": "p",
     "html": "YAML, acrônimo original para Yet Another Markup Language, e atualmente um acrônimo recursivo para YAML Ain´t Mark-up Language, como o próprio nome diz em inglês, não é uma linguagem de marcação. Trata-se de uma linguagem para serialização e transmissão de dados cujo formato é amigável para humanos e de fácil entendimento para máquinas, podendo ser usada com a maioria das linguagens de programação."
    },
    {
     "t": "p",
     "html": "Assim como XML e JSON, essa linguagem é usada para a transmissão de dados na internet.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Em comparação com os outros dois formatos, sua sintaxe é parecida, em termos de estrutura, com JSON. É comum vermos esse formato sendo utilizado como arquivo de configuração ou arquivo de logs, embora não fique limitada a essas funções."
    },
    {
     "t": "h3",
     "html": "Sintaxe YAML"
    },
    {
     "t": "p",
     "html": "Em termos de estrutura e sintaxe, a YAML tem por característica usar poucos caracteres estruturais a fim de permitir que os dados sejam exibidos de forma natural. Nesse sentido, a sintaxe de um arquivo YAML é composta por:"
    },
    {
     "t": "ul",
     "items": [
      "Recuo/tabulação, usado como estrutura.",
      "Sinal de dois pontos (“:”), usado como separador do par “chave: valor”.",
      "Travessão, usado para a criação de listas de marcadores."
     ]
    },
    {
     "t": "h3",
     "html": "Formato YAML"
    },
    {
     "t": "p",
     "html": "Podemos ver como YAML a mesma estrutura de dados já representada como XML e, posteriormente, como JSON:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "correntistas:\nconta:\n- agencia: 0123-4\ntipo: física\nnome: José Maria\nnumero: 000.000-00\n- agencia: 5678-9\ntipo: jurídica\nnome: José Maria SA\nnumero: 111.111-11"
    },
    {
     "t": "p",
     "html": "A fim de destacar as diferenças de estrutura, a seguir podem ser vistas as notações XML, JSON e YAML que representam a estrutura de dados que armazena dados de correntistas e que vem sendo utilizada como exemplo ao longo deste estudo."
    },
    {
     "t": "p",
     "html": "Como podemos ver, YAML utiliza menos tokens, ou sinais, em sua estrutura, se comparada a XML e JSON — assim como JSON o faz em rela formato YAML privilegia a leitura e compreensão por humanos, em detrimento da interpretação por linguagens de programação. Nesse ponto programação."
    },
    {
     "t": "h3",
     "html": "YAML na prática"
    },
    {
     "t": "p",
     "html": "Vejamos, de forma prática, como trabalhar com dados armazenados com o formato YAML. No primeiro código, será demonstrado como realiz Repare que, em ambos os exemplos, faz-se necessária a utilização de uma biblioteca de parser (a Standalone JavaScript YAML 1.2 Parser &amp;; questão, por linguagem de programação, é mais complexo que o de outros formatos (como XML e JSON.)."
    },
    {
     "t": "p",
     "html": "Para executar o código, salve-o em uma pasta, em um servidor web, com o arquivo da biblioteca/parser e com o arquivo ‘clientes.yml’, cujo c"
    },
    {
     "t": "p",
     "html": "Leia com atenção os comentários inseridos no código, pois explicam o que acontece linha a linha."
    },
    {
     "t": "p",
     "html": "Todos os arquivos utilizados nesses exemplos podem ser encontrados na seção “Preparação”, dentro do arquivo compactado: “Códigos-font"
    },
    {
     "t": "p",
     "html": "Como vimos, se compararmos o processo de leitura e geração de conteúdo entre os três formatos descritos, veremos que o mais complexo d dificuldade para manuseio desses formatos pode variar. Logo, não existe um formato melhor do que o outro. Na verdade, o melhor formato é"
    }
   ]
  },
  {
   "id": "atividade-3",
   "modulo": "Módulo 2 · JSON e YAML",
   "titulo": "Atividade",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Como vimos, o formato JSON possui uma sintaxe própria, formada por algumas características, sendo a principal a representação de dados c string válida.",
     "alternativas": [
      {
       "letra": "A",
       "html": "[ 3.1 4, true,&quot;Joe&quot;]"
      },
      {
       "letra": "B",
       "html": "[&quot;Value&quot;, 3.1 4, true, &quot;name&quot;: &quot;Joe&quot;]"
      },
      {
       "letra": "C",
       "html": "{&quot;value&quot;: $3.1 4, &quot;name&quot;: &quot;Joe&quot;}"
      },
      {
       "letra": "D",
       "html": "{&quot;name&quot;: &quot;Joe&quot;, &quot;age&quot;: 45, }"
      },
      {
       "letra": "E",
       "html": "{&quot;name&quot;: &quot;Joe&quot;, &quot;lastname&quot;: &quot;Dude&quot;s&quot;&quot; }"
      }
     ],
     "correta": "A",
     "explicacao": "Na alternativa A, temos um array em formato Json, que representa uma string válida. Todas as demais possuem formato inválido, seja pela u sobressalente ao final da string, visto na opção D, ou pela utilização de aspas, sem que estas sejam &quot;escapadas&quot;, dentro do valor de uma ch"
    }
   ]
  },
  {
   "id": "criando-o-primeiro-arquivo-json",
   "modulo": "Módulo 2 · JSON e YAML",
   "titulo": "Criando o primeiro arquivo JSON",
   "blocos": [
    {
     "t": "p",
     "html": "Assim como o XML, o JSON é um formato para transmissão de dados. Consequentemente, caso você precise realizar tal operação, integrand anteriormente, a seguir, você deverá criar e validar um arquivo JSON para a transmissão de dados seguindo o roteiro definido. Descubra, neste vídeo, como criar e validar um arquivo JSON eficiente para a transmissão de dados entre sistemas. Aprenda a estruturar cor"
    },
    {
     "t": "h3",
     "html": "Roteiro de prática"
    },
    {
     "t": "p",
     "html": "Neste exercício, você deverá criar e validar um arquivo no formato JSON, conforme o roteiro definido adiante. Você precisará de um editor de gratuito) Notepad++. Caso opte por utilizar o Notepad++, esse softwer contém plugins para a visualização e navegação em arquivos JSON. L validação de arquivos JSON. Agora, vamos ao roteiro da prática?"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "1",
       "html": "No editor, crie um arquivo JSON para transmissão de dados referentes a uma nota fiscal eletrônica."
      },
      {
       "t": "cartao",
       "titulo": "2",
       "html": "Em relação aos dados, a nota deverá ser composta por 5 “chaves-pai”: • Cabeçalho • Emitente • Destinatário • Item • Rodapé"
      },
      {
       "t": "cartao",
       "titulo": "3",
       "html": "Cada uma das “chaves-pai” acima englobará dados, a saber: • Cabeçalho: UF, descrição da operação, número de série, número da nota fiscal e data/hora de emissão da nota. • Emitente: CNPJ, nome, nome fantasia e inscrição estadual. • Destinatário: CNPJ, nome, email e endereço. Esta última será uma subseção, composta pelos seguintes dados: logradouro, númer • Item: número do item (considerando que a nota poderá conter mais de um produto, cada item deverá der um atributo chamado nú • Rodapé: valor total e valor do ICMS."
      },
      {
       "t": "cartao",
       "titulo": "4",
       "html": "Após salvar o arquivo, com a extensão “.json”, visualize/navegue pelo mesmo utilizando o plugin do editor Notepad++."
      },
      {
       "t": "cartao",
       "titulo": "5",
       "html": "Por fim, utilizando uma ferramenta on-line, valide o formato do arquivo para garantir que tudo está certo. Agora, veja o código dessa atividade!"
      }
     ]
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "{\n&quot;NFe&quot;: {\n&quot;CABECALHO&quot;: {\n&quot;UF&quot;: &quot;RJ&quot;,\n&quot;OPERACAO&quot;: &quot;Venda prod. do estab.&quot;,\n&quot;SERIE&quot;: 1,\n&quot;NF&quot;: 992346,\n&quot;DTHREMISSAO&quot;: &quot;2015-03-27T09:40:00-03:00&quot;\n},\n&quot;EMITENTE&quot;: {\n&quot;CNPJ&quot;: 822602000124,\n&quot;NOME&quot;: &quot;Plotag Sistemas e Suprimentos Ltda&quot;,\n&quot;NOMEFANTASIA&quot;: &quot;Plotag - Localhost&quot;,\n&quot;INCEST&quot;: 114489114119\n},\n&quot;DESTINATARIO&quot;: {\n&quot;CNPJ&quot;: 99999999000191,\n&quot;NOME&quot;: &quot;NF-E EMITIDA EM AMBIENTE DE HOMOLOGACAO - SEM VALOR FISCAL&quot;,\n&quot;ENDERECO&quot;: {\n&quot;LOGRADOURO&quot;: &quot;Rua Jaragua&quot;,\n&quot;NRO&quot;: 774,\n&quot;BAIRRO&quot;: &quot;Bom Retiro&quot;,\n&quot;MUNICIPIO&quot;: &quot;SAO PAULO&quot;,\n&quot;UF&quot;: &quot;SP&quot;,\n&quot;CEP&quot;: 1129000,\n&quot;PAIS&quot;: &quot;BRASIL&quot;,\n&quot;FONE&quot;: 33933501\n},\n&quot;EMAIL&quot;: &quot;email@yahoo.com.br&quot;\n},\n&quot;ITEM&quot;: [\n{\n&quot;PRODUTO&quot;: &quot;PAPEL MAXPLOT- 170MX250MX56GRS 3\\&quot;&quot;,\n&quot;VALOR&quot;: 138.3,\n&quot;QUANTIDADE&quot;: 1\n},\n{\n&quot;PRODUTO&quot;: &quot;PAPEL MAX\\&quot;&quot;,\n&quot;VALOR&quot;: 13.8,\n&quot;QUANTIDADE&quot;: 1\n}\n],\n&quot;RODAPE&quot;: {\n&quot;VALORTOTAL&quot;: 0,\n&quot;ICMS&quot;: 0\n}\n}\n}"
    }
   ]
  },
  {
   "id": "atividade-4",
   "modulo": "Módulo 2 · JSON e YAML",
   "titulo": "Atividade",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Como vimos, cada formato de transmissão de dados possui sua própria sintaxe. A seguir, apresentaremos um documento no formato YAML. python NFe: CABECALHO UF: RJ OPERACAO: Venda prod. do estab. SERIE: 1 NF: 992346 DTHREMISSAO: &#x27;2015-03-27T09:40:00-03:00&#x27; EMITENTE CNPJ: 822602000124 NOME: Plotag Sistemas e Suprimentos Ltda NOMEFANTASIA: Plotag - Localhost INCEST: 114489114119 DESTINATARIO CNPJ: 99999999000191 NOME: NF-E EMITIDA EM AMBIENTE DE HOMOLOGACAO - SEM VALOR FISCAL ENDERECO: LOGRADOURO: Rua Jaragua NRO: 774 BAIRRO: Bom Retiro MUNICIPIO: SAO PAULO UF: SP CEP: 1129000 PAIS: BRASIL FONE: 33933501 EMAIL: email@yahoo.com.br ITEM - PRODUTO: PAPEL MAXPLOT- 170MX250MX56GRS 3&quot; VALOR: 138.3 QUANTIDADE: 1 - PRODUTO: PAPEL MAX&quot; VALOR: 13.8 QUANTIDADE: 1 RODAPE VALORTOTAL: 0 ICMS: 0",
     "alternativas": [
      {
       "letra": "A",
       "html": "Um arquivo YAML não pode conter chaves escritas em letras maiúsculas."
      },
      {
       "letra": "B",
       "html": "Um arquivo YAML não pode ter uma chave principal – no caso do exemplo, a chave “NFe”."
      },
      {
       "letra": "C",
       "html": "Para ser vá lido, um arquivo YAML deverá conter uma chave principal aberta em seu início e fechada ao seu final. Logo, o documento acima f"
      },
      {
       "letra": "D",
       "html": "Uma das principais características, e também vantagem de um arquivo YAML, é o seu tamanho reduzido. Logo, para manter tal característica"
      },
      {
       "letra": "E",
       "html": "O arquivo está inválido pois as seções principais não estão terminadas com o símbolo “:” (dois pontos)."
      }
     ],
     "correta": "E",
     "explicacao": "Arquivos YAML possuem uma estrutura de chaves seguidas de valores ou de outras chaves (seguidas de valores). A separação entre chave seções &quot;pai&quot;."
    }
   ]
  },
  {
   "id": "utilizando-os-formatos-de-transmissao-de-dados-c",
   "modulo": "Módulo 3 · Formatos de transmissão em requisições AJAX",
   "titulo": "Utilizando os formatos de transmissão de dados com AJAX",
   "blocos": [
    {
     "t": "p",
     "html": "Após conhecer alguns dos formatos de transmissão de dados, chegou a hora de utilizá-los na prática. Nesse sentido, veremos, ao longo do n Neste vídeo, você aprenderá sobre os formatos de transmissão de dados em requisições AJAX, com foco nos formatos XML, JSON e YAML."
    },
    {
     "t": "h3",
     "html": "XML e JSON em requisições AJAX"
    },
    {
     "t": "p",
     "html": "Inicialmente, veremos como utilizar dados armazenados no formado XML por meio de requisições AJAX. Embora aqui sejam representados p desde que, claro, estejam no formato em questão. Para isso, troque o endereço do arquivo local para o do recurso em questão."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Demonstraremos apenas o primeiro nó para entendimento da estrutura. Os demais dados estarão no arquivo disponível para download."
    },
    {
     "t": "h3",
     "html": "XML e AJAX"
    },
    {
     "t": "p",
     "html": "Vamos ao código, começando com o arquivo XML, lido a seguir pelo arquivo HTML e Javascript, que consumirá os dados do XML e os exibirá"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "7631\nHEH-9133\nOn Cloud Nine Pillow\nhttps://www.domain.com/product/heh-9133\n24.99\n24.99\nhttps://www.domain.com/images/heh-9133_600x600.png\nlorem, ipsum, dolor, ...\nSociosqu facilisis duis ...\nHome&gt;Home Decor&gt;Pillows|Back In Stock\n298|511\nFabDecor\nWhite\nWhite\n4.2\n8\n21\n2018-03-03 17:41:13"
    },
    {
     "t": "p",
     "html": "Ao analisar o código apresentado previamente, perceba que é realizada uma verificação em relação ao tipo de nó, no ponto onde os nós filho"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "noFilho.nodeType === 1"
    },
    {
     "t": "p",
     "html": "Essa verificação é necessária, uma vez que os espaços em branco, no arquivo XML, também são considerados como nós. Veja uma parte do Fragmento dos nós do arquivo"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-02/fig-p30_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "JSON e AJAX"
    },
    {
     "t": "p",
     "html": "Veremos agora como trabalhar com JSON e AJAX. Nesse contexto, o primeiro código contém um fragmento do arquivo JSON que será requis"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "{\n&quot;Products&quot;: {\n&quot;Product&quot;: [\n{\n&quot;Product_ID&quot;: &quot;7631&quot;,\n&quot;SKU&quot;: &quot;HEH-9133&quot;,\n&quot;Name&quot;: &quot;On Cloud Nine Pillow&quot;,\n&quot;Product_URL&quot;: &quot;https://www.domain.com/product/heh-9133&quot;,\n&quot;Price&quot;: &quot;24.99&quot;,\n&quot;Retail_Price&quot;: &quot;24.99&quot;,\n&quot;Thumbnail_URL&quot;: &quot;https://www.domain.com/images/heh-9133_600x600.png&quot;,\n&quot;Search_Keywords&quot;: &quot;lorem, ipsum, dolor, ...&quot;,\n&quot;Description&quot;: &quot;Sociosqu facilisis duis ...&quot;,\n&quot;Category&quot;: &quot;Home&gt;Home Decor&gt;Pillows|Back In Stock&quot;,\n&quot;Category_ID&quot;: &quot;298|511&quot;,\n&quot;Brand&quot;: &quot;FabDecor&quot;,\n&quot;Child_SKU&quot;: &quot;&quot;,\n&quot;Child_Price&quot;: &quot;&quot;,\n&quot;Color&quot;: &quot;White&quot;,\n&quot;Color_Family&quot;: &quot;White&quot;,\n&quot;Color_Swatches&quot;: &quot;&quot;,\n&quot;Size&quot;: &quot;&quot;,\n&quot;Shoe_Size&quot;: &quot;&quot;,\n&quot;Pants_Size&quot;: &quot;&quot;,\n&quot;Occassion&quot;: &quot;&quot;,\n&quot;Season&quot;: &quot;&quot;,\n&quot;Badges&quot;: &quot;&quot;,\n&quot;Rating_Avg&quot;: &quot;4.2&quot;,\n&quot;Rating_Count&quot;: &quot;8&quot;,\n&quot;Inventory_Count&quot;: &quot;21&quot;,\n&quot;Date_Created&quot;: &quot;2018-03-03 17:41:13&quot;\n}\n]\n}\n}"
    },
    {
     "t": "p",
     "html": "Como visto, estamos trabalhando com a mesma estrutura de dados usada no primeiro exemplo, em XML, ou seja, uma lista de produtos. A se"
    },
    {
     "t": "p",
     "html": "A exemplo do que foi feito com o arquivo XML, o código acima trata os dados recebidos da requisição AJAX — aqui no formato texto e, poste algumas de suas partes."
    },
    {
     "t": "h3",
     "html": "Principais diferenças no processamento de XML e JSON"
    },
    {
     "t": "p",
     "html": "Os códigos vistos tratam da requisição e manipulação dos dados nos formatos XML e JSON e contêm alguns comentários explicando cada p são essas diferenças!"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "responseXML x responseTEXT",
       "html": "Por meio de requisições AJAX, é possível recuperar dados de recursos remotos em diferentes formatos, como XML, texto puro, HTML e J responseXML. Com o responseText, tratamos os dados recebidos que não estejam no formato XML. Logo, teremos os dados da resposta representado objeto JS. Com isso, conseguimos acessar cada par “chave: valor” do arquivo JSON na notação de objeto. Com o responseXML, tratamo"
      },
      {
       "t": "cartao",
       "titulo": "Dados como objetos JS",
       "html": "Quando estiver trabalhando com AJAX, e sempre que possível, converta o resultado obtido em objeto JS. Isso facilita o trabalho de inter Uma dica para descobrir qual o formato dos dados recebidos é utilizar o método “console.dir” no resultado da requisição (seja responseX seguir o resultado desse método aplicado sobre o responseXML e responseText dos exemplos anteriores. Além disso, há também o resu Nas próximas imagens, é possível reparar onde apenas parte dos resultados da aplicação do método “console.dir” sobre cada retorno é apre Nesta primeira imagem, veja a saída no formato XML, em que, já na primeira linha, temos a informação “#document”. Em seguida, quando exp relacionadas especificamente ao formato em questão."
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-02/fig-p32_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Primeira parte dos fragmentos",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Agora, na próxima imagem, temos apenas um texto plano na string JSON:",
     "destaque": true
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-02/fig-p33_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Segunda parte dos fragmentos",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Por fim, observe na última imagem que após aplicação do “JSON.parser” sobre a string JSON, na primeira linha, temos o “Object”. Ao expandi Terceira parte dos fragmentos"
    },
    {
     "t": "fig",
     "src": "imagens/backend-tema-02/fig-p33_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "YAML e AJAX"
    },
    {
     "t": "p",
     "html": "O trabalho com dados transferidos no formato YAML é semelhante ao que vimos em relação ao JSON, uma vez que os dados também serão nesse caso, um passo adicional, que é o de transformá-los no formato de objeto JS/JSON."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Recomendação",
       "html": "Para essa tarefa, utilize um parser, uma biblioteca de terceiros. Após a conversão, todo o código restante será exatamente igual ao que ut repetidos aqui. Por fim, podemos ver o fragmento do arquivo YAML contendo os dados dos produtos, trata-se do mesmo conteúdo dos exemplos anteriores"
      }
     ]
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "Products:\nProduct:\n- Product_ID: &#x27;7631&#x27;\nSKU: HEH-9133\nName: On Cloud Nine Pillow\nProduct_URL: https://www.domain.com/product/heh-9133\nPrice: &#x27;24.99&#x27;\nRetail_Price: &#x27;24.99&#x27;\nThumbnail_URL: https://www.domain.com/images/heh-9133_600x600.png\nSearch_Keywords: lorem, ipsum, dolor, ...\nDescription: Sociosqu facilisis duis ...\nCategory: Home&gt;Home Decor&gt;Pillows|Back In Stock\nCategory_ID: 298|511\nBrand: FabDecor\nChild_SKU: &#x27;&#x27;\nChild_Price: &#x27;&#x27;\nColor: White\nColor_Family: White\nColor_Swatches: &#x27;&#x27;\nSize: &#x27;&#x27;\nShoe_Size: &#x27;&#x27;\nPants_Size: &#x27;&#x27;\nOccassion: &#x27;&#x27;\nSeason: &#x27;&#x27;\nBadges: &#x27;&#x27;\nRating_Avg: &#x27;4.2&#x27;\nRating_Count: &#x27;8&#x27;\nInventory_Count: &#x27;21&#x27;\nDate_Created: &#x27;2018-03-03 17:41:13&#x27;"
    }
   ]
  },
  {
   "id": "atividade-5",
   "modulo": "Módulo 3 · Formatos de transmissão em requisições AJAX",
   "titulo": "Atividade",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Uma requisição AJAX pode retornar dados em diferentes formatos. Nesse sentido, é correto afirmar que:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Dados de diferentes tipos podem ser tratados por meio dos métodos responseXML e responseText, sendo o primeiro responsável por tratar d manipulação."
      },
      {
       "letra": "B",
       "html": "Há vários métodos disponíveis para o tratamento de dados, conforme o seu formato, como o responseXML, o responseJSON, o responseTex"
      },
      {
       "letra": "C",
       "html": "Em linguagens como o Javascript, todos os dados retornados a partir de uma requisição AJAX, independentemente do seu formato original, s"
      },
      {
       "letra": "D",
       "html": "Não é possível, apenas utilizando recursos nativos da linguagem Javascript, manipular dados em diferentes formatos. Logo, para todo format"
      },
      {
       "letra": "E",
       "html": "Os resultados obtidos por uma requisição AJAX podem ser transformados em objeto XML. Essa prática facilita a tarefa de manipulação dos d"
      }
     ],
     "correta": "A",
     "explicacao": "As requisições AJAX retornam dados em dois formatos: XML e Texto. Logo, qualquer formato que não o XML é visto como um texto puro. N utilizada, seja por meio de recursos nativos da própria linguagem seja por bibliotecas de terceiros."
    }
   ]
  },
  {
   "id": "consumindo-dados-no-formato-json-com-ajax",
   "modulo": "Módulo 3 · Formatos de transmissão em requisições AJAX",
   "titulo": "Consumindo dados no formato JSON com AJAX",
   "blocos": [
    {
     "t": "p",
     "html": "Atualmente, o formato mais utilizado para a transmissão de dados no ambiente web é o JSON. Para consumir dados JSON em requisições AJ Javascript. Nesse contexto, ao longo dessa prática, usaremos cada uma dessas tecnologias para requisitar, consumir, manipular e exibir os d Neste vídeo, exploraremos o formato JSON e como utilizá-lo em requisições AJAX. Aprenderemos a consumir dados JSON, manipulá-los e ex"
    },
    {
     "t": "h3",
     "html": "Roteiro de prática"
    },
    {
     "t": "p",
     "html": "Para realização dessa prática, você precisará de alguns recursos. Vejamos!",
     "destaque": true
    },
    {
     "t": "ul",
     "items": [
      "Inicialmente, será necessário um editor para construir seu código-fonte. Você poderá usar o próprio Bloco de Notas do Windows ou o",
      "Também será necessário um navegador web, como o Google Chrome, Firefox, MS Edge etc., para exibir a página HTML que será codi",
      "Por fim, precisará do endereço de uma API REST que seja gratuita e retorne dados em formato JSON. Sugerimos a SWAPI (The Star W poderá utilizar qualquer outra API (lembrando apenas que o formato devolvido por ela deverá ser JSON). O fluxo da página HTML será o seguinte:"
     ]
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "1",
       "html": "No carregamento da página, deverá ser feita uma requisição AJAX à API e coletados alguns dados, como os de um personagem. Veja a d usar o URI https://swapi.dev/api/people/1/, onde o número ao final representa o seu código, havendo alguns disponíveis."
      },
      {
       "t": "cartao",
       "titulo": "2",
       "html": "De acordo com a API escolhida ou o recurso utilizado, serão devolvidos diferentes dados no JSON. Logo, você precisará estudar cada re"
      },
      {
       "t": "cartao",
       "titulo": "3",
       "html": "Em seguida, esses dados coletados deverão ser inseridos em uma estrutura HTML para sua exibição. Aqui você poderá decidir quais tag Agora, vejamos o roteiro propriamente dito: • No editor, crie o esqueleto de uma página HTML básica. • Dentro da tag body, crie uma div e atribua um id para a mesma. Essa div será usada para exibir os dados obtidos, por meio do Javasc • Dentro do arquivo, na seção header, crie o código JS para realizar a requisição AJAX, via xmlHttpRequest, da API (informada acima)."
      }
     ]
    },
    {
     "t": "ul",
     "items": [
      "Ainda no código JS, crie uma função para receber o resultado da requisição AJAX.",
      "Na função criada, você deverá utilizar o objeto contendo a resposta (responseText) para ter acesso ao JSON.",
      "Faça o parse do JSON em um objeto Javascript para facilitar o acesso aos dados recebidos.",
      "Estando com acesso, via objeto JS, a cada dado recebido, utilize-os para montar a estrutura HTML necessária para exibi-los, de acord",
      "Após salvar o arquivo, com a extensão “.html”, visualize a página utilizando o navegador de sua preferência.",
      "Tendo ocorrido tudo certo, você deverá ver na página os dados coletados, organizados na estrutura HTML que você montou.",
      "Caso nenhum dado seja exibido, cheque a aba “console”, no inspecionador de elementos, no navegador, e veja se ocorreu algum erro. A resolução da prática acima poderá ser feita de diferentes formas. Veja, a seguir, uma das formas possíveis."
     ]
    }
   ]
  },
  {
   "id": "atividade-6",
   "modulo": "Módulo 3 · Formatos de transmissão em requisições AJAX",
   "titulo": "Atividade",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "A estrutura de um arquivo XML é composta por nós “pais” e nós “filhos”. Logo, é importante entender essa sintaxe para manipular os dados tr XML. Assinale qual a afirmativa, entre as opções abaixo, equivale à saída do código, na instrução “alert”. python",
     "alternativas": [
      {
       "letra": "A",
       "html": "“multiples”"
      },
      {
       "letra": "B",
       "html": "“Tove”"
      },
      {
       "letra": "C",
       "html": "“undefined”"
      },
      {
       "letra": "D",
       "html": "“multiples” e “Tove”"
      },
      {
       "letra": "E",
       "html": "“Jani”"
      }
     ],
     "correta": "B",
     "explicacao": "Para manipular dados no formato XML, podemos fazer uso da XML DOM ou de outros recursos, como o XPATH. Em relação ao XML DOM, te o mesmo nome, &quot;to&quot;. Entretanto, a forma de acessá-los é diferente: para o primeiro, temos o &quot;getElementsByTagName&quot;. Já para o segundo, sobretudo ao fazer uso de índices para acessar os nós do documento."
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
     "html": "Você aprendeu sobre os conceitos e linguagens:",
     "destaque": true
    },
    {
     "t": "ul",
     "items": [
      "Formatos de transmissão de dados em sistemas web",
      "Diferentes formatos de dados em requisições AJAX",
      "XML",
      "JSON",
      "YAML"
     ]
    },
    {
     "t": "callout",
     "titulo": "Explore +",
     "html": "Para saber mais sobre os assuntos tratados neste estudo, pesquise na internet: <em>Arrow Functions:</em> A especificação Javascript ES6 apresentou alguns importantes novos recursos. Embora não possua suporte em todos os na as arrow functions. Veja como o guia de referência Javascript da Fundação Mozilla aborda as arrow functions, introduzindo uma série de con <em>API REST</em><em>:</em> As APIs estão intimamente ligadas aos conceitos vistos em nosso estudo. Para saber mais a seu respeito, recomendamos as segui • O tutorial <em>JSON with Ajax</em>, publicado no site REST API Tutorial em 17 de agosto de 2021. • O site do JSON API. • O artigo <em>O que é API REST</em> ?, publicado no site Red Hato em 8 de maio de 2020."
    },
    {
     "t": "h3",
     "html": "Referências"
    },
    {
     "t": "p",
     "html": "EXTENSIBLE Markup Language (XML). W3C schools. Consultado na internet em: 20 ago. 2020. JSON Introduction. W3C schools. Consultado na internet em: 20 ago. 2020.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "XML DOM Tutorial. W3C schools. Consultado na internet em: 20 ago. 2020.",
     "destaque": true
    }
   ]
  }
 ],
 "capa": "imagens/backend-tema-02/fig-p5_1.jpg"
};
