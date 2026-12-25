window.TEMAS = window.TEMAS || {};
window.TEMAS["algoritmos-tema-01"] = {
 "disciplina": "Algoritmos e Complexidade",
 "tema": "Tema 1 - Análise de algoritmo",
 "subtitulo": "Conceitos de análise de algoritmos, os tipos de estruturas de dados homogêneas, heterogêneas e ponteiros, análise da complexidade dos algoritmos, notação O, como avaliar a complexidade dos algoritmos.",
 "autor": "Prof. Marcelo Nascimento Costa",
 "online": "",
 "capa": "imagens/algoritmos-tema-01/capa.jpg",
 "secoes": [
  {
   "id": "itens-iniciais",
   "modulo": "Itens iniciais",
   "titulo": "Introdução",
   "blocos": [
    {
     "t": "callout",
     "titulo": "Sobre este material",
     "html": "Material gerado dos PDFs da pasta falta construir/04. Anomalia da fonte: os arquivos \"Tema 1_Fundamentos de Métricas e Medidas\" e \"Tema 2_Analise dos Pontos de Função\" são da disciplina Medidas de Esforço de Desenvolvimento de Software (conteúdo conferido) e foram excluídos; o Tema 1 real é \"Anala Algort Tema 1\" (Análise de algoritmo) e não há Tema 2 de Algoritmos na pasta, então a numeração 1, 3, 4, 5, 6, 7 foi preservada sem inventar conteúdo. Vídeo da disciplina na pasta: \"Algoritmos e Complexidade.mp4\" (568 MB), não incorporado ao site local; assistir pelo arquivo original."
    },
    {
     "t": "h3",
     "html": "Propósito"
    },
    {
     "t": "p",
     "html": "Apresentar os conceitos básicos para o entendimento da construção de algoritmos, empregando os tipos de estrutura de dados básicos. Compreender a importância da análise de algoritmos, permitindo a construção de programas com desempenho adequado à necessidade dos usuários. Empregar a notação O e utilizar exemplos práticos para entender a análise de algoritmo."
    },
    {
     "t": "h3",
     "html": "Preparação"
    },
    {
     "t": "p",
     "html": "Antes de iniciar o conteúdo deste tema, tenha em mãos um livro de Matemática do ensino médio que apresente os conceitos de funções matemáticas, como função lineares, funções quadráticas, exponenciais e logarítmicas."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "p",
     "html": "Definir os conceitos básicos para construção de algoritmos."
    },
    {
     "t": "p",
     "html": "Definir as estruturas de dados manipuladas pelos algoritmos."
    },
    {
     "t": "p",
     "html": "Definir a notação O e suas aplicações práticas."
    },
    {
     "t": "p",
     "html": "Empregar a análise da complexidade dos algoritmos."
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "Algoritmos são a estrutura básica para a criação de soluções para problemas computacionais. A modularização de algoritmos é a principal forma para diminuir a complexidade desses problemas."
    },
    {
     "t": "p",
     "html": "Os módulos ou subprogramas passam a tratar partes menores da complexidade do problema, facilitando a compreensão e futuras manutenções que serão necessárias durante o ciclo de vida de um software. A modularização também diminui o retrabalho, pois permite que trechos de códigos sejam reutilizados em outros locais no mesmo sistema."
    },
    {
     "t": "p",
     "html": "Após a definição de um algoritmo, é necessário passar por uma otimização. Por mais que, atualmente, os computadores possuam uma capacidade computacional bastante poderosa, principalmente comparando com os recursos computacionais de décadas atrás, a otimização permite que o sistema possa ter um desempenho muito mais adequado, oferecendo ao usuário uma melhor experiência de uso."
    },
    {
     "t": "p",
     "html": "A complexidade dos problemas cresceu tão rápido quanto a capacidade computacional, portanto é fundamental a capacidade de analisar diversos algoritmos para um problema complexo para se chegar ao algoritmo mais otimizado para o problema. Um algoritmo otimizado deverá executar em um menor espaço de tempo possível ocupando o menor espaço possível de memória."
    },
    {
     "t": "p",
     "html": "Apresentaremos a construção de algoritmos com suas respectivas estruturas de dados utilizadas, os conceitos de análise de algoritmos, explicando como analisar o pior caso de um algoritmo e se chegar a uma ordenação dos algoritmos para a solução de um determinado problema."
    }
   ]
  },
  {
   "id": "introducao",
   "modulo": "Módulo 1 · Conceitos básicos",
   "titulo": "Introdução",
   "blocos": [
    {
     "t": "p",
     "html": "Segundo Forbellone e Eberspacher (2005), um problema matemático é tão mais complexo quanto maior for a quantidade de variáveis a serem tratadas, enquanto um problema algorítmico é tão mais complexo quanto maior for a quantidade de situações diferentes que precisam ser tratadas."
    },
    {
     "t": "h3",
     "html": "Saiba mais"
    },
    {
     "t": "p",
     "html": "Um algoritmo é base de tudo que é programado para um computador e pode ser definido como uma sequência finita de etapas, perfeitamente definidas, que é utilizada para solucionar um problema."
    },
    {
     "t": "p",
     "html": "Cada algoritmo tem uma complexidade que está intimamente associada à complexidade do problema a ser resolvida. Quanto maior for a variedade de situações a serem tratadas, maior será a complexidade."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-01/fig-p3_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "A complexidade pode ser reduzida,<br>reduzindo-se a variedade. E a variedade<br>pode ser reduzida, dividindo problemas<br>maiores em problemas menores. Os<br>problemas menores são tratados através<br>do emprego de sub-rotinas, que terão<br>complexidade menor e poderão ser<br>implementadas de uma forma mais fácil."
    },
    {
     "t": "p",
     "html": "Uma técnica que será<br>estudada para a<br>decomposição de problemas<br>é conhecida como top-down,<br>a qual será estudada mais<br>adiante, e que irá definir as<br>sub-rotinas que devem ser<br>criadas para a resolução dos<br>problemas."
    }
   ]
  },
  {
   "id": "sub-rotinas",
   "modulo": "Módulo 1 · Conceitos básicos",
   "titulo": "Sub-rotinas",
   "blocos": [
    {
     "t": "p",
     "html": "Sub-rotinas, também chamadas de subprogramas, são blocos de instruções que realizam tarefas específicas. É um trecho de programa com atribuições específicas, simplificando o entendimento do programa principal, proporcionando ao programa menores chances de erro e de complexidade. Elas são utilizadas para diminuir a complexidade de problemas complexos."
    },
    {
     "t": "p",
     "html": "Os programas, de acordo com Ascêncio (2012), tendem a ficar menores e mais organizados, uma vez que o problema pode ser subdivido em pequenas tarefas. Em resumo, são pequenos programas para resolver um problema bem específico. Uma sub-rotina não deve ser escrita para resolver muitos problemas, senão ela acabará perdendo o seu propósito."
    },
    {
     "t": "p",
     "html": "Uma sub-rotina possui os seguintes objetivos:"
    },
    {
     "t": "p",
     "html": "Dividir e estruturar um algoritmo em partes logicamente coerentes."
    },
    {
     "t": "p",
     "html": "Facilidade em testar os trechos em separado."
    },
    {
     "t": "p",
     "html": "Aumentar a legibilidade de um programa."
    },
    {
     "t": "p",
     "html": "Evitar que uma certa sequência de comandos necessária em vários locais de um programa tenha que ser escrita repetidamente nestes locais, diminuindo também, o código fonte."
    },
    {
     "t": "p",
     "html": "O programador poderá criar sua própria biblioteca de funções, tornando sua programação mais eficiente, uma vez que poderá fazer uso de funções por ele escritas em vários outros programas com a vantagem de já terem sido testadas."
    },
    {
     "t": "p",
     "html": "Uma sub-rotina possui as seguintes vantagens:"
    },
    {
     "t": "p",
     "html": "Clareza e legibilidade no algoritmo."
    },
    {
     "t": "p",
     "html": "Construção independente."
    },
    {
     "t": "p",
     "html": "Testes individualizados."
    },
    {
     "t": "p",
     "html": "Simplificação da manutenção."
    },
    {
     "t": "p",
     "html": "Reaproveitamento de algoritmos."
    }
   ]
  },
  {
   "id": "decomposicao-de-problemas",
   "modulo": "Módulo 1 · Conceitos básicos",
   "titulo": "Decomposição de problemas",
   "blocos": [
    {
     "t": "p",
     "html": "Um método adequado para realizar a decomposição de problemas é trabalhar com o conceito de programação estruturada, pois a maior parte das linguagens de programação utilizadas atualmente também são adequadas a este tipo de paradigma, o que facilita a aplicação deste processo de trabalho. O método mais adequado para aplicar a técnica de decomposição de problemas é o top-down, segundo Manzano e Oliveira (2016)."
    },
    {
     "t": "p",
     "html": "Este método permite que o programa tenha uma estrutura semelhante a um organograma."
    },
    {
     "t": "p",
     "html": "A imagem mostra um exemplo da estrutura top-down."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-01/fig-p4_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "A utilização do método top-down permite que seja realizada uma divisão de problemas em refinamentos sucessivos, da seguinte forma:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-01/fig-p5_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Cada divisão obtida com a técnica de refinamentos sucessivos pode ser convertida uma parte do algoritmo. Essas partes são conhecidas como módulos ou sub-algoritmos."
    }
   ]
  },
  {
   "id": "declaracao",
   "modulo": "Módulo 1 · Conceitos básicos",
   "titulo": "Declaração",
   "blocos": [
    {
     "t": "p",
     "html": "Uma sub-rotina é um bloco contendo início e fim, sendo identificada por um nome, pelo qual será referenciada em qualquer parte e em qualquer momento do programa."
    },
    {
     "t": "h3",
     "html": "Sub-rotina"
    },
    {
     "t": "p",
     "html": "A sub-rotina serve para executar tarefas menores, como ler, calcular, determinar o maior/menor valor entre uma lista de valores, ordenar, converter para maiúsculas, entre outras."
    },
    {
     "t": "p",
     "html": "Como uma sub-rotina é um programa, ela poderá efetuar diversas operações computacionais, como entrada, processamento e saída, da mesma forma que são executadas em um programa."
    },
    {
     "t": "p",
     "html": "A sintaxe genérica de uma sub-rotina é a seguinte:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "sub-rotina &lt; nome_da_sub-rotina &gt; [(tipo dos parâmetros : &lt; sequência de declarações de\nparâmetros &gt;)] : &lt; tipo de retorno &gt;\nvar\n  &lt; declaração de variáveis locais &gt;;\nInício\n    comandos que formam o corpo da sub-rotina\n  retorne(&lt; valor &gt;) ; /* ou retorne; ou nada */\nFim sub-rotina"
    },
    {
     "t": "p",
     "html": "Onde:"
    },
    {
     "t": "p",
     "html": "Tipo de retorno: Tipo de dado que a sub-rotina dará retorno."
    },
    {
     "t": "p",
     "html": "Nome da sub-rotina: Segue as mesmas regras de declaração de variáveis da linguagem utilizada."
    },
    {
     "t": "p",
     "html": "Parâmetros: Nomes das variáveis, seguem as mesmas regras de declaração de variáveis da linguagem utilizada."
    },
    {
     "t": "p",
     "html": "Sequência de declarações de parâmetros: Declarações de variáveis da sub-rotina (tipo e nome)."
    },
    {
     "t": "p",
     "html": "Início: Início da sub-rotina."
    },
    {
     "t": "p",
     "html": "Variáveis locais: Declarações de variáveis que serão utilizadas dentro da sub-rotina (tipo e nome)."
    },
    {
     "t": "p",
     "html": "Corpo da sub-rotina: Sequência de comandos."
    },
    {
     "t": "p",
     "html": "Retorne ( .. ): O que será retornado ou não para o algoritmo."
    },
    {
     "t": "p",
     "html": "Fim sub-rotina: Fim da sub-rotina."
    },
    {
     "t": "p",
     "html": "A declaração da sub-rotina deve estar entre o final da declaração de variáveis e a linha de início do programa principal."
    },
    {
     "t": "p",
     "html": "Segue, abaixo, um exemplo de um algoritmo para somar dois números inteiros."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "Algoritmo somaInteiros;\nvar\n    n, m: inteiro;\n//declaração de sub-rotina\nsub-rotina soma(inteiro: a,b): inteiro\nvar\n    resultado: inteiro;\ninício\n   resultado &lt;- a + b;\n   retorne resultado;\nfim sub-rotina\ninício\n   n &lt;- 8;\n   m &lt;- 4;\n   escreva(soma(n, m)); //chamada da sub-rotina (soma)\nfim Algoritmo."
    }
   ]
  },
  {
   "id": "chamada-de-sub-rotina",
   "modulo": "Módulo 1 · Conceitos básicos",
   "titulo": "Chamada de sub-rotina",
   "blocos": [
    {
     "t": "p",
     "html": "Uma sub-rotina pode ser acionada de qualquer ponto do algoritmo principal ou de outra sub-rotina. O acionamento de uma sub-rotina é conhecido por chamada ou ativação."
    },
    {
     "t": "p",
     "html": "Quando ocorre uma chamada, o fluxo de controle é desviado para a sub-rotina, quando ela é ativada no algoritmo principal. Ao terminar a execução dos comandos da sub-rotina, o fluxo de controle retorna ao comando seguinte àquele onde ela foi ativada, exatamente conforme o seguinte algoritmo:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "algoritmo()\n{...\n...\n&lt; chamada da sub-rotina &gt;\n...\n...\n}\nsub-rotina(...)\n{ ...\nretorne(...);\n}"
    },
    {
     "t": "p",
     "html": "Pode ocorrer que um algoritmo tenha mais de uma sub-rotina. Desta forma, teremos várias chamadas a partir do programa principal a cada uma das sub-rotinas."
    },
    {
     "t": "p",
     "html": "O exemplo abaixo mostra um algoritmo com duas sub-rotinas sendo chamadas, veja que o fluxo de execução passa para a sub-rotina chamada (primeira sub-rotina). Ao final da execução da primeira sub-rotina, o controle retorna para o programa principal."
    },
    {
     "t": "p",
     "html": "O mesmo procedimento ocorre com a chamada para a segunda sub-rotina, ao final da execução o controle retorna para o programa principal que segue o seu fluxo normal de execução, conforme a imagem:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-01/fig-p8_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    }
   ]
  },
  {
   "id": "parametrizacao-de-sub-rotinas",
   "modulo": "Módulo 1 · Conceitos básicos",
   "titulo": "Parametrização de sub-rotinas",
   "blocos": [
    {
     "t": "p",
     "html": "É possível tornar uma sub-rotina mais genérica e, portanto, mais reutilizável. Isso pode ser feito através da utilização de parâmetros. Parâmetros são os valores que uma sub-rotina pode receber antes de iniciar a sua execução."
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "A ativação do módulo precisa indicar os argumentos (valores constantes ou variáveis que serão passados para a sub-rotina). E a passagem dos valores ocorre a partir da correspondência (ordem) argumento X parâmetro."
    },
    {
     "t": "p",
     "html": "Podemos ter, por exemplo, uma sub-rotina para exibir a tabuada de oito. Essa sub-rotina poderia ser mais genérica caso fosse possível exibir a tabuada de qualquer número utilizando um parâmetro. Desta forma, a sub-rotina poderia ser executada para calcular a tabuada de qualquer valor passado como parâmetro."
    },
    {
     "t": "p",
     "html": "O exemplo abaixo utiliza o conceito de parâmetros para trocar o valor de dois números recebidos como parâmetros."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1 Algoritmo trocaValores;\n2 var\n3    a, b : inteiro;\n4 //declaração de sub-rotina\n5 sub-rotina troca(inteiro : x, y)\n6 var\n7    auxiliar: inteiro;\n8 início\n9    auxiliar &lt;- x;\n10   x &lt;- y;\n11   y &lt;- auxiliar;\n12   escreva(´valor de a: ´, x, ´valor de b:´, y);\n13 fim sub-rotina\n14 inicio\n15   a &lt;- 10;\n16   b &lt;- 5;\n17   troca (a, b); //chamada da sub-rotina\n18 fim Algoritmo."
    },
    {
     "t": "p",
     "html": "No algoritmo acima, a definição da sub-rotina é feita das linhas 05 a 13 e a chamada de função é realizada na linha 17."
    },
    {
     "t": "p",
     "html": "Os valores das variáveis a e b são passados na sequência para as variáveis x e y na sub-rotina troca (inteiro : x, y), ou seja, o valor da variável a é passado por valor para a variável x, enquanto que o valor da variável b também é passado por valor para a variável y."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-01/fig-p9_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Na passagem de parâmetros por valor, o valor da variável na chamada é copiado para a variável da função. As alterações realizadas dentro da função não são refletidas na variável original."
    },
    {
     "t": "p",
     "html": "Portanto, a substituição de valores na sub-rotina troca (inteiro: x, y) ocorrerá apenas dentro da sub-rotina, não alterando os valores das variáveis a e b."
    },
    {
     "t": "p",
     "html": "Outra forma de passar valores por parâmetros é a passagem por referência, onde os endereços de memória das variáveis são acessados diretamente e alterações nos valores são refletidas nas variáveis originais."
    },
    {
     "t": "p",
     "html": "Se a passagem de parâmetros da sub-rotina troca (inteiro: x, y) fosse por referência, os valores das variáveis teriam sido comutados entre si."
    },
    {
     "t": "p",
     "html": "Existem sub-rotinas que podem receber parâmetros e retornar um valor para o programa principal ou ainda sub-rotinas que recebem parâmetros e não retornam nenhum valor para o programa principal."
    },
    {
     "t": "p",
     "html": "As primeiras são chamadas de funções enquanto as últimas, além de receberem a denominação de funções, são também chamadas de procedimentos em algumas linguagens de programação."
    },
    {
     "t": "p",
     "html": "Seguem dois exemplos de sub-rotinas, uma função com retorno e um procedimento. Os dois exemplos utilizam uma estrutura de repetição para somar os valores de 1 a 10, mostrando no final o valor da soma."
    },
    {
     "t": "p",
     "html": "Vamos ver o primeiro exemplo com retorno."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "Algoritmo somaValoresComRetorno;\nvar\n   resultado : inteiro;\n// declaração de sub-rotina\n// utilizei o nome procedimento, poderia ser utilizado sub-rotina\nprocedimento somaValores( )\nvar\n   soma : inteiro;\ninicio\n   soma &lt;- 0;\n   para i de 1 até 10 faça\n     soma &lt;- soma + i;\n   fim-para\n   retorne soma;\nfim procedimento;\ninicio\n   resultado &lt;- somaValores( );\n   escreva(“ A soma dos valores é “, soma);\nfim Algoritmo."
    },
    {
     "t": "p",
     "html": "Agora, vamos ver o segundo exemplo sem retorno."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "Algoritmo somaValoresSemRetorno;\n// declaração de sub-rotina\n// utilizei o nome função, também poderia ser utilizado sub-rotina\nfunção somaValores( )\nvar\n    soma : inteiro;\ninicio\n    soma &lt;- 0;\n    para i de 1 até 10 faça\n       soma &lt;- soma + i;\n    fim-para\n    escreva(“ A soma dos valores é “, soma);\nfim procedimento;\ninicio\nsomaValores( );\nfim Algoritmo."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e conheça mais sobre como aplicar sub-rotinas em um algoritmo."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado",
   "modulo": "Módulo 1 · Conceitos básicos",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Funções são usadas para criar pequenos pedaços de códigos separados do programa principal. Elas são importantes porque elas retornam valores, ajudam a fragmentar o código em partes menores - mais fáceis de lidar - e ainda por cima podem ser utilizadas mais de uma vez no mesmo programa, poupando preciosos minutos de programação e inúmeras linhas de código. Na definição de uma função, precisamos escrever suas partes, sendo algumas obrigatórias e outras, facultativas. Das opções apresentadas abaixo, marque a que apresenta apenas partes obrigatórias de forma que a função execute alguma tarefa, sem levar em consideração os símbolos (chaves, parênteses, parâmetros, dentre outros).<br><code style=\"white-space:pre-wrap\">sub-rotina &lt; nome_da_sub-rotina &gt; [( tipo dos parâmetros : &lt; sequência de declarações de\nparâmetros &gt; )] : &lt; tipo de retorno &gt;\nvar\n   &lt; declaração de variáveis locais &gt;;\ninício\n     comandos que formam o corpo da sub-rotina\n retorne(&lt; valor &gt;) ; /* ou retorne; ou nada */\nFim sub-rotina</code>",
     "alternativas": [
      {
       "letra": "A",
       "html": "Tipo de retorno, nome e corpo da função"
      },
      {
       "letra": "B",
       "html": "Tipo de retorno, parâmetro e corpo da função"
      },
      {
       "letra": "C",
       "html": "Tipo de retorno, nome e parâmetros"
      },
      {
       "letra": "D",
       "html": "Tipo de retorno, nome, parâmetros e corpo da função"
      }
     ],
     "correta": "A",
     "explicacao": "Os parâmetros em funções não são obrigatórios. Em uma função são obrigatórios: o tipo de retorno, nome e corpo da função."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "A modularização de algoritmos é importante para organizar melhor o código, facilitar a manutenção, entre outras coisas. Sobre funções e procedimentos, assinale a alternativa correta sobre a modularização:",
     "alternativas": [
      {
       "letra": "A",
       "html": "O procedimento sempre retorna um valor ao programa."
      },
      {
       "letra": "B",
       "html": "A função retorna um valor ao programa."
      },
      {
       "letra": "C",
       "html": "As variáveis definidas no escopo de cada função são acessíveis em todo o programa."
      },
      {
       "letra": "D",
       "html": "As variáveis locais são declaradas no escopo do programa inteiro."
      }
     ],
     "correta": "B",
     "explicacao": "As funções sempre retornam um valor ao programa principal. Os procedimentos não retornam um valor ao programa principal."
    }
   ]
  },
  {
   "id": "introducao-2",
   "modulo": "Módulo 2 · Estruturas de dados manipuladas pelos algoritmos",
   "titulo": "Introdução",
   "blocos": [
    {
     "t": "p",
     "html": "Os tipos primitivos (inteiro, real, caractere e lógico) não são suficientes para representar todos os tipos de informação, particularmente quando temos mais de uma informação relacionada, por exemplo, uma lista dos nomes dos alunos de uma sala, endereço de alguém, dentre outros. Os tipos primitivos serão utilizados para construir outras estruturas de dados mais complexas, como vetores, matrizes e registros."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-01/fig-p13_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "A partir de agora, apresentaremos uma técnica de programação que permitirá trabalhar com o agrupamento de várias informações dentro de uma mesma variável. Vale salientar que este agrupamento ocorrerá obedecendo sempre ao mesmo tipo de dado, a menos que se trabalhe com uma estrutura de dados do tipo registro."
    }
   ]
  },
  {
   "id": "arranjo-unidimensional-homogeneo",
   "modulo": "Módulo 2 · Estruturas de dados manipuladas pelos algoritmos",
   "titulo": "Arranjo unidimensional homogêneo",
   "blocos": [
    {
     "t": "p",
     "html": "O tipo de dado homogêneo recebe diversos outros nomes, tais como: variáveis indexadas, variáveis compostas, variáveis subscritas, arranjos, vetores, tabelas em memória ou arrays."
    },
    {
     "t": "h3",
     "html": "Vetores"
    },
    {
     "t": "p",
     "html": "O tipo de dado homogêneo recebe diversos outros nomes, tais como: variáveis indexadas, variáveis compostas, variáveis subscritas, arranjos, vetores, tabelas em memória ou arrays."
    },
    {
     "t": "p",
     "html": "Um vetor é uma variável homogênea que repete um tipo de dado um número específico de vezes. Ou seja, é um arranjo de elementos armazenados na memória principal, um após o outro, todos com o mesmo nome. A ideia é a mesma de uma matriz linha da matemática, isto é, várias colunas e uma linha. Este tipo de estrutura, em particular, é também denominado como arranjo unidimensional."
    },
    {
     "t": "p",
     "html": "Um exemplo de vetor de valores inteiros está representado abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-01/fig-p13_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Esse é um vetor de 10 elementos, isto é, tem 10 variáveis, todas com o mesmo nome e diferentes por sua posição dentro do arranjo que é indicada por um índice."
    },
    {
     "t": "p",
     "html": "Quando se tem somente uma linha, podemos omiti-la e colocar somente a coluna. Em algoritmos, expressamos da seguinte forma:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-01/fig-p14_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Declaração"
    },
    {
     "t": "p",
     "html": "A declaração de um vetor caracteriza-se por ser definida uma única variável dimensionada com um determinado tamanho. A dimensão de um vetor é constituída por constantes inteiras e positivas. Os nomes dados aos vetores seguem as mesmas regras de nomes utilizados em variáveis simples."
    },
    {
     "t": "h3",
     "html": "tipo [tamanho] ;"
    },
    {
     "t": "p",
     "html": "Uma variável simples somente pode conter um valor por vez. No caso dos vetores, estes poderão armazenar mais de um valor por vez, pois são dimensionados exatamente para este fim."
    },
    {
     "t": "p",
     "html": "Lembrando que a manipulação dos elementos de um vetor ocorrerá de forma individualizada, pois não é possível efetuar a manipulação de todos os elementos do conjunto ao mesmo tempo."
    },
    {
     "t": "p",
     "html": "Tanto a entrada como a saída de dados manipuladas em um vetor são processadas passo a passo, um elemento por vez. Estes processos são executados com o auxílio de estruturas de repetição, um looping."
    },
    {
     "t": "p",
     "html": "Com o objetivo de apresentar o benefício do emprego de vetores, vamos imaginar que é necessário criar um algoritmo para calcular a média geral de uma turma de dez alunos. Na implementação abaixo, vamos utilizar um algoritmo sem empregar um vetor."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "Algoritmo media_1;\nvar\n   n1, n2, n3, n4, n5, n6, n7, n8, n9, n10, media: real;\nInício\n   escreva(“Entre com a nota do 1º aluno: “);\n   ler(n1);\n   escreva(“Entre com a nota do 2º aluno: “);\n   ler(n2);\n   escreva(“Entre com a nota do 3º aluno: “);\n   ler(n3);\n   escreva(“Entre com a nota do 4º aluno: “);\n   ler(n4);\n   escreva(“Entre com a nota do 5º aluno: “);\n   ler(n5);\n   escreva(“Entre com a nota do 6º aluno: “);\n   ler(n6);\n   escreva(“Entre com a nota do 7º aluno: “);\n   ler(n7);\n   escreva(“Entre com a nota do 8º aluno: “);\n   ler(n8);\n   escreva(“Entre com a nota do 9º aluno: “);\n   ler(n9);\n   escreva(“Entre com a nota do 10º aluno: “);\n   ler(n10);\nmedia ← (n1 + n2 + n3 + n4 + n5 + n6 + n7 + n8 + n9 + n10)/10;\n   escreva(“A média da turma é: ”, media);\nFim."
    },
    {
     "t": "p",
     "html": "Percebe-se que, neste algoritmo, para calcular a média da turma, foi preciso declarar dez variáveis contendo a média de cada aluno."
    },
    {
     "t": "p",
     "html": "Com tanta variável, fica difícil a manipulação delas. E se no caso, a média fosse de uma turma de 100 alunos? Vamos reescrever esse algoritmo usando a estrutura de um vetor."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "Algoritmo media_2;\nvar\n   notas[10], soma, media : real;\n   i: inteiro;\nInício\n   soma ← 0;\n   Para i ← 0 até 9 faça\n     início\n       escreva(“Digite a”’, i+1 , “ª. nota:”);\n       leia(notas[I]);\n       soma ← soma + notas[i];\n     fim;\n     media ← soma / 10;\n     escreva(“A média dos alunos é :”, media);\nFim."
    },
    {
     "t": "p",
     "html": "Observe que agora foi utilizada uma única variável com 10 valores diferentes armazenados e identificados com a ajuda de um índice, tornando o programa menor e mais fácil o seu entendimento."
    }
   ]
  },
  {
   "id": "registros",
   "modulo": "Módulo 2 · Estruturas de dados manipuladas pelos algoritmos",
   "titulo": "Registros",
   "blocos": [
    {
     "t": "p",
     "html": "A utilização da estrutura de dados registro consiste em trabalhar vários dados de tipos diferentes (campos), em uma mesma estrutura. Por esta razão, este tipo de dado é considerado heterogêneo. Essa múltipla alocação de variáveis é chamada de dados compostos heterogêneos, estruturas ou registros, na qual os elementos de um registro são alocados em posições de memória adjacentes."
    },
    {
     "t": "p",
     "html": "Para poder informar o nome de um aluno e de suas quatro notas, isto nos obrigaria a utilizar dois vetores: um para armazenar os nomes dos alunos e o outro para conter as notas (os valores armazenados em ambos são de tipos diferentes)."
    },
    {
     "t": "p",
     "html": "A utilização dos registros vem facilitar essa representação, conforme a imagem:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-01/fig-p16_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Estrutura de um registro."
    },
    {
     "t": "p",
     "html": "Essa estrutura do tipo registro é formada pelos campos: nome, 1ª nota, 2ª nota, 3ª nota, 4ª nota, e poderia ser chamado de Aluno. Para selecionar e guardar os dados de um determinado aluno (na memória), seriam necessárias tantas variáveis quantos campos existam no formulário de cadastro. E o tempo para manipular tais dados será muito maior se não se dispuser de uma forma simplificada de serem acessados e manipulados."
    },
    {
     "t": "h3",
     "html": "Definição"
    },
    {
     "t": "p",
     "html": "Os registros são conjuntos de informações relacionadas entre si, que podem ser referenciadas como uma unidade (o registro) e, normalmente, são conjuntos de informações (campos) de tipos diferentes."
    },
    {
     "t": "p",
     "html": "Assim sendo, um registro é uma estrutura de dados composta e heterogênea, ou seja, formada por um conjunto de variáveis (campos) que podem assumir tipos diferentes de dados, inclusive os tipos compostos (vetores, matrizes e registros)."
    },
    {
     "t": "p",
     "html": "Ao contrário das variáveis já estudadas, uma variável do tipo registro, quando definida, pode ocupar muitas posições da memória principal, que ficam reservadas para o uso."
    },
    {
     "t": "p",
     "html": "Logo, ao se definir uma variável do tipo registro, deve-se definir também quais serão as partes componentes desta variável (os campos), por exemplo: nome, idade, sexo, altura, junto ao seu tipo básico."
    },
    {
     "t": "p",
     "html": "Um registro poderá ter tantos campos quanto o Analista deseje. Para facilitar, recomenda-se um máximo de 10 campos por registro. Quando forem necessárias estruturas de dados maiores, pode-se utilizar registros previamente definidos dentro de outros registros."
    },
    {
     "t": "h3",
     "html": "Declaração"
    },
    {
     "t": "p",
     "html": "Um registro deve ser declarado da seguinte forma:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "tipo r = registro\n     {Descrição dos campos e seus tipos}\n   fim registro;\nr = REG;"
    },
    {
     "t": "p",
     "html": "Tomando como exemplo a proposta de se criar um registro denominado Aluno, será declarado da seguinte forma:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "tipo r = registro\n     texto: NOME;\n     real: NOTA1;\n     real: NOTA2;\n     real: NOTA3;\n     real: NOTA4;\n  fim registro;\nr = ALUNO."
    },
    {
     "t": "p",
     "html": "Vejamos agora a definição de uma estrutura registro com outra estrutura registro embutida."
    },
    {
     "t": "p",
     "html": "A FUNC é:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-01/fig-p18_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Será declarado da seguinte forma:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "Tipo r = registro\n   texto: NOME;\n   ender: ENDEREÇO;\n   texto: CIDADE;\n   texto: ESTADO;\n   real: SALARIO;\n     fim registro;\nr = FUNC;"
    },
    {
     "t": "p",
     "html": "Observe que o tipo ender ainda não foi definido (não é tipo básico), logo a definição está incompleta. Portanto, devemos definir o tipo ender que está embutido no registro r, da seguinte forma:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "Tipo ender = registro\n   texto: RUA;\n   inteiro: NRO;\n   inteiro: CEP;\nfim registro;"
    },
    {
     "t": "h3",
     "html": "Atribuição"
    },
    {
     "t": "p",
     "html": "As operações realizadas sobre uma variável registro são as mesmas de uma variável comum. A atribuição em registros será feita da seguinte forma, considerando o registro FUNC:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "FUNC . NOME ← “Joana Curadora”;\nFUNC . ENDEREÇO . RUA ← “Avenida das Americas”;\nFUNC . ENDEREÇO . NRO← 4200;\nFUNC . ENDEREÇO . CEP← 22640102;\nFUNC . CIDADE ← “Rio de Janeiro”;\nFUNC . ESTADO ← “RJ”;\nFUNC . SALARIO ← 1.00;"
    },
    {
     "t": "p",
     "html": "A utilização do ponto ( . ) indica que a variável FUNC possui campos e que NOME é um deles. Desta forma, devemos indicar o nome da variável seguido de um ponto ( . ) e logo após segue-se o nome do campo."
    }
   ]
  },
  {
   "id": "ponteiros",
   "modulo": "Módulo 2 · Estruturas de dados manipuladas pelos algoritmos",
   "titulo": "Ponteiros",
   "blocos": [
    {
     "t": "p",
     "html": "Ponteiro é um tipo especial de variável para conter o endereço de memória de outra variável. O endereço de memória é a localização de uma outra variável que já foi declarada anteriormente no programa."
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "Dizemos que uma variável aponta para outra variável quando a primeira contém o endereço de memória ocupado pela segunda. Seu endereço indica em que parte da memória do computador a variável está alocada, mais especificamente, o endereço do primeiro byte ocupado."
    },
    {
     "t": "p",
     "html": "Os ponteiros proporcionam um modo de acesso à variável sem referenciá-la diretamente (modo indireto de acesso)."
    },
    {
     "t": "p",
     "html": "Podemos perceber que a posição de memória 1000 possui o valor 1003, que é uma posição de memória. Considere, então, que você declare a variável PONT, que ocupa a posição de memória 1000. O conteúdo da variável PONT será a posição de memória 1003, que seria, por exemplo, da variável A. Então, dizemos que a variável PONT aponta para a variável A."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-01/fig-p20_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Referências de ponteiros."
    },
    {
     "t": "p",
     "html": "Seguem algumas razões para a utilização de ponteiros:"
    },
    {
     "t": "p",
     "html": "Fornecem maneiras com as quais as funções podem realmente modificar os argumentos que recebem (passagem por referência)."
    },
    {
     "t": "p",
     "html": "Passam matrizes e strings mais convenientemente de uma função para outra (usá-los no lugar de matrizes)."
    },
    {
     "t": "p",
     "html": "Manipular os elementos de matrizes mais facilmente, por meio da movimentação de ponteiros, no lugar de índices entre colchetes."
    },
    {
     "t": "p",
     "html": "Criar estruturas de dados complexas, como listas encadeadas e árvores binárias, em que um item deve conter referências a outro."
    },
    {
     "t": "p",
     "html": "Alocar e desalocar memória dinamicamente do sistema."
    },
    {
     "t": "p",
     "html": "Passar para uma função o endereço de outra função."
    },
    {
     "t": "h3",
     "html": "Declaração"
    },
    {
     "t": "p",
     "html": "Quando se declara um ponteiro, deve-se declará-lo com o mesmo tipo (int, char, etc.) do bloco a ser apontado. Por exemplo, se queremos que um ponteiro aponte para uma variável int (bloco de 4 bytes em alguns ambientes), devemos declará-lo como int também."
    },
    {
     "t": "h3",
     "html": "Curiosidade"
    },
    {
     "t": "p",
     "html": "Cada informação é representada por um certo conjunto de bytes, de acordo com as características da arquitetura e do compilador empregados."
    },
    {
     "t": "p",
     "html": "Por exemplo, podemos ter em uma determinada arquitetura os seguintes valores para os tipos abaixo: char:1 byte; int:4 bytes; float: 4 bytes; short: 2 bytes; long: 4 bytes; double: 8 bytes."
    },
    {
     "t": "p",
     "html": "Cada um destes conjuntos de bytes, que chamaremos de bloco, tem um nome e um endereço de localização específico na memória."
    },
    {
     "t": "p",
     "html": "A sintaxe da declaração de um ponteiro é a seguinte:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "tipo_ptr *nome_ptr1;"
    },
    {
     "t": "p",
     "html": "Ou"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "tipo_ptr *nome_ptr1, *nome_ptr2, ...;"
    },
    {
     "t": "p",
     "html": "Onde:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "tipo_ptr: é o tipo de bloco para o qual o ponteiro apontará;\n  *: é um operador que indica que nome_ptr1 é um ponteiro;\n  nome_ptr_1, nome_ptr_2, ...: são os nomes dos ponteiros;"
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Veja as seguintes instruções utilizando a linguagem C como referência: int *p; float *ptr1, *ptr2;"
    },
    {
     "t": "p",
     "html": "A primeira instrução declara um ponteiro chamado p que aponta para um inteiro. Este ponteiro aponta para o primeiro endereço de um bloco de quatro bytes."
    },
    {
     "t": "p",
     "html": "Sempre é necessário declarar o tipo do ponteiro, mesmo que ele aponte para qualquer tipo de dado. Neste exemplo, dizemos que declaramos um ponteiro tipo int;"
    },
    {
     "t": "p",
     "html": "A segunda instrução declara dois ponteiros (ptr1 e ptr2) do tipo float, que apontará para o primeiro endereço da posição de memória ocupada por cada variável."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e conheça mais sobre o emprego das estruturas homogêneas, heterogêneas e ponteiros."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-2",
   "modulo": "Módulo 2 · Estruturas de dados manipuladas pelos algoritmos",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Analise o trecho de código abaixo e selecione entre as alternativas o que será exibido após a execução.<br><code style=\"white-space:pre-wrap\">Algoritmo questão;\nvar\n    a, b, d : inteiro;\n    v[4] : inteiro;\ninicio\n       a &lt;- 3;\n        b &lt;- 2;\n        v[4] &lt;- {6,7,8,9}; // inicialização do vetor, de forma correta.\n        a = (v[2] – v[0]) + a;\n        d &lt;- a * v[b]; //o caractere * significa multiplicação\n        escreva(“ a saída é: “, d, “ “, v[1], a+2);\nfim.</code>",
     "alternativas": [
      {
       "letra": "A",
       "html": "A saída é: 24 75"
      },
      {
       "letra": "B",
       "html": "A saída é: 40 77"
      },
      {
       "letra": "C",
       "html": "A saída é: 21 67"
      },
      {
       "letra": "D",
       "html": "A saída é: 40 75"
      }
     ],
     "correta": "B",
     "explicacao": "As variáveis a e b são declaradas e inicializadas, sendo a = 3 e b = 2. V[4] = {6, 7, 8, 9} =&gt; O vetor v é declarado e inicializado com o conjunto de valores {6, 7, 8, 9}. Configuração do vetor v: 6 7 8 9 Índices =&gt; 0 1 2 3 a = (v[2] – v[0]) + a; =&gt; a = (8-6) + 3 = 5 d = a * v[b]; =&gt; d = 5*8 = 40 escreva(“ a saída é: “, d, “ “, v[1], a+2); =&gt; exibe a saída: 40 77 Desta forma, a resposta correta é: b. 40 77"
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Em relação aos ponteiros nas linguagens de programação, selecione, das opções seguintes, aquela que justifica sua aplicação:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Flexibilidade de endereçamento e controle do gerenciamento de armazenamento dinâmico."
      },
      {
       "letra": "B",
       "html": "Aumento da legibilidade dos programas."
      },
      {
       "letra": "C",
       "html": "Facilidade de implementação no gerenciamento dinâmico."
      },
      {
       "letra": "D",
       "html": "Dificuldade na implementação de tipos primitivos."
      }
     ],
     "correta": "A",
     "explicacao": "Ponteiros são muito utilizados para gerenciar o armazenamento de endereços de memória. Sempre acessamos o endereço de um ponteiro, facilitando o acesso à sua área de memória."
    }
   ]
  },
  {
   "id": "introducao-3",
   "modulo": "Módulo 3 · Notação O e suas aplicações práticas",
   "titulo": "Introdução",
   "blocos": [
    {
     "t": "p",
     "html": "Considerando um determinado problema que deve ser resolvido computacionalmente, é necessário criar um algoritmo que precisa ser implementado em um computador como um conjunto de passos para a resolução do problema."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-01/fig-p25_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "A estratégia para a definição de um algoritmo deve se basear nas seguintes atividades:"
    },
    {
     "t": "p",
     "html": "Especificar um algoritmo através das suas propriedades."
    },
    {
     "t": "p",
     "html": "1."
    },
    {
     "t": "p",
     "html": "Definir sua arquitetura através das suas estruturas de dados."
    },
    {
     "t": "p",
     "html": "2."
    },
    {
     "t": "p",
     "html": "Definir sua complexidade considerando o tempo de execução e espaço ocupado na memória."
    },
    {
     "t": "p",
     "html": "3."
    },
    {
     "t": "p",
     "html": "Implementação em uma linguagem de programação."
    },
    {
     "t": "p",
     "html": "4."
    },
    {
     "t": "p",
     "html": "Execução de testes caixa-branca para submeter entradas e verificar se as saídas obtidas estão de acordo com as propriedades especificadas de forma que se prove a corretude do algoritmo."
    },
    {
     "t": "p",
     "html": "5."
    },
    {
     "t": "p",
     "html": "Segundo Moacir (2002), um algoritmo definido para um problema deve possuir as seguintes características:"
    },
    {
     "t": "p",
     "html": "Desempenho Crucial para qualquer software."
    },
    {
     "t": "p",
     "html": "Simplicidade Menor chance de gerar erros na implementação."
    },
    {
     "t": "p",
     "html": "Clareza Escrito de forma clara e documentada para facilitar a manutenção."
    },
    {
     "t": "p",
     "html": "Segurança Deve ser seguro para manipulação de dados."
    },
    {
     "t": "p",
     "html": "Funcionalidades Implementar as funcionalidades requeridas."
    },
    {
     "t": "p",
     "html": "Modularidade Permite manutenção e reuso."
    },
    {
     "t": "p",
     "html": "Interface amigável Importante para a usabilidade dos usuários."
    },
    {
     "t": "p",
     "html": "A corretude é uma característica fundamental para algoritmos, segundo Cormen et al. (2002): Um algoritmo é dito correto se, para cada instância de entrada, ele para de executar com a saída correta (ou informa que não há solução para aquela entrada). É desejável que um algoritmo termine e seja correto."
    },
    {
     "t": "p",
     "html": "A corretude levanta algumas questões como: o algoritmo é correto, porém pode levar 3 anos para finalizar uma determinada execução. Isto pode levar a uma classe de problemas conhecidos como intratáveis, pois não existe um algoritmo que solucione o problema com demanda de recursos e tempo adequado. Esses problemas são conhecidos como NP-Difícil ou NP-Completo."
    },
    {
     "t": "h3",
     "html": "Resumindo"
    },
    {
     "t": "p",
     "html": "Analisando as atividades do desenvolvimento de algoritmos, pode-se chegar à conclusão de que a análise de algoritmos se baseia na avaliação de algoritmos para a resolução de um problema que possua a melhor relação entre o tempo de execução e o espaço em memória utilizado para a execução do algoritmo."
    },
    {
     "t": "p",
     "html": "Adicionalmente, a análise de algoritmos se preocupa com a corretude do algoritmo."
    }
   ]
  },
  {
   "id": "o-que-e-eficiencia",
   "modulo": "Módulo 3 · Notação O e suas aplicações práticas",
   "titulo": "O que é eficiência?",
   "blocos": [
    {
     "t": "p",
     "html": "Segundo a Lei de Moore (1965), o poder computacional das máquinas dobra a cada 18 meses. Portanto, a princípio, pode-se considerar que um computador poderia resolver qualquer problema em um espaço de tempo curto. No entanto, os problemas crescem mais rápido que a capacidade computacional existente."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Conforme Enrooth (2020), o Google indexa bilhões de páginas através de seu indexador e esse volume de páginas cresce diariamente. Com o crescente volume, o algoritmo do Google deve conseguir indexar as páginas em um tempo adequado, ou seja, eficiente."
    },
    {
     "t": "p",
     "html": "A eficiência pode ser associada aos recursos computacionais da seguinte forma:"
    },
    {
     "t": "p",
     "html": "A quantidade de espaço de armazenamento que utiliza."
    },
    {
     "t": "p",
     "html": "A quantidade de tráfego que gera em uma rede de computadores."
    },
    {
     "t": "p",
     "html": "A quantidade de dados que precisam ser movidos do disco ou para o disco."
    },
    {
     "t": "p",
     "html": "No entanto, para a maior parte dos problemas, a eficiência está relacionada ao tempo de execução em função do tamanho da entrada a ser processada. Considerando o exemplo de indexação do Google, o tamanho da entrada é grande e em constante crescimento. Por esse motivo, de acordo com Enrooth (2020), o algoritmo de indexação do Google é alterado de 350 a 400 vezes em um ano."
    },
    {
     "t": "p",
     "html": "De acordo com Toscani e Veloso (2012), nos algoritmos de multiplicação de matrizes, pode-se ver claramente que um algoritmo mais simples pode ser uma escolha ineficiente com o crescimento muito rápido no tempo de execução conforme ocorre o aumento do tamanho do problema."
    },
    {
     "t": "p",
     "html": "A tabela a seguir mostra o desempenho desses dois algoritmos que calculam o determinante de uma matriz n x n, considerando tempos de operações de um computador real (Toscani e Veloso, 2012)."
    },
    {
     "t": "p",
     "html": "N Método de Cramer (n!) Método de Gauss (n3) 2 22µs 50µs 3 102µs 159µs 4 456µs 353µs 5 2,35s 666µs 10 1,19min 4,95s 20 15225 séculos 38,63s 40 5.1033 séculos 0,315min Tabela: Tamanho do problema x tamanho de execução."
    },
    {
     "t": "p",
     "html": "Adaptado de Laira e Toscano, 2012."
    },
    {
     "t": "p",
     "html": "Analisando a tabela, percebe-se que o Método de Cramer possui um algoritmo mais simples , porém se torna rapidamente inviável para tamanhos de entrada a partir de 20 (ordem da matriz), enquanto o Método de Gauss se mantém um tempo estável de resolução para um crescimento até 40 na ordem da matriz."
    },
    {
     "t": "p",
     "html": "Outra motivação para o estudo é que mesmo com toda a evolução tecnológica da capacidade computacional das máquinas, não diminui a importância da análise do algoritmo mais eficiente."
    },
    {
     "t": "p",
     "html": "Na tabela a seguir, é apresentado um algoritmo executando em uma máquina X na coluna 2 e em outra máquina Y com 10 vezes o poder de processamento da máquina:"
    },
    {
     "t": "p",
     "html": "Complexidade de Tamanho máximo de problema Tamanho máximo de problema tempo resolvível na máquina lenta resolvível na máquina rápida log2n X0 (X0)10 N X1 10X1 N . log2n X2 10 X2 (p/ X2 grande) N2 X3 3,16 X3 N3 X4 2,15 X4 2n X5 X5 + 3,3 3n X6 X6 + 2,096 Tabela: Complexidade do algoritmo x tamanho máximo de problema resolvível."
    },
    {
     "t": "p",
     "html": "Adaptado de Toscani e Veloso, 2012."
    },
    {
     "t": "p",
     "html": "Analisando a tabela, para um problema com complexidade baixa, como log2n, a máquina mais rápida quase resolve uma entrada elevada à décima potência mais rápido que uma máquina mais lenta."
    },
    {
     "t": "p",
     "html": "Em valores práticos, enquanto a máquina lenta resolve uma entrada de 10 elementos, a máquina mais rápida consegue executar 1010 elementos no mesmo tempo."
    },
    {
     "t": "p",
     "html": "Para um problema com complexidade polinomial, a máquina mais lenta resolve uma entrada para 10 elementos, a máquina mais rápida consegue executar 3,16 x 10 elementos. O ganho na execução já não está diretamente ligado à capacidade da máquina (10 x mais rápida)."
    },
    {
     "t": "p",
     "html": "Analisando o caso de um problema com complexidade exponencial, 3n, a máquina mais lenta executa uma entrada de 10 elementos e a máquina mais rápida executa apenas 10 + 2,096 elementos."
    },
    {
     "t": "p",
     "html": "A conclusão é que se a escolha do algoritmo for errada, uma máquina 10 vezes mais rápida não consegue ser eficiente proporcionalmente à sua capacidade computacional. Isto demonstra a importância da análise de algoritmos para se encontrar o mais eficiente possível, mesmo com máquinas poderosas computacionalmente."
    }
   ]
  },
  {
   "id": "analise-de-algoritmos",
   "modulo": "Módulo 3 · Notação O e suas aplicações práticas",
   "titulo": "Análise de algoritmos",
   "blocos": [
    {
     "t": "p",
     "html": "O objetivo principal é ser capaz de, dado um problema, mapeá-lo em uma classe de algoritmos e encontrar a melhor escolha entre os algoritmos, com base em sua eficiência."
    },
    {
     "t": "p",
     "html": "Reflita Como pode ser feita a análise de um algoritmo para se chegar à conclusão se é eficiente ou não?"
    },
    {
     "t": "h3",
     "html": "Chave de resposta"
    },
    {
     "t": "p",
     "html": "O cálculo é feito através do número de passos básicos necessários em função do tamanho da entrada que o algoritmo recebe."
    },
    {
     "t": "p",
     "html": "Como vimos na seção anterior, o desempenho do algoritmo deve ser desassociado do desempenho da máquina que executará o algoritmo. O foco principal é a redução da análise do número de operações realizadas em função do tamanho de entrada dos elementos."
    },
    {
     "t": "p",
     "html": "Um tamanho de entrada geralmente é relativo ao número de elementos da entrada que são processados pelo algoritmo, como, por exemplo, o número de elementos em um arranjo, lista, árvore etc. Em alguns algoritmos, pode ser também o tamanho de um inteiro que é passado por parâmetro."
    },
    {
     "t": "p",
     "html": "Os passos básicos se referem às operações primitivas utilizadas pela máquina para realizar uma determinada atividade. As atividades básicas são:"
    },
    {
     "t": "p",
     "html": "Operações aritméticas."
    },
    {
     "t": "p",
     "html": "Comparações."
    },
    {
     "t": "p",
     "html": "Atribuições."
    },
    {
     "t": "p",
     "html": "Resolver um ponteiro ou referência."
    },
    {
     "t": "p",
     "html": "Indexação em um arranjo."
    },
    {
     "t": "p",
     "html": "Chamadas e retornos de funções e métodos."
    },
    {
     "t": "p",
     "html": "No seguinte algoritmo que pode ser utilizado para se encontrar um número em uma tabela, existem 8 passos básicos."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "I = 0; achou = F                                                           Passo Básico 1\n  Repita\n    I = i + 1                                                              Passo Básico 2\n    Se tab[i] = ch                                                         Passo Básico 3\n    então achou = V                                                        Passo Básico 4\naté achou ou i = n                                                         Passo Básico 5\nse achou                                                                   Passo Básico 6\n    então pos = i fim-se                                                   Passo Básico 7\nretorne-saida (achou, pos)                                                 Passo Básico 8\nfim-procedimento"
    },
    {
     "t": "p",
     "html": "A análise da complexidade de um algoritmo se baseia em dois tipos de complexidade:"
    },
    {
     "t": "p",
     "html": "Espacial - Este tipo de complexidade representa, por exemplo, o espaço de memória usado para executar o algoritmo."
    },
    {
     "t": "p",
     "html": "Temporal - Este tipo de complexidade é o mais usado e pode ser dividido em dois grupos:"
    },
    {
     "t": "p",
     "html": "Tempo (real) necessário à execução do algoritmo."
    },
    {
     "t": "p",
     "html": "◦ Número de instruções necessárias à execução."
    },
    {
     "t": "p",
     "html": "◦ A análise temporal é a mais utilizada para estudo dos algoritmos."
    },
    {
     "t": "h3",
     "html": "Análise assintótica"
    },
    {
     "t": "p",
     "html": "Para se realizar a análise assintótica de um algoritmo, deve-se considerar que para um algoritmo com tamanho de entrada n:"
    },
    {
     "t": "p",
     "html": "Cada operação (passo básico) leva o mesmo tempo constante."
    },
    {
     "t": "p",
     "html": "A memória da máquina é eficiente."
    },
    {
     "t": "p",
     "html": "A eficiência de um algoritmo é representada por uma função f(n) para uma entrada de tamanho n. A eficiência assintótica descreve a eficiência de um algoritmo quando n torna-se grande."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Neste caso, o exemplo de um bot de indexação de páginas é interessante, pois deve-se analisar a complexidade de um algoritmo para indexação de páginas web. Este algoritmo possui um tamanho de entrada de bilhões de elementos. Não faz sentido analisar a complexidade desse algoritmo para um tamanho de entrada de dez elementos."
    },
    {
     "t": "p",
     "html": "Para comparar algoritmos, determinamos suas ordens de crescimento (eficiência assintótica). O algoritmo com a menor ordem de crescimento deverá executar mais rápido para tamanhos de entradas maiores."
    },
    {
     "t": "p",
     "html": "O resultado da análise assintótica é a geração da complexidade assintótica do algoritmo, que é definida pelo crescimento da complexidade para entradas suficientemente grandes."
    },
    {
     "t": "p",
     "html": "O fundamental da análise de algoritmos é a preocupação da análise de valores extremamente grandes, ou seja, tendendo ao infinito. Conforme apresentado, a computação está preocupada com a resolução de problemas com tamanho de entrada grande, que é a realidade atual dos softwares."
    },
    {
     "t": "p",
     "html": "Então, um algoritmo assintoticamente mais eficiente é melhor para todas as entradas, exceto para entradas relativamente pequenas. Estas entradas pequenas são desprezadas para a análise de algoritmos."
    },
    {
     "t": "p",
     "html": "A seguir, é apresentado um exemplo do descarte de entradas pequenas."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Considerando as funções e ;Para: temos ;mas para , temos ."
    },
    {
     "t": "p",
     "html": "Analisando o exemplo acima, podemos considerar que a entrada de tamanho 2 elementos, a quantidade de operações realizadas por f(n) = (6) é maior que a quantidade de operações realizadas por g(n) = (4)."
    },
    {
     "t": "p",
     "html": "No entanto, considerando a entrada de tamanho 5 elementos, a quantidade de operações realizadas por f(n) = (9) é menor que a quantidade de operações realizadas por g(n) = (25). Portanto, para valores muito grandes (ordem assintótica), f(n) é mais eficiente que g(n)."
    },
    {
     "t": "h3",
     "html": "Resumindo"
    },
    {
     "t": "p",
     "html": "Respeitando a análise assintótica, o algoritmo f(n) tem ordem de crescimento menor para tamanhos grandes de entrada n."
    },
    {
     "t": "p",
     "html": "Como realizar uma comparação assintótica entre funções?"
    },
    {
     "t": "p",
     "html": "Para tornar isto possível, é preciso introduzir uma simplificação do modo de comparar funções."
    },
    {
     "t": "p",
     "html": "Essa comparação só leva em conta a “velocidade de crescimento” das funções. Assim, ela despreza fatores multiplicativos (pois a função 2n2, por exemplo, cresce tão rápido quanto 10n2) e despreza valores pequenos do argumento (a função n2 cresce mais rápido que 100n, embora n2 seja menor que 100n quando n é pequeno)."
    },
    {
     "t": "p",
     "html": "A análise assintótica de algoritmos gera um conjunto de funções, conforme vemos a seguir:"
    },
    {
     "t": "p",
     "html": "Constante: 1 Logarítmica:"
    },
    {
     "t": "p",
     "html": "Linear: n Log linear (ou ):"
    },
    {
     "t": "p",
     "html": "Quadrática:"
    },
    {
     "t": "p",
     "html": "Cúbica:"
    },
    {
     "t": "p",
     "html": "Exponencial:"
    },
    {
     "t": "p",
     "html": "Fatorial:"
    },
    {
     "t": "p",
     "html": "!"
    },
    {
     "t": "p",
     "html": "Considerando a forma de comparação assintótica de funções, podemos ordenar as funções, confira."
    },
    {
     "t": "p",
     "html": "Nessa matemática, as funções são classificadas em \"ordens\" e todas as funções de uma mesma ordem são \"equivalentes\". Então, por exemplo, 100 n2, 100 + 3 n2, 80 + n2/3 são equivalentes. Todas as funções possuem a ordem n2."
    }
   ]
  },
  {
   "id": "notacao-o-big-oh",
   "modulo": "Módulo 3 · Notação O e suas aplicações práticas",
   "titulo": "Notação O (BIG OH)",
   "blocos": [
    {
     "t": "p",
     "html": "Existem formas de se analisar cada função matemática de um algoritmo para se provar que uma função é assintoticamente superior a outra. Desta forma, pode-se definir qual algoritmo é melhor que o outro para se resolver um determinado problema."
    },
    {
     "t": "p",
     "html": "Cada algoritmo possui um comportamento para cada entrada de dados e sempre existirá determinado conjunto de dados de entrada em que o algoritmo se comportará da pior forma possível. A pior forma possível, segundo Cormen et al. (2012), indica que o algoritmo realizará um conjunto maior de passos básicos para se chegar ao resultado correto."
    },
    {
     "t": "p",
     "html": "Um exemplo prático são os algoritmos ordenação, como, por exemplo, o Quicksort (Cormen et al., 2012). Se for inserido para o algoritmo do Quicksort um conjunto de entrada com os dados quase ordenados, este se comporta da pior forma possível, que, para a área de análise de algoritmos, é chamado do pior caso para o algoritmo."
    },
    {
     "t": "p",
     "html": "A notação O é a forma matemática de se prever o pior caso para cada algoritmo para determinada solução de um problema."
    },
    {
     "t": "h3",
     "html": "Definição"
    },
    {
     "t": "p",
     "html": "Dadas as funções assintoticamente não negativas f e g, dizemos que f está na ordem Ο de g e escrevemos f = Ο(g) se f(n) ≤ c · g(n) para algum c positivo e para todo n suficientemente grande."
    },
    {
     "t": "p",
     "html": "Em outras palavras, existe um número positivo c e um número n0 tais que f(n) ≤ c · g(n) para todo n maior que n0. (Cormen, 2012)."
    },
    {
     "t": "p",
     "html": "Podemos dizer que f (n) pertence O(g(n)), mas em geral se escreve f (n) = O(g(n)). Para n suficientemente grande, g(n) é cota superior para f(n) com um fator constante."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-01/fig-p33_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Definição Notação O – f(n) = O(g(n))."
    },
    {
     "t": "p",
     "html": "Para todos os valores de n à direita de n0, o valor de f (n) reside em c * g(n) ou abaixo desse. Formalmente, a função g(n) é um limitante assintótico superior para f (n)."
    },
    {
     "t": "p",
     "html": "Exemplo: 4n2 = O(n3) Analisando o exemplo acima, pode-se inferir nessa equação como sendo 4n2 ≤ O(n3). A taxa de crescimento de 4n2 é menor ou igual à taxa de n3, ou seja, n3 é assintoticamente superior a 4n2."
    },
    {
     "t": "h3",
     "html": "Exemplos de funções O"
    },
    {
     "t": "p",
     "html": "Para todos os exemplos, de acordo com a definição, é preciso encontrar c que seja sempre maior ou igual a n para todo valor de n0. Assim, eu provo que g(n) é limitante superior à função f(n)."
    },
    {
     "t": "p",
     "html": "Exemplo 1 Provar que f(n)= n2 é O(n)"
    },
    {
     "t": "h3",
     "html": "Chave de resposta"
    },
    {
     "t": "p",
     "html": "n2 ≤ c . n =&gt; n ≤ c é impossível, pois c deve ser constante Conclusão: Não existe um c multiplicado por g(n) que torne g(n) superior assintoticamente a f(n) Exemplo 2 3n3 + 20n2 + 5 é O(n3)"
    },
    {
     "t": "h3",
     "html": "Chave de resposta"
    },
    {
     "t": "p",
     "html": "É preciso encontrar c &gt; 0 e n &gt;= 1 tais que 3n3 + 20 n2 + 5 ≤ c . n3 para n ≥ n0 ⇔ como 3n3 + 20n2 + 5 (3 + 20 + 5) n3, podemos tomar c = 28 e qualquer n0 &gt; 1 Conclusão: Existe um c (28) que multiplicado por g(n)(n3) torna g(n) superior assintoticamente a f(n) a partir de n0 = 1 Exemplo 3 2n+2 é O(2n)"
    },
    {
     "t": "h3",
     "html": "Chave de resposta"
    },
    {
     "t": "p",
     "html": "É preciso c &gt; 0 e n0 &gt; 1 tais que 2n+2 ≤ c * 2n para todo n ≥ n0 note que 2n+2 = 22 . 2n = 4 * 2n ó assim, basta tomar, por exemplo, c = 4 e qualquer n Conclusão: Existe um c (4) que multiplicado por g(n) (n2n) torna g(n) superior assintoticamente a f(n) a partir de n0 = 1"
    }
   ]
  },
  {
   "id": "cota-superior-de-problemas",
   "modulo": "Módulo 3 · Notação O e suas aplicações práticas",
   "titulo": "Cota superior de problemas",
   "blocos": [
    {
     "t": "p",
     "html": "Seja dado um problema, por exemplo, multiplicação de duas matrizes quadradas n x n. Conhecemos um algoritmo para resolver este problema (pelo método trivial) de complexidade O(n3). Sabemos, assim, que a complexidade deste problema não deve superar O(n3), uma vez que existe um algoritmo que o resolve com esta complexidade."
    },
    {
     "t": "p",
     "html": "Uma cota superior ou limite superior (upper bound) deste problema é O(n3). A cota superior de um problema pode mudar se alguém descobrir outro algoritmo melhor. Outro exemplo são os problemas de ordenação de dado cuja cota superior do problema é O(n log n). Caso, por exemplo, seja descoberto um algoritmo que resolva em n, o problema mudará sua cota superior, poderá ser alterada O (n)."
    },
    {
     "t": "p",
     "html": "Resumidamente, o objetivo é se conseguir, através de análise matemática de diversos algoritmos, qual o algoritmo mais eficiente para a resolução do problema."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e conheça mais sobre a importância da análise da complexidade dos algoritmos."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-3",
   "modulo": "Módulo 3 · Notação O e suas aplicações práticas",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "1. Utilizamos a notação para classificar o desempenho de um algoritmo. Dizemos que quando para qualquer valor de maior que a função . A análise da complexidade computacional de um algoritmo é sempre feita na visão do pessimista, isto é, na análise do pior caso apresentado ao algoritmo. O método da bolha é um algoritmo de ordenação baseado em trocas. A análise de complexidade de pior caso do método da bolha diz que a complexidade computacional do algoritmo é , claro, para o pior caso. . É conhecido que nos melhores casos, o método da bolha executa em um tempo proporcional à On, porém, não levamos isto em consideração para análise do complexidade com a visão do pessimista. Um outro método de ordenação é o merge sort, sua complexidade computacional é On logn para todas as instâncias, ou seja, todos as instâncias submetidas ao merge sort são do pior caso. Com base nestes fatos, interprete as afirmações abaixo segundo seu valor verdade. I - Pode-se afirmar que o merge sort SEMPRE executa mais rápido que o método da bolha, para a mesma instância submetida aos dois algoritmos. II - Pode-se afirmar que o merge sort executa mais rápido que o método da bolha quando instâncias do pior caso do método da bolha são submetidas a ambos os algoritmos. III - Existe a possibilidade de existirem instâncias que executam mais rápido no método da bolha do que no merge sort. Entretanto, estas instâncias não são levadas em consideração porque não devem fazer parte da análise do pessimista.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Somente I e II são verdadeiras."
      },
      {
       "letra": "B",
       "html": "Somente II e III são verdadeiras."
      },
      {
       "letra": "C",
       "html": "Somente I é verdadeira"
      },
      {
       "letra": "D",
       "html": "Somente II é verdadeira."
      },
      {
       "letra": "E",
       "html": "Somente III é verdadeira."
      }
     ],
     "correta": "B",
     "explicacao": "Justificativa: A afirmativa I é falsa, a análise de complexidade do pior caso, como o próprio nome diz, leva em consideração o pior comportamento do algoritmo, isto é, a configuração da instância que demanda o maior número de operações para a solução do problema. Isto não quer dizer que não existam instâncias que demandem muito menos operações. O pior caso do método da bolha configura-se por instâncias ordenadas em ordem reversa a desejada. Neste caso o algoritmo executa em um tempo de , porém, o melhor caso do método da bolha é a submissão de sequências já ordenadas e, neste caso, o algoritmo demanda On operações de comparação para concluir que a sequência já está ordenada. O merge sort é um algoritmo que sempre executa em um tempo proporcional a On . Portanto, em instâncias pertencentes ao melhor caso do método da bolha executam mais rápido quando aplicadas ao algoritmo da bolha. II - Verdadeiro, no pior caso, o método da bolha demanda operações para ordenar o vetor e o merge sort On . III - Verdadeiro, as instâncias do melhor caso, que executam em On."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Considere uma empresa desenvolvedora de software de alta complexidade e críticos para gerenciamento da malha aérea do país. No entanto, a empresa demitiu seu arquiteto de software especializado em otimização dos algoritmos da empresa. Durante o seu período de demissão, o arquiteto lhe deixou uma tabela com os cálculos que ele fez para a empresa com o intuito de provar a importância da complexidade para a determinação do determinante de matrizes. Analisando a tabela, marque a opção correta sobre a análise. n Algoritmo resolução Método de Cramer Algoritmo resolução Método de Gauss (n3) 2 22ms 50ms 3 102ms 159ms 4 456ms 353ms 5 2,35ms 666ms 10 1,19min 4,95ms 20 15 225 séculos 38,63ms 40 5.1033 séculos 0,315s Tabela: exercício. Marcelo Nascimento Costa",
     "alternativas": [
      {
       "letra": "A",
       "html": "O método de Gauss é o melhor algoritmo para todos os conjuntos de entrada de dados possíveis para o cálculo do determinante de uma matriz."
      },
      {
       "letra": "B",
       "html": "O método de Cramer é o melhor algoritmo para todos os conjuntos de entrada de dados possíveis para o cálculo do determinante de uma matriz."
      },
      {
       "letra": "C",
       "html": "O método de Cramer e Gauss são equivalentes, pois possuem esforço semelhante para os casos mais comuns de ordem de matrizes."
      },
      {
       "letra": "D",
       "html": "O algoritmo de Gauss é melhor cálculo de determinantes para matrizes com ordem maior ou igual a 4."
      }
     ],
     "correta": "D",
     "explicacao": "A questão é importante para fixação do conceito matemático de complexidade x tempo de execução dos algoritmos. O algoritmo de Gauss tem desempenho melhor a partir da matriz de ordem 4."
    }
   ]
  },
  {
   "id": "introducao-4",
   "modulo": "Módulo 4 · Análise da complexidade dos algoritmos",
   "titulo": "Introdução",
   "blocos": [
    {
     "t": "p",
     "html": "A análise prática de algoritmos está associada diretamente ao cálculo do desempenho de cada algoritmo definido para a solução de um determinado problema. Esse cálculo irá gerar um big O para cada algoritmo. Desta forma, deverá ser escolhido o algoritmo que gera o menor big O de acordo com a ordenação apresentada na imagem."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-01/fig-p38_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Segundo Moacir (2010), algumas premissas importantes podem ser utilizadas para análise prática, como:"
    },
    {
     "t": "p",
     "html": "Se for um polinômio de grau , então é , devem ser desprezados os termos de menor ordem e desprezados os fatores constantes. Por exemplo, uma função como , seguindo a premissa, transformar-se-á em ."
    },
    {
     "t": "p",
     "html": "Use a menor classe de funções possível, para simplificação. Por exemplo, a função é , ao invés de ser ."
    },
    {
     "t": "p",
     "html": "Use a expressão mais simples possível, para simplificação. Por exemplo, a função é , ao invés de possuir ."
    },
    {
     "t": "p",
     "html": "Ao comparar dois algoritmos com tempo de execução:"
    },
    {
     "t": "p",
     "html": ", e log . Pela análise assintótica, o primeiro é mais eficiente No entanto, é o número estimado (por alguns astrônomos) como o limite superior para a quantidade de átomos no universo observável apenas para"
    }
   ]
  },
  {
   "id": "principios-basicos",
   "modulo": "Módulo 4 · Análise da complexidade dos algoritmos",
   "titulo": "Princípios básicos",
   "blocos": [
    {
     "t": "p",
     "html": "A complexidade do algoritmo é baseada na quantidade de passos básicos executados para o resultado final do algoritmo."
    },
    {
     "t": "p",
     "html": "Um algoritmo geralmente tem componentes que são formados por passos básicos que dão suas contribuições para o desempenho e para a complexidade do algoritmo."
    },
    {
     "t": "p",
     "html": "Conforme Laira (2010), algumas componentes de um algoritmo são sempre executadas. Outras componentes definem alternativas, que são executadas conforme o caso. Além disso, pode ser conveniente encarar uma componente como a restrição de um algoritmo a certas entradas (fornecidas por outras componentes)."
    },
    {
     "t": "h3",
     "html": "Componentes conjuntivas"
    },
    {
     "t": "p",
     "html": "Uma componente de um algoritmo é dita conjuntiva quando ela é sempre executada em qualquer execução do algoritmo."
    },
    {
     "t": "p",
     "html": "Consideremos um algoritmo a com duas componentes conjuntivas f(n) e g(n), o desempenho do algoritmo A sobre a entrada n é dado por O(h(n)) = O(f(n)) + O(g(n))."
    },
    {
     "t": "p",
     "html": "Considerando o princípio das componentes conjuntivas, se duas componentes são conjuntivas, deve ser considerada a soma da cota superior entre os dois componentes conforme a fórmula:"
    },
    {
     "t": "p",
     "html": "Resumidamente, como se trata do big O, complexidade do pior caso, deve ser considerado o pior caso dos dois componentes. Como são sempre executados, deve ser a soma do O das duas componentes."
    },
    {
     "t": "h3",
     "html": "Componentes disjuntivas"
    },
    {
     "t": "p",
     "html": "Uma componente de um algoritmo é dita disjuntiva quando são executadas dependendo do conjunto entrada de valores do algoritmo."
    },
    {
     "t": "p",
     "html": "Consideremos um algoritmo A com duas componentes disjuntivas f(n) e g(n), o desempenho do algoritmo A sobre entrada n é dado por O(h(n)) = max(O(f(n)),O(g(n)))."
    },
    {
     "t": "p",
     "html": "Considerando o princípio das componentes disjuntivas, se duas componentes são disjuntivas, deve ser considerada a maior cota superior entre os dois componentes conforme a fórmula:"
    },
    {
     "t": "p",
     "html": "Resumidamente, como se trata do big O, complexidade do pior caso, deve ser considerado o pior caso da execução entre os dois componentes que não são obrigatoriamente executados a cada execução."
    },
    {
     "t": "h3",
     "html": "Princípio da absorção"
    },
    {
     "t": "p",
     "html": "Se f é absorvida por g, sua soma pontual f + g é O( g )."
    },
    {
     "t": "p",
     "html": "O máximo assintótico em ordem, max (f(n), g(n)) de duas funções f e g deve ser sua cota superior - em sentido assintótico - para as ordens de ambas."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Duas componentes disjuntivas f(n) = O(1) e g(n) = O(n), que geram a soma de componentes O(1) + O(n). Pelo princípio da absorção, a complexidade final será O(n), ou seja o max(O(1),O(n))."
    },
    {
     "t": "p",
     "html": "Frequentemente, toma-se como máximo assintótico a soma ou o máximo pontual, que foi o caso do exemplo."
    }
   ]
  },
  {
   "id": "complexidades-pessimistas-de-estruturas-algoritimicas",
   "modulo": "Módulo 4 · Análise da complexidade dos algoritmos",
   "titulo": "Complexidades pessimistas de estruturas algorítimicas",
   "blocos": [
    {
     "t": "p",
     "html": "De acordo com Barrere, 2020, para realizar a análise do pior caso, ou a chamada complexidade pessimista, algumas regras básicas devem ser consideradas conforme vemos a seguir: f(n) = O(f(n)) c * O(f(n)) = O(f(n)) , c = constante O(f(n)) + O(f(n)) = O(f(n)) O(O(f(n)) = O(f(n)) O(f(n)) + O(g(n)) = O(max(f(n),g(n))) O(f(n))O(g(n)) = O(f(n)g(n)) f(n)O(g(n)) = O(f(n)g(n)) A seguir, serão analisadas as complexidades para algumas operações."
    },
    {
     "t": "h3",
     "html": "Atribuição"
    },
    {
     "t": "p",
     "html": "O tempo de execução é o tempo do comando da atribuição. Se a operação de atribuição for dentro de uma estrutura de repetição, deve ser multiplicada pelo número de vezes que é executada."
    },
    {
     "t": "p",
     "html": "Exemplo 1 A complexidade da atribuição é O(1) (1) a = a * i (1)"
    },
    {
     "t": "h3",
     "html": "Chave de resposta"
    },
    {
     "t": "p",
     "html": "Na linha (1) é executada uma vez a atribuição de valores para a, isto gera O(1)."
    },
    {
     "t": "p",
     "html": "Exemplo 2 A complexidade da atribuição neste caso é O(n) (1) VetA[] = VetI[];"
    },
    {
     "t": "h3",
     "html": "Chave de resposta"
    },
    {
     "t": "p",
     "html": "Na linha (1) é executado O(n) vezes para a atribuição de todos os elementos (i) do VetI para o VetA. Isto gera O(n) passos para essa atribuição."
    },
    {
     "t": "h3",
     "html": "Repetições"
    },
    {
     "t": "p",
     "html": "O tempo de execução é pelo menos o tempo dos comandos dentro da repetição multiplicada pelo número de vezes que é executada."
    },
    {
     "t": "p",
     "html": "Exemplo 1 A complexidade da repetição é O(n) (1) para i de 1 ate n faca (n) (2)a = a * i (1)"
    },
    {
     "t": "h3",
     "html": "Chave de resposta"
    },
    {
     "t": "p",
     "html": "Na linha (1) é executado O(n) vezes na linha(2) o tempo do comando interno (1). Isto gera O(n).O(1) para essa repetição número de execuções internas."
    },
    {
     "t": "p",
     "html": "Exemplo 2 A complexidade da repetição é O(n) (1) para i de 1 ate n faca (O(n) - repetição) (2) a = a * i (O(1) - Atribuição) (3) c = c + a (O(1) - Atribuição)"
    },
    {
     "t": "h3",
     "html": "Chave de resposta"
    },
    {
     "t": "p",
     "html": "Na linha (1) é executado O(n) vezes o tempo do comando interno de atribuição (2) e o tempo do comando interno de atribuição (3). Isto gera O(n) . O(1) . O(1) que equivale a O(n) repetições da execução interna."
    },
    {
     "t": "h3",
     "html": "Repetições aninhadas"
    },
    {
     "t": "p",
     "html": "Análise feita de dentro para fora, o tempo total é o tempo de execução dos comandos multiplicado pelo produto do tamanho de todas as repetições internas (aninhadas)."
    },
    {
     "t": "p",
     "html": "Exemplo 1 A complexidade da repetição é O(n2) (1) para i de 1 ate n faca – O(n) (2) para j de 0 ate n-1 faca – O(n-1) (3) a = a*(i+j) – O(1)"
    },
    {
     "t": "h3",
     "html": "Chave de resposta"
    },
    {
     "t": "p",
     "html": "Na linha (1) é executado O(n) vezes a estrutura de repetição. Na linha (2) é executada O(n – 1) vezes a estrutura de repetição. Na linha (3) é O(1) a atribuição de atribuição. A complexidade final será a multiplicação da complexidade a linha (3) pela linha (2) e pela linha (1) – de dentro para fora."
    },
    {
     "t": "p",
     "html": "O(O(1).O(n).O(n)) ⇔ O(1.n.n) ⇔O(n2)."
    },
    {
     "t": "p",
     "html": "Por que O(n – 1) se transforma em O(n)? Devido às regras de análise assintótica, o mais importante é considerar a ordem desprezando os fatores multiplicadores e as constantes. Com isso, O(n -1) possui a ordem n, portanto se simplifica em O(n)."
    },
    {
     "t": "p",
     "html": "Exemplo 2 A complexidade da repetição é O(n3) (1) para i de 1 ate n faca – O(n) (2) para j de 0 ate n-1 faca – O(n-1) (3) para k de 0 ate n-2 faca – O(n-2) (4) a = a*(i+j) – O(1)"
    },
    {
     "t": "h3",
     "html": "Chave de resposta"
    },
    {
     "t": "p",
     "html": "Na linha (1) é executado O(n) vezes a estrutura de repetição. Na linha (2) é executada O(n – 1) vezes a estrutura de repetição. Na linha (3) é executada O(n – 2) vezes a estrutura de repetição. Na linha (4) é O(1) a atribuição de atribuição. A complexidade final será a multiplicação da complexidade a linha (4), pela linha (3), pela linha (2) e pela linha (1) – de dentro para fora."
    },
    {
     "t": "p",
     "html": "O(O(1).O(n).O(n).O(n)) ⇔ O(1.n.n.n) ⇔ O(n3)."
    },
    {
     "t": "p",
     "html": "Por que O(n – 2) se transforma em O(n)? Devido às regras de análise assintótica, o mais importante é considerar a ordem desprezando os fatores multiplicadores e as constantes. Desta forma, O(n-2) possui a ordem n, portanto se simplifica em O(n)."
    },
    {
     "t": "h3",
     "html": "Condições"
    },
    {
     "t": "p",
     "html": "A complexidade nunca é maior do que o tempo do teste mais o tempo do maior entre os comandos dentro do bloco do “então” e do “senão”. A complexidade gera a seguinte fórmula: O(O(condicional) + max (O(então), O(senão)) Exemplo 1 A complexidade da condição é O(1) (1) se (a &lt; b) então - O(1) (2) a = a + 1 - O(1)"
    },
    {
     "t": "h3",
     "html": "Chave de resposta"
    },
    {
     "t": "p",
     "html": "Na linha (1) é executada a comparação com complexidade constante O(1). A linha (2) é executada somente caso a condição na linha (1) seja verdadeira. Se for executada, possui complexidade constante O(1) por ser um comando de atribuição."
    },
    {
     "t": "p",
     "html": "O(O(condicional) + max (O(então), O(senão)) ⇔ O(O(condicional) + O(então)) ⇔ O( O(1) + (O(1)) ⇔ O(1) Exemplo 2 A complexidade da condição é O(n) (3) se (a &lt; b) então - O(1) (4) a = a + 1 - O(1) (5) senao (6) para i de 1 ate n-1 faca - O(n - 1) (7) a = a*i - O(1)"
    },
    {
     "t": "h3",
     "html": "Chave de resposta"
    },
    {
     "t": "p",
     "html": "Na linha (1) é executada a comparação com complexidade constante O(1). A linha (2) é executada somente caso a condição na linha (1) seja verdadeira. Se for executada, possui complexidade constante O(1) por ser um comando de atribuição. A linha (4) é executada somente caso a condição na linha (1) seja falsa. A linha (4) possui complexidade O(n - 1) por ser uma repetição de n – 1 passos básicos. A linha (5) possui complexidade constante O(1) por ser um comando de atribuição."
    },
    {
     "t": "p",
     "html": "O(O(condicional) + max (O(então), O(senão)) ⇔ O(senão) = O(n). O(1) ⇔ O(senão) = O(n) ⇔ O( O(1) + max(O(1),O(n)) – ⇔ O(O(1) + O(n)) ⇔ O(n)"
    },
    {
     "t": "h3",
     "html": "Comentários"
    },
    {
     "t": "p",
     "html": "1 - Por que o max(O(1), O(n)) resultou em O(n)? Esse é um caso de componentes disjuntivas, conforme visto em Princípio da absorção . Como está sendo tratado sempre o pior caso, precisa-se obter o pior caso entre o “então” e o “senão”, no caso é O(n)."
    },
    {
     "t": "p",
     "html": "2 – Por que O(O(1) + O(n)) resultou em O(n)? Pelo princípio da absorção apresentado em Componentes disjuntivas, o O(1) pode ser absorvida pelo O(n) pela maior ordem."
    },
    {
     "t": "h3",
     "html": "Repetições indefinidas"
    },
    {
     "t": "p",
     "html": "A complexidade nunca é maior do que o tempo do teste da condição multiplicado pelo número máximo possível de execução da iteração e pela complexidade de cada iteração A complexidade gera a seguinte fórmula: O(O(condicionalrepetição) + O(O(númerorepeticoes).O(comandosrepeticao))) Exemplo 1 A complexidade da repetição é O(n) (1) enqto a &lt; n faça - O(1) comparação e O(n) da repetição (2) a = a*(i+j) – O(1)"
    },
    {
     "t": "h3",
     "html": "Chave de resposta"
    },
    {
     "t": "p",
     "html": "Na linha (1) é executada a comparação da repetição como valor constante O(1) e O(n) vezes o máximo de execução da estrutura de repetição. Na linha (2) é executada a atribuição com valor constante O(1)."
    },
    {
     "t": "p",
     "html": "O(O(1) + O(O(n).O(1))) ⇔ O(1 + O(n)) ⇔ O(1 + n) ⇔O(n)"
    },
    {
     "t": "h3",
     "html": "Chamadas às sub-rotinas"
    },
    {
     "t": "p",
     "html": "A sub-rotina deve ser analisada primeiro e depois ter suas unidades de tempo incorporadas ao programa que a chamou."
    },
    {
     "t": "p",
     "html": "Exemplo 1 A complexidade da chamada é O(n) (1) a = a + 1 - O(1) Soma (a,b) - O(n)"
    },
    {
     "t": "h3",
     "html": "Chave de resposta"
    },
    {
     "t": "p",
     "html": "Na linha (1) é executada a atribuição com complexidade constante O(1). Na linha (2) é executada a chamada da sub-rotina Soma(a,b) com complexidade O(n)."
    },
    {
     "t": "p",
     "html": "O(O(linha1) + O(Soma(a,b)) ⇔ O(O(1) + (O(n)) ⇔ O(n)"
    }
   ]
  },
  {
   "id": "exemplo-de-calculo-de-complexidades",
   "modulo": "Módulo 4 · Análise da complexidade dos algoritmos",
   "titulo": "Exemplo de cálculo de complexidades",
   "blocos": [
    {
     "t": "p",
     "html": "A partir das regras definidas para cada estrutura algorítmica da Complexidades pessimistas de estruturas algorítmicas, serão apresentados diversos exemplos práticos para o cálculo do O para a complexidade de pior caso dos algoritmos."
    },
    {
     "t": "h3",
     "html": "Exemplo função minmax"
    },
    {
     "t": "p",
     "html": "Veja esse algoritmo para o cálculo dos valores mínimo e máximo de um vetor, foi adaptado de Laira, 2013."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "Funcão MinMax(tabela : Inteiros)\n(1) p = 0\n(2) min = tabela [p]\n(3) max = tabela [p]\n(4) para i de p + 1 até q faça\n(5)   se tabela[ i ] &gt; max\n(6)     então max = tabela[ i ]\n(7)   se tabela[ i ] &lt; min\n(8)     então min = tabela[ i ]\n(9) fim-para\n(10) retorne MinMax(min,max)"
    },
    {
     "t": "p",
     "html": "O ideal é dividir por componentes do algoritmo para se obter o valor da complexidade. linha1 linha2 linha3 O(O(linha1), O(linha2), O(linha3) = O(1) + O (1) + O (1) ⇔ O (1 + 1 + 1) ⇔ O(3) ⇔ O(1) – Complexidade constante de atribuição. linha5 linha6 ."
    },
    {
     "t": "p",
     "html": "O(linha5) + O(linha6) = O(1) + O(1) ⇔ O(2) ⇔ O(1) – A linha 5 é uma condição com complexidade constante; A linha 6 é uma atribuição com complexidade constante. linha7 linha8 O(linha7) + O(linha8) = = O(1) + O(1) ⇔ O(2) ⇔ O(1) – A linha 7 é uma condição com complexidade constante; A linha 8 é uma atribuição com complexidade constante."
    },
    {
     "t": "p",
     "html": "O(para linha4 ... linha8) linha5...linha8 p) equivale a vois são n vassos da iteracão O(para linha4 … linha8) = O( q - p) . O(linha5...linha8) ⇔ O (q – p) equivale a O(n) pois são n passos da iteração ⇔ O(n).O(1) ⇔ O(n) - É uma repetição de n passos como duas condicionais."
    },
    {
     "t": "p",
     "html": "O(linha10) = O(1) – Retorno da função possui complexidade constante. nara linha1..linha3 nara linha linha 8 linha 10 O(minxmax) = O(para linha1...linha3) + O(para linha4 … linha8) + O(linha10) ⇔ O(1) + O(n) + O(1) ⇔ O(1+n+1) ⇔ O(n+ 2) ⇔ O(n) – São componentes conjuntivos que são sempre executados."
    },
    {
     "t": "h3",
     "html": "Operação com matrizes"
    },
    {
     "t": "p",
     "html": "Confira como é feita a operação."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "Procedimento OperacaoMatriz()\n(1)i, j: inteiro\n(2)A: vetor inteiro de n posicoes\n(3)i = 1\n(4)enquanto (i &lt; n) faca\n(5)    A[i] = 0\n(6)    i = i + 1\n(7)para i = 1 ate n faca\n(8).  para j = 1 ate n faca\n(9).    A[i] = A[i] + (i*j)\n(10)fim"
    },
    {
     "t": "h3",
     "html": "Cálculo da complexidade"
    },
    {
     "t": "p",
     "html": "É feito da seguinte forma: linha3 O(linha3) = O(1) – complexidade constante de uma atribuição para linha4...linha6 linha4 linha5 linha6 linha4 linha5 linha6 O(para linha4...linha6) – O(linha4) . (O(linha5) + O(linha6)) ⇔ O(linha4) = O(n) – A repetição é executada n vezes ⇔ O(linha5) + O(linha6) ⇔ O(1) + O(1) ⇔ O(1) ⇔ O(n)."
    },
    {
     "t": "p",
     "html": "O(1) ⇔ O(n) – Estrutura de repetição executada n vezes com complexidade constante para cada repetição. bara linha7...linha9) linha7 linha8 linha9 linha7 7 6 EE linha8 linha9 O(para linha7...linha9) – O(linha7) . O(linha8) . O(linha9) ⇔O(linha7) = O(n) ⇔O(linha8) = O(n) ⇔O(linha9) = O(1) – Atribuição complexidade constante ⇔O(n) . O(n) . O(1) ⇔O(n.n.1) ⇔O(n2) oneracaomatriz linha 3 nara linha 4. linha 6 nara linha . linha 9 O(operacaomatriz) = O(linha3) + O(para linha4...linha6) + O(para linha7...linha9) ⇔ O(1) + O(n) + O(n2) ⇔ O(1 + n + n2) ⇔ Considerando apenas a variável com maior ordem, o resultado é O(n2)."
    }
   ]
  },
  {
   "id": "funcoes-importantes-na-complexidade",
   "modulo": "Módulo 4 · Análise da complexidade dos algoritmos",
   "titulo": "Funções importantes na complexidade",
   "blocos": [
    {
     "t": "p",
     "html": "Após a análise do algoritmo, é importante entender as complexidades obtidas para se buscar algoritmos mais otimizados para o problema. Sempre considerar n como o tamanho das entradas."
    },
    {
     "t": "p",
     "html": "Constante:"
    },
    {
     "t": "p",
     "html": "O algoritmo, independentemente do tamanho de n, operações executadas um número fixo de vezes."
    },
    {
     "t": "p",
     "html": "Logarítmica:"
    },
    {
     "t": "p",
     "html": "Essa complexidade, segundo Cormen (2012), é típica de algoritmos que resolvem um problema transformando-o em problemas menores (dividir para conquistar). Para dobrar log2 n é preciso fazer log2 n2. A base também muda pouco os valores: log2 n = 20 e log10 n = 6 para n = 1.000.000."
    },
    {
     "t": "p",
     "html": "Linear:"
    },
    {
     "t": "p",
     "html": "Algoritmos com essa complexidade, em geral, executam uma certa quantidade de operações sobre cada um dos elementos de entrada. A melhor situação para quando é preciso processar n elementos de entrada e obter n elementos de saída."
    },
    {
     "t": "p",
     "html": "Log Linear (ou n-log-n): n."
    },
    {
     "t": "p",
     "html": "Essa complexidade é comum em algoritmos que resolvem um problema transformando-o em problemas menores, resolvem cada um de forma independente e depois juntam as soluções."
    },
    {
     "t": "p",
     "html": "Quadrática:"
    },
    {
     "t": "p",
     "html": "Essa complexidade ocorre frequentemente quando os dados são processados aos pares, com laços de repetição aninhados. Sempre que n dobra, o tempo de execução é multiplicado por 4. Esses algoritmos podem ser úteis para resolver problemas de tamanho relativamente pequeno."
    },
    {
     "t": "p",
     "html": "Cúbica Ocorre em multiplicações de matrizes, com três estruturas de repetição aninhadas. Sempre que n dobra, o tempo de execução é multiplicado por 8. Podem ser úteis para resolver problemas de tamanho relativamente pequeno (ou quando não se tem outra opção!)."
    },
    {
     "t": "p",
     "html": "Exponencial:"
    },
    {
     "t": "p",
     "html": "Essa complexidade geralmente ocorre quando se usa um algoritmo como uma solução de força bruta. Para o caso 2n, sempre que n dobra, o tempo de execução é elevado ao quadrado. Esses algoritmos não têm utilidade do ponto de vista prático."
    },
    {
     "t": "p",
     "html": "Fatorial:"
    },
    {
     "t": "p",
     "html": "Normalmente, é apresentado como complexidade exponencial, apesar de o fatorial ter comportamento muito pior. Geralmente, ocorre quando se usa uma solução de força bruta. Para n = 20, o fatorial de n! é igual 2.41018, para o dobro n = 40, o fatorial de n! é igual 8.21047. Definitivamente, não são úteis do ponto de vista prático."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e conheça mais sobre como analisar a complexidade dos algoritmos."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-4",
   "modulo": "Módulo 4 · Análise da complexidade dos algoritmos",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Numa competição de programação, ganhava mais pontos o time que apresentasse o algoritmo mais eficiente para resolver o pior caso de um determinado problema. A complexidade assintótica (notação Big O) dos algoritmos elaborados está ilustrada na tabela abaixo. Escolha a alternativa que indique a colocação dos times na competição: Time Competição Branco O(n20) Amarelo O(nlogn) Azul O(1) Verde O(n!) Vermelho O(2n) Tabela: exercício Marcelo Nascimento Costa",
     "alternativas": [
      {
       "letra": "A",
       "html": "Amarelo, Azul, Branco, Vermelho, Verde"
      },
      {
       "letra": "B",
       "html": "Vermelho, Verde, Branco, Amarelo"
      },
      {
       "letra": "C",
       "html": "Azul, Amarelo, Vermelho, Branco, Verde"
      },
      {
       "letra": "D",
       "html": "Azul, Amarelo, Branco, Vermelho, Verde"
      }
     ],
     "correta": "D",
     "explicacao": "A questão aborda um conceito importante da ordem da complexidade assintótica das funções. Pelo resultado, as complexidades assintóticas funções ordenadas ficaram da seguinte forma: O(1) &lt; O(nlogn) &lt; O(n20) &lt; O(2n) &lt; O(n!)."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Gere a complexidade pessimista do algoritmo de ordenação abaixo:<br><code style=\"white-space:pre-wrap\">Ordena(int vet[], int n){\n  (1) int i, pos, aux;\n  (2) para (i = 0;i &lt; n; i++) {\n     (3) pos = i;\n     (4) para (j = i + 1;j &lt; n;j++ )\n   (5) se (vet [pos] &gt; vet [j])\n      (6) pos = j;\n    (7) se (pos &lt;&gt; i) {\n     (8) aux = vet[i];\n     (9) vet[i] = vet[pos];\n     (10) vet[pos] = aux;\n     }\n   }\n}</code>",
     "alternativas": [
      {
       "letra": "A",
       "html": "O(n)"
      },
      {
       "letra": "B",
       "html": "O(n2)"
      },
      {
       "letra": "C",
       "html": "O(n3)"
      },
      {
       "letra": "D",
       "html": "O(nlogn)"
      }
     ],
     "correta": "B",
     "explicacao": "A questão 2 aborda o cálculo da complexidade pessimista, Big O, para um algoritmo de ordenação. São duas repetições aninhadas nas linhas (2) e linha (4), gerando uma complexidade O(n2)."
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
     "html": "Neste conteúdo, exploramos os algoritmos como a base fundamental para o desenvolvimento de software, ressaltando que um bom desenvolvedor deve conhecê-los profundamente e ser capaz de traduzi-los para qualquer linguagem de programação. Abordamos também as estruturas de dados, destacando sua importância para a resolução de uma ampla gama de problemas reais e matemáticos. Além de serem de fácil aprendizado e implementação, essas estruturas se mostram ferramentas poderosas para solucionar questões computacionais de forma eficiente."
    },
    {
     "t": "p",
     "html": "Avançando, estudamos a análise de algoritmos, área essencial para apoiar soluções voltadas a problemas computacionalmente complexos, como a escolha da melhor rota entre múltiplos pontos, a determinação do menor caminho em um mapa, a busca de soluções para equações ou a ordenação de grandes volumes de dados. Discutimos como a análise de algoritmos permite avaliar, de forma criteriosa, parâmetros como tempo de execução e uso de memória, com o objetivo de encontrar soluções otimizadas que atendam a contextos de grande escala."
    },
    {
     "t": "p",
     "html": "Por fim, enfatizamos que a análise de algoritmos é particularmente relevante quando se trabalha com entradas de dados muito extensas, nas quais a escolha da abordagem correta pode ser determinante para a viabilidade da solução. Exemplos práticos, como o cálculo da melhor rota de um ônibus que precisa percorrer dez bairros com dezenas de ruas cada, ilustram a aplicação concreta desses conceitos. Dessa forma, o conteúdo ofereceu uma visão integrada entre teoria e prática, capacitando para o uso de algoritmos e estruturas de dados na construção de soluções eficazes e otimizadas."
    },
    {
     "t": "h3",
     "html": "Podcast"
    },
    {
     "t": "p",
     "html": "Para encerrar, ouça sobre a análise de algoritmo."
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
     "html": "Sobre algoritmos aplicados a uma linguagem de programação, Projeto de Algoritmos com Implementações em Java e C++, na página DCC.UFMG."
    },
    {
     "t": "p",
     "html": "Sobre o cálculo de complexidade dos algoritmos, listas de exercícios dos livros Algoritmos: Teoria e Prática, de Cormen et al. e Complexidade de Algoritmos, de Toscani e Veloso."
    },
    {
     "t": "p",
     "html": "Sobre pior caso, melhor caso e caso médio, os livros de Cormen et al. e Toscani e Veloso utilizados neste tema."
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
     "html": "Ascencio, A. F. G.; Campos, E. A. V. de. Fundamentos da Programação de Computadores: Algoritmos, Pascal, C, C++. 3. ed. São Paulo: Pearson, 2012."
    },
    {
     "t": "p",
     "html": "Barrere, E. Análise e Projeto de Algoritmos, Notas de Aula. In: UFJF. Consultado em meio eletrônico em: 24 set. 2020."
    },
    {
     "t": "p",
     "html": "Cormen, T. H. et al. Algoritmos: Teoria e Prática. 3. ed. São Paulo: LTC, 2017, cap. 1 ‒ 3."
    },
    {
     "t": "p",
     "html": "Enrooth, E. How often does Google update search results?. In: HDWebPros. Consultado em meio eletrônico em: 24 set. 2020."
    },
    {
     "t": "p",
     "html": "Feofiloff, P. Análise de Algoritmos. In: IME. Consultado em meio eletrônico em: 24 set. 2020."
    },
    {
     "t": "p",
     "html": "Forbellone, A. L; Eberspacher, H. Lógica de Programação: A construção de Algoritmos e Estruturas de Dados. 3. ed. São Paulo: Pearson, 2005."
    },
    {
     "t": "p",
     "html": "Manzano, J. A. N. G.; Oliveira, J. F. de. Algoritmos – Lógica para Desenvolvimento de Programação de Computadores. 28. ed. São Paulo: Érica, 2016."
    },
    {
     "t": "p",
     "html": "Ponti, M. Análise de Algoritmos, Notas de Aula. In: ICMC.USP. Consultado em meio eletrônico em: 24 set. 2020."
    },
    {
     "t": "p",
     "html": "QCONCURSOS. Questões de Concursos. In: QConcursos. Consultado em meio eletrônico em: 24 set. 2020."
    },
    {
     "t": "p",
     "html": "Toscani, L.; Veloso, P. et al. Complexidade de Algoritmos. (Coleção Livros Didáticos UFRGS, v. 13). 3. ed. São Paulo: Bookman, 2012, cap. 1 ‒ 3."
    }
   ]
  }
 ]
};
