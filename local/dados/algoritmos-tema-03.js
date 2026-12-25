window.TEMAS = window.TEMAS || {};
window.TEMAS["algoritmos-tema-03"] = {
 "disciplina": "Algoritmos e Complexidade",
 "tema": "Tema 3 - Recursividade",
 "subtitulo": "Conceitos introdutórios às definições recursivas, tais como sequências, funções, conjuntos; Implementação da recursividade; Recursividade aninhada e Recursão indireta; Comparação entre a iteração x recursividade e Exemplos de funções recursivas.",
 "autor": "Prof. Marcelo Nascimento Costa",
 "online": "",
 "capa": "imagens/algoritmos-tema-03/capa.jpg",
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
     "html": "Apresentar os conceitos básicos para o entendimento das definições recursivas, diferenciar algoritmos interativos dos recursivos e identificar os problemas que podem ocorrer ao se empregar algoritmos recursivos."
    },
    {
     "t": "h3",
     "html": "Preparação"
    },
    {
     "t": "p",
     "html": "Antes de iniciar o conteúdo, tenha à mão um livro de Matemática do Ensino Médio que apresente os conceitos de funções matemáticas, como fatorial, somatórios, teoria de conjuntos, sequências e séries. Preferencialmente, também tenha um computador com um ambiente para compilar e executar programas escritos na linguagem de programação C. . Para que você possa acompanhar melhor os exemplos, baixe os arquivos com os exemplos apresentados clicando aqui."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "p",
     "html": "Definir recursividade."
    },
    {
     "t": "p",
     "html": "Identificar as situações de uso da recursividade."
    },
    {
     "t": "p",
     "html": "Identificar a utilização de funções recursivas através de exemplos."
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "A recursividade é uma ferramenta poderosa para resolução de diversos problemas na computação. Alguns, que seriam solucionados com algoritmos complexos e difíceis de entender, conseguem ser resolvidos de forma elegante e bem mais simples."
    },
    {
     "t": "p",
     "html": "A partir do momento que se entende a definição recursiva de um algoritmo, a sua implementação se torna bastante simples. Alguns pontos, porém, devem ser considerados para a implementação de algoritmos recursivos, por exemplo, a grande utilização da pilha da memória do computador, levando a estouros da capacidade de memória. É fundamental, portanto, testar os limites dos valores a serem inseridos nesses algoritmos e entender em que tipos de aplicações devemos utilizar funções recursivas ou programas iterativos."
    },
    {
     "t": "p",
     "html": "Diversos problemas complexos da computação são resolvidos utilizando programação dinâmica e/ou paradigmas de programação funcional. Essas técnicas e paradigmas são todas baseadas em programação recursiva, o que torna obrigatório o conhecimento adequado da recursividade."
    }
   ]
  },
  {
   "id": "definindo-recursividade",
   "modulo": "Módulo 1 · Recursividade",
   "titulo": "Definindo recursividade",
   "blocos": [
    {
     "t": "p",
     "html": "Em algumas situações da Matemática, é bastante complexo definir o valor de um objeto explicitamente, sendo mais fácil defini-lo recursivamente, de forma que a solução inicial faça parte para descobrir a próxima solução de um item, e assim por diante."
    },
    {
     "t": "p",
     "html": "Para uma formalização de definições recursivas, podemos considerar o seguinte:"
    },
    {
     "t": "p",
     "html": "Na definição recursiva, também chamada de indutiva, o item que está sendo definido aparece como parte da definição. Esse procedimento funciona porque as definições recursivas são formadas por duas partes:"
    },
    {
     "t": "h3",
     "html": "1. Uma base, que determina explicitamente alguns casos simples do item que está sendo"
    },
    {
     "t": "h3",
     "html": "definido."
    },
    {
     "t": "h3",
     "html": "2. Um passo indutivo ou recursivo, no qual outros casos do item que está sendo definido são"
    },
    {
     "t": "h3",
     "html": "determinados em termos dos casos anteriores."
    },
    {
     "t": "p",
     "html": "Segundo Oliveira (2020), a recursão pode ser usada para definir sequência de objetos, funções de objetos e conjuntos."
    }
   ]
  },
  {
   "id": "sequencias",
   "modulo": "Módulo 1 · Recursividade",
   "titulo": "Sequências",
   "blocos": [
    {
     "t": "p",
     "html": "De acordo com Vidal (2020), uma sequência é uma lista de objetos, enumerados, segundo uma ordem. O denota o késimo elemento da sequência. Uma sequência recursiva explicita seu primeiro valor (ou primeiros valores) e define outros valores na sequência em termos dos valores iniciais."
    },
    {
     "t": "p",
     "html": "Utilizando definição:"
    },
    {
     "t": "p",
     "html": "Passo 1 - o elemento base indica que Passo 2 - o passo recursivo 2 é apresentado com Passo 3-o passo recursivo 3 é apresentado como A seguir, alguns exemplos de sequências recursivas."
    },
    {
     "t": "p",
     "html": "Sequência de potências de 2:"
    },
    {
     "t": "h3",
     "html": ", para"
    },
    {
     "t": "p",
     "html": "No entanto, uma sequência também pode ser definida de forma recursiva."
    },
    {
     "t": "p",
     "html": "A partir do 1º termo e de uma regra para encontrar um termo da sequência a partir do anterior, ou seja: gerando a seguinte sequência:"
    },
    {
     "t": "p",
     "html": "Sequência aritmética T:"
    },
    {
     "t": "p",
     "html": "1."
    },
    {
     "t": "p",
     "html": "2. para Esta sequência é recursiva, ou seja, a sequência dos termos é obtida a partir do 1º termo."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "É importante ressaltar que quando definimos uma sequência recursivamente, podemos usar indução para provar resultados sobre ela. Nos exemplos anteriores, foi utilizada, como recurso, a indução para se obter o próximo valor da sequência recursiva."
    }
   ]
  },
  {
   "id": "funcoes",
   "modulo": "Módulo 1 · Recursividade",
   "titulo": "Funções",
   "blocos": [
    {
     "t": "p",
     "html": "A definição recursiva de uma função cujo domínio é o conjunto dos inteiros não negativos consiste em duas etapas semelhantes a todas as definições recursivas:"
    },
    {
     "t": "h3",
     "html": "Passo básico"
    },
    {
     "t": "h3",
     "html": "Passo recursivo"
    },
    {
     "t": "p",
     "html": "Especificar o valor da função em zero."
    },
    {
     "t": "p",
     "html": "Fornecer uma regra para encontrar o valor da função em um inteiro a partir dos seus valores em inteiros menores."
    },
    {
     "t": "p",
     "html": "Esta definição, segundo Freitas (2020), é chamada de recursiva ou ainda de indutiva."
    },
    {
     "t": "p",
     "html": "Exemplo 1:"
    },
    {
     "t": "p",
     "html": "Suponha que f é definida recursivamente por:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-03/fig-p5_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Encontre e ."
    },
    {
     "t": "p",
     "html": "Solução:"
    },
    {
     "t": "p",
     "html": "Exemplo 2:"
    },
    {
     "t": "p",
     "html": "Encontre e se é definida recursivamente por:"
    },
    {
     "t": "p",
     "html": "; para para a função:"
    },
    {
     "t": "p",
     "html": "Solução:"
    },
    {
     "t": "p",
     "html": "Exemplo 3:"
    },
    {
     "t": "p",
     "html": "Encontre e se é definida recursivamente por:"
    },
    {
     "t": "p",
     "html": "; para para a função:"
    },
    {
     "t": "p",
     "html": "Solução:"
    },
    {
     "t": "h3",
     "html": "Exemplos de funções como definições recursivas"
    },
    {
     "t": "p",
     "html": "A função fatorial é um exemplo clássico da definição recursiva, pela própria definição do fatorial de um número ser o fatorial do número multiplicado pelo fatorial do número menos , e assim, sucessivamente."
    },
    {
     "t": "p",
     "html": "Pela definição matemática:"
    },
    {
     "t": "p",
     "html": "O fatorial do inteiro 5 é calculado da seguinte forma:"
    },
    {
     "t": "p",
     "html": "."
    },
    {
     "t": "p",
     "html": "Utilizando a definição recursiva para funções, temos o seguinte resultado:"
    },
    {
     "t": "p",
     "html": "Solução:"
    },
    {
     "t": "p",
     "html": "Definição recursiva:"
    },
    {
     "t": "p",
     "html": "Avaliando para o caso :"
    },
    {
     "t": "h3",
     "html": "Indução matemática"
    },
    {
     "t": "p",
     "html": "O princípio da indução matemática garante que funções definidas recursivamente ficam bem definidas."
    },
    {
     "t": "p",
     "html": "Considerando que, para todo inteiro positivo, o valor da função neste inteiro é determinado de forma não ambígua, ou seja, obtemos o mesmo valor qualquer que seja o modo de aplicar as duas partes da definição."
    },
    {
     "t": "p",
     "html": "Segundo Freitas (2020), em algumas definições, os valores da função nos primeiros k inteiros positivos são especificados. E então é fornecida uma regra para determinar o valor da função em inteiros maiores a partir dos seus valores em alguns ou todos os inteiros que o precedem."
    },
    {
     "t": "p",
     "html": "O princípio da indução forte garante que tais definições produzem funções bem definidas. Nos exemplos do fatorial para funções e sequências, são fornecidas as regras que levam a indução para os restantes dos valores aplicados à função."
    },
    {
     "t": "h3",
     "html": "O problema de Fibonacci"
    },
    {
     "t": "p",
     "html": "Os números de Fibonacci formam uma sequência infinita de números naturais, sendo que, a partir do terceiro, os números são obtidos através da soma dos dois números anteriores."
    },
    {
     "t": "p",
     "html": "De acordo com Costa (2020), a sequência definida por Fibonacci inicia-se com 1 e 1, mas por convenção, pode-se definir , isto é, que a sequência começa em 0 e 1."
    },
    {
     "t": "p",
     "html": "Em termos matemáticos, a sequência é definida recursivamente pela fórmula a seguir, sendo o primeiro termo :"
    },
    {
     "t": "p",
     "html": "Exemplo Encontre os números de Fibonacci e ."
    },
    {
     "t": "p",
     "html": "Solução Seguindo a definição:"
    },
    {
     "t": "h3",
     "html": "Somatório"
    },
    {
     "t": "p",
     "html": "Peternelli (2020), explica que o somatório é a adição de uma sequência de quaisquer tipos de números, chamados parcelas ou somando; o resultado é sua soma ou total. O somatório de uma sequência de um único elemento tem como resultado o próprio elemento, enquanto o de uma sequência vazia − sem elementos − resulta, por convenção, em 0."
    },
    {
     "t": "p",
     "html": "Frequentemente, os elementos de uma sequência são definidos através de padrões regulares, como uma função de sua posição na sequência."
    },
    {
     "t": "p",
     "html": "O somatório é denotado por meio da notação:"
    },
    {
     "t": "p",
     "html": "Em que: i é o índice do somatório. é uma variável indexada que representa cada termo do somatório. é o índice inicial (ou limite inferior). n é o índice final (ou limite superior)."
    },
    {
     "t": "p",
     "html": "Segundo Peternelli (2020), a expressão sob o símbolo de somatório significa que o índice i começa igual a m . Este é incrementado em uma unidade a cada termo subsequente, terminando quando ."
    },
    {
     "t": "h3",
     "html": "Número de termos do somatório"
    },
    {
     "t": "p",
     "html": "É uma forma de se descobrir a quantidade de itens que serão executados na definição recursiva."
    },
    {
     "t": "p",
     "html": "O número de termos da expressão resultante será dado por , onde: é o número de termos do somatório expandido. é o índice final (ou limite superior). é o índice inicial (ou limite inferior). é o número de restrições as quais o intervalo está submetido."
    },
    {
     "t": "p",
     "html": "O número de termos da expressão resultante terá:"
    },
    {
     "t": "p",
     "html": ", ou seja, 5 termos:"
    }
   ]
  },
  {
   "id": "conjuntos",
   "modulo": "Módulo 1 · Recursividade",
   "titulo": "Conjuntos",
   "blocos": [
    {
     "t": "p",
     "html": "Os conjuntos são uma estrutura que possui elementos finitos e desordenados."
    },
    {
     "t": "p",
     "html": "As sequências e as funções possuem uma sequência de objetos ordenados."
    },
    {
     "t": "p",
     "html": "De acordo com Vidal (2020), certos conjuntos podem ser definidos recursivamente, por exemplo, os ancestrais de um ser vivo:"
    },
    {
     "t": "p",
     "html": "Ser vivo Ancestrais Os pais de um ser vivo são seus ancestrais."
    },
    {
     "t": "p",
     "html": "Todo pai de um ancestral também é um ancestral."
    },
    {
     "t": "p",
     "html": "As definições recursivas de conjuntos também têm duas partes:"
    },
    {
     "t": "h3",
     "html": "Passo básico"
    },
    {
     "t": "h3",
     "html": "Passo recursivo"
    },
    {
     "t": "p",
     "html": "Uma coleção inicial de elementos é especificada."
    },
    {
     "t": "p",
     "html": "Regras para formar novos elementos a partir daqueles que já se sabe que estão no conjunto."
    },
    {
     "t": "p",
     "html": "Definições recursivas também podem incluir uma regra de extensão que estipula que um conjunto definido recursivamente não contém nada mais do que:"
    },
    {
     "t": "p",
     "html": "Os elementos especificados no passo básico."
    },
    {
     "t": "p",
     "html": "Ou elementos gerados por aplicações/execuções do passo indutivo, assumiremos que esta regra sempre vale."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Considere o subconjunto S dos inteiros definido por: Passo básico: Passo indutivo: Se e , então Elementos que estão em S : Passo básico: 2 Aplicando o passo indutivo/recursivo: (primeira aplicação do passo indutivo) e (segunda aplicação passo indutivo), e assim por diante."
    },
    {
     "t": "h3",
     "html": "Conjuntos strings"
    },
    {
     "t": "p",
     "html": "Definições recursivas são muito importantes no estudo de strings (uma cadeia de caracteres), pois estas são composições de outras strings. Uma string sobre um alfabeto forma uma sequência finita de símbolos de :"
    },
    {
     "t": "p",
     "html": "0 conjunto : de strings sobre o alfabeto pode ser definido por:"
    },
    {
     "t": "h3",
     "html": "Passo básico"
    },
    {
     "t": "h3",
     "html": "Passo recursivo"
    },
    {
     "t": "p",
     "html": "(contém a string vazia)."
    },
    {
     "t": "p",
     "html": "Se e , então ."
    },
    {
     "t": "p",
     "html": "O passo recursivo estabelece que:"
    },
    {
     "t": "p",
     "html": "Novas strings são produzidas pela adição de um símbolo de ao final das strings já em ."
    },
    {
     "t": "p",
     "html": "A cada aplicação do passo recursivo, são geradas strings contendo um símbolo a mais."
    },
    {
     "t": "p",
     "html": "Exemplo: se : é o conjunto de todas as strings de bits."
    },
    {
     "t": "p",
     "html": "Strings que estão em :"
    },
    {
     "t": "p",
     "html": "◦ ;"
    },
    {
     "t": "p",
     "html": "0 e 1 (primeira aplicação do passo indutivo)."
    },
    {
     "t": "p",
     "html": "◦ 00, 01, 10, 11 (segunda aplicação passo indutivo)."
    },
    {
     "t": "p",
     "html": "◦"
    },
    {
     "t": "h3",
     "html": "Entendendo a recursividade"
    },
    {
     "t": "p",
     "html": "Neste vídeo, conheça o conceito de definição recursiva e em que momento ela pode ser utilizada."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado",
   "modulo": "Módulo 1 · Recursividade",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "A definição recursiva é muito importante para a resolução de diversos problemas matemáticos. Quais afirmações a seguir estão corretas em relação a uma definição recursiva? I. Os matemáticos também denominam de definição indutiva. II. Um passo indutivo ou recursivo, no qual outros casos do item que está sendo definido são determinados em termos dos novos casos inseridos pelo usuário. III. Uma base para determinação de casos simples do item.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Apenas a I"
      },
      {
       "letra": "B",
       "html": "Apenas a II"
      },
      {
       "letra": "C",
       "html": "Apenas a I e a II."
      },
      {
       "letra": "D",
       "html": "Apenas a I e a III."
      },
      {
       "letra": "E",
       "html": "Apenas a III"
      }
     ],
     "correta": "D",
     "explicacao": "A II não retrata a estratégia da definição recursiva que executa em termos dos valores passados inicialmente para a função."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "O algoritmo é executado utilizando a seguinte fórmula recursiva: . Considerando que e , indique qual série está correta para :",
     "alternativas": [
      {
       "letra": "A",
       "html": "0, 1, 1, 2, 3, 5, 8"
      },
      {
       "letra": "B",
       "html": "0, 1, 1, 2, 3, 5, 8, 13"
      },
      {
       "letra": "C",
       "html": "1, 2, 3, 5, 8, 13"
      },
      {
       "letra": "D",
       "html": "0, 2, 3, 8, 13, 21"
      },
      {
       "letra": "E",
       "html": "1, 2, 3, 5, 7, 11"
      }
     ],
     "correta": "B",
     "explicacao": "Portanto, a sequência correta é: ."
    }
   ]
  },
  {
   "id": "recursao",
   "modulo": "Módulo 2 · Usos da recursividade",
   "titulo": "Recursão",
   "blocos": [
    {
     "t": "p",
     "html": "A recursividade é uma característica encontrada em diversas linguagens de programação, como: C, Java, Python, C++, entre outras."
    },
    {
     "t": "p",
     "html": "Uma função recursiva é adequada para resolver problemas matemáticos com definições recursivas, conforme apresentado anteriormente, tais como: Fatorial, série de Fibonacci, problemas com conjuntos e sequência de valores."
    },
    {
     "t": "p",
     "html": "Atualmente, a recursividade se torna bastante importante, pois é a base para a programação dinâmica e para linguagens com paradigma funcional, que são úteis para resolução de problemas computacionais bastante complexos."
    },
    {
     "t": "p",
     "html": "Segundo Costa (2020), as funções recursivas são, em sua maioria, soluções mais elegantes e simples, se comparadas a funções tradicionais ou iterativas, pois executam tarefas repetitivas sem utilizar nenhuma estrutura de repetição − como for ou while."
    },
    {
     "t": "p",
     "html": "Entretanto, essa elegância e simplicidade têm um preço que requer muita atenção em sua implementação."
    }
   ]
  },
  {
   "id": "o-que-e-recursao",
   "modulo": "Módulo 2 · Usos da recursividade",
   "titulo": "O que é recursão?",
   "blocos": [
    {
     "t": "p",
     "html": "Recursão é um método de resolução que envolve quebrar um problema em subproblemas menores e menores, até chegar a um pequeno o suficiente para que possa ser resolvido trivialmente."
    },
    {
     "t": "p",
     "html": "Normalmente, recursão envolve uma função que chama a si mesma. Conforme explicado por Miller e Ranum (2020), essa estratégia é chamada de dividir para conquistar e é utilizada em boa parte dos algoritmos."
    },
    {
     "t": "p",
     "html": "Isso porque a recursão permite escrever soluções elegantes para problemas que, de outra forma, podem ser muito difíceis de programar."
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "Os problemas computacionais, com definições recursivas, são resolvidos de forma bem mais simples que de forma iterativa."
    }
   ]
  },
  {
   "id": "diferenca-entre-um-algoritmo-recursivo-e-iterativo",
   "modulo": "Módulo 2 · Usos da recursividade",
   "titulo": "Diferença entre um algoritmo recursivo e iterativo",
   "blocos": [
    {
     "t": "p",
     "html": "Consideremos o algoritmo para resolução do fatorial. A solução do fatorial se define matematicamente da seguinte forma:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-03/fig-p14_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "fatorial"
    },
    {
     "t": "p",
     "html": "Fórmula matemática do fatorial."
    },
    {
     "t": "p",
     "html": "Pela definição de fatorial, o cálculo do valor de N ! deve ser obtido pelo cálculo de !, que será o caso de parada do cálculo do fatorial."
    },
    {
     "t": "p",
     "html": "O algoritmo recursivo é apresentado a seguir:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1. função fatorial(n: inteiro): inteiro\n2. início\n3.    se n = 0 então\n4.        fatorial = 1\n5.    senão\n6.        fatorial = n * fatorial(n – 1)\n7.    fim se\n8. fim"
    },
    {
     "t": "p",
     "html": "Na linha (3) é definida a condição base para realizar a parada das chamadas recursivas da função. Conforme a definição matemática, o valor do fatorial de é definida como 1 ."
    },
    {
     "t": "p",
     "html": "Se o algoritmo não chegou na condição de parada, a função será chamada novamente na linha (5) para resolução de um problema com valor menor ( ), e assim, sucessivamente."
    },
    {
     "t": "p",
     "html": "O cálculo do fatorial do número 5 , por exemplo, divide-se no cálculo do fatorial do número 4 , do número 3 , até chegar ao cálculo do valor do fatorial de zero, cujo valor é 1."
    },
    {
     "t": "h3",
     "html": "Resolução iterativa do fatorial"
    },
    {
     "t": "p",
     "html": "Conforme explica Costa (2020), para a mesma definição matemática de fatorial mencionada anteriormente, pode-se utilizar uma implementação iterativa, ou seja, utilizando comandos de repetição como: Repita, enquanto e para."
    },
    {
     "t": "p",
     "html": "A seguir, é apresentada uma versão iterativa para o algoritmo fatorial."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  função fatorial (n: inteiro): inteiro\n2      var n, aux : inteiro\n3      início\n4          aux = 1\n5          para i de 1 até n faça\n6              aux = aux * n\n7          fim_para\n8          fatorial = aux\n9      fim"
    },
    {
     "t": "p",
     "html": "Na linha (4), é criada uma variável aux para o armazenamento dos valores do fatorial. Na linha (5), é criado o loop para calcular o fatorial a partir do valor 1 até o n."
    },
    {
     "t": "p",
     "html": "Esse valor é armazenado na variável aux. Na linha (8), o fatorial recebe o valor da variável aux. Comparando as duas versões, percebe-se que o algoritmo recursivo é mais intuitivo, pois implementa diretamente a definição recursiva do fatorial."
    },
    {
     "t": "p",
     "html": "Outro ponto importante, para se indicar a utilização de recursividade, é quando há necessidade de guardar em pilha os estados intermediários para resolução de um problema, como visitar os nós de uma árvore binária ou um algoritmo de ordenação."
    }
   ]
  },
  {
   "id": "as-tres-leis-da-recursao",
   "modulo": "Módulo 2 · Usos da recursividade",
   "titulo": "As três leis da recursão",
   "blocos": [
    {
     "t": "p",
     "html": "De acordo com Miller e Ranum (2020), para se implementar um algoritmo recursivo completo, devem ser obedecidas três leis importantes:"
    },
    {
     "t": "h3",
     "html": "Lei 1 - Um algoritmo recursivo deve ter um caso básico."
    },
    {
     "t": "h3",
     "html": "Lei 2 - Um algoritmo recursivo deve mudar o seu estado e se aproximar do caso básico."
    },
    {
     "t": "h3",
     "html": "Lei 3 - Um algoritmo recursivo deve chamar a si mesmo, recursivamente."
    },
    {
     "t": "p",
     "html": "Confira cada uma das leis."
    },
    {
     "t": "p",
     "html": "Lei 1 Um caso básico é o ponto onde a função será encerrada, e é geralmente um limite superior ou inferior da regra geral da definição recursiva da função. Esse limite é um problema suficientemente pequeno para resolver diretamente. No caso do fatorial, o caso básico é valor do fatorial do número 0, que é definido como 1."
    },
    {
     "t": "p",
     "html": "Lei 2 Para se atender à segunda lei, deve-se haver mudança de estados para que aproxime o algoritmo do caso básico apresentado na lei 1. Para haver a mudança, os dados devem ser alterados para reduzir o problema de alguma forma, utilizando a estratégia do dividir para conquistar, conforme mencionado anteriormente. No caso do fatorial, a progressão natural do problema será diminuir o valor do número a ser calculado o fatorial. Então, o valor será diminuído em uma unidade ( )."
    },
    {
     "t": "p",
     "html": "Lei 3 É a chamada do algoritmo a si mesmo, considerando a própria definição. No caso do fatorial, é chamado da função fatorial com uma unidade a menos (fatorial ), até a finalização do caso básico. A princípio, parece que o algoritmo entrará em loop infinito, no entanto, o problema tem um ponto de parada e é resolvido de forma mais direta."
    }
   ]
  },
  {
   "id": "tipos-de-recursividade",
   "modulo": "Módulo 2 · Usos da recursividade",
   "titulo": "Tipos de recursividade",
   "blocos": [
    {
     "t": "p",
     "html": "Existem alguns tipos mais complexos de recursividade para a resolução de problemas mais elaborados cuja recursão simples não suporta."
    },
    {
     "t": "h3",
     "html": "Recursão em cauda"
    },
    {
     "t": "p",
     "html": "Uma recursão é chamada em cauda quando é o último comando a ser executado em uma função recursiva."
    },
    {
     "t": "p",
     "html": "Por exemplo, na Implementação fatorial recursivo, a função recursiva implementada para o fatorial não é em cauda, pois o retorno da função é multiplicado por n para ser atribuída ao fatorial."
    },
    {
     "t": "p",
     "html": "Para ficar mais clara a recursão em cauda, vamos apresentar, na Função fatorial utilizando recursão em cauda:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  função fatorial (n: inteiro, valor_atual: inteiro) : inteiro\n2      início\n3          se n = 0 então\n4              valor_atual\n5          senão\n6              fatorial = fatorial (n - 1, valor_atual * n)\n7          fim se\n8      fim"
    },
    {
     "t": "p",
     "html": "É importante analisar a pilha de execução para verificar a diferença da recursão em cauda para a recursão comum. Supondo a execução do fatorial de 5:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1 fatorial(5, 1)​\n2 fatorial(4,1 * 5)//i = 5\n3 fatorial(3,5 * 4)//i = 4\n4 fatorial(2, 20 * 3)//i = 3\n5 fatorial(1, 60 *2)//i = 2\n6 fatorial(1, 120 * 1)//i = 1\n7 return 120 //i=0"
    },
    {
     "t": "p",
     "html": "A diferença fundamental é que a própria função armazena o valor do resultado final da execução."
    },
    {
     "t": "p",
     "html": "Para isso, na Função fatorial utilizando recursão em cauda, na linha (6), a própria função é passada para a próxima chamada, mudando a função para ter 2 parâmetros:"
    },
    {
     "t": "p",
     "html": "O primeiro possui o valor do índice para se chegar ao caso básico."
    },
    {
     "t": "p",
     "html": "O segundo possui o valor atual do fatorial."
    },
    {
     "t": "p",
     "html": "Segundo o Programmerinterview.com (2020), uma função é considerada recursiva em cauda se o resultado final da chamada recursiva, no caso 120, for também o resultado final da execução da função. Dessa forma, a última chamada já possui o resultado da função."
    },
    {
     "t": "h3",
     "html": "Recursão indireta"
    },
    {
     "t": "p",
     "html": "As funções podem ser recursivas (invocar a si próprias) indiretamente, fazendo isso através de outras funções: \"P\" pode chamar \"Q\", que chama \""
    },
    {
     "t": "p",
     "html": "\", e assim por diante, até que \""
    },
    {
     "t": "p",
     "html": "\" seja novamente invocada."
    },
    {
     "t": "p",
     "html": "Costa (2020), explica que um exemplo é a análise de expressões matemáticas realizadas, principalmente, por compiladores."
    },
    {
     "t": "p",
     "html": "Suponha que exista um analisador sintático para cada tipo de subexpressão, e tenha uma expressão \""
    },
    {
     "t": "p",
     "html": "\". A função que processa expressões \" + \" chamaria uma segunda função que processaria expressões \"*\", que, por sua vez, chamaria novamente a primeira função que processa \"+\" para resolução da sua parte recebida na execução."
    },
    {
     "t": "p",
     "html": "Seguem exemplos de chamada indireta em duas funções recursivas:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  Função par(x) : boleano\n2      x: inteiro\n3  inicio\n4      Se x = 0 então\n5          retorne (verdadeiro)\n6      Senão\n7          Se x = 1 então\n8              retorne (falso)\n9          senão\n10             retorne (impar(x-1))\n11         fim se\n12     fim se\n13 fim\nplain-text\n1  Função impar(x) : boleano\n2      x: inteiro\n3  inicio\n4      Se x = 0 então\n5          retorne (falso)\n6      Senão\n7          Se x = 1 então\n8              retorne (verdadeiro)\n9          senão\n10             retorne (par(x-1))\n11         fim se\n12     fim se\n13 fim"
    },
    {
     "t": "p",
     "html": "A recursão indireta acontece na linha (10) da função par, invocando a função ímpar, e na linha (10) da função ímpar é feita uma invocação para a função par. Nesse caso, ainda se torna mais problemático o tamanho da pilha na memória, pois são duas funções em paralelo."
    },
    {
     "t": "h3",
     "html": "Recursão aninhada"
    },
    {
     "t": "p",
     "html": "Uma função recursiva pode receber um argumento que inclui outra função recursiva."
    },
    {
     "t": "p",
     "html": "Um exemplo é a função de Ackermann, que por ser aninhada, cresce de forma exponencial, pois internamente ela é chamada novamente como parâmetro de uma chamada. Observe!"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  Função ackermann(n: inteiro, m: inteiro)\n2  inicio\n3      se n = 0 então\n4          retorno m + 1\n5      senão se n &gt; 0 e m = 0 então\n6          ackermann(n - 1, m)\n7      senão\n8          ackermann(n - 1, ackermann(n, m - 1))\n9      fim se\n10 fim"
    },
    {
     "t": "p",
     "html": "Na linha (8), é realizada a recursão aninhada dentro da chamada ackermann ( , . Segundo Abreu (2020), algumas vezes também pode ser chamada de recursão dupla."
    }
   ]
  },
  {
   "id": "quando-nao-empregar-recursividade",
   "modulo": "Módulo 2 · Usos da recursividade",
   "titulo": "Quando não empregar recursividade",
   "blocos": [
    {
     "t": "p",
     "html": "Em alguns momentos, funções recursivas não oferecem mais benefícios do que um simples programa que seja interativo."
    },
    {
     "t": "p",
     "html": "A grande questão, portanto, é saber quando utilizar a recursão ou a iteração. Solucionar alguns problemas através da iteração pode ser bem trabalhoso e demorado, enquanto a recursão exige menos esforço de codificação e lógica."
    },
    {
     "t": "p",
     "html": "Por outro lado, em termos de eficiência, a iteração é mais rápida em muitos casos. Isso porque, em sua forma mais simples e genérica, ela consiste na reexecução de um conjunto de instruções, enquanto que cada chamada recursiva necessita da criação de uma nova sub-rotina em memória − que pode conter endereços de parâmetros e endereço de retorno. Portanto, os valores dos parâmetros não podem ser perdidos e a recursão deve funcionar adequadamente para cada chamada como se fosse uma nova função totalmente à parte da que está em execução. Por isso, uma pilha é utilizada em procedimentos reentrantes."
    },
    {
     "t": "p",
     "html": "Um procedimento reentrante \"é aquele em que é possível ter várias chamadas abertas ao mesmo tempo. Um procedimento recursivo (aquele que chama a si mesmo) é um exemplo do uso desse recurso."
    },
    {
     "t": "p",
     "html": "Stallings, 2010."
    },
    {
     "t": "p",
     "html": "Observe a imagem. abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-03/fig-p19_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Empilhamento em memória de procedimentos chamados."
    },
    {
     "t": "p",
     "html": "Percebe-se, na imagem, que a recursão utiliza bastante memória e tempo de processamento, pois para cada chamada para uma função recursiva, deve-se armazenar o estado da chamada anterior à função até que o caso particular aconteça."
    },
    {
     "t": "h3",
     "html": "Dica"
    },
    {
     "t": "p",
     "html": "Lembre-se de que memória é consumida cada vez que o computador faz uma chamada a uma função. Portanto, com funções recursivas, a memória do computador pode se esgotar rapidamente."
    },
    {
     "t": "p",
     "html": "A vantagem de se utilizar funções recursivas é que elas deixam o código mais legível e mais fácil de entender, com uma estrutura mais parecida com a sua definição."
    },
    {
     "t": "p",
     "html": "Para exemplificar o problema com chamadas recursivas, vamos analisar a chamada a um programa que calcula a sequência de Fibonacci, conforme programa apresentado a seguir:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  // cálculo da sequência de Fibonacci com uso da recursividade\n2  #include\n3  #include\n4\n5  // protótipo de função Fibonacci\n6  int fibonacci(int);\n7  int main()\n8  {\n9      int n, i;\n10     printf(\"Digite a quantidade de termos da série \");\n11     scanf(\"%d\", &amp;n);\n12     printf(\"Sequência de Fibonacci e: \\n\");\n13     for(i = 0; i &lt; n; i++)\n14         printf(\"%d\", fibonacci(i + 1));\n15 }\n16 // função recursiva de Fibonacci\n17 int fibonacci(int num)\n18 {\n19     if (num == 1 || num == 2)\n20         return 1;\n21     else\n22         return fibonacci(num - 1) + fibonacci(num - 2);\n23 }"
    },
    {
     "t": "p",
     "html": "Cada chamada à função Fibonacci que não corresponde a um dos casos base resulta em mais duas chamadas recursivas. Esse número cresce rapidamente, mesmo para números bem pequenos da série."
    },
    {
     "t": "p",
     "html": "O Fibonacci de 31 exige 4.356.617 chamadas à função, enquanto o Fibonacci de 32 exige 7.049.155, ou seja, 2.692.538 chamadas adicionais à função."
    },
    {
     "t": "p",
     "html": "Logo, é interessante evitar programas recursivos no estilo de Fibonacci que resultam em uma “explosão” exponencial de chamadas. Isso porque, a cada chamada recursiva da função, ela é adicionada a uma pilha; da mesma forma, a cada término da função, ela é desempilhada."
    },
    {
     "t": "p",
     "html": "Esse empilhamento e desempilhamento repetitivo consome tempo, fazendo com que o mesmo programa implementado iterativamente venha a ser mais rápido que o recursivo (embora, por outro lado, provavelmente não seja de compreensão e manutenção tão simples)."
    },
    {
     "t": "p",
     "html": "Além disso, a pilha de funções apresenta um tamanho máximo, limitando, assim, o uso de recursões que mantenham muitas funções na pilha (como o Fibonacci de um número grande)."
    },
    {
     "t": "p",
     "html": "A imagem descreve essa “explosão” exponencial de chamadas para o cálculo de Fibonacci (4): abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-03/fig-p21_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Cálculo de Fibonacci."
    },
    {
     "t": "h3",
     "html": "Chamadas recursivas na memória"
    },
    {
     "t": "p",
     "html": "Neste vídeo, conheça as chamadas recursivas na memória."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-2",
   "modulo": "Módulo 2 · Usos da recursividade",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Suponha que você precisa escrever uma função recursiva para calcular o fatorial de um número. A função fat ( n ) retorna - 1 * n - 2 * , no qual o fatorial de zero é definido como 1. Qual seria o caso básico mais apropriado?",
     "alternativas": [
      {
       "letra": "A",
       "html": "n == 0"
      },
      {
       "letra": "B",
       "html": "n == 1"
      },
      {
       "letra": "C",
       "html": "n &gt;= 0"
      },
      {
       "letra": "D",
       "html": "n &lt;= 1"
      },
      {
       "letra": "E",
       "html": "n == 2"
      }
     ],
     "correta": "A",
     "explicacao": "O caso básico para a função fatorial é para o cálculo do fatorial 0, portanto, o caso básico será para quando n for igual a 0, e a função deve estar preparada para responder com valor 1."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "(FCC − 2015 − DPE/SP − Programador) O uso da recursividade geralmente permite uma descrição mais clara e concisa dos algoritmos. Em relação aos conceitos e utilização de recursividade, é correto afirmar:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Um compilador implementa um procedimento recursivo por meio de um deque, no qual são armazenados os dados usados em cada chamada de um procedimento que ainda não terminou de processar."
      },
      {
       "letra": "B",
       "html": "Uma exigência fundamental é que a chamada recursiva a um procedimento P esteja sujeita a uma condição B, que não deve ser satisfeita em nenhum momento da execução."
      },
      {
       "letra": "C",
       "html": "Algoritmos recursivos são apropriados quando o problema a ser resolvido ou os dados a serem tratados são definidos em termos recursivos, pois isso garante sempre a melhor solução para resolver o problema."
      },
      {
       "letra": "D",
       "html": "Apenas os dados não globais vão para o deque de controle, pois o estado corrente da computação deve ser registrado, para que possa ser recuperado de uma nova ativação de um procedimento recursivo."
      },
      {
       "letra": "E",
       "html": "Na prática, é necessário garantir que o nível mais profundo de recursão seja finito e que também possa ser mantido pequeno, pois em cada ativação recursiva de um procedimento P, uma parcela de memória é requerida."
      }
     ],
     "correta": "E",
     "explicacao": "É vital que a quantidade de chamadas recursivas seja finita, pois funções recursivas utilizam bastante memória."
    }
   ]
  },
  {
   "id": "exemplificando-recursao",
   "modulo": "Módulo 3 · Exemplos de funções recursivas",
   "titulo": "Exemplificando recursão",
   "blocos": [
    {
     "t": "p",
     "html": "Agora, serão apresentados alguns exemplos de algoritmos que utilizam procedimentos recursivos para a resolução de problemas computacionais."
    },
    {
     "t": "p",
     "html": "O primeiro problema que vamos tratar é o da determinação da soma dos n primeiros números:"
    },
    {
     "t": "p",
     "html": "Isso poderia ser feito pelo trecho algoritmo na Declaração de variáveis, no qual todas as variáveis são supostamente declaradas como inteiras."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  início\n2      soma &lt;- 0;\n3      ind &lt;- 1;\n4      enquanto ind &lt;= n faça\n5          início\n6              soma &lt;- soma + ind;\n7              ind &lt;- ind + 1;\n8          fim;\n9      sigma &lt;- soma;\n10 fim."
    },
    {
     "t": "p",
     "html": "Esse mesmo resultado poderia ser obtido como nos trechos do algoritmo principal e do procedimento recursivo denominado de calcSigma."
    },
    {
     "t": "p",
     "html": "Primeiramente, vamos à descrição do Programa principal calcSigma:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  início\n2      soma &lt;- 0;\n3      ind &lt;- 1;\n4      execute calcSigma;\n5      sigma &lt;- soma;\n6  fim."
    },
    {
     "t": "p",
     "html": "A seguir, o procedimento recursivo calcSigma:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  proc calcSigma\n2      Se i &lt;= n\n3          Então\n4              início\n5                  soma &lt;- soma + 1;\n6                  ind &lt;- ind + 1;\n7                  execute calcSigma;\n8              fim\n9          Senão\n10             retorne;\n11     fim-se;"
    },
    {
     "t": "p",
     "html": "Desta forma, teremos um cálculo iterativo executado por um procedimento recursivo, o que pode ser feito de maneira geral."
    },
    {
     "t": "p",
     "html": "Vejamos um exemplo, apresentado na Figura 14, para o cálculo da raiz quadrada. Neste procedimento, o que se faz para achar a raiz de é partir de um número qualquer , menor do que , como aproximação inicial do valor da raiz."
    },
    {
     "t": "p",
     "html": "Se é igual a (a menos de uma tolerância indicada), então é uma boa aproximação da raiz. Senão, repete-se o processo, usando como nova aproximação a média aritmética entre e ."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  proc raiz : real(x : real, r : real, tol : real)\n2      Se | x – r2 | &lt;= tol\n3          Então\n4              retorne r;\n5          Senão;\n6              retorne raiz(x, (x / r + r) / 2, tol);\n7      fim-se;"
    },
    {
     "t": "p",
     "html": "O procedimento, apresentado a seguir, faz a extração de uma subcadeia:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  proc subcadeia : cadeia(c: cadeia, p: int, n: int)\n2      Se n = 0\n3          Então\n4              retorne \" '\"\n5          Senão;\n6              Se p &gt; 1\n7                  Então\n8                      retorne subcadeia(cont c, p - 1, n)\n9                  Senão\n10                     retorne subcadeia(cont c, 1, n - 1);\n11             fim-se;\n12     fim-se;"
    },
    {
     "t": "p",
     "html": "A seguir, um exemplo de procedimento recursivo para realizar a soma de elementos de um vetor, onde n &lt;=n úmero de elementos do vetor v:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  proc somavet : int(v: vetor, n: int)\n2      Se n = 0\n3          Então\n4              retorne 0;\n5          Senão;\n6              retorne v[n] + somavet(v, n - 1)"
    },
    {
     "t": "p",
     "html": "O exemplo, seguinte mostra a pesquisa de valor em um vetor por pesquisa binária."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  proc pesqbin : log(v: vet[1...10]: real, r: real)\n2  var\n3      i, j: int;\n4  início\n5      retorne pesqrec(1, 10);\n6  fim"
    },
    {
     "t": "p",
     "html": "O procedimento busca r no trecho de v entre i e j:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  proc pesrec : log(i: int, j: int)\n2      Se i = j\n3          Então\n4              Se v[i] = r\n5                  Então\n6                      retorne V\n7                  Senão\n8                      retorne F\n9          Senão\n10             retorne pesqrec(i, (i + j) div 2) ou\n11             retorne pesqrec((i + j) div 2 + 1, j)"
    }
   ]
  },
  {
   "id": "exemplos-de-emprego-dos-algoritmos-recursivos",
   "modulo": "Módulo 3 · Exemplos de funções recursivas",
   "titulo": "Exemplos de emprego dos algoritmos recursivos",
   "blocos": [
    {
     "t": "p",
     "html": "Analisemos o exemplo clássico do Jogo da Torre da Hanói: Neste jogo, temos três hastes, que chamamos de Origem, Destino e Temporária, e um número qualquer de discos de tamanhos diferentes posicionados inicialmente na haste Origem."
    },
    {
     "t": "p",
     "html": "Os discos são dispostos em ordem de tamanho, de forma que o maior disco fique embaixo, em seguida o segundo maior, e assim por diante, conforme a imagem."
    },
    {
     "t": "p",
     "html": "O objetivo do jogo é movimentar um a um os discos da haste Origem para a haste Destino utilizando a haste Temporária como auxiliar. Nenhum disco pode ser colocado sobre um disco menor."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-03/fig-p26_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Torre de Hanói."
    },
    {
     "t": "p",
     "html": "A função que será escrita recebe o número de discos e o nome das hastes como argumento e exibe a solução."
    },
    {
     "t": "p",
     "html": "Para tanto, vamos considerar os seguintes passos:"
    },
    {
     "t": "h3",
     "html": "Passo 1"
    },
    {
     "t": "p",
     "html": "Mover n-1 discos da haste Origem para a haste Temporária."
    },
    {
     "t": "h3",
     "html": "Passo 2"
    },
    {
     "t": "p",
     "html": "Mover o disco n da haste Origem para a haste Destino."
    },
    {
     "t": "h3",
     "html": "Passo 3"
    },
    {
     "t": "p",
     "html": "Mover n-1 discos da haste Temporária para a haste Destino."
    },
    {
     "t": "p",
     "html": "A função mover( ), apresentada na Figura 20, é duplamente recursiva e foi escrita seguindo os três passos que acabamos de apresentar."
    },
    {
     "t": "p",
     "html": "Veja, a seguir, a função mover( ) escrita na linguagem de programação C."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  // Resolve o jogo da Torre de Hanói utilizando recursão\n2  #include\n3  #include\n4  // protótipo da função recursiva\n5  void mover(int n, char Orig, char Temp, char Dest);\n6\n7  int main()\n8  {\n9      mover(3, 'O', 'T', 'D');\n10     system(\"pause\");\n11     return 0;\n12 }\n13\n14 void mover(int n, char Orig, char Temp, char Dest)\n15 {\n16     if (n == 1)\n17         printf(\"\\nMova o disco 1 da haste %c\", Orig, \" para a haste %c\\n\", Dest);\n18     else\n19     {\n20         mover(n - 1, Orig, Dest, Temp);\n21         printf(\"\\nMova o disco %d\", n, \"da haste %c\", Orig, \" para a haste %c\\n\",\nDest);\n22         mover(n - 1, Temp, Orig, Dest);\n23     }\n24 }"
    },
    {
     "t": "p",
     "html": "A saída para o programa, conforme a imagem, será a seguinte: abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-03/fig-p27_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Saída do programa Torre de Hanói."
    },
    {
     "t": "p",
     "html": "Analisemos, então, o problema de calcular o fatorial de um número empregando a linguagem C."
    },
    {
     "t": "p",
     "html": "A seguir, é apresentado um programa em C sem a utilização da recursividade para calcular o fatorial de um número:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  // cálculo do fatorial de um número sem o uso da recursividade\n2  #include\n3  #include\n4  int main()\n5  {\n6      int fat, n;\n7      printf(\"Insira um valor para o qual deseja calcular seu fatorial: \");\n8      scanf(\"%d\", &amp;n);\n9      for(fat = 1; n &gt; 1; n--)\n10         fat = fat * n;\n11     printf(\"\\nFatorial calculado: %d\", fat);\n12     return 0;\n13 }"
    },
    {
     "t": "p",
     "html": "A saída para o programa, considerando o cálculo para o fatorial do número 5: abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-03/fig-p28_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Saída do programa para cálculo do fatorial sem recursividade."
    },
    {
     "t": "p",
     "html": "Vejamos o cálculo de um fatorial utilizando uma função que seja recursiva, conforme o próximo código apresentado."
    },
    {
     "t": "p",
     "html": "Note que, enquanto n não for igual a 0, a função fat( ) chama a si mesma, cada vez com um valor menor."
    },
    {
     "t": "p",
     "html": "Dessa forma, n = 0 é critério de parada para essa função."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  // cálculo do fatorial de um número com o uso da recursividade\n2  #include\n3  // protótipo da função recursiva fat()\n4  int fat(int);\n5\n6  int main()\n7  {\n8      int n;\n9      printf(\"\\n\\n Digite um valor para n:\");\n10     printf(\"%d\", &amp;n);\n11     printf(\"\\nO fatorial de %d e' %d, n, fat(n)\");\n12     return 0;\n13 }\n14\n15 // função recursiva fat()\n16 int fat(int n)\n17 {\n18     if(n)\n19         return n * fat(n - 1);\n20     else\n21         return 1;\n22 }"
    },
    {
     "t": "p",
     "html": "Segue a saída, na imagem, para o mesmo cálculo do fatorial de 5, agora utilizando a função recursiva fat( ): abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-03/fig-p29_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Saída do programa para cálculo do fatorial com recursividade."
    },
    {
     "t": "p",
     "html": "A seguir, o cálculo da sequência de Fibonacci sem a utilização da recursividade, conforme código apresentado:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  // cálculo da sequência de Fibonacci sem o uso da recursividade\n2  #include\n3  void main()\n4  {\n5      int a, b, auxiliar, i, n;\n6      a = 0;\n7      b = 1;\n8      printf(\"Digite um número: \");\n9      scanf(\"%d\", &amp;n);\n10     printf(\"Série de Fibonacci:\\n\");\n11     printf(\"%d\\n\", b);\n12     for(i = 1; i &lt; n; i++)\n13     {\n14         auxiliar = a + b;\n15         a = b;\n16         b = auxiliar;\n17         printf(\"%d\\n\", auxiliar);\n18     }\n19 }"
    },
    {
     "t": "p",
     "html": "A saída para o cálculo dos dez primeiros elementos da série de Fibonacci é mostrada no código:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "Digite um número: 10\nSérie de Fibonacci:\n1\n1\n2\n3\n5\n8\n13\n21\n34\n55"
    },
    {
     "t": "p",
     "html": "Observe um exemplo de um programa para apresentar a sequência dos 10 primeiros termos de Fibonacci utilizando recursividade. Note que o laço for contido na função principal main( ) chama a função Fibonacci( ), que calcula os valores retornando o valor 1 quando a posição da sequência for igual a 1 ou 2. E posteriormente calcula o restante dos números, sempre somando as duas posições anteriores para obter o resultado atual."
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  // cálculo da sequência de Fibonacci com o uso da recursividade\n2  #include\n3  #include\n4\n5  // protótipo da função Fibonacci\n6  int fibonacci(int);\n7\n8  int main()\n9  {\n10     int n, i;\n11     printf(\"Digite a quantidade de termos da sequência de Fibonacci: \");\n12     scanf(\"%d\", &amp;n);\n13     printf(\"\\nA sequência de Fibonacci e: \\n\");\n14     for(i = 0; i &lt; n; i++)\n15         printf(\"%d \", fibonacci(i + 1));\n16 }\n17\n18 // função recursiva de Fibonacci\n19 int fibonacci(int num)\n20 {\n21     if(num == 1 || num == 2)\n22         return 1;\n23     else\n24         return fibonacci(num - 1) + fibonacci(num - 2);\n25 }"
    },
    {
     "t": "p",
     "html": "A saída para o cálculo dos dez primeiros elementos da série de Fibonacci utilizando a recursividade é mostrada na Figura 29: abaixo."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-03/fig-p31_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Saída do programa para cálculo da sequência de Fibonacci sem recursividade."
    },
    {
     "t": "h3",
     "html": "Analisando o desempenho dos algoritmos recursivos"
    },
    {
     "t": "p",
     "html": "Neste vídeo, entenda quando usar e quando não usar uma função recursiva."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-3",
   "modulo": "Módulo 3 · Exemplos de funções recursivas",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "(FGV − 2010 − DETRAN/RN − Programador de computador) Sobre o procedimento de recursividade, analise os algoritmos a seguir e assinale a alternativa correta:<br><code style=\"white-space:pre-wrap\">1  Algoritmo I\n2      função fatorial(i)\n3          fat(i) := se i ≤ 1 então 1 senão i x fat(i-1)\n1  Algoritmo II\n2      fat[0] := 1\n3      para j := 1, ..., n faça\n4          fat[j] := j x fat[j-1]</code>",
     "alternativas": [
      {
       "letra": "A",
       "html": "Os algoritmos I e II são recursivos."
      },
      {
       "letra": "B",
       "html": "Somente o algoritmo I é recursivo."
      },
      {
       "letra": "C",
       "html": "Somente o algoritmo II é recursivo."
      },
      {
       "letra": "D",
       "html": "O algoritmo I não é recursivo e o II é orientado a objeto."
      },
      {
       "letra": "E",
       "html": "Os algoritmos I e II não são recursivos."
      }
     ],
     "correta": "B",
     "explicacao": "Veja que o algoritmo II não é recursivo, pois j é o índice da estrutura de repetição para. Portanto, somente o algoritmo I é recursivo"
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "(FAPERP − 2015 − SeMAE − Analista em Tecnologia da Informação) Uma boa lógica de programação é fundamental para que os algoritmos sejam bem desenvolvidos e, consequentemente, os programas bem implementados, claro que se agregando o conhecimento da sintaxe da linguagem de programação escolhida. Dessa forma, pensando-se em estruturas de algumas implementações, considere o seguinte trecho de código: Pode-se afirmar, a partir do código anteriormente apresentado, que:<br><code style=\"white-space:pre-wrap\">1  int fibonacci(int N) {\n2      if (N &lt;= 1)\n3          return N;\n4      else\n5          return (fibonacci(N - 1) + fibonacci(N - 2));\n6  }</code>",
     "alternativas": [
      {
       "letra": "A",
       "html": "Existe uma estrutura de repetição."
      },
      {
       "letra": "B",
       "html": "Existe uma estrutura de desvio múltipla."
      },
      {
       "letra": "C",
       "html": "Existe um processo recursivo."
      },
      {
       "letra": "D",
       "html": "Existe uma chamada de função com passagem de parâmetros por referência."
      },
      {
       "letra": "E",
       "html": "Existe uma chamada de função não recursiva."
      }
     ],
     "correta": "C",
     "explicacao": "Analisando o código apresentado, podemos perceber que no bloco de comandos do else existe uma chamada da função Fibonacci(), o que caracteriza que existe um processo recursivo."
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
     "html": "A recursividade se apresenta como uma ferramenta poderosa para resolução de problemas computacionais, tanto acadêmicos quanto comerciais. Por isso, vários algoritmos de ordenação e de estrutura de dados são baseados em programas recursivos."
    },
    {
     "t": "p",
     "html": "Portanto, o entendimento e o domínio da aplicação da recursividade são obrigatórios para o desenvolvimento de softwares mais complexos e com um desempenho adequado para a resolução de problemas."
    },
    {
     "t": "p",
     "html": "A evolução das linguagens de programação aponta para a utilização em larga escala de linguagens funcionais, como F# e Haskell. Como o próprio nome indica, elas são baseadas em funções e, principalmente, funções recursivas. Inclusive, na utilização de linguagens para aplicações comerciais como C#, é bastante comum a chamada de rotinas funcionais F# para resolução de alguns problemas de forma otimizada."
    },
    {
     "t": "h3",
     "html": "Podcast"
    },
    {
     "t": "p",
     "html": "Ouça e entenda o poder da recursividade para resolver problemas complexos do mundo real."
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
     "html": "Algorithms, Sanjoy Dasgupta, Christos H. Papadimitriou e Umesh Vazirani, para mais informações sobre programação dinâmica e sua importância na solução de problemas."
    },
    {
     "t": "p",
     "html": "Functional thinking: Paradigm over syntax, Neal Ford, são introduzidas e apresentadas diversas estratégias para utilização da programação funcional."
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
     "html": "ABREU, J. Dia C: Recursão. In: VidaGeek. Publicado em: 09 mar. 2007."
    },
    {
     "t": "p",
     "html": "COSTA, M. Estrutura de dados II ‒ Notas de aula. Março de 2019, 20 f."
    },
    {
     "t": "p",
     "html": "FREITAS, D. Fundamentos de Matemática Discreta para a Computação. Notas de aula. Consultado em meio eletrônico em: 16 nov. 2020."
    },
    {
     "t": "p",
     "html": "MILLER, B.; RANUM, D. Aprendendo com Python: Edição interativa. Recursão. Tradução de C."
    },
    {
     "t": "p",
     "html": "H. Morimoto, J. C. de Pina Jr., J. A. Soares. In: Panda. IME. Consultado em meio eletrônico em: 16 nov. 2020."
    },
    {
     "t": "p",
     "html": "OLIVEIRA, A. Notações sobre definições recursivas. In: CIn-UFPE. Consultado em meio eletrônico em: 16 nov. 2020."
    },
    {
     "t": "p",
     "html": "OLIVEIRA, R. Algoritmos e programação de computadores. Notas de aula. Consultado em meio eletrônico em: 16 nov. 2020."
    },
    {
     "t": "p",
     "html": "PETERNELLI, L. Capítulo 1 − Conceitos introdutórios. In: Estatística I. DPI-UFV. Consultado em meio eletrônico em: 16 nov. 2020."
    },
    {
     "t": "p",
     "html": "PROGRAMMERINTERVIEW. What is Tail Recursion? Provide an example and a simple explanation. In: Programmerinterview. Consultado em meio eletrônico em: 16 nov. 2020."
    },
    {
     "t": "p",
     "html": "QCONCURSOS. Questões de concursos. In: QConcursos. Consultado em meio eletrônico em: 16 nov. 2020."
    },
    {
     "t": "p",
     "html": "SILVA, A. Em programação, quais as desvantagens de se usar uma função recursiva? In: Quora. Consultado em meio eletrônico em: 16 nov. 2020."
    },
    {
     "t": "p",
     "html": "STALLINGS, W. Arquitetura e organização de computadores. 10. ed. Londres: Pearson, 2000."
    },
    {
     "t": "p",
     "html": "VIDAL, A. Recursão. Consultado em meio eletrônico em: 16 nov. 2020."
    }
   ]
  }
 ]
};
