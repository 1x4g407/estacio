window.TEMAS = window.TEMAS || {};
window.TEMAS["tema-05"] = {
 "disciplina": "Tópicos de Big Data em Python",
 "tema": "Tema 5 - Análise de Dados em Python com Pandas",
 "subtitulo": "Análise e preparação de dados, incluindo pré-processamento e alimentação do processo, e apresentação visual de resultados usando bibliotecas da linguagem Python.",
 "autor": "Prof. Fernando Cardoso Durier da Silva",
 "online": "https://conteudo.ensineme.com.br/ti/02260?brand=estacio",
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
     "html": "Compreender a análise de dados em Python é fundamental para o cientista de dados, por ser uma das linguagens mais utilizadas para esse tipo de tarefa, não só pela automatização, mas também pela robustez de suas bibliotecas de apoio."
    },
    {
     "t": "h3",
     "html": "Preparação"
    },
    {
     "t": "p",
     "html": "Para a compreensão e reprodução dos exemplos, é imprescindível ter instalado, em sua máquina de estudos, o Python na versão 3.8 ou superior, as bibliotecas Pandas, Numpy e Plotly. Será necessária também uma ferramenta para execução de notebooks, como Jupyter, que pode ser instalado como uma biblioteca do Python. Nesse contexto, notebooks são arquivos com extensão IPYNB que contêm documentos gerados pelo ambiente de desenvolvimento interativo, usados por cientistas de dados que trabalham com a linguagem Python."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "ul",
     "items": [
      "Reconhecer os componentes e a sintaxe do Python para análise de dados.",
      "Descrever a preparação de dados para análise no Python.",
      "Descrever a manipulação de dados no Python.",
      "Aplicar a visualização de dados no Python."
     ]
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "A análise de dados é fundamental para a inicialização de qualquer projeto de sistemas de informação, uma vez que nos trará insights de como melhor desenhar o processo, além do que nos foi entregue no levantamento de requisitos. Atualmente, com os avanços da tecnologia, a automatização da análise de dados se dá de forma menos flexível com sistemas de análise dedicados, principalmente graças a linguagens de programação que nos possibilitam escrever desde simples scripts até sistemas inteiros de modelos exploratórios de dados. Uma das linguagens mais utilizadas para tal é o Python, linguagem plena de recursos graças às suas bibliotecas de ciência de dados, processamento de dados, análise de séries temporais etc. Vamos aprender os principais componentes do Python, sua sintaxe para análise de dados e uma série de recursos e técnicas que serão instrumentais para o sucesso de nossas análises. Também entenderemos os tipos de dados e quais cuidados devemos tomar com eles para extrair o melhor dos conjuntos de dados a serem analisados, bem como saber onde procurá-los. Por fim, aprenderemos como visualizar os dados para concretizar nossas análises e obter insights imediatos."
    }
   ]
  },
  {
   "id": "introducao-aos-componentes-e-a-sintaxe-de-python",
   "modulo": "Módulo 1 · Componentes e sintaxe do Python para análise de dados",
   "titulo": "Introdução aos componentes e à sintaxe de Python",
   "blocos": [
    {
     "t": "p",
     "html": "<em>linguagem de alto nível</em> A linguagem Python é chamada de por causa da sua abstração com relação ao hardware e aos registros, diferente de Assembly por exemplo.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Linguagens de programação de alto nível têm mais distância do código de máquina e mais proximidade com a linguagem humana.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Esse é um dos principais objetivos do Python, que foi idealizado para ser parecido com o inglês de modo que, quando qualquer pessoa fosse ler os códigos fontes, poderia entender facilmente, independentemente de ser especialista."
    },
    {
     "t": "fig",
     "src": "imagens/tema-05/fig-p3_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Ícone da linguagem de programação Python.",
     "destaque": true
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Curiosidade",
       "html": "Por mais que o símbolo da linguagem seja o da serpente constritora não venenosa Python (Píton), a origem do nome da linguagem, na realidade, refere-se ao grupo humorístico britânico Monty Python, criadores da série cômica o Circo Voador de Monty Python (Monty Python&#x27;s Flying Circus). Em contrapartida, os comediantes resolveram homenagear Lord Montgomery (Monty), oficial do exército britânico, e queriam uma palavra evasiva como Python, aqui sim se referindo à serpente."
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/tema-05/fig-p4_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Grupo Monty Python.",
     "destaque": true
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Diferentemente de linguagens como C, que são consideradas de médio ou baixo nível, e Java, uma linguagem de alto nível, Python não exige a declaração explícita do tipo das variáveis, graças à sua tipagem dinâmica. Embora tenha uma sintaxe projetada para ser legível e próxima do idioma inglês, Python mantém uma tipagem forte, impedindo coerções automáticas entre tipos incompatíveis. Falando em sintaxe, a primeira regra que devemos observar é a de lógicos, de loop, classes e funções. <em>indentação</em>, que serve para separar blocos A indentação é feita por recuo com espaços em branco após o bloco lógico em questão; para o interpretador da linguagem, isso se traduz em ler primeiro a linha de função e, dentro da indentação, a sua parametrização. A declaração de dados não precisa do preâmbulo de tipos para dizer que a variável é do tipo inteiro ou string, mas os tipos de dados são associados às variáveis em Python, mesmo não sendo declarados explicitamente. Entre eles, temos:"
    },
    {
     "t": "fig",
     "src": "imagens/tema-05/fig-p4_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Quadro: Tipos de dados e variáveis em Python.Elaborado por: Fernando Durier. Temos também as construções clássicas de controle de execução de comandos, como na maioria das linguagens de programação, por exemplo:",
     "destaque": true
    },
    {
     "t": "fig",
     "src": "imagens/tema-05/fig-p5_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Quadro: Tipos de comandos em Python.Elaborado por: Fernando Durier.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Para definirmos um módulo, um bloco de código para ser reaproveitado em outras partes do projeto, basta criarmos uma pasta com o nome do módulo em questão, dentro dela criarmos um arquivo criarmos o arquivo do código fonte <em>__init__.py</em> e depois <em>module.py</em>. Podemos importar o bloco lógico em outra parte do projeto da seguinte forma:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\nfrom module import *\n```"
    },
    {
     "t": "p",
     "html": "Ou"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\nfrom .module import function_x\n```"
    },
    {
     "t": "p",
     "html": "Ou"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\nfrom ..module.submodule import function_y\n```"
    },
    {
     "t": "p",
     "html": "Respectivamente, essas importações se referem a caminhos:"
    },
    {
     "t": "ul",
     "items": [
      "Absoluto.",
      "Relativo na mesma pasta onde é chamada a parte.",
      "Relativo nas duas pastas da chamada original."
     ]
    },
    {
     "t": "h3",
     "html": "Você deve estar se perguntando: por que __init__?"
    },
    {
     "t": "p",
     "html": "O __init__ é o equivalente ao construtor de classe das linguagens orientadas a objetos; é a partir do método construtor que podemos instanciar objetos, seguindo os parâmetros declarados na função __init__."
    },
    {
     "t": "h3",
     "html": "Agora você deve estar ainda mais intrigado sobre a razão de um arquivo __init__.py vazio! Sabe o por quê?"
    },
    {
     "t": "p",
     "html": "Quando importamos um módulo, é como se importássemos uma classe para outra parte do projeto, e o __init__.py é executado pelo motor do Python para atrelar os objetos pelo módulo declarado ao namespace (“domínio”) do módulo. Em outras palavras, podemos entender como o construtor do pacote/módulo ali declarado."
    }
   ]
  },
  {
   "id": "estrutura-de-projetos-e-boas-praticas",
   "modulo": "Módulo 1 · Componentes e sintaxe do Python para análise de dados",
   "titulo": "Estrutura de projetos e boas práticas",
   "blocos": [
    {
     "t": "p",
     "html": "<em>podemos importar bibliotecas criadas por outras pessoas</em> Assim como em outras linguagens,, o que nos facilita muito. Essa é uma das grandes vantagens da computação nos tempos atuais, pois a comunidade de desenvolvedores é grande, diversa e muito colaborativa. Por mais que estejamos importando módulos <em>StackOverflow</em> externos, teremos acesso a documentação e trilhas de discussões em plataformas como o e o <em>Github</em>.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Mas como fazemos isso?"
    },
    {
     "t": "p",
     "html": "É simples, por meio do gerenciador de pacotes do Python, o <em>pip</em>.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Na maioria das vezes, o que basta é digitarmos no terminal ou prompt de comando, o comando “pip install &lt; nome do módulo &gt;” e pronto, assim importamos no nosso código como “import &lt; nome da biblioteca &gt;” e teremos acesso aos seus módulos e métodos."
    },
    {
     "t": "fig",
     "src": "imagens/tema-05/fig-p6_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Biblioteca referenciando a imensidão de módulos presentes no Python.",
     "destaque": true
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "É importante registrar a lista de bibliotecas para que outras pessoas que tiverem acesso ao projeto possam rodá-lo em suas máquinas. E isso pode ser feito por meio do arquivo requirements.txt, um arquivo de texto que contém as dependências do projeto. Para isso, basta digitar o comando:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "pip freeze &gt; requirements.txt"
    },
    {
     "t": "p",
     "html": "Para que outra pessoa possa importar as mesmas bibliotecas, ou para que você mesmo possa importar de novo em outro computador, basta digitar:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "pip install -r requirements.txt"
    },
    {
     "t": "p",
     "html": "Existem formas mais avançadas de construirmos o projeto e suas dependências por meio dos <em>virtuais</em> <em>ambientes</em>, que são espaços de trabalho do projeto, como se fossem máquinas virtuais leves para rodar os programas. Se os comandos pip forem rodados enquanto o ambiente estiver de pé, então as bibliotecas não serão instaladas globalmente, mas sim restritas ao ambiente virtual (<em>virtualenv</em>). Para levantar o ambiente, criando o ambiente virtual para a pasta corrente, basta digitar o comando:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "venv"
    },
    {
     "t": "p",
     "html": "Para sair, basta digitar:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "Deactivate"
    },
    {
     "t": "p",
     "html": "Existem alternativas como o <em>Pyenv</em> e o <em>pipenv</em> que, além de criar o ambiente virtual, podem gerenciar versões diferentes de Python no mesmo computador, mas diferentemente do virtualenv (venv), <em>vêm instalados junto ao Python</em> <em>o Pyenv e o pipenv não</em>. <em>Jupyter Notebook</em> Por fim, falaremos do, um ambiente de scripts Python, muito útil para análise exploratória, que pode ser instalado no nível global mesmo, fora de virtualenv, pois queremos que toda a máquina tenha acesso a ele. Para instalá-lo, basta digitar o comando:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "pip install jupyter"
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Para abrir um servidor local de Jupyter Notebook, basta digitarmos no terminal “jupyter notebook” na pasta do projeto em questão e pronto, o servidor será levantado e automaticamente o browser abrirá na IDE do Jupyter Notebook. Então, você poderá criar notebooks, que são scripts em células de Python, muito utilizados para prototipação e análises exploratórias."
    }
   ]
  },
  {
   "id": "ativos-de-dados",
   "modulo": "Módulo 1 · Componentes e sintaxe do Python para análise de dados",
   "titulo": "Ativos de dados",
   "blocos": [
    {
     "t": "p",
     "html": "Falaremos agora dos dados. Afinal, qualquer sistema de informação tem como entrada dados que serão processados pelos seus programas até saírem como informação relevante. No caso de projetos em Python, os dados podem vir externamente por meio de captação (scraping) ou de artefatos de dados que nada mais são do que planilhas, textos, entre outros arquivos que são usados localmente mesmo."
    },
    {
     "t": "fig",
     "src": "imagens/tema-05/fig-p8_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Ativos de dados.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "A fim de lidarmos com os dados de forma elegante, deve ser criada uma pasta no nível da raiz do projeto, para armazenamento dos arquivos; por convenção, podemos chamá-la de assets (ativos). Tal pasta pode ainda ser subdividida por categorização preestabelecida dos ativos de dados. Essa subdivisão é muito comum em projetos de FrontEnd (projetos de interface gráfica, principalmente de websites), em que os desenvolvedores guardam ícones e outros dados estáticos."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Os ativos de dados podem ser usados para servir de base de dados temporária ou de testes/ experimentação de certos sistemas, ou também como recursos que alimentam bibliotecas importadas, por exemplo, licenças de software."
    }
   ]
  },
  {
   "id": "biblioteca-pandas",
   "modulo": "Módulo 1 · Componentes e sintaxe do Python para análise de dados",
   "titulo": "Biblioteca Pandas",
   "blocos": [
    {
     "t": "p",
     "html": "A manipulação de dados em Python, em sua esmagadora maioria, é feita com DataFrames, uma vez que são estruturas muito mais cômodas e robustas de se trabalhar do que matrizes. Antes de falarmos dos DataFrames em profundidade, precisamos explicar o Pandas."
    },
    {
     "t": "p",
     "html": "Pandas é uma biblioteca em Python, criada para manipulação e análise de dados, oferecendo estruturas e operações para manipular tabelas numéricas e séries temporais.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "O nome Pandas, ao contrário do que possa parecer, não vem do urso fofo monocromático da China, mas sim do conceito panel data, ou dado em painel, no plural, panel data sets, e daí o nome Pandas. O conceito em si é um termo estatístico que se refere a conjuntos que incluem diferentes unidades amostrais acompanhadas ao longo do tempo, o que faz muito sentido, pois cada coluna de um DataFrame, principal estrutura do Pandas, é um dado do tipo Series, ou série temporal."
    },
    {
     "t": "fig",
     "src": "imagens/tema-05/fig-p9_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo de Pandas DataFrame disponível no site geeksforgeeks.org no artigo Python Pandas Dataframe.sample () de Kartikaybhutanios.",
     "destaque": true
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Os DataFrames são justamente esses painéis de dados, mas podemos encará-los como tabelas para fins de abstração. São muito utilizados em projetos de análise de dados como criação de dashboards, scripts de análise de dados e aplicações de aprendizado de máquina."
    },
    {
     "t": "h3",
     "html": "Introdução aos componentes e à sintaxe de Python"
    },
    {
     "t": "p",
     "html": "No vídeo a seguir, abordamos os principais componentes e a sintaxe básica da linguagem Python para a análise de dados."
    }
   ]
  },
  {
   "id": "modulo-1-vem",
   "modulo": "Módulo 1 · Componentes e sintaxe do Python para análise de dados",
   "titulo": "Vem que eu te explico!",
   "blocos": [
    {
     "t": "p",
     "html": "Os vídeos a seguir abordam os assuntos mais relevantes do conteúdo que você acabou de estudar."
    },
    {
     "t": "h3",
     "html": "Estrutura de projeto e boas práticas"
    },
    {
     "t": "h3",
     "html": "Ativos de dados"
    }
   ]
  },
  {
   "id": "modulo-1-quiz",
   "modulo": "Módulo 1 · Componentes e sintaxe do Python para análise de dados",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Quais os comandos para levantar e sair de um ambiente virtual Python (virtualenv)?",
     "alternativas": [
      {
       "letra": "A",
       "html": "start; quit."
      },
      {
       "letra": "B",
       "html": "startvenv; !venv."
      },
      {
       "letra": "C",
       "html": "venv; ~venv."
      },
      {
       "letra": "D",
       "html": "venv; deactivate."
      },
      {
       "letra": "E",
       "html": "activate; deactivate."
      }
     ],
     "correta": "D",
     "explicacao": "O comando venv levanta o ambiente virtual em Python, e quando não se deseja mais trabalhar ali dentro, basta digitar deactivate para sair. As demais alternativas possuem comandos não suportados pela linguagem Python."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "O constructo with da linguagem Python se refere a que tipo de estrutura de controle?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Comparação"
      },
      {
       "letra": "B",
       "html": "Atribuição"
      },
      {
       "letra": "C",
       "html": "Laço"
      },
      {
       "letra": "D",
       "html": "Condicional"
      },
      {
       "letra": "E",
       "html": "Escopo"
      }
     ],
     "correta": "E",
     "explicacao": "O constructo with delimita o escopo das funções e variáveis abaixo dele, como na leitura de um arquivo, por exemplo. As demais alternativas referem-se a estruturas da linguagem, porém os constructos correspondentes são diferentes do with."
    }
   ]
  },
  {
   "id": "obtencao-do-conjunto-de-dados",
   "modulo": "Módulo 2 · Preparação de dados para análise no Python",
   "titulo": "Obtenção do conjunto de dados",
   "blocos": [
    {
     "t": "p",
     "html": "A coleta de dados é o processo de captura e medição de informações e variáveis de interesse, de forma sistemática que permita responder a perguntas de pesquisa, bem como testar hipóteses e avaliar resultados."
    },
    {
     "t": "fig",
     "src": "imagens/tema-05/fig-p12_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Coleta de dados.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Existe uma diferença entre os conjuntos de dados qualitativos e quantitativos. Vamos ver qual é?"
    },
    {
     "t": "p",
     "html": "Dados qualitativos São dados não numéricos, em sua maioria, normalmente descritivos ou nominais. Apresentam-se, em geral, em formato de textos, sentenças ou rótulos. As perguntas que geram essa categoria de dados são abertas e os métodos envolvidos para seu tratamento são grupos de foco, de discussão e entrevistas. São um bom jeito de mapear o funcionamento de um sistema ou a razão de um fenômeno. Em contrapartida, são abordagens custosas que consomem muito tempo, e os resultados são restritos aos grupos de foco envolvidos."
    },
    {
     "t": "p",
     "html": "É importante ressaltar que Dados quantitativos São os dados numéricos, que podem ser matematicamente computados. Essa categoria de dado mede diferentes escalas que podem ser nominais, ordinais, intervalares e proporcionais. Na maioria dos casos, esses dados resultam da medição de algum aspecto ou fenômeno. Normalmente, existe uma abordagem sistemática muito bem de fi nida e mais barata de se implementar do que a coleta de dados qualitativa, uma vez que é possível construir processos automáticos ou simplesmente consumir relatórios gerados. Entre os métodos dessa categoria, temos os surveys, as queries, o consumo de relatórios e os escavadores (scrapers)."
    },
    {
     "t": "p",
     "html": "<em>essas categorias de dados não são mutuamente exclusivas</em>, pois é muito comum encontrar relatórios ou fazer entrevistas cujo resultado contenha tanto dados quantitativos (renda, número de familiares, despesas etc.) como dados qualitativos (endereço, sobrenome, instituição de ensino, grau de instrução etc.). Existe ainda uma diferença no que tange à obtenção dos dados em si, classificados como dados primários e secundários. Vejamos a seguir.",
     "destaque": true
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Dados primários",
       "html": "<em>O que são:</em> São aqueles coletados de primeira mão, ou seja, dados que ainda não foram publicados, autênticos ou inéditos. Como é um dado recém-coletado, não tem interferência humana e, por isso, é considerado mais puro do que os dados secundários. Entre as fontes de dados primários, temos surveys, experimentos, questionários e entrevistas. <em>Vantagens:</em> São dados puros, coletados para a resolução de um problema específico e, se necessário, podem ser coletados novamente a qualquer momento para aumentar a quantidade."
      },
      {
       "t": "cartao",
       "titulo": "Dados secundários",
       "html": "<em>O que são:</em> São aqueles dados que já foram publicados de alguma forma, ou seja, sofreram alguma interferência humana. Por exemplo, ao fazermos a revisão de literatura em qualquer estudo, estamos revisando dados secundários. Entre as fontes de dados secundários, temos: livros, registros, biografias, jornais, censos, arquivos de dados etc. Os dados secundários são muito úteis quando não conseguimos fazer coleta em primeira mão; por exemplo, ao reproduzirmos um estudo de um trabalho da literatura, temos que utilizar os dados providos pelos autores. <em>Vantagens:</em> Economia de tempo em não ter que desenvolver um sistema de coleta, menor custo e delegação de responsabilidade (em relação aos dados) do profissional para o dono dos dados originais."
      }
     ]
    }
   ]
  },
  {
   "id": "tratamento-de-dados-nulos-ou-corrompidos",
   "modulo": "Módulo 2 · Preparação de dados para análise no Python",
   "titulo": "Tratamento de dados nulos ou corrompidos",
   "blocos": [
    {
     "t": "p",
     "html": "Um problema muito comum na atividade de pré-processamento de dados é a qualidade dos dados. Os dados podem vir certinhos, consistentes, talvez muito variados, mas, pelo menos, completos. Entretanto, é possível que os dados venham com atributos faltantes, registros nulos, registros mal escritos (desformatados) etc. Para esses casos, existem diversas formas de resolver o problema, dependendo do tamanho da base, do tipo de processo de extração e da importância do atributo prejudicado."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Dados faltantes ou nulos em bases grandes (por volta da ordem de grandeza de 10.000 registros ou mais) podem ser resolvidos ignorando o registro todo, ou seja, removendo-o da base, se a proporção de nulos não for expressiva (não passar de 10% da quantidade de registros). Essa estratégia é comum para bases grandes, pois a remoção desses registros nulos não será tão danosa ao processo de treinamento. Outra estratégia para esse caso específico, de base de dados grande, é utilizar técnicas de regressão para dados numéricos ou de classificação para dados categóricos, para o preenchimento automático desses dados. O fato de a base ser grande ajuda o algoritmo de preenchimento automático, sendo claro que dados com variância alta podem prejudicar esse processo."
    },
    {
     "t": "p",
     "html": "Para dados faltantes ou nulos em bases de dados <em>muito restritas</em> ou <em>pequenas</em> (por volta da ordem de grandeza de 1.000 ou menos), temos duas alternativas: ou tentamos preencher de forma automática como vimos anteriormente, ou voltamos ao processo de coleta e tentamos melhorá-lo a fim de consertar o problema que causou a nulidade ou a falta. E, finalmente, para dados faltantes ou nulos em bases de dados <em>precárias</em> em que a exclusão do registro ou a interpolação é inviável, o correto é retomar diretamente ao processo de coleta, pois claramente os dados são insuficientes para o projeto. Para dados repetidos, normalmente a solução é simples, pois basta eliminá-los, a não ser que a repetição seja apenas para um subconjunto de atributos. Se for o caso, provavelmente a repetição é uma decomposição de uma agregação ou é uma repetição de um evento em diferentes períodos de tempo."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Para resolver o problema de dados repetidos, é sempre útil estudar os metadados do conjunto de dados, se estiverem disponíveis, ou estudar a origem deles."
    }
   ]
  },
  {
   "id": "regularizacao-de-dados",
   "modulo": "Módulo 2 · Preparação de dados para análise no Python",
   "titulo": "Regularização de dados",
   "blocos": [
    {
     "t": "p",
     "html": "Os dados coletados, além de poderem ter sido corrompidos ou simplesmente estar faltando, podem estar com ruídos, ou pelo menos com pontos fora da curva, os chamados outliers. Por exemplo, na série [1,1,2,3,4,5,6,100,7,8,9,50], podemos dizer que 50 e 100 são outliers, uma vez que são muito distantes do restante. Tal perturbação pode causar problemas nos processamentos do sistema sobre esse conjunto, levando-o a demonstrar comportamentos indesejados."
    },
    {
     "t": "fig",
     "src": "imagens/tema-05/fig-p14_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Ponto fora da curva. Podemos ver que o ponto se distancia demais da média e das variâncias esperadas do boxplot.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Existem várias formas de contornar tal situação. Podemos remover os dados destoantes do conjunto, assim limpando o sistema. Entretanto, se quisermos levá-los em consideração mesmo assim, o que pode ser feito? Para isso, podemos usar a <em>regularização</em>."
    },
    {
     "t": "p",
     "html": "Regularizar um dado significa colocar seus atributos em escala; assim, o conjunto não sofrerá tanto com um ponto fora da curva, bem como se adaptará a novos valores que venham a ser incorporados. Dentre as opções de regularização, temos o método <em>min max</em>, que consiste em colocar os dados em escala com o mínimo valor do atributo no conjunto contra o máximo valor. A fórmula é:"
    },
    {
     "t": "p",
     "html": "d _ o b s e r v a d o (d _ m a x − d _ m i n ) A fórmula do método min max coloca o dado observado em uma régua que começa no mínimo valor possível e vai até o máximo, transformando assim o d_observado em um valor entre 0 e 1."
    }
   ]
  },
  {
   "id": "demonstracao-com-python-e-pandas",
   "modulo": "Módulo 2 · Preparação de dados para análise no Python",
   "titulo": "Demonstração com Python e Pandas",
   "blocos": [
    {
     "t": "p",
     "html": "Existem várias formas de incorporarmos os dados nos nossos scripts Python. Podemos fazer a coleta dos dados a partir de bibliotecas, que fazem varreduras em sites, ou em dados semiestruturados como notícias e tweets por meio do <em>BeautifulSoup</em> e <em>Scrapy</em>. Para fins de estudo e demonstração, vamos tratar como se nossos dados recuperados fossem arquivos, como os separados por vírgula, CSV. Com o Pandas, basta utilizarmos o seguinte comando de importação da biblioteca inicialmente:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\nimport Pandas as pd\ndf = pd.read_csv(&#x27;./DIRETÓRIO_DE_DADOS/ARQUIVO.csv&#x27;)\n```"
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Os delimitadores de strings nos comandos Python são aspas simples (&#x27;) no início e no final. Como esperado, o Pandas lê o arquivo separado por vírgulas convertendo-o em estrutura tabelar e, por padrão, a primeira linha do arquivo é considerada o <em>cabeçalho da tabela</em>. Também por padrão, para esse tipo de operação, o leitor de arquivo do Pandas considera a vírgula como separador de colunas e o parágrafo como separador de registros ou linhas. Esse padrão pode ser alterado passando o marcador desejado para o parâmetro sep. Existe o leitor de Excel (read_excel), que funciona exatamente da mesma forma, com o cabeçalho também na primeira linha por padrão, mas o separador padrão é o <em>tab</em> (espaço tabular), o que também pode ser alterado. A maior diferença é que no Excel, diferentemente do CSV, pode haver abas (sheets); por padrão, considera-se a primeira aba na leitura. A função de leitura do Pandas é tão poderosa que pode ler arquivos não convencionais como lista de <em>read_json</em> dicionários, bastando utilizar o método <em>orient</em>, por exemplo, que tem um atributo específico chamado <em>record</em>, que vem de orientação, uma vez que a lista de dicionários pode ser passada como, ou seja, por <em>split</em> vetor de registros, ou, ao contrário,, que é vetor de valores de coluna variável."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\nimport Pandas as pd\ndf = pd.read_json(&#x27;./DIRETÓRIO_DE_DADOS/ARQUIVO.json&#x27;, orient=&#x27;records&#x27;)\n```"
    },
    {
     "t": "p",
     "html": "A conversão de dados mais comum é <em>transformar listas de dicionários em DataFrames</em>, dentro do próprio código, ou seja, por atribuição de variável, o que é mais simples ainda e pode ser feito da seguinte forma:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\nimport Pandas as pd\njson_array=[ {&#x27;a&#x27;:1,&#x27;b&#x27;:2}, {&#x27;a&#x27;:3,&#x27;b&#x27;:4}, {&#x27;a&#x27;:5,&#x27;b&#x27;:6} ]\ndf = pd.DataFrame(json_array)\n```"
    },
    {
     "t": "p",
     "html": "<em>JSON</em> Vale ressaltar que nem todos os arquivos já vêm no formato de lista de dicionários, mas sim como <em>strings convertidas</em>. Logo, é considerada uma boa prática tentar fazer a decodificação caso haja a dúvida:",
     "destaque": true
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "import json\njson_array=”[ {&#x27;a&#x27;:1,&#x27;b&#x27;:2}, {&#x27;a&#x27;:3,&#x27;b&#x27;:4}, {&#x27;a&#x27;:5,&#x27;b&#x27;:6} ]”\ndf = pd.DataFrame(json.loads(json_array) )"
    },
    {
     "t": "p",
     "html": "Assim como é possível ler os arquivos, também é possível persistirmos com eles; o método usado para isso é <em>to_csv, to_excel, to_json</em> etc. Deve-se dar especial atenção à dos dados no formato de lista de dicionários, ou <em>persistência</em>, pois em casos como a exportação <em>JSON Array</em>, o padrão de orientação é importantíssimo porque interfere na retrocompatibilidade com outros sistemas que compartilhem os dados."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\nimport Pandas as pd\njson_array=[ {&#x27;a&#x27;:1,&#x27;b&#x27;:2}, {&#x27;a&#x27;:3,&#x27;b&#x27;:4}, {&#x27;a&#x27;:5,&#x27;b&#x27;:6} ]\ndf = pd.DataFrame(json_array)\ndf.to_json(&#x27;./DIRETÓRIO_DE_DADOS/ARQUIVO.json&#x27;, orient=&#x27;records&#x27;)\n```"
    },
    {
     "t": "p",
     "html": "Existem formas ainda mais extravagantes de se ler dados com o Pandas como o partir de conexões <em>read_sql</em>, que lê os dados a <em>ODBC</em> ou <em>JDBC</em> com bancos de dados compatíveis, sendo que cada tipo de banco tem suas especificidades."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Ainda há a possibilidade de leitura por URL, em que, no lugar de passarmos o caminho de diretórios local da máquina, passamos o caminho do arquivo no sistema on-line, que será transferido para o projeto Python seguindo um protocolo FTP."
    },
    {
     "t": "h3",
     "html": "Preparação de dados para análise no Python"
    },
    {
     "t": "p",
     "html": "As técnicas de preparação de dados para análise no Python são abordadas no vídeo a seguir."
    }
   ]
  },
  {
   "id": "modulo-2-vem",
   "modulo": "Módulo 2 · Preparação de dados para análise no Python",
   "titulo": "Vem que eu te explico!",
   "blocos": [
    {
     "t": "p",
     "html": "Os vídeos a seguir abordam os assuntos mais relevantes do conteúdo que você acabou de estudar."
    },
    {
     "t": "h3",
     "html": "Tratamento de dados nulos ou corrompidos"
    },
    {
     "t": "h3",
     "html": "Regularização de dados"
    }
   ]
  },
  {
   "id": "modulo-2-quiz",
   "modulo": "Módulo 2 · Preparação de dados para análise no Python",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Na fase de pré-processamento, o objetivo da regularização de dados é",
     "alternativas": [
      {
       "letra": "A",
       "html": "deletar os dados."
      },
      {
       "letra": "B",
       "html": "embaralhar os dados."
      },
      {
       "letra": "C",
       "html": "remover pontos fora da curva e colocar os dados em escala."
      },
      {
       "letra": "D",
       "html": "atualizar os dados."
      },
      {
       "letra": "E",
       "html": "remover pontos fora da curva e tirar os dados de escala."
      }
     ],
     "correta": "C",
     "explicacao": "O objetivo da regularização dos dados, como já diz o nome, é fazer com que eles fiquem na mesma escala, evitando ruídos de diferença de tamanho, e também suavizar e até mesmo remover pontos fora da curva."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Dados nulos e corrompidos são um problema para a análise de dados. Qual das técnicas abaixo é viável para lidar com esse tipo de problema?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Remoção do registro com dados faltantes ou nulos do conjunto."
      },
      {
       "letra": "B",
       "html": "Embaralhamento do registro com dados faltantes ou nulos."
      },
      {
       "letra": "C",
       "html": "Fusão dos dados nulos ou faltantes."
      },
      {
       "letra": "D",
       "html": "Transformação linear dos dados nulos ou faltantes."
      },
      {
       "letra": "E",
       "html": "Rotação dos dados nulos ou faltantes."
      }
     ],
     "correta": "A",
     "explicacao": "Dentre as alternativas, a remoção dos dados faltantes é a única viável a solucionar o problema. Existem outros métodos para tratamento de dados nulos, como a interpolação do valor pela média da coluna ou algo do gênero, que não estão entre as opções de respostas."
    }
   ]
  },
  {
   "id": "dataframes-e-tabelas",
   "modulo": "Módulo 3 · Manipulação de dados no Python",
   "titulo": "DataFrames e tabelas",
   "blocos": [
    {
     "t": "p",
     "html": "Uma característica interessante na estrutura de dados de <em>DataFrame</em> ou dados em painel é o fato de poderem ser criados a partir de praticamente qualquer outra estrutura. Podemos criar Pandas DataFrames a partir de arquivos CSV, Excel, listas de dicionários, matrizes, junções de listas etc."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "As tabelas, por mais que tenham essa característica de DataFrames, são muito similares às estruturas que conhecemos nos bancos de dados, como colunas, por exemplo, sendo que cada coluna tem um tipo próprio, por exemplo object, que é o padrão de tipo de dados para strings, ou o equivalente a varchar. A outra semelhança é o index, que serve para marcar cada linha do DataFrame e ordenar os dados, assim como a estrutura de mesmo nome nas tabelas dos bancos de dados SQL. Para descrever o conteúdo de um DataFrame no Pandas, podemos fazer de duas formas:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\ndf.info()\n```"
    },
    {
     "t": "p",
     "html": "O DataFrame descrito pelo info () resulta na descrição de cada coluna e seu tipo, com a contagem de valores não nulos, como mostrado a seguir:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "RangeIndex: 551 entries, 0 to 550\nData columns (total 3 columns):\n# Column Non-Null Count Dtype\n--- ------ -------------- -----\n0 date 551 non-null object\n1 text 551 non-null object\n2 class 551 non-null object\ndtypes: object(3)\nmemory usage: 13.0+ KB"
    },
    {
     "t": "p",
     "html": "A alternativa é o describe, que é menos detalhista do que o info (), executado pelo comando:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\ndf.describe()\n```"
    },
    {
     "t": "p",
     "html": "O describe resulta na descrição de estatísticas bem básicas, por exemplo, a contagem de cada coluna (count), quantos valores únicos de cada variável (unique) e quantas categorias, bem como o primeiro registro (top) e a frequência (freq.)."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "date text class\ncount 551 551 551\nunique 344 551\n1\ntop 21/06/02 abc False\nfreq\n6 1\n551"
    },
    {
     "t": "p",
     "html": "Tente executar, como exercício, o exemplo anterior da lista de dicionários, com o df.info () e com o df.describe ()."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "import Pandas as pd\njson_array=[ {&#x27;a&#x27;:1,&#x27;b&#x27;:2}, {&#x27;a&#x27;:3,&#x27;b&#x27;:4}, {&#x27;a&#x27;:5,&#x27;b&#x27;:6} ]\ndf = pd.DataFrame(json_array)\ndf.info()\n# df.describe() – note que pode ser necessário usar print para exibir no console"
    },
    {
     "t": "p",
     "html": "Essas informações são básicas e nos dão uma previsão de como lidarmos com o DataFrame. Existem outras funções que são mais parecidas com as que estamos acostumados nas tabelas de SQL, e as veremos a seguir."
    }
   ]
  },
  {
   "id": "manipulacao-de-dados-em-dataframes",
   "modulo": "Módulo 3 · Manipulação de dados no Python",
   "titulo": "Manipulação de dados em DataFrames",
   "blocos": [
    {
     "t": "p",
     "html": "Como mencionamos, os DataFrames são similares a tabelas, como as dos bancos de dados convencionais <em>PostgreSQL, MySQL, DB2</em> etc. Tais estruturas contam com operações muito parecidas com as de projeção, seleção, deleção e junção."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Quando fazemos uma projeção ou uma seleção, o que queremos é criar um subconjunto dos dados originais. Tal operação é realizada na linguagem SQL pelo comando SELECT, enquanto para os DataFrames podemos fazer o mesmo com os métodos loc, iloc e query. O loc é o método que projeta as colunas do DataFrame pelos rótulos e funciona da seguinte forma:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\ndf = pd.DataFrame([[1, 2], [4, 5], [7, 8]],\nindex=[&#x27;cobra&#x27;, &#x27;viper&#x27;, &#x27;sidewinder&#x27;],\ncolumns=[&#x27;max_speed&#x27;, &#x27;shield&#x27;])\nprint(df.loc[&#x27;viper&#x27;])\nprint(df.loc[[&#x27;viper&#x27;, &#x27;sidewinder&#x27;]])\n```"
    },
    {
     "t": "p",
     "html": "Nesse exemplo, criamos um DataFrame artificial e fizemos duas projeções:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "‘viper’",
       "html": "A primeira com apenas uma coluna."
      },
      {
       "t": "cartao",
       "titulo": "‘viper’, ‘sidewinder’",
       "html": "A segunda com duas colunas."
      }
     ]
    },
    {
     "t": "p",
     "html": "Além do tamanho da projeção, podemos reparar que, ao selecionarmos apenas uma coluna, teremos de volta uma série (Pandas series) e, caso escolhamos mais de uma coluna, além de termos que passar o conjunto como uma lista dentro dos colchetes do loc, o retorno será um DataFrame, uma vez que é o coletivo de duas ou mais séries. Exemplo com iloc:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\nmydict = [{&#x27;a&#x27;: 1, &#x27;b&#x27;: 2, &#x27;c&#x27;: 3, &#x27;d&#x27;: 4},\n{&#x27;a&#x27;: 100, &#x27;b&#x27;: 200, &#x27;c&#x27;: 300, &#x27;d&#x27;: 400},\n{&#x27;a&#x27;: 1000, &#x27;b&#x27;: 2000, &#x27;c&#x27;: 3000, &#x27;d&#x27;: 4000 }]\ndf = pd.DataFrame(mydict)\nprint(df.iloc[0])\nprint(df.iloc[[0]])\nprint(df.iloc[[0, 1]])\nprint(df.iloc[:3])\nprint(df.iloc[lambda x: x.index % 2 == 0])\nprint(df.iloc[[0, 2], [1, 3]])\nprint(df.iloc[1:3, 0:3])\n```"
    },
    {
     "t": "p",
     "html": "No caso do iloc, a projeção depende dos indexes numéricos das linhas e colunas de um DataFrame. Veja o detalhamento a seguir."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Print 1",
       "html": "O primeiro print nos trará a primeira coluna do conjunto."
      },
      {
       "t": "cartao",
       "titulo": "Print 2",
       "html": "O segundo print nos trará a primeira linha do DataFrame."
      },
      {
       "t": "cartao",
       "titulo": "Print 3",
       "html": "O terceiro print nos trará a primeira e segunda linhas do DataFrame."
      },
      {
       "t": "cartao",
       "titulo": "Print 4",
       "html": "O quarto print nos trará as três primeiras linhas do DataFrame."
      },
      {
       "t": "cartao",
       "titulo": "Print 5",
       "html": "O quinto print nos trará a projeção com a condição de que o valor das células seja par."
      },
      {
       "t": "cartao",
       "titulo": "Outros prints",
       "html": "Os dois últimos prints nos projetam uma submatriz (ou filtro) do DataFrame original, o primeiro sendo feito de forma direta e o segundo por fatiamento. Exemplo com query:"
      }
     ]
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\ndf = pd.DataFrame({&#x27;A&#x27;: range(1, 6),\n&#x27;B&#x27;: range(10, 0, -2),\n&#x27;C&#x27;: range(10, 5, -1)})\nprint(df.query(&#x27;A &gt; B&#x27;))\nprint(df.query(&#x27;B == `C C`&#x27;))\nprint(df[df.A &gt; df.B])\n```"
    },
    {
     "t": "p",
     "html": "Por fim, temos o jeito de fazer seleções e projeções por queries. Assim como nos bancos de dados SQL, isso é bastante intuitivo. No primeiro print, temos uma query que retorna dados cujo valor da dimensão A é maior do que o da dimensão de B. Já a segunda query é uma igualdade, em que desejamos os dados cujo valor da dimensão B seja igual ao da dimensão &#x27;C C&#x27; (repare que, dentro da query, o que for textual, seja valor ou dimensão, tem de ser declarado com o acento crase (`) ). E, por fim, um último jeito de filtrar é passando a referência da coluna no colchete do DataFrame. É possível fazermos deleções também, e para isso utilizamos o drop para remover colunas, por exemplo, mediante o comando:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\ndf = df.drop(columns=[&#x27;col1&#x27;, &#x27;col2&#x27;, &#x27;col3&#x27;])\n```"
    },
    {
     "t": "p",
     "html": "Ou"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\ndf.drop(columns=[&#x27;col1&#x27;, &#x27;col2&#x27;, &#x27;col3&#x27;], inplace=True)\n```"
    },
    {
     "t": "p",
     "html": "Também podemos deletar a célula e para isso basta associar o valor None à célula localizada com a ajuda do iloc, ou qualquer outra forma de projeção. Já para deletarmos linhas, basta passarmos os indexes:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\ndf.drop([0,1], inplace=True)\n```"
    },
    {
     "t": "p",
     "html": "Nesse caso, deletamos as duas primeiras linhas do DataFrame. Como você pôde observar, utilizamos muito os indexes para nossas manipulações. Para que possamos regularizar a indexação depois de um drop, ou seja, reindexar, basta fazer:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\ndf = df.reset_index(drop=True)\n```"
    },
    {
     "t": "p",
     "html": "Ou"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\ndf.reset_index(drop=True, inplace=True)\n```"
    },
    {
     "t": "p",
     "html": "O index, assim como nos bancos de dados, tem os papéis de enumerar o conjunto e facilitar a manipulação dos dados em questão. Ao resetar o DataFrame, é como se estivéssemos desfragmentando a memória do DataFrame. Assim como nos bancos de dados, temos também as operações de junção, feitas pelo concat, merge e join. Exemplo com concat:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\ns1 = pd.Series([&#x27;a&#x27;, &#x27;b&#x27;])\ns2 = pd.Series([&#x27;c&#x27;, &#x27;d&#x27;])\npd.concat([s1, s2], axis=1)\n```"
    },
    {
     "t": "p",
     "html": "Esse exemplo realiza a junção entre as séries pelos seus indexes. Basta definir o axis=1, pois normalmente o concat, quando não declarada a axis ou usando axis=0, fará uma união entre os dados. Após um concat, pode ser feito um reset_index também, mas podemos encurtar esse passo declarando dentro do pd.concat () o parâmetro ignore_index=True. Exemplo com merge:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\ndf1 = pd.DataFrame({&#x27;lkey&#x27;: [&#x27;foo&#x27;, &#x27;bar&#x27;, &#x27;baz&#x27;, &#x27;foo&#x27;],\n&#x27;value&#x27;: [1, 2, 3, 5]})\ndf2 = pd.DataFrame({&#x27;rkey&#x27;: [&#x27;foo&#x27;, &#x27;bar&#x27;, &#x27;baz&#x27;, &#x27;foo&#x27;],\n&#x27;value&#x27;: [5, 6, 7, 8]})\nprint(df1.merge(df2, left_on=&#x27;lkey&#x27;, right_on=&#x27;rkey&#x27;, suffixes=(“_left”,”_right”)))\n```"
    },
    {
     "t": "p",
     "html": "Nesse exemplo, podemos ver o jeito bem tradicional de junção, em que declaramos as chaves estrangeiras que serão a base da junção e declaramos os sufixos em caso de repetição de nome de colunas, que é o caso da coluna value, na qual teremos values da esquerda e da direita. Exemplo com join:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\ndf = pd.DataFrame({&#x27;key&#x27;: [&#x27;K0&#x27;, &#x27;K1&#x27;, &#x27;K2&#x27;, &#x27;K3&#x27;, &#x27;K4&#x27;, &#x27;K5&#x27;],\n&#x27;A&#x27;: [&#x27;A0&#x27;, &#x27;A1&#x27;, &#x27;A2&#x27;, &#x27;A3&#x27;, &#x27;A4&#x27;, &#x27;A5&#x27;]})\nother = pd.DataFrame({&#x27;key&#x27;: [&#x27;K0&#x27;, &#x27;K1&#x27;, &#x27;K2&#x27;],\n&#x27;B&#x27;: [&#x27;B0&#x27;, &#x27;B1&#x27;, &#x27;B2&#x27;]})\ndf.join(other, lsuffix=&#x27;_caller&#x27;, rsuffix=&#x27;_other&#x27;)\n```"
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "O join é feito a partir de um dos DataFrames, assim como o merge, mas ele depende do index, e a junção é feita no index padrão. É possível reindexar ou alterar o index de um DataFrame para ser uma das outras colunas. Basta fazer o df.set_index (“nome da coluna”)."
    }
   ]
  },
  {
   "id": "groupby-e-apply",
   "modulo": "Módulo 3 · Manipulação de dados no Python",
   "titulo": "Groupby e apply",
   "blocos": [
    {
     "t": "p",
     "html": "Agora veremos como fazer agregações em DataFrames, que são as operações mais utilizadas para a análise dos dados, bem como para a extração de estatísticas básicas, possibilitando uma compreensão holística do conjunto de dados. Ao agregar dados, estamos reduzindo o conjunto e resumindo-o a métricas, estatísticas e agrupamentos. Para agruparmos, é simples. Basta chamarmos o método Fazemos isso da seguinte forma: <em>groupby</em> a partir do DataFrame a ser analisado."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\ndf = pd.DataFrame({&#x27;Animal&#x27;: [&#x27;Falcon&#x27;, &#x27;Falcon&#x27;,\n&#x27;Parrot&#x27;, &#x27;Parrot&#x27;],\n&#x27;Max Speed&#x27;: [380., 370., 24., 26.]})\ngrouped = df.groupby([&#x27;Animal&#x27;])\nprint(grouped.mean())\n```"
    },
    {
     "t": "p",
     "html": "Aqui, podemos perceber como ocorre a agregação dos dados. O método groupby aceita uma lista de colunas, que serão os agrupadores, mas só chamar o método de groupby não fará as agregações desejadas. O que precisamos para fazer a agregações é chamar o método direto, como no exemplo mean (), que calcula a média de todas as colunas numéricas agrupadas pelo tipo de animal. Podemos fazer mais de uma agregação ao mesmo tempo, bastando passar o método agg ([ &#x27;mean&#x27; ]), que recebe uma lista de agregações cobertas na documentação do método no Pandas."
    },
    {
     "t": "p",
     "html": "Uma coisa interessante, que não acontece nos bancos de dados tradicionais, é que o index das agregações passa a ser o agrupamento. Para que isso não ocorra, basta usar o reset_index () no resultado da agregação, com drop=False ou não declarado, para que os indexes não sejam deletados e você perca colunas no DataFrame da agregação."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "A operação apply, que é um método do DataFrame e das series, nada mais é do que o equivalente à função map de outras linguagens como Java e Javascript, em que definimos uma função e a passamos nos componentes de uma lista a fim de modificá-la. Nos DataFrames, isso pode ser feito pelas colunas individualmente ou pelas linhas, bastando mudar o atributo axis na chamada. Por exemplo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\ndf = pd.DataFrame([[4, 9]] * 3, columns=[&#x27;A&#x27;, &#x27;B&#x27;])\ndf.apply(np.sqrt)\ndf[&#x27;A&#x27;] = df[&#x27;A&#x27;].apply(lambda x: x[&#x27;A&#x27;]+1)\ndf[&#x27;C&#x27;] = df.apply(lambda x: x[&#x27;A&#x27;]+x[&#x27;B&#x27;], axis=1)\n```"
    },
    {
     "t": "p",
     "html": "Nesse exemplo, criamos um DataFrame sintético de três linhas, com cada linha tendo os valores 4 e 9. No primeiro apply, queremos a raiz quadrada do DataFrame inteiro, mas apenas para visualização, não salvando na variável. No segundo apply, estamos modificando a coluna A para que seja acrescida de uma unidade. E, por fim, criamos uma nova coluna para ser a soma das colunas A e B."
    },
    {
     "t": "h3",
     "html": "Manipulação de dados com Pandas"
    },
    {
     "t": "p",
     "html": "No vídeo a seguir, abordamos as técnicas de manipulação de dados para análise no Python."
    }
   ]
  },
  {
   "id": "modulo-3-vem",
   "modulo": "Módulo 3 · Manipulação de dados no Python",
   "titulo": "Vem que eu te explico!",
   "blocos": [
    {
     "t": "p",
     "html": "Os vídeos a seguir abordam os assuntos mais relevantes do conteúdo que você acabou de estudar."
    },
    {
     "t": "h3",
     "html": "Manipulação de dados em DataFrames"
    },
    {
     "t": "h3",
     "html": "Groupby e apply"
    }
   ]
  },
  {
   "id": "modulo-3-quiz",
   "modulo": "Módulo 3 · Manipulação de dados no Python",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Qual a função do index de um DataFrame?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Servir de base de somatórios dos dados para checar a consistência por meio de checksum."
      },
      {
       "letra": "B",
       "html": "Apenas ordenar as linhas da tabela por meio de índices e servir como orientação visual."
      },
      {
       "letra": "C",
       "html": "Sua função é meramente estética, não tendo nenhuma outra atribuição."
      },
      {
       "letra": "D",
       "html": "Indexador do DataFrame, facilita o acesso aos registros, otimizando consultas."
      },
      {
       "letra": "E",
       "html": "Indicador de performance do conjunto de dados analisado a partir de índice."
      }
     ],
     "correta": "D",
     "explicacao": "O index é como se fosse a chave primária e índice de um DataFrame, permitindo fazer junções e agregações a partir dele."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "O que acontecerá com a coluna C no comando “df [ &#x27;C&#x27; ].apply (lambda x: x*x)”, uma vez que ela não tem valores nulos e é toda composta por números de ponto flutuante?",
     "alternativas": [
      {
       "letra": "A",
       "html": "O resultado será dividido por ele mesmo."
      },
      {
       "letra": "B",
       "html": "O resultado obtido será a raiz quadrada dos valores."
      },
      {
       "letra": "C",
       "html": "Os valores da coluna serão transformados em strings."
      },
      {
       "letra": "D",
       "html": "Os valores da coluna serão deletados."
      },
      {
       "letra": "E",
       "html": "Os valores da coluna serão elevados à potência de 2."
      }
     ],
     "correta": "E",
     "explicacao": "O método apply funciona como a função map de outras linguagens, passando por cada valor e executando a função mapeada e declarada no apply, que neste caso é a multiplicação de x por ele mesmo, ou seja, potência de 2."
    }
   ]
  },
  {
   "id": "tipos-de-dados",
   "modulo": "Módulo 4 · Visualização de dados no Python",
   "titulo": "Tipos de dados",
   "blocos": [
    {
     "t": "p",
     "html": "No mundo de Big Data, temos dados os mais variados possíveis, que isoladamente podem não significar muito, mas com o devido processamento, podemos extrair informação útil e conhecimento para tomada de decisões. Neste módulo, para fins de visualização de dados, vamos nos ater à seguinte classificação: dados numéricos, dados categóricos e dados temporais."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Dados numéricos",
       "html": "São aqueles cujos valores são em números reais, racionais ou naturais, que expressam quantidades, proporções, valores monetários, métricas. Esses números são tipicamente passíveis de operações e cálculos matemáticos."
      },
      {
       "t": "cartao",
       "titulo": "Dados categóricos",
       "html": "São aqueles normalmente expressos por texto, que representam rótulos, símbolos, nomes, identificadores."
      },
      {
       "t": "cartao",
       "titulo": "Dados temporais",
       "html": "São aqueles que passam a ideia de série, cronologia, fluxo de tempo. Exemplos de dados temporais são aqueles associados a datas, aos dias da semana, índices ordinais, séculos, meses, anos, horas etc."
      }
     ]
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Podemos ter dados categóricos expressos por números, por exemplo, notas de provas significando conceitos (que podem ser substituídos pelo sistema de letras A, B, C, D, F) e ordinais representando categorias de posição ou ordem. Podem ocorrer dados numéricos que, quando estratificados, passam a ser categóricos como idade, temperatura etc."
    }
   ]
  },
  {
   "id": "tipos-de-visualizacoes",
   "modulo": "Módulo 4 · Visualização de dados no Python",
   "titulo": "Tipos de visualizações",
   "blocos": [
    {
     "t": "p",
     "html": "Para cada tipo de dado, temos visualizações mais adequadas ou que ressaltam melhor o significado por trás do conjunto de dados. Para dados numéricos, usualmente queremos que sejam demonstradas suas proporções, distribuições e correlações. Quando queremos descobrir como é o formato de distribuições para entendermos possíveis padrões implícitos em dados numéricos, utilizamos os gráficos de histograma. O código a seguir gera um histograma usando o <em>plotly.express</em>, uma API para criação de gráficos no Python que contém diversos datasets de testes, identificados por data.xxx ()."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\nimport plotly.express as px\ndf = px.data.tips()\nfig = px.histogram(df, x=&#x27;total_bill&#x27;)\nfig.show()\n```"
    },
    {
     "t": "fig",
     "src": "imagens/tema-05/fig-p30_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Histograma da distribuição de dados de comandas de restaurante (data.tips) resultado da execução do código anterior.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Também podemos querer saber a correlação entre dados numéricos e, para isso, podemos utilizar o gráfico de dispersão, scatterplot, como no exemplo a seguir:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\nimport plotly.express as px\ndf = px.data.iris()\nfig = px.scatter(df, x=&#x27;sepal_width&#x27;, y=&#x27;sepal_length&#x27;, color=&#x27;species&#x27;,\nsymbol=&#x27;species&#x27;)\nfig.show()\n```"
    },
    {
     "t": "fig",
     "src": "imagens/tema-05/fig-p30_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Gráfico de dispersão de larguras e comprimentos de sépala de flores (data.iris) resultado da execução do código anterior.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "No gráfico, podemos ver a relação entre as medidas, agregadas pela espécie. Para dados categóricos, queremos mostrar as categorias e suas proporções, ou colorir outros gráficos como fizemos no scatterplot anteriormente. Por exemplo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\nimport plotly.express as px\nlong_df = px.data.medals_long()\nfig = px.bar(long_df, x=&#x27;nation&#x27;, y=&#x27;count&#x27;, color=&#x27;medal&#x27;, title=&#x27;Long-Form Input&#x27;)\nfig.show()\n```"
    },
    {
     "t": "fig",
     "src": "imagens/tema-05/fig-p31_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo de quadro hipotético de medalhas da China, Coreia do Sul e Canadá em um gráfico de barras (data.medals_long) - resultado da execução do código anterior.",
     "destaque": true
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Como podemos ver, o gráfico de barras é muito parecido com o histograma; a diferença é que o gráfico de barras mostra a contagem e proporções de dados categóricos, ou seja, o eixo X será de dados categóricos e o Y representará a contagem (podendo inverter os eixos quando estamos olhando gráficos de barras orientados horizontalmente). Outro exemplo para entendermos proporções das categorias é o gráfico de pizza ou torta (pie)."
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\nimport plotly.express as px\ndf = px.data.tips()\nfig = px.pie(df, values=&#x27;tip&#x27;, names=&#x27;day&#x27;)\nfig.show()\n```"
    },
    {
     "t": "fig",
     "src": "imagens/tema-05/fig-p32_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Gráfico de pizza mostrando a proporção dos valores distintos de dias da semana no conjunto de comandas (data.tips) - resultado da execução do código anterior.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "No gráfico de pizza, podemos tanto ver que o conjunto de dados só tem quatro dias distintos como também suas proporções, mostrando que o restaurante/lanchonete do conjunto de dados de comandas tem maior funcionamento nos fins de semana."
    },
    {
     "t": "p",
     "html": "O gráfico de pizza é adequado quando temos poucas categorias, pois, se ele tiver muitas fatias a exibir, ou seja, muitos valores únicos, passa a ficar ilegível, sendo preferível migrar para o gráfico de barras.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Finalmente, vamos falar dos dados temporais, aqueles que passam ideia de cronologia. Uma solução natural é representarmos tais dados a partir do gráfico de linhas. Por exemplo:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\nimport plotly.express as px\ndf = px.data.gapminder().query(&#x27;continent==&#x27;Oceania&#x27;&#x27;)\nfig = px.line(df, x=&#x27;year&#x27;, y=&#x27;lifeExp&#x27;, color=&#x27;country&#x27;)\nfig.show()\n```"
    },
    {
     "t": "fig",
     "src": "imagens/tema-05/fig-p33_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Expectativa de vida ao longo dos anos para Austrália e Nova Zelândia (data.gapminder) - resultado da execução do código anterior.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Aqui podemos perceber bem a ideia de cronologia, com o eixo X apresentando o dado temporal (anos, meses, datas completas, horas ou mesmo o index do DataFrame). Assim, será possível entender a evolução da coluna analisada. Como podemos ver, foi feita uma coloração diferente por país, um dado categórico, isto é, uma agregação/agrupamento."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Temos que tomar cuidado para os valores únicos dessas agregações não prejudicarem a visualização."
    }
   ]
  },
  {
   "id": "biblioteca-plotly",
   "modulo": "Módulo 4 · Visualização de dados no Python",
   "titulo": "Biblioteca Plotly",
   "blocos": [
    {
     "t": "p",
     "html": "Para elaborarmos todas essas visualizações escolhemos trabalhar com o Plotly, uma biblioteca de visualização do Python muito adequada ao ambiente do Jupyter Notebook, uma vez que suas visualizações são interativas, podendo passar com o mouse por cima dos gráficos e enxergar dados com mais detalhes, bem como operações de zoom, pane, export etc. Sua instalação é bem simples, basta utilizarmos o comando pip:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\npip install plotly\n```"
    },
    {
     "t": "p",
     "html": "E para usarmos os métodos nos nossos códigos, precisamos importar a biblioteca:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\nImport plotly.express as px\n```"
    },
    {
     "t": "p",
     "html": "Depois escolhemos uma visualização que mais se adeque aos dados a serem observados, sendo que o catálogo de visualizações da biblioteca é bem vasto e disponível em sua documentação. Por exemplo, caso você queira algo diferente, use um bubble chart:"
    },
    {
     "t": "codigo",
     "linguagem": "python",
     "html": "```\nimport plotly.express as px\ndf = px.data.gapminder()\nfig = px.scatter(df.query(&#x27;year==2007&#x27;), x=&#x27;gdpPercap&#x27;, y=&#x27;lifeExp&#x27;,\nsize=&#x27;pop&#x27;, color=&#x27;continent&#x27;,\nhover_name=&#x27;country&#x27;, log_x=True, size_max=60)\nfig.show()\n```"
    },
    {
     "t": "fig",
     "src": "imagens/tema-05/fig-p34_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Gráfico de bolhas da expectativa de vida pela renda per capita agregado por país, em que o tamanho da bolha é dado pela população do país - resultado da execução do código anterior.",
     "destaque": true
    },
    {
     "t": "h3",
     "html": "Visualização de dados no Python"
    },
    {
     "t": "p",
     "html": "No vídeo a seguir, abordamos as técnicas de visualização de dados para análise no Python."
    }
   ]
  },
  {
   "id": "modulo-4-vem",
   "modulo": "Módulo 4 · Visualização de dados no Python",
   "titulo": "Vem que eu te explico!",
   "blocos": [
    {
     "t": "p",
     "html": "Os vídeos a seguir abordam os assuntos mais relevantes do conteúdo que você acabou de estudar."
    },
    {
     "t": "h3",
     "html": "Tipos de visualizações"
    },
    {
     "t": "h3",
     "html": "Biblioteca Plotly"
    }
   ]
  },
  {
   "id": "modulo-4-quiz",
   "modulo": "Módulo 4 · Visualização de dados no Python",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Para que serve o Plotly?",
     "alternativas": [
      {
       "letra": "A",
       "html": "É uma biblioteca para gestão de arquivos do Python."
      },
      {
       "letra": "B",
       "html": "É uma biblioteca para criação de modelos de aprendizado de máquina do Python."
      },
      {
       "letra": "C",
       "html": "É uma biblioteca para manipulação de dados do Python em DataFrames."
      },
      {
       "letra": "D",
       "html": "É uma biblioteca para gerar visualização de dados interativa do Python."
      },
      {
       "letra": "E",
       "html": "É uma biblioteca para o split de dados do Python."
      }
     ],
     "correta": "D",
     "explicacao": "O Plotly é a biblioteca do Python alternativa ao matplotlib e seaborn, capaz de gerar visualizações de dados de forma interativa e muito adequada para jupyter notebooks, que têm esse caráter mais exploratório. As demais alternativas se referem a outras bibliotecas do Python."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Quais são as categorias de dados que pensamos na hora de fazer visualizações na análise de dados?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Irracionais, complexos e temporais."
      },
      {
       "letra": "B",
       "html": "Numéricos, rotulados e cronológicos."
      },
      {
       "letra": "C",
       "html": "Numéricos, categóricos e quânticos."
      },
      {
       "letra": "D",
       "html": "Numéricos, categóricos e temporais."
      },
      {
       "letra": "E",
       "html": "Imaginários, categóricos e temporais."
      }
     ],
     "correta": "D",
     "explicacao": "A classificação tradicional dos dados na hora da elaboração de visualizações é: dados numéricos, que nos levam a histogramas e scatterplots; dados categóricos, que nos levam ao gráfico de pizza ou de barras; e dados temporais, que nos levam aos gráficos de linha."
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
     "html": "Como vimos, a linguagem Python pode ser uma ferramenta fundamental para a análise de dados. Esta, por sua vez, é essencial para iniciarmos bem qualquer projeto de um sistema de informação na área de aprendizado de máquina e ciência de dados. Neste conteúdo, entendemos como funciona a linguagem Python, algumas de suas peculiaridades, sua sintaxe e seus constructos. Vimos que podemos utilizar bibliotecas poderosas de análise e manipulação de dados como Pandas. Fomos capazes de compreender o conceito de dado de painel, bem como entendermos os DataFrames do Pandas. Compreendemos e aplicamos os métodos de manipulação de dados disponíveis nos DataFrames como projeção, deleção e junção. Aprendemos como é feita a coleta e o pré-processamento de dados, culminando na visualização, que é a concretização do processo de análise ou um recomeço, dependendo dos achados."
    },
    {
     "t": "callout",
     "titulo": "Podcast",
     "html": "Ouça no podcast a entrevista sobre análise de dados no Python."
    },
    {
     "t": "callout",
     "titulo": "Explore +",
     "html": "Para dar sequência ao seu estudo, teste mais formas de gerenciar o Python e suas versões com o Pyenv. Estude o pipenv, pois é uma excelente maneira de gerenciar projetos Python, muito usado no mercado. No Pandas, tente explorar outros métodos, uma vez que a biblioteca é muito vasta, permitindo integrações diretas até mesmo com bancos de dados. Além do Plotly, temos o matplotlib e o seaborn, sendo recomendada a pesquisa dessas bibliotecas de visualização de dados."
    },
    {
     "t": "h3",
     "html": "Referências"
    },
    {
     "t": "p",
     "html": "AMARAL, F. <em>Aprenda mineração de dados:</em> teoria e prática. Rio de Janeiro: Alta Books, 2016."
    },
    {
     "t": "p",
     "html": "<em>KDD, SEMMA and CRISP-DM</em> AZEVEDO, A. I. R. L.; SANTOS, M. F.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "DA SILVA, F. C. D.; GARCIA, A. C. B. <em>:</em> a parallel overview. IADS -DM, 2008."
    },
    {
     "t": "p",
     "html": "<em>Judice Verum, a Methodology for Automatically Classify Fake, Sarcastic</em> <em>and True Portuguese News.</em> Dissertação (Mestrado em Informática) – Universidade Federal do Estado do Rio de Janeiro, Rio de Janeiro, 2019. KABIR, S. M. S. <em>Methods Of Data Collection.</em> In: <em>______. Basic Guidelines for Research:</em> An Introductory Approach for All Disciplines. 1. ed. Bangladesh: Book Zone Publication, 2016, p. 201 -275.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "WIRTH, R.; HIPP, J. <em>CRISP-DM</em> <em>:</em> <em>Towards a standard process model for data mining.</em> In: Proceedings of the 4th international conference on the practical applications of knowledge discovery and data mining. London, UK: Springer-Verlag, 2000."
    }
   ]
  }
 ],
 "capa": "imagens/tema-05/fig-p3_1.jpg"
};
