window.TEMAS = window.TEMAS || {};
window.TEMAS["algoritmos-tema-04"] = {
 "disciplina": "Algoritmos e Complexidade",
 "tema": "Tema 4 - Algoritmos de Ordenação Avançados",
 "subtitulo": "Apresentação dos algoritmos de ordenação avançados (merge sort, quick sort e shell sort) e discussão sobre suas complexidades.",
 "autor": "Prof. Edgar Augusto Gonçalves Gurgel do Amaral",
 "online": "",
 "capa": "imagens/algoritmos-tema-04/capa.jpg",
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
     "html": "Entender o funcionamento dos algoritmos de ordenação básicos e avançados é essencial para os profissionais de Tecnologia da Informação (TI) escolherem corretamente o algoritmo mais adequado à solução do problema a ser tratado."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "p",
     "html": "Reconhecer os algoritmos de ordenação elementares Descrever o funcionamento do algoritmo de ordenação por intercalação (merge sort) Descrever o funcionamento do algoritmo de ordenação rápida (quick sort) Descrever o funcionamento do algoritmo de ordenação shell sort"
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "No mundo da computação, as operações essenciais, e muito analisadas, são a ordenação e a pesquisa por determinado elemento em um conjunto de valores. Essas tarefas são usadas em muitos programas, além de compiladores, interpretadores, banco de dados e sistemas operacionais."
    },
    {
     "t": "p",
     "html": "Neste conteúdo, apresentaremos os fundamentos dos principais métodos de ordenação e analisaremos sua complexidade."
    }
   ]
  },
  {
   "id": "processo-de-ordenacao",
   "modulo": "Módulo 1 · Os algoritmos de ordenação elementares",
   "titulo": "Processo de ordenação",
   "blocos": [
    {
     "t": "p",
     "html": "Ordenação corresponde ao método de organizar um conjunto de objetos em uma ordem (ascendente ou descendente)."
    },
    {
     "t": "p",
     "html": "É uma atividade relevante e fundamental na área de computação e tem como objetivo facilitar a recuperação dos itens do conjunto, como, por exemplo, a recuperação de nomes em uma lista telefônica."
    },
    {
     "t": "p",
     "html": "Em outras palavras, o processo de ordenação nada mais é do que o ato de colocar um conjunto de dados em determinada ordem predefinida. Estando os elementos ordenados conforme o critério definido, a ordenação permitirá que o acesso aos dados seja feito de forma mais eficiente."
    },
    {
     "t": "p",
     "html": "A ordenação de um conjunto de dados é feita utilizando como base uma chave chamada de chave de ordenação, que é o campo do item utilizado para comparação."
    },
    {
     "t": "p",
     "html": "É por meio dele que sabemos se determinado elemento está à frente ou não de outros no conjunto de dados."
    },
    {
     "t": "p",
     "html": "Para realizar a ordenação, podemos usar qualquer tipo de chave, desde que exista uma regra de ordenação bem definida. Existem vários tipos possíveis de ordenação."
    },
    {
     "t": "p",
     "html": "Os mais comuns são:"
    },
    {
     "t": "h3",
     "html": "Ordenação numérica"
    },
    {
     "t": "h3",
     "html": "Ordenação lexicográfica (ordem"
    },
    {
     "t": "h3",
     "html": "alfabética)"
    },
    {
     "t": "p",
     "html": "1, 2, 3, 4, 5;"
    },
    {
     "t": "p",
     "html": "Ana, Bianca, Michele, Ricardo."
    }
   ]
  },
  {
   "id": "tipos-de-algoritmos-de-ordenacao",
   "modulo": "Módulo 1 · Os algoritmos de ordenação elementares",
   "titulo": "Tipos de algoritmos de ordenação",
   "blocos": [
    {
     "t": "p",
     "html": "Um algoritmo de ordenação é aquele que coloca os elementos de dada sequência em certa ordem predefinida. Existem vários algoritmos para realizar a ordenação dos dados. Eles podem ser classificados como:"
    },
    {
     "t": "p",
     "html": "Algoritmos de ordenação interna (in-place) O conjunto de dados é pequeno e cabe todo na memória principal. Todo o processo de ordenação é realizado internamente na memória principal. Os dados a serem ordenados estão em um vetor ou em uma tabela, quando a ordenação é feita por um campo chamado de chave, que identifica cada elemento do vetor que forma a tabela."
    },
    {
     "t": "p",
     "html": "Algoritmos de ordenação externa O conjunto de dados não cabe completamente em memória principal. Os dados a serem ordenados estão em algum disco de armazenamento ou fita, em arquivos no formato de registros, que são acessados sequencialmente ou em blocos."
    },
    {
     "t": "p",
     "html": "Mais especificamente, há diversos tipos de algoritmos de ordenação, entre os quais podemos destacar alguns métodos:"
    },
    {
     "t": "h3",
     "html": "Ordenação por inserção"
    },
    {
     "t": "p",
     "html": "Inserção direta (insertion sort);"
    },
    {
     "t": "p",
     "html": "Incrementos decrescentes."
    },
    {
     "t": "h3",
     "html": "Ordenação por troca"
    },
    {
     "t": "p",
     "html": "Bolha (bubble sort);"
    },
    {
     "t": "p",
     "html": "Troca e partição (quick sort)."
    },
    {
     "t": "h3",
     "html": "Ordenação por seleção"
    },
    {
     "t": "p",
     "html": "Seleção direta (selection sort);"
    },
    {
     "t": "p",
     "html": "Seleção em árvore (heap sort)."
    },
    {
     "t": "p",
     "html": "A seguir, vamos abordar alguns dos principais algoritmos básicos de ordenação de dados armazenados em arrays (ordenação interna)."
    }
   ]
  },
  {
   "id": "bubble-sort",
   "modulo": "Módulo 1 · Os algoritmos de ordenação elementares",
   "titulo": "Bubble sort",
   "blocos": [
    {
     "t": "p",
     "html": "Também conhecido como ordenação por “bolhas”, o bubble sort é um dos algoritmos de ordenação mais conhecidos e um dos mais simples."
    },
    {
     "t": "p",
     "html": "O algoritmo bubble sort funciona da seguinte forma:"
    },
    {
     "t": "h3",
     "html": "Etapa 01"
    },
    {
     "t": "h3",
     "html": "Etapa 02"
    },
    {
     "t": "p",
     "html": "Em cada etapa, cada elemento é comparado com o próximo, e haverá uma troca se o elemento não estiver na ordem correta."
    },
    {
     "t": "p",
     "html": "A comparação é novamente realizada até que as trocas não sejam mais necessárias."
    },
    {
     "t": "p",
     "html": "Para entendermos melhor como utilizar esse algoritmo, vamos apresentar um exemplo."
    },
    {
     "t": "p",
     "html": "I. Primeiro, vamos colocar os elementos representados em um vetor, com Item[1] mais à esquerda e Item[n] mais à direita."
    },
    {
     "t": "p",
     "html": "II. Em cada passo, o maior elemento é deslocado para a direita até encontrar um elemento maior ainda, conforme mostra a imagem a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p5_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Funcionamento bubble sort – primeira passagem."
    },
    {
     "t": "p",
     "html": "Aqui, é importante observar que o maior valor na lista está em alguma comparação."
    },
    {
     "t": "p",
     "html": "Esse valor será continuamente empurrado até o fim da passagem."
    },
    {
     "t": "p",
     "html": "Inicialmente, o valor 54 é empurrado."
    },
    {
     "t": "p",
     "html": "Depois, o valor 93 é empurrado até o final, e o valores menores vão subindo como bolhas."
    },
    {
     "t": "p",
     "html": "Os itens sombreados são aqueles que estão sendo comparados para verificar se estão fora de ordem."
    },
    {
     "t": "p",
     "html": "Após o teste com o primeiro elemento do vetor, deve-se repetir o algoritmo com o os elementos subsequentes (Item[2], item[3],... Item[n]."
    },
    {
     "t": "p",
     "html": "Se imaginarmos que o vetor esteja na posição vertical, com o item[1] na parte inferior e o item[n] na superior, a cada comparação o maior elemento vai “subir”, semelhante ao que ocorreria com uma bolha em um tudo com líquido."
    },
    {
     "t": "p",
     "html": "O código em C do algoritmo é o seguinte:"
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "void bolha (int *v)\n{\n    int troca = 1;\n    int i = 0;\n    int aux;\n    while (troca)\n    {\n        troca = 0;\n        while (i &lt; TAMANHO - 1)\n        {\n            if (v[i] &gt; v[i+1])\n            {\n                aux = v[i];\n                v[i] = v[i+1];\n                v[i+1] = aux;\n                troca = 1;\n            }\n            i++;\n        }\n        i = 0;\n    }\n}"
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "O esforço computacional despendido pela ordenação de um vetor pode ser determinado pelo número de comparações, que também serve para estimar o número máximo de trocas possíveis de se realizar."
    },
    {
     "t": "p",
     "html": "Na primeira passada, fazemos n-1 comparações; na segunda, n-2; na terceira, n-3; e assim por diante."
    },
    {
     "t": "p",
     "html": "Logo, o tempo total gasto pelo algoritmo é proporcional a:"
    },
    {
     "t": "h3",
     "html": "(n-1) + (n-2) + … + 2 + 1."
    },
    {
     "t": "p",
     "html": "A soma desses termos é proporcional ao quadrado de n. Portanto, o desempenho computacional desse algoritmo varia de forma quadrática em relação ao tamanho do problema."
    },
    {
     "t": "p",
     "html": "Em geral, usamos a notação Big-O para expressar como a complexidade de um algoritmo varia com o tamanho do problema."
    },
    {
     "t": "p",
     "html": "Assim, nesse caso, em que o tempo computacional varia de forma quadrática com o tamanho do problema, trata-se de um algoritmo de ordem quadrática, e expressamos isso escrevendo O(n2)."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "No melhor caso, quando o vetor fornecido estiver quase ordenado, o procedimento poderá ser capaz de ordenar em uma única passada. No entanto, esse fato não pode ser usado para fazer uma análise de desempenho do algoritmo, pois o melhor caso representa uma situação muito particular."
    }
   ]
  },
  {
   "id": "insertion-sort-insercao",
   "modulo": "Módulo 1 · Os algoritmos de ordenação elementares",
   "titulo": "Insertion sort (inserção)",
   "blocos": [
    {
     "t": "p",
     "html": "Também conhecido como ordenação por inserção, o insertion sort é outro algoritmo de ordenação bastante simples."
    },
    {
     "t": "p",
     "html": "Ele tem esse nome, pois se assemelha ao processo de ordenação de um conjunto de cartas de baralho com as mãos: pega uma carta de cada vez e a insere em seu devido lugar, sempre deixando as cartas da mão em ordem."
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "Na prática, esse algoritmo possui um desempenho superior quando comparado com outros algoritmos, como o bubble sort e o selection sort."
    },
    {
     "t": "p",
     "html": "O algoritmo insertion sort funciona da seguinte forma:"
    },
    {
     "t": "p",
     "html": "1. Os elementos são divididos em uma sequência de destino (a1, ..., ai-1) e em uma sequência fonte (ai, ..., an)."
    },
    {
     "t": "p",
     "html": "2. Em cada passo, a partir de i = 2, o i-ésimo item da sequência fonte é retirado e transferido para a sequência destino, quando é inserido na posição adequada."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p8_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Funcionamento insertion sort."
    },
    {
     "t": "p",
     "html": "Veja que o algoritmo insertion sort percorre uma array e, para cada posição X, verifica se seu valor está na posição correta."
    },
    {
     "t": "p",
     "html": "Isso é feito andando para o começo do array, a partir da posição X, e movimentando uma posição para frente os valores que são maiores do que o valor da posição X. Desse modo, teremos uma posição livre para inserir o valor da posição X em seu devido lugar."
    },
    {
     "t": "p",
     "html": "As vantagens de utilização desse algoritmo são:"
    },
    {
     "t": "p",
     "html": "I. O número mínimo de comparações e movimentos ocorre quando os itens já estão originalmente ordenados."
    },
    {
     "t": "p",
     "html": "II. O número máximo ocorre quando os itens estão originalmente em ordem reversa, o que indica um comportamento natural para o algoritmo."
    },
    {
     "t": "p",
     "html": "O código que implementa o algoritmo de inserção é o seguinte:"
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "void insertion (int *v)\n{\n    int i, j, aux;\n    for (i = 0; i &lt; /* condição faltando */; i++)\n    {\n        j = i;\n        while (v[j] &lt; v[j - 1] &amp;&amp; j &gt; 0)\n        {\n            aux = v[j - 1];\n            v[j - 1] = v[j];\n            v[j] = aux;\n            j--;\n        }\n    }\n}"
    },
    {
     "t": "p",
     "html": "Ao contrário da ordenação bolha e da ordenação por seleção, o número de comparações que ocorrem durante a ordenação por inserção depende de como a lista está inicialmente ordenada. Se a lista estiver em ordem, o número de comparações será n-1. Se estiver fora de ordem, o número de comparações será 1/2(n2 + n)."
    },
    {
     "t": "p",
     "html": "O número de troca para cada caso é o seguinte:"
    },
    {
     "t": "p",
     "html": "Portanto, para o pior caso, a ordenação por inserção é tão ruim quanto a ordenação bolha e a ordenação por seleção, ou seja, sua complexidade é O(n2). Para o caso médio, é somente um pouco melhor."
    },
    {
     "t": "p",
     "html": "No entanto, a ordenação por inserção tem duas vantagens:"
    },
    {
     "t": "h3",
     "html": "Primeira vantagem"
    },
    {
     "t": "h3",
     "html": "Segunda vantagem"
    },
    {
     "t": "p",
     "html": "Ela se comporta naturalmente, isto é, trabalha<br>menos, quando a matriz já está ordenada, e o<br>máximo, quando a matriz está ordenada no<br>sentido inverso. Isso torna a ordenação<br>excelente para listas que estão quase em<br>ordem."
    },
    {
     "t": "p",
     "html": "Ela não rearranja elementos de mesma chave.<br>Isso significa que uma lista que é ordenada por<br>duas chaves permanece ordenada para ambas<br>as chaves após uma ordenação por inserção."
    }
   ]
  },
  {
   "id": "selection-sort-selecao",
   "modulo": "Módulo 1 · Os algoritmos de ordenação elementares",
   "titulo": "Selection sort (seleção)",
   "blocos": [
    {
     "t": "p",
     "html": "Também conhecido como ordenação por seleção, o selection sort é outro algoritmo de ordenação bastante simples. Ele tem esse nome, pois, a cada passo, seleciona o melhor elemento (maior ou menor, dependendo do tipo de ordenação) para ocupar aquela posição do array."
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "Na prática, esse algoritmo possui um desempenho quase sempre superior quando comparado com o bubble sort."
    },
    {
     "t": "p",
     "html": "O algoritmo selection sort funciona da seguinte forma:"
    },
    {
     "t": "p",
     "html": "1. Selecione o elemento com a chave de menor valor."
    },
    {
     "t": "p",
     "html": "2. Troque-o com o primeiro elemento da sequência."
    },
    {
     "t": "p",
     "html": "3. Repita essas operações com os n-1 elementos restantes; depois, com os n-2 elementos; e assim sucessivamente, até restar um só elemento (o maior deles), conforme mostra a imagem a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p10_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Funcionamento selection sort."
    },
    {
     "t": "p",
     "html": "O algoritmo divide o array em duas partes:"
    },
    {
     "t": "p",
     "html": "Primeira parte Segunda parte A parte ordenada, à esquerda do elemento analisado."
    },
    {
     "t": "p",
     "html": "A parte que ainda não foi ordenada, à direita do elemento."
    },
    {
     "t": "p",
     "html": "Para cada elemento do array, começando do primeiro, o algoritmo procura na parte não ordenada (direita) o menor valor (ordenação crescente) e troca os dois valores de lugar."
    },
    {
     "t": "p",
     "html": "Em seguida, o algoritmo avança para a próxima posição do array. Esse processo é feito até que todo o array esteja ordenado."
    },
    {
     "t": "p",
     "html": "O código que implementa o algoritmo de seleção é o seguinte:"
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "void selecao (int *v)\n{\n    int i, j, aux, minimo, pos_minimo;\n    for (i = 0; i &lt; TAMANHO - 1; i++)\n    {\n        minimo = v[i];\n        pos_minimo = i;\n        for (j = i + 1; j &lt; TAMANHO; j++) // Passo 1\n        {\n            if (minimo &gt; v[j])\n            {\n                minimo = v[j];\n                pos_minimo = j;\n            }\n        }\n        if (pos_minimo != i) // Passo 2\n        {\n            aux = v[pos_minimo];\n            v[pos_minimo] = v[i];\n            v[i] = aux;\n        }\n    }\n}"
    },
    {
     "t": "p",
     "html": "O tempo de execução do selection sort é O(n2) para o melhor e o pior caso."
    },
    {
     "t": "p",
     "html": "Independentemente do vetor de entrada, o algoritmo se comportará da mesma maneira. Lembre-se de que a notação indica que o tempo de execução do algoritmo é limitado superior e inferiormente pela função n2. Ele é ineficiente para grandes conjuntos de dados."
    },
    {
     "t": "p",
     "html": "A seguir, será apresentado os três algoritmos de ordenação elementares, demonstrando a complexidade (notação O) de cada um deles."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e conheça mais sobre a complexidade dos algoritmos de ordenação elementares."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado",
   "modulo": "Módulo 1 · Os algoritmos de ordenação elementares",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Algoritmos como bubble sort e selection sort têm como finalidade:",
     "alternativas": [
      {
       "letra": "A",
       "html": "A verificação da integridade de vetores."
      },
      {
       "letra": "B",
       "html": "O armazenamento de vetores."
      },
      {
       "letra": "C",
       "html": "A ordenação de vetores."
      },
      {
       "letra": "D",
       "html": "A recuperação de vetores."
      },
      {
       "letra": "E",
       "html": "A exclusão de vetores."
      }
     ],
     "correta": "C",
     "explicacao": "Os dois algoritmos (bubble sort e selection sort) são voltados para a ordenação de estruturas de vetores, de acordo com o critério que foi definido. As duas formas mais comuns são a ordenação lexicográfica e a numérica."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p12_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "O algoritmo a seguir, descrito em pseudocódigo, pode ser utilizado para ordenar um vetor V[1..n] em ordem crescente: Esse algoritmo é conhecido como:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Insertion sort"
      },
      {
       "letra": "B",
       "html": "Selection sort"
      },
      {
       "letra": "C",
       "html": "Merge sort"
      },
      {
       "letra": "D",
       "html": "Quick sort"
      },
      {
       "letra": "E",
       "html": "Bubble sort"
      }
     ],
     "correta": "E",
     "explicacao": "O bubble sort realiza múltiplas passagens por uma lista. Ele compara itens adjacentes e troca aqueles que estão fora de ordem. Cada passagem pela lista coloca o próximo maior valor em sua posição correta. Em essência, cada item se desloca como uma “bolha” para a posição à qual pertence. Se existem n itens na 01 D 45 B lista, então, há −1 pares de itens que precisam ser comparados na primeira passagem."
    }
   ]
  },
  {
   "id": "algoritmo-de-ordenacao-por-intercalacao-merge-sort",
   "modulo": "Módulo 2 · O funcionamento do algoritmo de ordenação por intercalação",
   "titulo": "Algoritmo de ordenação por intercalação (merge sort)",
   "blocos": [
    {
     "t": "p",
     "html": "Também conhecido como ordenação por intercalação, o merge sort é um algoritmo recursivo que usa a ideia de dividir para conquistar, a fim de ordenar os dados de um array."
    },
    {
     "t": "p",
     "html": "Esse algoritmo parte do princípio de que é mais fácil ordenar um conjunto com poucos dados do que um conjunto com muitos dados."
    },
    {
     "t": "p",
     "html": "Dessa forma, o algoritmo divide os dados em conjuntos cada vez menores para, depois, ordená-los e combiná-los por meio de intercalação (merge)."
    }
   ]
  },
  {
   "id": "caracteristicas",
   "modulo": "Módulo 2 · O funcionamento do algoritmo de ordenação por intercalação",
   "titulo": "Características",
   "blocos": [
    {
     "t": "p",
     "html": "Nesta forma de ordenação, o vetor é dividido em vetores com a metade do tamanho do original por meio de um procedimento recursivo. A divisão ocorre até que o vetor fique com somente um elemento, e estes estejam ordenados e intercalados."
    },
    {
     "t": "p",
     "html": "A técnica recursiva de dividir para conquistar, aplicada ao algoritmo de merge sort, é formada por três etapas:"
    },
    {
     "t": "p",
     "html": "Dividir 1. Dividir o problema em certo número de subproblemas – dividir a sequência de n elementos a serem ordenados em duas subsequências de n/2 elementos;"
    },
    {
     "t": "p",
     "html": "Conquistar 2. Conquistar os subproblemas, solucionando-os recursivamente (se os tamanhos dos subproblemas são suficientemente pequenos, então, solucionar os subproblemas de forma simples) – ordenar duas subsequências recursivamente, utilizando a ordenação por intercalação;"
    },
    {
     "t": "p",
     "html": "Combinar 3. Combinar as soluções dos subproblemas na solução de problema original – intercalar as duas subsequências ordenadas por intercalação."
    },
    {
     "t": "p",
     "html": "Esse algoritmo apresenta algumas vantagens:"
    },
    {
     "t": "p",
     "html": "Requer menos acesso à memória;"
    },
    {
     "t": "p",
     "html": "É ótimo candidato para o emprego da programação paralela – caso exista mais de um processador, certamente, ele terá um bom desempenho."
    }
   ]
  },
  {
   "id": "execucao",
   "modulo": "Módulo 2 · O funcionamento do algoritmo de ordenação por intercalação",
   "titulo": "Execução",
   "blocos": [
    {
     "t": "p",
     "html": "A execução do algoritmo merge sort pode ser representada com o uso de uma árvore binária da seguinte forma:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p15_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Agora, vamos mostrar um exemplo de execução do merge sort para ordenar o seguinte vetor:"
    },
    {
     "t": "p",
     "html": "O primeiro passo é a partição do problema, sempre no meio do vetor. Dessa forma, o vetor inicial é particionado em duas partes (7 2 9 4 e 3 8 6 1), conforme mostra a imagem a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p15_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Em seguida, vamos fazer uma chamada recursiva para a primeira partição do vetor 7 2 9 4, que será particionada em duas partes (7 2 e 9 4):"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p15_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Uma nova chamada recursiva é feita para essa primeira partição 7 2, de tal forma que vamos particioná-la em duas partes (7 e 2) por meio de uma chamada recursiva, conforme mostra a imagem a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p16_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Em seguida, faremos duas chamadas recursivas para o caso base encontrado (7 e 2)."
    },
    {
     "t": "p",
     "html": "A primeira chamada recursiva é representada na imagem a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p16_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "A segunda chamada recursiva para o caso base (7 e 2) é representada na imagem a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p16_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Em seguida, é realizada uma operação de intercalação para ordenar o caso base (7 e 2), conforme mostra a imagem a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p16_4.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "A imagem a seguir já mostra as chamadas recursivas para a partição 9 4, particionando-a em duas partes (9 e 4); depois, as duas chamadas recursivas para o caso base; e, por fim, a intercalação para o caso base 9 e 4:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p17_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Agora, será realizada uma intercalação (merge) para ordenar a primeira partição do vetor:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p17_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Em seguida, vamos executar os mesmos procedimentos para ordenar a segunda partição do vetor, que ficará da seguinte forma, conforme mostra a imagem a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p17_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Por fim, o último merge servirá para ordenar as duas partições do vetor. Dessa forma, teremos as duas partições (2 4 7 9 e 1 3 6 8) ordenadas, conforme mostra a imagem a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p17_4.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    }
   ]
  },
  {
   "id": "implementacao",
   "modulo": "Módulo 2 · O funcionamento do algoritmo de ordenação por intercalação",
   "titulo": "Implementação",
   "blocos": [
    {
     "t": "p",
     "html": "O algoritmo merge sort será implementado pelo programa a seguir e por suas funções. Primeiro, vamos apresentar o programa principal:"
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "#include\n#include\n// funções\nvoid mergesort(int *v, int n);\nvoid sort(int *v, int *c, int i, int f);\nvoid merge(int *v, int *c, int i, int m, int f);\n// programa principal\nint main(void) {\n    int i;\n    int v[8] = { -1, 7, -3, 11, 4, -2, 4, 8 };\n    mergesort(v, 8);\n    for (i = 0; i &lt; 8; i++)\n        printf(\"%d \", v[i]);\n    putchar('\\n');\n    return 0;\n}"
    },
    {
     "t": "p",
     "html": "Agora, vamos apresentar suas funções."
    },
    {
     "t": "p",
     "html": "Dado um vetor de inteiros v e um inteiro n &gt;= 0, ordena o vetor v[0..n-1] em ordem crescente:"
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "void mergesort(int *v, int n) {\n    int *c = malloc(sizeof(int) * n);\n    sort(v, c, 0, n - 1);\n    free(c);\n}"
    },
    {
     "t": "p",
     "html": "Dado um vetor de inteiros v e dois inteiros i e f, ordena o vetor v[i..f] em ordem crescente. O vetor c é utilizado internamente durante a ordenação:"
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "void sort(int *v, int *c, int i, int f) {\n    if (i &gt;= f)\n        return;\n    int m = (i + f) / 2;\n    sort(v, c, i, m);\n    sort(v, c, m + 1, f);\n    /* Se v[m] &lt;= v[m + 1], então v[i..f] já está ordenado. */\n    if (v[m] &lt;= v[m + 1])\n        return;\n    merge(v, c, i, m, f);\n}"
    },
    {
     "t": "p",
     "html": "Dado um vetor v e três inteiros i, m e f, sendo v[i..m] e v[m+1..f] vetores ordenados, coloca os elementos desses vetores, em ordem crescente, no vetor em v[i..f]:"
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "void merge(int *v, int *c, int i, int m, int f) {\n    int z, iv = i, ic = m + 1;\n    for (z = i; z &lt;= f; z++)\n        c[z] = v[z];\n    z = i;\n    while (iv &lt;= m &amp;&amp; ic &lt;= f) {\n        /* Invariante: v[i..z] possui os valores de v[iv..m] e v[ic..f] em ordem\ncrescente. */\n        if (c[iv] &lt; c[ic])\n            v[z++] = c[iv++];\n        else /* if (c[iv] &gt; c[ic]) */\n            v[z++] = c[ic++];\n    }\n    while (iv &lt;= m)\n        v[z++] = c[iv++];\n    while (ic &lt;= f)\n        v[z++] = c[ic++];\n}"
    }
   ]
  },
  {
   "id": "analise-de-complexidade",
   "modulo": "Módulo 2 · O funcionamento do algoritmo de ordenação por intercalação",
   "titulo": "Análise de complexidade",
   "blocos": [
    {
     "t": "p",
     "html": "O trecho deste pseudocódigo relevante do algoritmo merge sort é o seguinte:"
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "função merge (x, inicio, fim)\ninício\n    var\n        meio: numérico;\n    Se (inicio &lt; fim)\n    então\n        inicio\n        meio ← parteinteira (inicio + fim) / 2;\n        merge (x, inicio, meio);\n        merge (x, meio+1, fim);\n        intercala (x, inicio, fim, meio);\n    fim;\nfim-se;\nfim-função-merge."
    },
    {
     "t": "p",
     "html": "Para calcular o tempo de execução do merge sort, é preciso calcular, inicialmente, o tempo de execução da função intercala."
    },
    {
     "t": "p",
     "html": "O algoritmo da função intercala, que realiza a intercalação de dois vetores, cujos tamanhos suponhamos que sejam m1 e m2, respectivamente, faz a varredura de todas as posições dos dois vetores, gastando, com isso, tempo n = m1 + m2."
    },
    {
     "t": "p",
     "html": "Analisando o trecho de código anterior, verificamos que a função merge possui três chamadas de função."
    },
    {
     "t": "p",
     "html": "As duas primeiras são chamadas recursivas e recebem metade dos elementos do vetor passado, e a outra é a chamada para função que realiza a intercalação das duas metades."
    },
    {
     "t": "p",
     "html": "A linha de comparação Se e a linha da atribuição gastam tempo constante O(1). Para calcularmos o tempo de execução de um programa recursivo, inicialmente, deveremos obter a expressão de recorrência da função merge sort, que é dada por:"
    },
    {
     "t": "p",
     "html": "Onde:"
    },
    {
     "t": "p",
     "html": "2T (n/2) = duas chamadas recursivas; n = tempo gasto com a intercalação das duas metades do vetor."
    },
    {
     "t": "p",
     "html": "O tempo gasto nas demais linhas da função (O(1)), ou seja, o tempo constante, é menor que o gasto pela função intercala. Por isso, somamos apenas n à expressão de recorrência."
    },
    {
     "t": "p",
     "html": "A recorrência obtida anteriormente será solucionada pelo método master, mostrado a seguir. Os valores necessários para a resolução por esse método são: a = b = 2, f(n) = n."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p21_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Então, sua complexidade é a seguinte:"
    },
    {
     "t": "p",
     "html": "No merge sort, qualquer que seja o vetor de entrada, o algoritmo trabalhará da mesma maneira, dividindo o vetor ao meio, ordenando cada metade recursivamente e intercalando as duas metades ordenadas."
    },
    {
     "t": "p",
     "html": "A seguir, será apresentado com exemplos práticos, o algoritmo de ordenação merge sort, demonstrando a análise de complexidade."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e entenda mais sobre algoritmo de ordenação merge sort."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-2",
   "modulo": "Módulo 2 · O funcionamento do algoritmo de ordenação por intercalação",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "As estratégias de divisão e conquista são utilizadas pelo seguinte algoritmo de ordenação:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Selection sort"
      },
      {
       "letra": "B",
       "html": "Insertion sort"
      },
      {
       "letra": "C",
       "html": "Bubble sort"
      },
      {
       "letra": "D",
       "html": "Shell sort"
      },
      {
       "letra": "E",
       "html": "Merge sort"
      }
     ],
     "correta": "E",
     "explicacao": "A ideia básica do merge sort consiste em dividir o problema em vários subproblemas e resolver esses subproblemas por meio da recursividade, bem como conquistar, ou seja, unir as resoluções dos subproblemas após todos terem sido resolvidos."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Uma fábrica de software foi contratada para desenvolver um produto de análise de riscos. Em determinada funcionalidade desse software, é necessário realizar a ordenação de um conjunto formado por muitos números inteiros. Que algoritmo de ordenação oferece melhor complexidade de tempo (notação O) no pior caso?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Merge sort"
      },
      {
       "letra": "B",
       "html": "Insertion sort"
      },
      {
       "letra": "C",
       "html": "Bubble sort"
      },
      {
       "letra": "D",
       "html": "Half sort"
      },
      {
       "letra": "E",
       "html": "Selection sort"
      }
     ],
     "correta": "A",
     "explicacao": "Para o merge sort, não importa a maneira como os elementos estão organizados no vetor. Sua complexidade será sempre a mesma. Este algoritmo é ideal para aplicações que precisam de ordenação eficiente, que não toleram desempenho ruim no pior caso e que possuem espaço de memória extra disponível."
    }
   ]
  },
  {
   "id": "algoritmo-de-ordenacao-rapida-quick-sort",
   "modulo": "Módulo 3 · O funcionamento do algoritmo de ordenação rápida",
   "titulo": "Algoritmo de ordenação rápida (quick sort)",
   "blocos": [
    {
     "t": "p",
     "html": "O algoritmo de ordenação quick sort foi proposto em 1960 pelo cientista da computação britânico Charles Antony Richard Hoare, mas só publicado em 1962."
    },
    {
     "t": "p",
     "html": "O quick sort é o algoritmo de ordenação interna mais rápido e, provavelmente, o mais utilizado."
    },
    {
     "t": "p",
     "html": "Ele se caracteriza por dividir o vetor em duas partes, utilizando um procedimento recursivo. Essa divisão se repetirá até que o vetor tenha apenas um elemento, enquanto os demais ficam ordenados ao passo que ocorre o particionamento."
    },
    {
     "t": "p",
     "html": "É um algoritmo que também se baseia na técnica de divisão e conquista, que é aplicada da seguinte forma:"
    },
    {
     "t": "p",
     "html": "Dividir O vetor X[p..r] é particionado (rearranjado) em dois subvetores não vazios X[p..q] e X[q+1..r], tais que cada elemento de X[p..q] é menor ou igual a cada elemento de X[q+1..r]."
    },
    {
     "t": "p",
     "html": "O índice q é calculado como parte do processo de particionamento. Para encontrar esse índice, o elemento que está na metade do vetor original – chamado de pivô – é escolhido, e os elementos do vetor são reorganizados. Os que ficarem à esquerda de q são menores ou iguais ao pivô, e os que ficarem à direta de q são maiores ou iguais ao pivô."
    },
    {
     "t": "p",
     "html": "Conquistar Chamadas recursivas ao quick sort são usadas para ordenar os dois subvetores: X[p..q] e X[q+1..r]."
    },
    {
     "t": "p",
     "html": "Combinar Durante o procedimento recursivo, os elementos são ordenados no próprio vetor. Nesta fase, nenhum processamento é necessário."
    },
    {
     "t": "p",
     "html": "De forma geral, para o particionamento, o algoritmo pode ser descrito da seguinte forma:"
    },
    {
     "t": "p",
     "html": "1. Escolha arbitrariamente um pivô x."
    },
    {
     "t": "p",
     "html": "2. Percorra o vetor a partir da esquerda até que v[i] &gt;= x."
    },
    {
     "t": "p",
     "html": "3. Percorra o vetor a partir da direita até que v[j] &lt;= x."
    },
    {
     "t": "p",
     "html": "4. Troque v[i] com v[j]."
    },
    {
     "t": "p",
     "html": "5. Continue esse processo até os apontadores i e j se cruzarem."
    },
    {
     "t": "p",
     "html": "Ao final do procedimento, o vetor X[p..r] estará dividido em dois segmentos:"
    },
    {
     "t": "p",
     "html": "I. Os itens em X[p..q], X[p+1], …., X[i] são menores ou iguais a x."
    },
    {
     "t": "p",
     "html": "II. Os itens em X[q+1..r], X[q+1], …., X[j] são maiores ou iguais a x."
    }
   ]
  },
  {
   "id": "metodo-para-particionamento",
   "modulo": "Módulo 3 · O funcionamento do algoritmo de ordenação rápida",
   "titulo": "Método para particionamento",
   "blocos": [
    {
     "t": "p",
     "html": "Considere o pivô como o elemento da posição final que queremos encontrar."
    },
    {
     "t": "h3",
     "html": "Dica"
    },
    {
     "t": "p",
     "html": "Utilizar o último elemento do vetor ou o primeiro elemento é só um mecanismo para facilitar a implementação."
    },
    {
     "t": "p",
     "html": "Inicialize dois ponteiros, denominados alto e baixo, como o limite inferior e superior do vetor que será analisado. Em qualquer momento da execução, elementos acima de alto serão maiores que x, e elementos abaixo de baixo serão menores que x."
    },
    {
     "t": "p",
     "html": "Vamos mover os ponteiros alto e baixo um em direção ao outro, de acordo com os seguintes passos:"
    },
    {
     "t": "h3",
     "html": "Etapa 1"
    },
    {
     "t": "p",
     "html": "Baixo deve ser incrementado em uma posição até que a[baixo] &gt;= pivô;"
    },
    {
     "t": "h3",
     "html": "Etapa 2"
    },
    {
     "t": "p",
     "html": "Alto deve ser decrementado em uma posição até que a[alto] &lt; pivô."
    },
    {
     "t": "h3",
     "html": "Etapa 3"
    },
    {
     "t": "p",
     "html": "Se alto &gt; baixo, devemos trocar as posições de a[baixo] por a[alto]."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Esse procedimento deve ser repetido até que a condição colocada no passo 3 falhe, ou seja, quando alto &lt;= baixo. Assim, a[alto] será trocado pelo pivô, que é o objetivo da procura."
    }
   ]
  },
  {
   "id": "execucao-2",
   "modulo": "Módulo 3 · O funcionamento do algoritmo de ordenação rápida",
   "titulo": "Execução",
   "blocos": [
    {
     "t": "p",
     "html": "Para entendermos melhor o funcionamento do algoritmo quick sort, vamos simular a execução do vetor a seguir, considerando o limite superior e inferior, pivô, alto e baixo. O objetivo é ordenar esse vetor."
    },
    {
     "t": "p",
     "html": "O limInf será escolhido como o pivô. Inicialmente, o vetor será dividido em duas partes: a parte da esquerda terá os elementos menores que o pivô, enquanto a parte da direita terá os elementos maiores que o pivô. Observe:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p25_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Vamos incrementar baixo até que seja encontrado um valor maior que o pivô escolhido 23. Então, encontramos o valor 66:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p25_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Agora, vamos decrementar alto até que seja encontrado um valor menor que o pivô escolhido 23. Então, encontramos o valor 11:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p25_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Em seguida, vamos trocar os valores de a[alto] e a[baixo], ou seja, 66 e 11. Após a troca desses valores, vamos incrementar baixo até que um valor maior que o pivô 23 seja encontrado. Então, encontramos o valor 53:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p26_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Agora, vamos decrementar alto até que um valor menor que o pivô 23 seja encontrado. Então, encontramos o valor 6:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p26_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Em seguida, vamos trocar os valores de a[alto] e a[baixo], ou seja, 53 e 6. Após a troca desses valores, vamos incrementar baixo até que um valor maior ou igual ao pivô 23 seja encontrado. Então, encontramos o valor 75:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p26_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Agora, vamos decrementar alto até que um valor menor que o pivô 23 seja encontrado. Então, encontramos o valor 11:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p26_4.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Em seguida, vamos trocar os valores de a[alto] e a[baixo], ou seja, 75 e 11. Após a troca desses valores, vamos incrementar baixo até que um valor maior ou igual ao pivô 23 seja encontrado. Então, encontramos o valor 56:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p26_5.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Agora, vamos decrementar alto até que um valor menor que o pivô 23 seja encontrado. Então, encontramos o valor 21:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p27_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Em seguida, vamos trocar os valores de a[alto] e a[baixo], ou seja, 56 e 21. Após a troca desses valores, vamos incrementar baixo até que um valor maior ou igual ao pivô 23 seja encontrado. Então, encontramos o valor 56 novamente:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p27_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Agora, vamos decrementar alto até que um valor menor que o pivô 23 seja encontrado. Então, encontramos o valor 21 novamente. Entretanto, veja que atingimos a condição de parada do algoritmo, pois alto 21 é menor que baixo 56:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p27_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Em seguida, vamos trocar o pivô a[limInf]= 23 com a[alto] = 21. Assim, a divisão do vetor está concluída."
    },
    {
     "t": "p",
     "html": "Agora, devemos particionar o subvetor esquerdo e reorganizar os elementos para esse subvetor da seguinte forma, onde limSup = alto – 1 = 4:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p27_4.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Em seguida, vamos incrementar baixo até que um valor maior ou igual ao pivô 21 seja encontrado. Então, encontramos o valor alto 11. E vamos decrementar alto até que um valor menor que o pivô 21 seja encontrado. Então, encontramos o valor baixo 11:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p27_5.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Depois, vamos trocar o pivô a[limInf]= 21 com a[alto] = 11. Assim, a divisão do vetor está concluída."
    },
    {
     "t": "p",
     "html": "Agora, devemos particionar o subvetor esquerdo e reorganizar os elementos para esse subvetor da seguinte forma, onde limSup = alto – 1 = 3:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p28_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Em seguida, vamos incrementar baixo até que um valor maior ou igual ao pivô 11 seja encontrado. Então, encontramos o valor baixo 11. E vamos decrementar alto até que um valor menor que o pivô 11 seja encontrado. Então, encontramos o valor alto 6:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p28_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Depois, vamos trocar os valores de a[alto] e a[baixo], ou seja, 11 e 6:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p28_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Após a troca dos valores, vamos incrementar baixo até que um valor maior ou igual ao pivô 11 seja encontrado. Então, encontramos o valor 11:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p28_4.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Agora, vamos decrementar alto até que um valor menor que o pivô 11 seja encontrado. Então, encontramos o valor 6. Entretanto, veja que atingimos a condição de parada do algoritmo, pois alto 6 é menor que baixo 11:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p29_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Em seguida, vamos trocar o pivô a[limInf]= 11 com a[alto] = 6. Assim, a divisão do vetor está concluída."
    },
    {
     "t": "p",
     "html": "Agora, devemos particionar o subvetor esquerdo e reorganizar os elementos para esse subvetor da seguinte forma, onde limSup = alto – 1 = 1. Entretanto, como LimSup &gt; LimInf é falso, então, devemos parar:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p29_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "O mesmo procedimento deve ser executado para ordenar a segunda metade do vetor."
    }
   ]
  },
  {
   "id": "implementacao-2",
   "modulo": "Módulo 3 · O funcionamento do algoritmo de ordenação rápida",
   "titulo": "Implementação",
   "blocos": [
    {
     "t": "p",
     "html": "Veja, a seguir, o algoritmo que implementa o quick sort, com o desenvolvimento do procedimento partição:"
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "#include\nvoid lerVet( int *p, int t ){\n         int i;\n         for ( i=0; i pivo )\n                        dir--;\n                  if ( esq &lt; dir )\n                        trocar(v,esq,dir);\n         }\n         v[inf] = v[dir];\n         v[dir] = pivo ;\n         return dir;\n}\nvoid quickSort( int *p, int inf, int sup ) {\n         int posPivo; // posição do pivô\n         if ( inf &gt;= sup )\n                  return;\n         posPivo= divide(p,inf,sup);\n         quickSort(p,inf,posPivo-1);\n         quickSort(p,posPivo+1,sup);\n}\nvoid main(){\n         int *p, tam;\n         printf(\"Quantidade de elementos do vetor?\");\n         scanf(\"%d\",&amp;tam);\n         p = (int*) malloc(tam * sizeof(int));\n         printf(\"\\nDigite o conteudo do vetor:\\n\");\n         lerVet(p, tam);\n         printf(\"\\nConteudo digitado para o vetor:\\n\");\n         mostrarVet(p, tam);\n         printf(\"\\nOrdenando o vetor...\\n\");\n         quickSort(p, 0, tam-1);\n         printf(\"\\nConteudo do vetor ja ordenado:\\n\");\n         mostrarVet(p, tam);\n         free(p);\n}"
    }
   ]
  },
  {
   "id": "analise-de-complexidade-2",
   "modulo": "Módulo 3 · O funcionamento do algoritmo de ordenação rápida",
   "titulo": "Análise de complexidade",
   "blocos": [
    {
     "t": "p",
     "html": "A ideia principal do algoritmo de ordenação quick sort é fazer o processo de particionar o vetor em duas partes, realizado pelo procedimento partição."
    },
    {
     "t": "p",
     "html": "Nesse procedimento, o vetor é particionado na posição j, de forma que todos os elementos do lado esquerdo de j são menores ou iguais ao elemento denominado pivô, e todos os elementos do lado direito são maiores que o pivô."
    },
    {
     "t": "p",
     "html": "Além disso, nesse procedimento, o tempo de execução é limitado pelo tamanho do vetor – no caso n. Isso acontece porque, para realizar esse particionamento, o algoritmo compara os elementos de posição i, cujo valor inicia na primeira posição e vai aumentando, e os elementos da posição j, cujo valor inicia com a última posição e decresce, com o valor pivô."
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "Em outros termos, o algoritmo compara todos os elementos do vetor com o pivô, enquanto os índices atenderem a condição i&lt;j. Logo, o procedimento partição realizará Ο(n) comparações."
    },
    {
     "t": "h3",
     "html": "Produção"
    },
    {
     "t": "h3",
     "html": "Execução"
    },
    {
     "t": "p",
     "html": "O pior caso ocorre quando o particionamento produz uma região com n-1 elementos e outra com somente um elemento."
    },
    {
     "t": "p",
     "html": "Dessa forma, o tempo de execução no pior caso é Θ(n2) para n&gt;= 1."
    },
    {
     "t": "p",
     "html": "O melhor caso ocorre quando o particionamento produz duas regiões de tamanho n/2. Nesse caso, o tempo de execução é Θ(n.log n)."
    },
    {
     "t": "p",
     "html": "A seguir, será apresentado, com exemplos práticos, o algoritmo de ordenação quick sort, demonstrando a análise de complexidade."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e conheça mais sobre algoritmo de ordenação quick sort."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-3",
   "modulo": "Módulo 3 · O funcionamento do algoritmo de ordenação rápida",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "As estratégias de divisão e conquista são utilizadas pelo seguinte algoritmo de ordenação:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Selection sort"
      },
      {
       "letra": "B",
       "html": "Insertion sort"
      },
      {
       "letra": "C",
       "html": "Bubble sort"
      },
      {
       "letra": "D",
       "html": "Half sort"
      },
      {
       "letra": "E",
       "html": "Quick sort"
      }
     ],
     "correta": "E",
     "explicacao": "O quick sort é um algoritmo que utiliza a estratégia de divisão e conquista para ordenar um vetor, ou seja, ele particiona o vetor e vai realizando a ordenação de cada partição. Quando cada partição estiver ordenada, o vetor estará ordenado."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "(CESGRANRIO - Petrobras - Analista de Sistemas Júnior - Engenharia de Software - 2011) A ordenação é um problema muito importante para os desenvolvedores de software. Para implementá-la, existem vários algoritmos que já foram amplamente estudados, como o bubble sort, o quick sort e o merge sort. Uma das características estudadas desses algoritmos é o tempo de execução, que, usualmente, é medido pela notação O (Big-Oh). I. O tempo de pior caso do algoritmo quick sort é de ordem menor que o tempo médio do algoritmo bubble sort. II. O tempo médio do quick sort é O(nlog2 n), pois ele usa como estrutura básica uma árvore de prioridades. III. O tempo médio do quick sort é de ordem igual ao tempo médio do merge sort. Está correto apenas o que se afirma em:",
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
     "explicacao": "A complexidade de pior caso do quick sort é O(n2), e o tempo médio do bubble sort é O(n2). O tempo médio do quick sort é O(nlog2 n), mas sua estrutura básica é uma lista ou um vetor. O tempo médio do quick sort é O(n log2 n), e o tempo médio do merge sort também."
    }
   ]
  },
  {
   "id": "algoritmo-de-ordenacao-shell-sort",
   "modulo": "Módulo 4 · O funcionamento do algoritmo de ordenação shell sort",
   "titulo": "Algoritmo de ordenação shell sort",
   "blocos": [
    {
     "t": "p",
     "html": "A ordenação shell é assim chamada devido a seu inventor: o cientista da computação americano Donald Shell. Mas, provavelmente, o nome vingou, porque seu método de operação é descrito, com frequência, como conchas do mar empilhadas umas sobre as outras."
    }
   ]
  },
  {
   "id": "caracteristicas-2",
   "modulo": "Módulo 4 · O funcionamento do algoritmo de ordenação shell sort",
   "titulo": "Características",
   "blocos": [
    {
     "t": "p",
     "html": "O método geral é derivado da ordenação por inserção e é baseado na diminuição dos incrementos. Veja a imagem Ordenação shell."
    },
    {
     "t": "p",
     "html": "Primeiro, todos os elementos que estão três posições afastados uns dos outros são ordenados."
    },
    {
     "t": "p",
     "html": "Em seguida, todos os elementos que estão duas posições afastados são ordenados."
    },
    {
     "t": "p",
     "html": "Finalmente, todos os elementos adjacentes são ordenados."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p34_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Ordenação shell."
    },
    {
     "t": "p",
     "html": "Assim, temos:"
    },
    {
     "t": "p",
     "html": "Resultado: a b c d e f Não é fácil perceber que esse método conduz a bons resultados ou mesmo que ordene o vetor, mas ele executa ambas as funções."
    },
    {
     "t": "p",
     "html": "Ordenação Eficiência"
    },
    {
     "t": "p",
     "html": "Cada passo da ordenação envolve<br>relativamente poucos elementos ou<br>elementos que já estão razoavelmente em<br>ordem."
    },
    {
     "t": "p",
     "html": "Logo, a ordenação shell é eficiente, e cada passo aumenta a ordenação dos dados."
    },
    {
     "t": "p",
     "html": "A sequência exata para os incrementos pode mudar. A única regra é que o último incremento deve ser 1. Por exemplo, a sequência 9 5 3 2 1 funciona bem e é usada na ordenação shell mostrada."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Evite sequências que são potências de 2, pois, por razões matemáticas complexas, elas reduzem a eficiência do algoritmo de ordenação, embora a ordenação ainda funcione."
    }
   ]
  },
  {
   "id": "implementacao-3",
   "modulo": "Módulo 4 · O funcionamento do algoritmo de ordenação shell sort",
   "titulo": "Implementação",
   "blocos": [
    {
     "t": "p",
     "html": "O algoritmo que implementa a ordenação shell sort é o seguinte:"
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "// algoritmo de ordenação Shell Sort\nvoid shell(char *item, int count) {\n    register int i, j, gap, k;\n    char x, a[5];\n    a[0] = 9; a[1] = 5; a[2] = 3; a[3] = 2; a[4] = 1;\n    for (k = 0; k &lt; 5; k++) {\n        gap = a[k];\n        for (i = gap; i &lt; count; i++) {\n            x = item[i];\n            for (j = i - gap; x &lt; item[j] &amp;&amp; j &gt;= 0; j = j - gap)\n                item[j + gap] = item[j];\n            item[j + gap] = x;\n        }\n    }\n}"
    },
    {
     "t": "p",
     "html": "Observe que o laço for mais interno tem duas condições de teste."
    },
    {
     "t": "p",
     "html": "A comparação x &lt; item[j] é obviamente necessária para o processo de ordenação."
    },
    {
     "t": "p",
     "html": "O teste j &gt;= 0 evita que os limites da matriz item sejam ultrapassados."
    },
    {
     "t": "p",
     "html": "Essas verificações extras diminuirão até certo ponto o desempenho da ordenação shell."
    },
    {
     "t": "p",
     "html": "Versões um pouco diferentes desse tipo de ordenação empregam elementos especiais de matriz, chamados de sentinelas, que não fazem parte realmente da matriz ordenada."
    },
    {
     "t": "p",
     "html": "Sentinelas guardam valores especiais de terminação, que indicam o menor e o maior elemento possível. Dessa forma, as verificações dos limites são desnecessárias. No entanto, usar sentinelas requer um conhecimento específico dos dados, o que limita a generalização da função de ordenação."
    }
   ]
  },
  {
   "id": "analise-de-complexidade-3",
   "modulo": "Módulo 4 · O funcionamento do algoritmo de ordenação shell sort",
   "titulo": "Análise de complexidade",
   "blocos": [
    {
     "t": "p",
     "html": "A análise de ordenação do shell apresenta alguns problemas matemáticos."
    },
    {
     "t": "p",
     "html": "O tempo de execução é proporcional a n1.2 para se ordenar n elementos. Esta é uma redução significativa com relação às ordenações n-quadrado."
    },
    {
     "t": "p",
     "html": "Para entender o quanto essa ordenação é melhor, veja, a seguir, os gráficos das ordenações n2 e n1.2:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-04/fig-p36_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Curvas n2 e n1.2."
    }
   ]
  },
  {
   "id": "comparacao-entre-algoritmos",
   "modulo": "Módulo 4 · O funcionamento do algoritmo de ordenação shell sort",
   "titulo": "Comparação entre algoritmos",
   "blocos": [
    {
     "t": "p",
     "html": "Agora, vamos analisar, de forma comparativa, a complexidade dos algoritmos apresentados."
    },
    {
     "t": "p",
     "html": "A eficiência do algoritmo bubble sort diminui drasticamente, à medida que o número de elementos no array aumenta."
    },
    {
     "t": "p",
     "html": "Em outras palavras, esse algoritmo não é recomendado para aplicações que envolvam grandes quantidades de dados ou que precisem de velocidade."
    },
    {
     "t": "p",
     "html": "Considerando um array com N elementos, o tempo de execução do bubble sort é:"
    },
    {
     "t": "p",
     "html": "O(n) – Melhor caso – Os elementos já estão ordenados."
    },
    {
     "t": "p",
     "html": "O(n2) – Pior caso – Os elementos estão ordenados na ordem inversa."
    },
    {
     "t": "p",
     "html": "O(n2) – Caso médio."
    },
    {
     "t": "p",
     "html": "Assim como o bubble sort, o algoritmo selection sort não é eficiente."
    },
    {
     "t": "p",
     "html": "Sua eficiência diminui drasticamente, à medida que o número de elementos no array aumenta. Por isso, esse algoritmo também não é recomendado para aplicações que envolvam grandes quantidades de dados ou que precisem de velocidade."
    },
    {
     "t": "p",
     "html": "Considerando um array com N elementos, o tempo de execução do selection sort é sempre da ordem de O(n2). Como podemos notar, sua eficiência não depende da ordem inicial dos elementos."
    },
    {
     "t": "p",
     "html": "Diante de um array com N elementos, o tempo de execução do insertion sort é:"
    },
    {
     "t": "p",
     "html": "O(n) – Melhor caso – Os elementos já estão ordenados."
    },
    {
     "t": "p",
     "html": "O(n2) – Pior caso – Os elementos estão ordenados na ordem inversa."
    },
    {
     "t": "p",
     "html": "O(n2) – Caso médio."
    },
    {
     "t": "p",
     "html": "Agora, levando em conta um array de N elementos, o tempo de execução do merge sort é sempre de ordem O(N log N)."
    },
    {
     "t": "p",
     "html": "Como podemos observar, a eficiência do merge sort não depende da ordem inicial dos elementos."
    },
    {
     "t": "p",
     "html": "Embora a eficiência do merge sort seja a mesma, independentemente da ordem dos elementos, esse algoritmo possui um gasto extra de espaço de memória em relação aos demais métodos de ordenação. Isso ocorre porque ele cria uma cópia do array para cada chamada recursiva."
    },
    {
     "t": "p",
     "html": "Em outra abordagem, é possível utilizar um único array auxiliar ao longo de toda a execução do merge sort."
    },
    {
     "t": "p",
     "html": "Pior caso Melhor caso No pior caso, o merge sort realiza cerca de 39% menos comparações do que o quick sort em seu caso médio."
    },
    {
     "t": "p",
     "html": "Já no melhor caso, o merge sort realiza cerca de metade do número de iterações de seu pior caso."
    },
    {
     "t": "p",
     "html": "O tempo de execução do quick sort depende de o particionamento ser ou não balanceado, o que, por sua vez, depende de quais elementos são utilizados para o particionamento. Se este é balanceado, o algoritmo executa tão rapidamente quanto o merge sort. Mas, se o particionamento não é balanceado, o algoritmo quick sort é tão lento quanto o insertion sort."
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "O shell sort possui a vantagem de ser uma ótima opção para arquivos de tamanho moderado. Sua implementação é simples e requer uma quantidade de código pequena. Entretanto, como desvantagem, o tempo de execução do algoritmo é sensível à ordem inicial do arquivo, e o método não é estável."
    },
    {
     "t": "p",
     "html": "A tabela a seguir apresenta, resumidamente, a comparação entre os algoritmos de ordenação:"
    },
    {
     "t": "p",
     "html": "Comparações Movimentações Algoritmo Espaço Estável"
    },
    {
     "t": "p",
     "html": "Melhor<br>Médio<br>Pior<br>Melhor<br>Médio<br>Pior"
    },
    {
     "t": "p",
     "html": "Bubble<br>O(n2)<br>O(n2)<br>O(1)<br>Sim"
    },
    {
     "t": "p",
     "html": "Selection<br>O(n2)<br>O(n)<br>O(1)<br>Não*"
    },
    {
     "t": "p",
     "html": "Insertion<br>O(n)<br>O(n2)<br>O(n)<br>O(n2)<br>O(1)<br>Sim"
    },
    {
     "t": "p",
     "html": "Merge<br>O(n log n)<br>O(n)<br>Sim"
    },
    {
     "t": "p",
     "html": "Quick<br>O(n log n)<br>O(n2)<br>O(n)<br>Não*"
    },
    {
     "t": "p",
     "html": "Shell<br>O(n1.25) ou O(n (ln n)2)<br>O(1)<br>Não"
    },
    {
     "t": "p",
     "html": "A seguir, será apresentado com exemplos práticos, o algoritmo de ordenação shell sort, demonstrando a análise de complexidade."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e conheça mais sobre algoritmo de ordenação shell sort."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-4",
   "modulo": "Módulo 4 · O funcionamento do algoritmo de ordenação shell sort",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Entre os métodos de ordenação a seguir, qual deles é derivado da ordenação por inserção e baseado na diminuição dos incrementos?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Quick sort"
      },
      {
       "letra": "B",
       "html": "Bubble sort"
      },
      {
       "letra": "C",
       "html": "Selection sort"
      },
      {
       "letra": "D",
       "html": "Merge sort"
      },
      {
       "letra": "E",
       "html": "Shell sort"
      }
     ],
     "correta": "E",
     "explicacao": "O shell sort é uma adaptação do algoritmo insertion sort e é baseado na diminuição do número de incrementos para a comparação dos elementos do vetor."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Uma ótima opção para arquivos de tamanho moderado, cuja implementação é simples, é o algoritmo de ordenação:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Shell sort"
      },
      {
       "letra": "B",
       "html": "Bubble sort"
      },
      {
       "letra": "C",
       "html": "Selection sort"
      },
      {
       "letra": "D",
       "html": "Merge sort"
      },
      {
       "letra": "E",
       "html": "Quick sort"
      }
     ],
     "correta": "A",
     "explicacao": "O shell sort é bom para ordenar um número moderado de elementos, pois requer uma quantidade de código pequena."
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
     "html": "Neste tema, percorremos os diversos algoritmos de ordenação que podem ser empregados para resolução de problemas. A correta escolha do algoritmo impactará significativamente no desempenho do programa que será desenvolvido."
    },
    {
     "t": "p",
     "html": "Inicialmente, abordamos os algoritmos de ordenação elementares (inserção, seleção e bolha) e realizamos a análise de complexidade de cada um desses métodos."
    },
    {
     "t": "p",
     "html": "Por fim, discutimos sobre os algoritmos de ordenação avançados (merge sort, quick sort e shell sort) e apresentamos as complexidades computacionais de cada um deles."
    },
    {
     "t": "h3",
     "html": "Podcast"
    },
    {
     "t": "p",
     "html": "Para encerrar, ouça sobre algoritmos de ordenação avançada."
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
     "html": "Pesquise na internet sobre outros algoritmos de ordenação, como o heap sort (seleção em árvore), e analise a complexidade computacional de cada um."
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
     "html": "CORMEN, T. H. et al. Algoritmos: teoria e prática. Rio de Janeiro: Elsevier, 2002."
    },
    {
     "t": "p",
     "html": "PONTI JÚNIOR, M. Ordenação em memória interna (parte 1). São Paulo: USP, 2010."
    },
    {
     "t": "p",
     "html": "SAMPAIO NETO, N. C. Análise de algoritmos – algoritmos de ordenação. Macapá: UNIFAP, 2016."
    },
    {
     "t": "p",
     "html": "SAUNDERS, D. Algorithms: recurrence relations – master theorem and muster theorem. Newark: University of Delaware, 2011."
    },
    {
     "t": "p",
     "html": "SCHILDT, H. C completo e total. São Paulo: Makron Books, 1996."
    }
   ]
  }
 ]
};
