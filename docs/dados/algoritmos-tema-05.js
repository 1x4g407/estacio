window.TEMAS = window.TEMAS || {};
window.TEMAS["algoritmos-tema-05"] = {
 "disciplina": "Algoritmos e Complexidade",
 "tema": "Tema 5 - Algoritmos em Árvores Binárias e Árvore AVL",
 "subtitulo": "Você vai aprender os conceitos e algoritmos de busca, inserção e remoção em árvores binárias de busca, sua complexidade, balanceamento e manutenção da propriedade AVL.",
 "autor": "Prof. Luiz Henrique da Costa Araújo",
 "online": "",
 "capa": "imagens/algoritmos-tema-05/capa.jpg",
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
     "html": "O domínio das operações de busca, inserção e remoção em árvores é fundamental para profissionais de TI, pois possibilita desenvolver sistemas mais rápidos e eficientes, otimizando o processamento de grandes volumes de dados em diversas aplicações computacionais."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "p",
     "html": "Reconhecer os tipos de percursos utilizados em árvores binárias Definir árvores binárias de busca Definir o conceito de árvore balanceada Definir árvores AVL"
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "Neste conteúdo, você irá explorar uma estrutura de dados especialmente projetada para realizar operações de busca, inserção e remoção de forma eficiente, com complexidade computacional de O(log n). O ponto de partida será o estudo das árvores binárias, incluindo seus conceitos fundamentais e os diferentes tipos de percursos utilizados para acessar e organizar as informações."
    },
    {
     "t": "p",
     "html": "A partir dessa base, será apresentada a definição das árvores binárias de busca e o funcionamento de seus principais algoritmos, com destaque para a comparação entre sua eficiência e a de outras estruturas, como listas lineares e estruturas de dados não organizadas. Essa análise permitirá compreender por que as árvores binárias de busca oferecem vantagens significativas no tratamento de grandes volumes de dados."
    },
    {
     "t": "p",
     "html": "O conteúdo também abordará o conceito de balanceamento, elemento crucial para garantir o desempenho consistente das operações. Você aprenderá como identificar situações em que uma árvore se torna desbalanceada e como aplicar um algoritmo capaz de transformá-la em uma estrutura balanceada, preservando a eficiência nas buscas e inserções."
    },
    {
     "t": "p",
     "html": "Por fim, será introduzida uma estrutura de dados dinâmica que mantém o balanceamento automaticamente após cada operação: as árvores AVL. Essa abordagem assegura que o tempo de execução para busca, inserção e remoção permaneça dentro de O(log n), independentemente do número de elementos armazenados. Com esse conhecimento, você estará apto a selecionar e implementar soluções computacionais mais rápidas e eficazes para problemas que exigem manipulação de dados estruturados de forma otimizada."
    }
   ]
  },
  {
   "id": "arvore-binaria",
   "modulo": "Módulo 1 · Os tipos de percursos utilizados em árvores binárias",
   "titulo": "Árvore binária",
   "blocos": [
    {
     "t": "p",
     "html": "Antes de iniciarmos os estudos dos percursos em árvores binárias, é interessante lembrarmos o conceito de árvore binária e como esta estrutura é representada em memória."
    },
    {
     "t": "p",
     "html": "Uma árvore binária T é um conjunto vazio ou é composta pelos seguintes elementos:"
    },
    {
     "t": "p",
     "html": "Nó raiz e subárvores Subárvores esquerda e direita Uma entidade n chamada nó raiz e as entidades Te e Td, respectivamente."
    },
    {
     "t": "p",
     "html": "As subárvores esquerda e direita de T, que também são árvores binárias."
    },
    {
     "t": "p",
     "html": "Observe que, como Te e Td são árvores binárias, a definição é recursiva, isto é,Te possui um nó raiz ou é uma subárvore vazia. O mesmo vale para Td."
    },
    {
     "t": "p",
     "html": "Usualmente, representamos uma árvore através da representação gráfica na qual destacam-se a raiz da árvore T e sua subárvore esquerda e direita."
    },
    {
     "t": "p",
     "html": "A Imagem 1 mostra esta representação."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p3_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Árvore Binária."
    },
    {
     "t": "p",
     "html": "Na Imagem 1, o nó “A” é a raiz da árvore T, Te é composta pelos nós: “B”, “D”, “E” e “F”;"
    },
    {
     "t": "p",
     "html": "Td é composta pelos nós: “C” e “G”. “B” e “C” são as raízes de Te e Td respectivamente."
    },
    {
     "t": "p",
     "html": "Observe que, na árvore binária, existe, por definição, distinção entre a subárvore esquerda e direita. Por isso, na representação gráfica sempre fica evidente a posição esquerda ou direita do nó subordinado à raiz."
    },
    {
     "t": "p",
     "html": "Na Imagem 1, o nó “G” é o filho direito de “C” e não existe filho esquerdo de “C”, por exemplo."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Representação em memória A forma mais comum de representar uma árvore em memória é utilizando alocação dinâmica. Na verdade, não representamos a árvore como um todo, mas, sim, uma referência para sua raiz que guarda a chave (dado) e uma referência para a raiz das subárvores esquerda e direita."
    },
    {
     "t": "p",
     "html": "A abstração mais utilizada para representar o nó de uma árvore é o agregado heterogêneo, comumente chamado de registro (record) ou estrutura (struct) nas linguagens de programação. O agregado heterogêneo é capaz de armazenar objetos de dados de tipos diferentes acessando-os através do mesmo identificador e distinguindo-os através de um seletor."
    },
    {
     "t": "p",
     "html": "Para representar o nó da árvore, será construído um agregado heterogêneo contendo a chave associada ao nó, e ponteiros para as raízes das subárvores esquerda e direita."
    },
    {
     "t": "p",
     "html": "Em pseudocódigo, utilizaremos a estrutura sintática abaixo para descrever um nó."
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "registro no {\n    Inteiro chave;\n    registro no *esq;\n    registro no *dir;\n}"
    },
    {
     "t": "p",
     "html": "Assim, a árvore é representada por uma referência para sua raiz, ponteiro para raiz, que, recursivamente, aponta para as raízes das subárvores esquerda e direita."
    },
    {
     "t": "p",
     "html": "Convencionamos que a variável “raiz”, declarada da forma abaixo, é um ponteiro para a raiz da árvore."
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "registro no *raiz;"
    },
    {
     "t": "p",
     "html": "A árvore vazia é representada quando o ponteiro raiz aponta para o endereço 0, associado à constante NULA. Assim, para inicializar uma árvore vazia, basta inicializar o ponteiro raiz como nulo."
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "raiz = NULA;"
    },
    {
     "t": "p",
     "html": "Para que o conceito fique claro, será utilizada a árvore da Imagem 2 para ilustrar a representação em memória da estrutura."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p5_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 – Árvore Binária Exemplo."
    },
    {
     "t": "p",
     "html": "Na árvore da Imagem 2, temos cinco nós, identificados pelos inteiros: 10, 8, 4, 2 e 6."
    },
    {
     "t": "p",
     "html": "Cada nó fazendo referência à raiz das subárvores esquerda e direita."
    },
    {
     "t": "p",
     "html": "Esquematicamente, em memória, a estrutura é representada como na Imagem 3."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p5_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 3 – Esquemático da representação de uma árvore em memória."
    },
    {
     "t": "p",
     "html": "Na Imagem 3, o nó raiz da árvore T é armazenado no endereço $100, que contém um agregado heterogêneo com a chave 10 e dois ponteiros $150 e $70, respectivamente, para o endereço das raízes das subárvores esquerda e direita da raiz."
    },
    {
     "t": "p",
     "html": "Caso uma variável seja declarada como do tipo registro no *v, o operador “-&gt;”, possui a semântica de fornecer acesso ao objeto de dados referenciado por v no agregado heterogêneo. Por exemplo, na Imagem 3, caso v=$20, v-&gt;chave será igual a 2."
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "Outro detalhe importante desta representação é que existe referência do pai para o filho, ou seja, do nó 10 chegamos aos nós 8 e 4, porém o filho não faz referência para o pai, isto é, do nó 4 não é possível acessar o nó pai, que contém a chave 10."
    }
   ]
  },
  {
   "id": "percursos-em-arvores",
   "modulo": "Módulo 1 · Os tipos de percursos utilizados em árvores binárias",
   "titulo": "Percursos em árvores",
   "blocos": [
    {
     "t": "p",
     "html": "Um percurso é a visita sistemática aos elementos de uma estrutura de dados."
    },
    {
     "t": "p",
     "html": "Vale destacar que visitar significa realizar uma operação e não acessar o conteúdo armazenado no elemento da estrutura de dados. Ou seja, especificamente para árvores, acessar um nó da árvore não configura uma visita."
    },
    {
     "t": "p",
     "html": "A visita é uma operação que tem sentido na semântica da aplicação desejada."
    },
    {
     "t": "p",
     "html": "A visita mais simples que podemos definir é a impressão do rótulo da chave armazenada no nó visitado."
    },
    {
     "t": "p",
     "html": "A seguir, apresentaremos três percursos distintos para árvores binárias:"
    },
    {
     "t": "p",
     "html": "Percurso em pré-ordem Percurso em ordem simétrica Percurso em pós-ordem Observe que o conceito de árvore é recursivo, isto é, a estrutura foi definida em termos recursivos. Por esta razão, as definições dos percursos também são recursivas."
    },
    {
     "t": "h3",
     "html": "Percurso em pré-ordem"
    },
    {
     "t": "p",
     "html": "O percurso em pré-ordem é definido recursivamente abaixo."
    },
    {
     "t": "p",
     "html": "A partir da raiz r da árvore T, percorre-se a árvore da seguinte forma:"
    },
    {
     "t": "p",
     "html": "Etapa 1 Visita-se a raiz."
    },
    {
     "t": "p",
     "html": "Etapa 2 Percorre-se a subárvore esquerda de T, em pré-ordem."
    },
    {
     "t": "p",
     "html": "Etapa 3 Percorre-se a subárvore direita de T, em pré-ordem."
    },
    {
     "t": "p",
     "html": "Considerando como a operação de visita a impressão do rótulo contido no nó visitado, veremos o resultado do percurso em pré-ordem da árvore da Imagem 2."
    },
    {
     "t": "p",
     "html": "Partindo-se da raiz, nó de rótulo “10”, temos que a primeira operação é a visita do nó, isto é, a impressão do seu rótulo. Impressão: 10, Em seguida, visita-se recursivamente a subárvore esquerda, cuja raiz é “8”, e a primeira operação é a visita do nó com rótulo “8”. Impressão: 10, 8, Após a visita do nó “8”, percorre-se recursivamente a subárvore esquerda do nó “8”, cuja raiz é o nó com rótulo “2”. A primeira operação deste percurso é a visita, isto é, o rótulo “2” é impresso. Impressão: 10, 8, 2, O nó “2” é folha, isto é, não possui subárvores, assim, o percurso da subárvore esquerda do nó “8” é concluído. O próximo passo é percorrer a subárvore direita do nó “8”, cuja raiz é o nó “6”. O primeiro passo é a impressão (visita). Impressão: 10, 8, 2, 6, Observe que o nó “6” é folha, o que encerra o percurso da subárvore de raiz “6”. Assim, retornamos ao seu pai, o nó “8”, que é raiz da subárvore e que já teve seu percurso completo. O Pai de “8” é o nó “10” que já foi visitado e que já teve sua subárvore esquerda visitada."
    },
    {
     "t": "p",
     "html": "O próximo passo é visitar sua subárvore direita em pré-ordem. A raiz da subárvore direita é “4”, que é folha, sendo assim, o percurso pré-ordem da árvore é: Impressão: 10, 8, 2, 6, 4"
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "Observe que, para cada nó, acessamos seu conteúdo três vezes, porém, somente uma dessas vezes corresponde à visita. No caso do percurso em pré-ordem, a primeira vez."
    },
    {
     "t": "p",
     "html": "Graficamente, os momentos de acesso podem ser vistos na Imagem 1."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p8_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Acesso ao nó."
    },
    {
     "t": "p",
     "html": "Na Imagem 1, considere o contorno gráfico da árvore a partir da raiz no sentido anti-horário."
    },
    {
     "t": "p",
     "html": "Considerando o nó “10”, observe que temos a possibilidade de três acessos: O número “1”, que ocorre antes da descida para a subárvore esquerda."
    },
    {
     "t": "p",
     "html": "O número “2”, que ocorre após o percurso completo do ramo esquerdo e antes do percurso do ramo direito."
    },
    {
     "t": "p",
     "html": "Finalmente, o número “3”, que ocorre após o percurso dos ramos esquerdo e direito."
    },
    {
     "t": "p",
     "html": "Observe que imprimindo o conteúdo do nó (operação de visita) sempre no acesso “1”, teremos o percurso em pré-ordem."
    },
    {
     "t": "p",
     "html": "A Imagem 2 ilustra esta situação."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p9_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 – Sequência de visitas no acesso “1”."
    },
    {
     "t": "p",
     "html": "Observe que, na Imagem 2, a sequência de acesso é 10, 8, 2, 6, 4. Exatamente o percurso em pré-ordem."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e conheça mais sobre percurso em ordem simétrica e pós-ordem."
    }
   ]
  },
  {
   "id": "algoritmos-recursivos-para-os-percursos",
   "modulo": "Módulo 1 · Os tipos de percursos utilizados em árvores binárias",
   "titulo": "Algoritmos recursivos para os percursos",
   "blocos": [
    {
     "t": "p",
     "html": "Os algoritmos recursivos para os percursos em pré-ordem, ordem simétrica e pós-ordem são consequências diretas das definições dos percursos."
    },
    {
     "t": "p",
     "html": "Vejamos o algoritmo da pré-ordem."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p9_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Algoritmo 1 – Percurso em pré-ordem."
    },
    {
     "t": "p",
     "html": "Para realizar o percurso em pré-ordem, são necessários três acessos ao nó."
    },
    {
     "t": "p",
     "html": "Etapa 1 No caso da pré-ordem, no primeiro, executamos a visita."
    },
    {
     "t": "p",
     "html": "Etapa 2 No segundo, chamamos recursivamente o algoritmo para a subárvore esquerda."
    },
    {
     "t": "p",
     "html": "Etapa 3 No terceiro, ocorre a chamada do percurso em pré-ordem do ramo direito."
    },
    {
     "t": "p",
     "html": "Se temos n nós em uma árvore, o número de acesso ao nó é 3n. Assim, a complexidade computacional do percurso em pré-ordem é O(n)."
    },
    {
     "t": "p",
     "html": "O algoritmo do percurso em ordem simétrica é semelhante, modificamos somente o momento da visita, resultando no Algoritmo 2."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p10_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Algoritmo 2 – Percurso em ordem simétrica."
    },
    {
     "t": "p",
     "html": "A análise de complexidade é análoga a feita no algoritmo do percurso em pré-ordem. Observe que a única diferença é a ordem das visitas."
    },
    {
     "t": "p",
     "html": "Sendo assim, a complexidade computacional do algoritmo para percurso em ordem simétrica é O(n)."
    },
    {
     "t": "p",
     "html": "Finalmente, temos o algoritmo para o percurso em pós-ordem (Algoritmo 3), que é resultado direto da definição como o da pré-ordem e o da ordem simétrica."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p10_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Algoritmo 3 – Percurso em pós-ordem."
    },
    {
     "t": "p",
     "html": "A análise da complexidade é totalmente análoga à análise feita para pré-ordem e a ordem simétrica, o que faz com que o algoritmo tenha complexidade O(n)."
    },
    {
     "t": "p",
     "html": "Algoritmo não recursivo para percurso A ideia para o algoritmo não recursivo para os percursos em pré-ordem, ordem simétrica e pós-ordem é executar o “contorno” da árvore, como fizemos no ábaco apresentado na definição do percurso."
    },
    {
     "t": "p",
     "html": "Como já vimos, nas árvores binárias, temos referência do pai para o filho, porém não há referência do filho para o pai."
    },
    {
     "t": "p",
     "html": "Para guardar esta referência, utilizaremos uma pilha. Nesta pilha, guardaremos o nó visitado e o momento do acesso “1”, “2” ou “3”."
    },
    {
     "t": "p",
     "html": "De acordo com o momento e com o percurso desejado, realizaremos as operações para obter a sequência do percurso."
    },
    {
     "t": "p",
     "html": "Vejamos, então, a ideia principal do algoritmo."
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "função pre-ordem-não-recursiva (registro no *p)\ninicio\n   registro no *aux;\n   inteiro momento;\n   push (p,1); //insere a raiz de T, no momento 1\n   enquanto (pilha não vazia)\n      inicio\n        pop (aux,momento);\n        if (momento == 1)\n           inicio\n            visitar (aux);//caso se deseje a pré-ordem\n            push (aux,2); //push aux na pilha, momento 2\n            se (aux-&gt;esq != NULO)\n               push (aux-&gt;esq,1);\n           fim\n        if (momento == 2)\n           inicio\n            push (aux,3); //push aux na pilha, momento 3\n            se (aux-&gt;dir != NULO)\n               push (aux-&gt;dir,1);\n           fim\n        // na pré-ordem, não há ações no momento 3\n     fim\nfim"
    },
    {
     "t": "h3",
     "html": "Algoritmo 4 – Algoritmo de pré-ordem não recursivo."
    },
    {
     "t": "p",
     "html": "Para verificarmos o funcionamento do algoritmo, analisemos um exemplo e vejamos como os três momentos do ábaco de “contorno” da árvore ocorre. Para tal, veja a árvore da Imagem 1."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p12_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Árvore exemplo."
    },
    {
     "t": "p",
     "html": "O algoritmo é inicializado com a pilha vazia. O primeiro passo é inserir a raiz “10” na pilha no momento 1."
    },
    {
     "t": "p",
     "html": "Sendo assim, o conteúdo da pilha é:"
    },
    {
     "t": "p",
     "html": "Pilha: (10,1) Como a pilha não é vazia, o algoritmo entra em seu laço principal, removendo o nó 10 e o momento “1” da pilha. Como o momento é igual a “1”, visita-se o nó imprimindo seu conteúdo e insere-se (10,2) e (8,1), nesta ordem, na pilha. O par (8,1) está no topo da pilha."
    },
    {
     "t": "p",
     "html": "Assim, a impressão do percurso e o conteúdo da pilha é:"
    },
    {
     "t": "p",
     "html": "Impressão 10, Pilha (10,2), (8,1) Com a repetição, remove-se o par do topo da pilha (8,1). De forma análoga ao primeiro laço do algoritmo, visita-se o nó “8” e inserimos (8,2) na pilha."
    },
    {
     "t": "p",
     "html": "Como o nó “8” não tem filho esquerdo, nada mais ocorre, resultando em:"
    },
    {
     "t": "p",
     "html": "Impressão 10, 8, Pilha (10,2), (8,2) No novo laço, remove-se o par (8,2) da pilha. O acesso ao nó está no momento “2” e existe nó à direita de “8”, por isso insere-se (8,3) e (12,1) na pilha, resultando em:"
    },
    {
     "t": "p",
     "html": "Impressão 10, 8, Pilha (10,2), (8,3), (12,1) Na nova iteração, remove-se o par (12,1). Como é o momento “1”, visita-se o nó “12”, inserindo (12,2) na pilha somente (“12” é folha), resultando em:"
    },
    {
     "t": "p",
     "html": "Impressão 10, 8, 12, Pilha (10,2), (8,3), (12,2) Na próxima iteração, remove-se o par (12,2), como “12” é folha, somente (12,3) é inserido na pilha."
    },
    {
     "t": "p",
     "html": "Impressão 10, 8, 12, Pilha (10, 2), (8, 3), (12,3) No próximo loop, remove-se (12,3) da pilha e nada ocorre, resultando em:"
    },
    {
     "t": "p",
     "html": "Impressão 10, 8, 12, Pilha (10, 2), (8, 3), Na próxima iteração, remove-se (8,3) da pilha e nada ocorre, resultando em:"
    },
    {
     "t": "p",
     "html": "Impressão 10, 8, 12, Pilha (10, 2), Na próxima iteração, remove-se (10,2) da pilha. Como “10” tem filho direito, será inserida na pilha a sequência de inserções de (10,3) e (7,1), resultando em:"
    },
    {
     "t": "p",
     "html": "Impressão 10, 8, 12, Pilha (10, 3), (7, 1) Próximo laço de repetição, remove-se (7,1). Como é o acesso no momento “1”, visita-se o nó “7”, insere-se na pilha (7,2) somente uma vez que o nó “7” não tem filho esquerdo, resultando em:"
    },
    {
     "t": "p",
     "html": "Impressão 10, 8, 12, 7 Pilha (10, 3), (7,2), No próximo passo, remove-se (7,2) e insere-se (7,3) na pilha. Como “7” não tem filho direito, o passo termina, resultando em:"
    },
    {
     "t": "p",
     "html": "Impressão 10, 8, 12, 7 Pilha (10, 3), (7,3), No próximo laço, remove-se (7,3), resultando em:"
    },
    {
     "t": "p",
     "html": "Impressão 10, 8, 12, 7 Pilha (10, 3), No próximo laço, remove-se a dupla (10,3), resultando em:"
    },
    {
     "t": "p",
     "html": "Impressão 10, 8, 12, 7 Pilha vazia."
    },
    {
     "t": "p",
     "html": "Finalizando o algoritmo. Observe que a sequência de impressão é o percurso em pré-ordem."
    },
    {
     "t": "p",
     "html": "Para analisar a complexidade deste algoritmo, vamos verificar que cada nó da árvore T é inserido três vezes na pilha."
    },
    {
     "t": "p",
     "html": "Se temos n nós na árvore T, a complexidade é de 3n operações elementares, o que resulta em O(n)."
    },
    {
     "t": "p",
     "html": "Se analisarmos a execução deste exemplo, vamos perceber que, para o percurso em pré-ordem, a inclusão do momento “3” na pilha é dispensável (pode-se remover a linha push (aux,3) do Algoritmo 4). Trata-se de uma otimização do algoritmo, mas não altera sua complexidade computacional."
    },
    {
     "t": "h3",
     "html": "Dica"
    },
    {
     "t": "p",
     "html": "Para obter o algoritmo não recursivo do percurso em ordem simétrica e pós-ordem, basta modificar o ponto de chamada da função visita."
    },
    {
     "t": "p",
     "html": "Na ordem simétrica, a visita é feita no momento “2” e na pós-ordem, no momento “3”, resultando os algoritmos 5 e 6."
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "função ordem-simetrica-não-recursiva (registro no *p)\ninicio\n   registro no *aux;\n   inteiro momento;\n   push (p,1); //insere a raiz de T, no momento 1\n   enquanto (pilha não vazia)\n      inicio\n        pop (aux,momento);\n        if (momento == 1)\n           inicio\n            push (aux,2); //push aux na pilha, momento 2\n            se (aux-&gt;esq != NULO)\n               push (aux-&gt;esq,1);\n           fim\n        if (momento == 2)\n           inicio\n            visitar (aux);\n            se (aux-&gt;dir != NULO)\n               push (aux-&gt;dir,1);\n           fim\n        // na ordem simétrica, não há ações no momento 3\n     fim\nfim"
    },
    {
     "t": "h3",
     "html": "Algoritmo 5 – Algoritmo de ordem simétrica não recursivo."
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "função pos-ordem-não-recursiva (registro no *p)\ninicio\n   registro no *aux;\n   inteiro momento;\n   push (p,1); //insere a raiz de T, no momento 1\n   enquanto (pilha não vazia)\n      inicio\n        pop (aux,momento);\n        if (momento == 1)\n           inicio\n            push (aux,2); //push aux na pilha, momento 2\n            se (aux-&gt;esq != NULO)\n               push (aux-&gt;esq,1);\n           fim\n        if (momento == 2)\n           inicio\n            push (aux,3);\n            se (aux-&gt;dir != NULO)\n               push (aux-&gt;dir,1);\n           fim\n        if (momento == 3)\n           visitar (aux);\n     fim\nfim"
    },
    {
     "t": "h3",
     "html": "Algoritmo 6 – Algoritmo pós-ordem não recursivo."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado",
   "modulo": "Módulo 1 · Os tipos de percursos utilizados em árvores binárias",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p16_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Dada a árvore abaixo, identifique o percurso em pré-ordem:",
     "alternativas": [
      {
       "letra": "A",
       "html": "23,24,25,26,27,28,29"
      },
      {
       "letra": "B",
       "html": "23,24,26,29,28,27,25"
      },
      {
       "letra": "C",
       "html": "25,24,27,23,26,29,30"
      },
      {
       "letra": "D",
       "html": "25,24,23,27,26,28,29"
      },
      {
       "letra": "E",
       "html": "23,24,25,27,26,28,29"
      }
     ],
     "correta": "D",
     "explicacao": "O percurso é definido pela recursão, visita raiz, percorrer recursivamente esquerda e direita da raiz considerada."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p17_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Dada a árvore abaixo, identifique o percurso em ordem-simétrica:",
     "alternativas": [
      {
       "letra": "A",
       "html": "23,24,26,29,28,27,25"
      },
      {
       "letra": "B",
       "html": "23,24,25,26,27,28,29"
      },
      {
       "letra": "C",
       "html": "25,24,27,23,26,29,30"
      },
      {
       "letra": "D",
       "html": "25,24,23,27,26,28,29"
      },
      {
       "letra": "E",
       "html": "23,24,25,27,26,28,29"
      }
     ],
     "correta": "B",
     "explicacao": "O percurso é definido pela recursão, percorrer recursivamente esquerda, visitar a raiz e percorrer recursivamente a direita da raiz considerada."
    }
   ]
  },
  {
   "id": "definicao",
   "modulo": "Módulo 2 · Árvores binárias de busca",
   "titulo": "Definição",
   "blocos": [
    {
     "t": "p",
     "html": "O problema da busca, inserção e remoção é um dos principais objetivos do estudo de estruturas de dados."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p19_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Vamos esquecer<br>computação e vamos<br>pensar em um saco<br>opaco com bolinhas<br>coloridas, com cores<br>distintas, em seu<br>interior."
    },
    {
     "t": "p",
     "html": "Pedimos para<br>uma pessoa<br>tirar do saco a<br>bola vermelha<br>sem olhar no<br>interior do<br>saco."
    },
    {
     "t": "p",
     "html": "A única solução para este<br>problema é pegar aleatoriamente<br>uma bolinha e, com muita sorte, a<br>primeira bolinha seria a vermelha;<br>ou, com muito azar, a vermelha<br>seria a última bolinha a sair do<br>saco."
    },
    {
     "t": "p",
     "html": "Esta situação lúdica nos remete a algumas conclusões. Para tal, vamos relembrar alguns conceitos."
    },
    {
     "t": "h3",
     "html": "Complexidade pessimista"
    },
    {
     "t": "h3",
     "html": "Aplicação prática"
    },
    {
     "t": "p",
     "html": "No estudo de complexidade, sempre levamos<br>em consideração o pior caso, isto é, a análise<br>de complexidade é feita com a visão do<br>pessimista."
    },
    {
     "t": "p",
     "html": "A situação lúdica nos mostra que, na visão do pessimista, sem organização alguma, teremos que tirar n bolinhas do saco para encontrar a bolinha vermelha."
    },
    {
     "t": "p",
     "html": "Isso mostra que, sem nenhuma organização da informação, é possível realizar uma busca com complexidade computacional de O(n)."
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "Outra conclusão importante é que, para melhorar a busca, isto é, para conseguir um algoritmo mais eficiente, precisamos perseguir a complexidade de O(log n). As árvores são as estruturas de dados que vão viabilizar este objetivo."
    }
   ]
  },
  {
   "id": "arvores-binarias-de-busca",
   "modulo": "Módulo 2 · Árvores binárias de busca",
   "titulo": "Árvores binárias de busca",
   "blocos": [
    {
     "t": "p",
     "html": "Seja S = {s1, s2, ..., sn} um conjunto de chaves que serão buscadas, inseridas e removidas de uma estrutura de dados, tais que, s1 &lt; s2 &lt; ... &lt; sn."
    },
    {
     "t": "p",
     "html": "Observe que esta restrição, s1 &lt; s2 &lt; ... &lt; sn, implica que as chaves são distintas."
    },
    {
     "t": "p",
     "html": "Uma árvore binária de busca T é a árvore binária que satisfaz as seguintes condições:"
    },
    {
     "t": "p",
     "html": "Existe uma função r(v): V → S, onde V é o conjunto de nós da árvore T."
    },
    {
     "t": "p",
     "html": "Para todo nó v de T e para todo vi pertencente a subárvores esquerda de v, temos que r(vi) &lt; r(v)."
    },
    {
     "t": "p",
     "html": "Para todo v nó de T e para todo vk pertencente a subárvores direita de v, temos que r(vk) &gt; r(v)."
    },
    {
     "t": "p",
     "html": "Em uma linguagem simples, para todo os nós de uma árvore binária de busca, as chaves contidas nos nós da subárvore esquerda devem ser menores que a chave contida na raiz considerada; e as chaves contidas nos nós da subárvore direita devem ser maiores que a chave contida na raiz considerada."
    },
    {
     "t": "p",
     "html": "A Imagem 1 ilustra uma árvore binária de busca."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p20_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Árvore Binária de Busca."
    }
   ]
  },
  {
   "id": "algoritmo-de-busca",
   "modulo": "Módulo 2 · Árvores binárias de busca",
   "titulo": "Algoritmo de busca",
   "blocos": [
    {
     "t": "p",
     "html": "O algoritmo de busca decorre diretamente da definição. Seja x a chave que desejamos localizar. Compara-se x com a raiz, se x está na raiz, o algoritmo de busca para caso contrário, se x é menor que a raiz, executa-se o algoritmo recursivamente na subárvore esquerda, caso contrário, na subárvore direita."
    },
    {
     "t": "p",
     "html": "O algoritmo de busca é utilizado nas operações de inserção e de remoção de nós nas árvores binárias de busca. Portanto, são necessários alguns parâmetros aparentemente supérfluos. O primeiro é um indicador booleano de que a chave foi encontrada; o segundo é uma referência para o pai do nó que contém a chave encontrada pelo algoritmo."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p21_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Árvore Binária de Busca."
    },
    {
     "t": "p",
     "html": "Por exemplo, na árvore da Imagem 1, ao buscar-se a chave “80”, o algoritmo irá retornar:"
    },
    {
     "t": "p",
     "html": "Etapa 1 A referência para o nó que contém a chave “80”."
    },
    {
     "t": "p",
     "html": "Etapa 2 A referência para o nó que contém a chave “40”, que é o nó pai do nó que contém a chave “80”."
    },
    {
     "t": "p",
     "html": "Etapa 3 O booleano verdadeiro, indicando que a chave buscada foi encontrada."
    },
    {
     "t": "p",
     "html": "Quando buscamos uma chave não armazenada na estrutura, o algoritmo irá retornar o nó onde a busca tornou-se inviável, isto é, o nó cuja subárvore que deveria ser explorada no próximo passo da busca é vazio."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Na árvore da Imagem 1, ao buscar-se a chave 25, percorreríamos o seguinte caminho: 40, 20, 30. Ao analisar o nó que contém a chave “30”, concluiríamos que teríamos que proceder na busca pela sua subárvore esquerda, uma vez que 25 &lt; 30. Porém, a subárvore esquerda do nó que contém a chave “30” é vazia. Portanto, a busca retornaria: 1) A referência para o nó que contém a chave “30”. 2) A referência para o nó que contém a chave “20”, pai do nó que contém a chave “30”. 3) O booleano falso, indicando que a chave não foi encontrada."
    },
    {
     "t": "p",
     "html": "Na busca, existem algumas situações especiais. A primeira ocorre quando a chave buscada está na raiz. Neste caso, o nó que contém a chave não tem pai, por isso, o algoritmo de busca deverá retornar NULO na referência para o pai."
    },
    {
     "t": "p",
     "html": "Outra situação especial ocorre quando é realizada uma busca numa árvore vazia."
    },
    {
     "t": "p",
     "html": "Neste caso, o algoritmo deverá retornar:"
    },
    {
     "t": "p",
     "html": "1) NULO para o nó que contém a chave."
    },
    {
     "t": "p",
     "html": "2) NULO para referência do nó que é pai do nó que contém a chave buscada."
    },
    {
     "t": "p",
     "html": "3) O booleano FALSO."
    },
    {
     "t": "p",
     "html": "O pseudocódigo do Algoritmo 7 reflete todos os critérios estabelecidos."
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "função busca (inteiro chave, registro no *raiz; ref registro no *pai, ref booleano\nencontrada): registro no *\ninicio\n  se (raiz == NULO)\n     inicio\n        encontrada = FALSO;\n        retornar NULO;\n     fim\n  senão se (raiz-&gt;chave == chave)\n     inicio\n       encontrada = VERDADEIRO;\n       retornar raiz;\n     fim\n  senão se (chave &lt; raiz-&gt;chave)\n     inicio\n       se (raiz-&gt;esq != NULO)\n          inicio\n            pai = raiz;\n            retornar busca (chave, raiz-&gt;esq, pai, encontrada);\n          fim\n       senão\n          inicio\n            encontrada = FALSO;\n            retornar raiz;\n          fim\n      fim\n   senão\n      inicio\n        se (raiz-&gt;dir != NULO)\n           inicio\n             pai = raiz;\n             retornar busca (chave, raiz-&gt;dir, pai, encontrada);\n           fim\n        senão\n           inicio\n             encontrada = FALSO;\n             retornar raiz;\n           fim\n      fim\nfim"
    },
    {
     "t": "p",
     "html": "Algoritmo 7 – Busca em uma árvore binária de busca."
    },
    {
     "t": "p",
     "html": "Para fins de análise de funcionamento do algoritmo, considere a árvore da Imagem 2."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p24_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 – Árvore Binária de Busca."
    },
    {
     "t": "p",
     "html": "A raiz da árvore é o nó de endereço $200, ou seja, o ponteiro raiz armazena o endereço $200. Portanto, para realizar a busca, é necessário termos no escopo da função que chama a busca os ponteiros raiz e pai, inicializado com NULO, e o booleano encontrado, inicializado com FALSO."
    },
    {
     "t": "p",
     "html": "O trecho de código a seguir mostra como seria a chamada da função busca. A variável aux, que é um ponteiro para um nó, vai receber o resultado da busca."
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "pai = NULO;\nencontrado = FALSO;\naux = busca(30, raiz, pai, encontrado);"
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Pai e encontrado são parâmetros passados por referência, isto é, sofrem efeito colateral de sua alteração no escopo da função busca. Ou seja, ao término da busca, se estas variáveis forem alteradas no escopo da função busca, o valor armazenado no escopo da função que chama a função busca também é alterado."
    },
    {
     "t": "p",
     "html": "A função busca é recursiva, sendo assim, em sua primeira ativação, temos:"
    },
    {
     "t": "h3",
     "html": "raiz=$200, pai=NULO, encontrado=FALSO."
    },
    {
     "t": "p",
     "html": "Executando o código, temos que 30 &lt; raiz -&gt; chave (40). Assim, fazemos pai=raiz ($200) e chamamos recursivamente a função na chamada abaixo:"
    },
    {
     "t": "h3",
     "html": "retornar busca (chave, raiz-&gt;esq, pai, encontrada);"
    },
    {
     "t": "p",
     "html": "Nesta segunda ativação raiz=$500 (raiz-&gt;esq no escopo da primeira ativação da busca), pai=$200. Executando o código, verifica-se que a chave buscada está contida no nó $500 (valor do ponteiro raiz nesta ativação), assim a função busca retorna o endereço $500 para a primeira ativação que retorna o valor $500 e faz a variável encontrada=VERDADEIRO para o escopo da chamada original da busca."
    },
    {
     "t": "p",
     "html": "Ou seja, após o término da execução das ativações recursivas da função busca, temos que: aux=$500, pai=$200 e encontrada=VERDADEIRO."
    },
    {
     "t": "p",
     "html": "Análise de complexidade da busca Sabemos que a análise de complexidade é baseada na identificação do pior caso e a análise do número de operações elementares resolve este caso. O pior caso é, sem dúvida, não encontrar a chave buscada."
    },
    {
     "t": "p",
     "html": "Neste caso, o algoritmo irá realizar uma comparação por nível até encontrar um nó que não possua o filho onde a chave buscada poderia estar."
    },
    {
     "t": "p",
     "html": "Por exemplo, na árvore da Imagem 9, caso fosse realizada a busca da chave “75”, o algoritmo de busca iria percorrer a árvore na seguinte sequência: 40, 80, 60, 70. No nó que contém a chave “70”, o algoritmo tentaria descer no ramo direito, porém este ramo não existe, interrompendo a busca."
    },
    {
     "t": "p",
     "html": "Observe que, neste caso, o número de comparações, que é a operação elementar da busca, é proporcional à altura da árvore."
    },
    {
     "t": "p",
     "html": "Para determinarmos a complexidade da busca em uma árvore binária de busca, devemos determinar qual a árvore binária de busca de maior altura."
    },
    {
     "t": "p",
     "html": "Pela definição de árvore binária de busca, não há restrição para a altura da árvore, sendo assim, uma árvore com topologia “zig-zag”, que são árvores onde cada nó só possui um filho, pode ser uma árvore binária de busca. Entretanto, árvores “zig-zag” possuem altura proporcional à n. Assim, a complexidade da busca em uma árvore binária de busca é O(n)."
    }
   ]
  },
  {
   "id": "insercao-de-um-novo-no-em-uma-arvore-binaria-de-busca",
   "modulo": "Módulo 2 · Árvores binárias de busca",
   "titulo": "Inserção de um novo nó em uma árvore binária de busca",
   "blocos": [
    {
     "t": "p",
     "html": "A inserção de uma nova chave em uma árvore binária de busca ocorre sempre em um novo nó posicionado como uma nova folha da árvore. Isto decorre do fato de que a posição do nó que contém a nova chave é determinada pela busca desta chave na árvore."
    },
    {
     "t": "p",
     "html": "Já vimos que estruturas de dados onde realizamos busca, inserção e remoção não permitem chave duplicada. Assim, a busca pela chave que desejamos inserir na árvore deverá, obrigatoriamente, falhar e retorna como resultado o nó que será pai do novo nó inserido na árvore."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Na árvore da imagem 1, para inserir a chave “45”, devemos realizar a busca desta chave na estrutura. A busca percorre o caminho: 40, 80, 60, 50. Retornando como resultado uma referência para o nó que contém a chave “50” e a variável encontrada como FALSA. Como a busca parou no nó que contém a chave “50”, é sinal que não foi possível continuar pelo seu filho esquerdo (o nó “50” não possui filho esquerdo), assim, a posição onde o novo nó contendo a chave “45” deve ser inserida é a esquerda do nó que contém a chave “50”."
    },
    {
     "t": "p",
     "html": "O algoritmo de inserção de uma nova chave em uma árvore binária de busca é consequência direta do algoritmo de busca. Toda vez que tratamos a inserção de novas chaves em estruturas de dados que admitem busca, inserção e remoção, é interessante analisar os possíveis casos especiais. Neste caso, a árvore vazia é um caso especial, uma vez que, se inserimos uma nova chave numa árvore vazia, o nó que contém esta nova chave será a nova raiz desta árvore."
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "função inserir (inteiro chave, ref registro no *raiz;): booleano\ninicio\n   registro no *pai;\n   registro no *aux;\n   registro no *novono;\n   booleana encontrada;\n   aux = busca (chave, raiz, pai, encontrada);\n   if (!encontrada)\n      inicio\n        alocar (novono);\n        novono-&gt;chave = chave;\n        novono-&gt;esq = NULO;\n        novono-&gt;dir = NULO;\n        if (aux == NULO)\n           raiz = novono;\n        else if (chave &lt; aux-&gt;chave)\n           aux-&gt;esq = novono;\n        else\n          aux-&gt;dir = novono;\n        retorne VERDADEIRO;\n      fim\n   else\n      retorne FALSO;\nfim"
    },
    {
     "t": "p",
     "html": "Algoritmo 8 – Inserção de uma nova chave."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Se chamarmos a função inserir passando a raiz da árvore da Figura 8, com os parâmetros inserir (55, raiz); ocorreriam os seguintes passos: Chamaríamos a busca da chave “55” na árvore com nó raiz o nó de endereço $200 que armazena a chave “40”. Como “55” é maior que “40”, chama-se recursivamente a busca para o nó de endereço $800 que armazena a chave “60”. A nova chave é menor que “60”, porém o ramo esquerdo do nó armazenado no endereço $800 é vazio, fazendo com que a busca termine, retornando o endereço $800 e encontrado = FALSO."
    },
    {
     "t": "p",
     "html": "Seguindo o algoritmo da inserção, alocamos espaço para o novo nó e fazemos aux-&gt;esq = novo nó, resultando na árvore da Imagem 1."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p27_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Árvore após inserção do novo nó com chave “55”."
    },
    {
     "t": "p",
     "html": "Análise da complexidade da inserção A principal operação para realização da inserção de um novo nó é a busca. A busca determina a posição e se é possível ou não realizar a inserção. Após a busca, as operações que se seguem são todas realizadas em O(1)."
    },
    {
     "t": "p",
     "html": "A complexidade da inserção é a complexidade da busca que é O(n)."
    }
   ]
  },
  {
   "id": "remocao",
   "modulo": "Módulo 2 · Árvores binárias de busca",
   "titulo": "Remoção",
   "blocos": [
    {
     "t": "p",
     "html": "A análise da remoção será feita com base em três subcasos:"
    },
    {
     "t": "p",
     "html": "Etapa 1 A remoção de uma folha da árvore binária de busca."
    },
    {
     "t": "p",
     "html": "Etapa 2 A remoção de um nó interno com 1 filho somente."
    },
    {
     "t": "p",
     "html": "Etapa 3 A remoção de um nó interno com dois filhos."
    },
    {
     "t": "p",
     "html": "Vamos considerar a árvore binária de busca da Imagem 10 como exemplo para fins de análise."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p28_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Árvore binária de busca."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e conheça mais sobre análise da remoção de um elemento."
    },
    {
     "t": "p",
     "html": "Observe que o algoritmo da remoção deverá chamar ele mesmo para a remoção do nó substituto de uma de suas subárvores. Isto não quer dizer que o algoritmo da remoção seja recursivo. Além disso, é necessário utilizar um indicativo na chamada da remoção, informando que será removido um nó substituto. Lembre-se de que não sabemos o valor da chave deste nó. Após todas estas análises, podemos escrever o algoritmo da remoção (Algoritmo 9)."
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "função remover (inteiro chave; ref registro no *raiz; booleano exato):\n         registro no *\n         inicio\n            registro no *pai;\n            registro no *aux;\n            registro no *aux2;\n            booleano encontrado;\n            aux = busca (chave, raiz, pai, encontrado);\n            if (aux == NULO)\n                    retornar FALSO; // Tentativa de remoção de uma árvore vazia\n            senão se (!encontrado &amp;&amp; exato)\n                    retornar FALSO; // Chave não encontrada\n            senão\n                    inicio\n                        se (aux-&gt;dir == NULO &amp;&amp; aux-&gt;esq == NULO)\n                           inicio\n                         se (pai == NULO)\n                           inicio\n                         raiz == NULO; // A arvore era unitária, agora é\nvazia\n                         retornar aux;\n                           fim\n                         senão\n                           inicio\n                         se (pai-&gt;dir == aux)\n                        pai-&gt;dir = NULO;\n                         senão\n                        pai-&gt;esq = NULO;\n                         retornar aux;\n                           fim\n                           fim\n                        senão se (aux-&gt;dir == NULO || aux-&gt;esq == NULO)\n                           inicio\n                         se (pai == NULO)\n                           inicio\n                         se (aux-&gt;dir == NULO)\n                           raiz = aux-&gt;esq;\n                         senão\n                           raiz = aux-&gt;dir;\n                           fim\n                         senão\n                           inicio\n                         se (pai-&gt;dir == aux)\n                        inicio\n                          se (aux-&gt;dir == NULO)\n                         pai-&gt;dir = aux-&gt;esq;\n                          senão\n                         pai-&gt;dir = aux-&gt;dir;\n                        fim\n                         senão\n                        inicio\n                          se (aux-&gt;dir == NULO)\n                         pai-&gt;esq = aux-&gt;esq;\n                          senão\n                         pai-&gt;esq = aux-&gt;dir;\n                        fim\n                           fim\n                         retornar aux;\n                           fim\n                         senão\n                           inicio\n                         aux2 = remover (chave, aux-&gt;dir, FALSO);\n                         aux2-&gt;dir = aux-&gt;dir;\n                         aux2-&gt;esq = aux-&gt;esq;\n                         se (pai == NULO)\n                        i\n                        2"
    },
    {
     "t": "p",
     "html": "Algoritmo 9 – Remoção de um nó de uma árvore binária de busca."
    },
    {
     "t": "p",
     "html": "Estudo da complexidade da remoção Conforme vimos no vídeo Análise da remoção de um elemento, a remoção é dependente da busca e vimos que a busca tem complexidade da O(n). No caso 1, remoção de uma folha, a remoção depende somente da busca. Em seguida, realizamos operações elementares para remover o nó. Portanto, a complexidade do caso 1 é O(n)."
    },
    {
     "t": "p",
     "html": "No caso 2, no pior caso, vamos remover um nó interno do penúltimo nível. Portanto, o custo computacional da busca é O(n), uma vez que vamos percorrer n-1 nós para encontrar o nó que será removido. As operações de reapontamento são elementares. Portanto, a complexidade do caso 2 também é O(n)."
    },
    {
     "t": "p",
     "html": "No caso 3, no pior caso, mais uma vez, a estrutura é próxima a uma árvore zig-zag. Haverá somente um nó com dois descendentes e este nó está no nível k. A primeira busca, para encontrar o nó que desejamos remover, executa k comparações, uma vez que este nó está no nível k. Em seguida, iremos procurar o substituto do nó no ramo zig-zag da estrutura, percorrendo-a até o nível n-1. Portanto, o custo da busca e dos reapontamentos é de n-1 comparações, logo O(n)."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-2",
   "modulo": "Módulo 2 · Árvores binárias de busca",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Marque a opção que contém uma árvore binária de busca:",
     "alternativas": [
      {
       "letra": "A",
       "html": "Alternativa A — imagem não consta no PDF (placeholder na fonte)"
      },
      {
       "letra": "B",
       "html": "Alternativa B — imagem não consta no PDF (placeholder na fonte)"
      },
      {
       "letra": "C",
       "html": "Alternativa C — imagem não consta no PDF (placeholder na fonte)"
      },
      {
       "letra": "D",
       "html": "Alternativa D — imagem não consta no PDF (placeholder na fonte)"
      },
      {
       "letra": "E",
       "html": "Alternativa E — imagem não consta no PDF (placeholder na fonte)"
      }
     ],
     "correta": "C",
     "explicacao": "Em uma árvore binária de busca, os nós contidos na subárvore esquerda devem ser menores que a raiz e na direita maiores. Isto vale para todos os nós. Portanto, a única opção que atende à definição é a apresentada no item c)."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Marque a opção correta sobre a complexidade computacional da busca em uma árvore binária de busca.",
     "alternativas": [
      {
       "letra": "A",
       "html": "A complexidade computacional da busca em uma árvore binária de busca é sempre O(log n)."
      },
      {
       "letra": "B",
       "html": "A complexidade computacional da busca em uma árvore binária de busca é sempre O(n)."
      },
      {
       "letra": "C",
       "html": "A complexidade computacional da busca em uma árvore binária de busca é O(n) no pior caso."
      },
      {
       "letra": "D",
       "html": "A complexidade computacional da busca em uma árvore binária de busca nunca pode ser O(log n)."
      },
      {
       "letra": "E",
       "html": "A complexidade computacional da busca em uma árvore binária de busca é sempre O(n2)."
      }
     ],
     "correta": "C",
     "explicacao": "A complexidade do pior caso é igual à altura da árvore. O pior caso pode ser O(n), onde n é o número de nós da árvore. Quando a árvore está balanceada, a busca é eficiente e o pior caso é O(log n)."
    }
   ]
  },
  {
   "id": "arvore-balanceada",
   "modulo": "Módulo 3 · Conceito de árvore balanceada",
   "titulo": "Árvore balanceada",
   "blocos": [
    {
     "t": "p",
     "html": "No módulo anterior, estudamos uma estrutura de dados dinâmica, isto é, capaz de realizar busca, inserção e remoção de chaves, uma a uma, sem perder suas propriedades nem necessitar de processamento suplementar para manter suas características."
    },
    {
     "t": "p",
     "html": "Entretanto, a estrutura de dados é complexa e não apresenta ganho em relação a uma massa de dados desorganizada, isto é, ambas, no pior caso, necessitam de O(n) operações para busca, o que implica em O(n) para inserção e remoção. Ou seja, a árvore binária de busca não é melhor em termos de performance computacional que uma lista sem organização alguma."
    },
    {
     "t": "p",
     "html": "A pergunta que naturalmente surge é:"
    },
    {
     "t": "p",
     "html": "Então, por que estudar uma estrutura de dados mais complexa que uma lista, se sua complexidade computacional é a mesma?"
    },
    {
     "t": "p",
     "html": "A resposta para esta pergunta requer uma análise do estudo da complexidade computacional dos algoritmos de busca, inserção e remoção em árvores binárias de busca."
    },
    {
     "t": "p",
     "html": "No módulo anterior, vimos que a complexidade computacional da busca é proporcional à altura da árvore, e que no pior caso, uma árvore tem altura n."
    },
    {
     "t": "p",
     "html": "A família de árvores com altura n é chamada de árvores zig-zag. A Imagem 1 mostra uma árvore zig-zag de altura 8."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p33_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Árvore zig-zag de altura 8."
    },
    {
     "t": "p",
     "html": "Isto é, as árvores zig-zag são a família de árvores binárias de busca com pior desempenho possível, uma vez que a complexidade da busca e, consequentemente, da inserção e da remoção é O(n) e não é possível construir uma árvore binária de busca com altura maior que n."
    },
    {
     "t": "p",
     "html": "Se as zig-zag são as piores árvores, piores no sentido que a complexidade da manutenção da estrutura é a mesma de uma lista desorganizada, qual a família com melhor desempenho?"
    },
    {
     "t": "p",
     "html": "Para responder a esta pergunta, recordaremos alguns conceitos de árvore binárias."
    },
    {
     "t": "p",
     "html": "Definição 1 – Diz-se que uma árvore binária T é completa se os nós de T com subárvores vazias estão no último ou no penúltimo nível."
    },
    {
     "t": "p",
     "html": "Por exemplo, a árvore da Imagem 2 é uma árvore completa. Os nós que possuem subárvores vazias estão no nível 3 e no nível 4, respectivamente, no penúltimo e no último nível da árvore."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p34_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 – Árvore binária completa."
    },
    {
     "t": "p",
     "html": "Um resultado importante sobre as árvores binárias completas é o que se segue."
    },
    {
     "t": "p",
     "html": "Lema – Seja T uma árvore binária completa com n &gt; 0 nós. Então T possui altura mínima e h=1+⌊log⁡n⌋."
    },
    {
     "t": "p",
     "html": "Este resultado é muito importante, pois mostra que não existe árvore binária com n nós com altura inferior à h=1+⌊log⁡n⌋. Ou seja, a melhor árvore binária que podemos construir tem altura proporcional a log n."
    },
    {
     "t": "p",
     "html": "A consequência deste resultado teórico é que se limitarmos a construção das árvores binárias de busca às árvores binárias completas, temos os algoritmos de busca, inserção e remoção funcionando em log n. Este é o objetivo: melhorar a complexidade computacional da busca, inserção e remoção."
    },
    {
     "t": "p",
     "html": "De uma forma ampla, dizemos que árvores binárias, cuja altura é proporcional a log n, são árvores balanceadas."
    },
    {
     "t": "p",
     "html": "Ou seja, árvores binárias completas são balanceadas, mas será que toda árvore balanceada é completa?"
    },
    {
     "t": "p",
     "html": "A resposta é não, existem outras famílias de árvores binárias, neste caso especificamente, de busca, que são balanceadas, porém não são completas, por exemplo, as árvores AVL e as árvores Rubro-Negras."
    },
    {
     "t": "p",
     "html": "Antes de estudarmos as estruturas de dados completamente dinâmicas que fornecem árvores binárias de busca balanceadas, isto é, com altura de O(log n), estudaremos o algoritmo que transforma uma árvore binária de busca em uma árvore binária de busca completa."
    },
    {
     "t": "p",
     "html": "Existem várias formas de se construir uma árvore binária de busca completa. A mais intuitiva é derivada da pesquisa binária. A pesquisa binária é um método de busca em um vetor ordenado que se baseia na estratégia dividir para conquistar."
    },
    {
     "t": "p",
     "html": "A ideia é simples: compara-se a chave que está se buscando com a chave armazenada no elemento central do vetor, isto é, se o vetor tem tamanho n, o elemento n/2."
    },
    {
     "t": "p",
     "html": "Caso a chave buscada seja menor que o elemento armazenado na posição n/2, aplica-se o método recursivamente na primeira metade do vetor, caso contrário, na segunda metade."
    },
    {
     "t": "p",
     "html": "Este método de busca é eficiente, uma vez que é capaz de realizar a busca em O(log n)."
    },
    {
     "t": "p",
     "html": "Um exemplo de aplicação deste método pode ser visto na Imagem 3, que ilustra a busca da chave “55”."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p35_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 3 – Pesquisa binária de “55”."
    },
    {
     "t": "p",
     "html": "Passo 1 No passo 1, compara-se a chave central 8/2 = 4, que armazena a chave “40”, com a chave “55”. Assim, se “55” estiver na estrutura de dados, estará na segunda metade."
    },
    {
     "t": "p",
     "html": "Passo 2 No passo 2, compara-se a chave central (5+8)/2=6, que armazena a chave “60”, com a chave “55”. Assim, se “55” estiver na estrutura, estará na primeira metade."
    },
    {
     "t": "p",
     "html": "Passo 3 No passo 3, compara-se a chave central (5+6)/2=5, que armazena a chave “50”, com a chave “55”. Assim, se “55” estiver no vetor, estará na segunda metade, que é o elemento 6 do vetor, que não armazena a chave “55”, terminando, assim, a busca binária."
    },
    {
     "t": "p",
     "html": "Como realizamos O(log n) comparações no pior caso, que é não encontrar a chave buscada, se transformarmos as comparações possíveis em uma árvore, teremos uma árvore com altura proporcional à log n, ou seja, uma árvore balanceada."
    },
    {
     "t": "p",
     "html": "A Imagem 4 ilustra o processo para o mesmo vetor."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p36_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 4 – Construção de uma árvore binária de busca balanceada."
    },
    {
     "t": "p",
     "html": "A cada passo, elegemos uma raiz, elemento central, e aplicamos recursivamente o método nas metades esquerda e direita, que nos fornece as raízes das subárvores esquerda e direita recursivamente."
    },
    {
     "t": "p",
     "html": "O método mostrado constrói uma árvore balanceada. uma vez que o número de níveis da árvore deriva do número de comparações na pesquisa binária, e este número é log n."
    },
    {
     "t": "p",
     "html": "Na verdade, podemos ver que construímos uma árvore binária de busca completa, que também é balanceada."
    },
    {
     "t": "p",
     "html": "Este método de construção, apesar de intuitivo, possui diversas desvantagens."
    },
    {
     "t": "p",
     "html": "Precisamos de um vetor auxiliar."
    },
    {
     "t": "p",
     "html": "E a sequência de chaves ordenadas, o que, sem dúvida, aumenta a necessidade de alocação de memória."
    },
    {
     "t": "p",
     "html": "O ideal é aplicar um algoritmo que resolva o problema de construir uma árvore binária de busca sem utilizar nenhuma estrutura de dados auxiliar."
    },
    {
     "t": "p",
     "html": "O algoritmo que resolve este problema sem utilizar estruturas auxiliares é o Algoritmo DSW (Day- Stout-Warren). [2]"
    }
   ]
  },
  {
   "id": "algoritmo-dsw",
   "modulo": "Módulo 3 · Conceito de árvore balanceada",
   "titulo": "Algoritmo DSW",
   "blocos": [
    {
     "t": "p",
     "html": "O algoritmo DSW recebe como parâmetro uma árvore binária de busca, transformando-a em uma árvore binária de busca completa em tempo linear, isto é, com complexidade da O(n)."
    },
    {
     "t": "p",
     "html": "O algoritmo executa em dois passos e a operação fundamental de cada passo é a operação de rotação. Uma rotação é uma operação que altera a hierarquia de elementos de uma árvore, isto é, transforma pai em filho e vice-versa, sem comprometer a propriedade básica das árvores binárias de busca."
    },
    {
     "t": "p",
     "html": "O algoritmo DSW aplica duas rotações: A rotação para a direita e para a esquerda."
    },
    {
     "t": "p",
     "html": "Para fins de análise desta operação, vamos analisar o exemplo da Imagem 1."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p37_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Rotação para a direita."
    },
    {
     "t": "p",
     "html": "Na Imagem 1, aplicamos a rotação para a direita no nó “10”."
    },
    {
     "t": "p",
     "html": "O resultado é a árvore de raiz “8”."
    },
    {
     "t": "p",
     "html": "Observe que “8” era à esquerda de “10” e, após a rotação, “10” torna-se filho à direita de “8”."
    },
    {
     "t": "p",
     "html": "Além disto, observe que a propriedade fundamental das árvores binárias de busca é mantida, isto é, os nós contidos na subárvore esquerda de um determinado nó contém rótulo menor que a raiz e os contidos na subárvore direita, rótulo maior."
    },
    {
     "t": "p",
     "html": "Ramo direito Ramo esquerdo"
    },
    {
     "t": "p",
     "html": "A aplicação da rotação à direita reduz a<br>altura do ramo esquerdo,<br>consequentemente aumentando a altura do<br>ramo direito."
    },
    {
     "t": "p",
     "html": "A rotação à esquerda é análoga à<br>rotação à direita, claro, a principal<br>consequência da rotação à esquerda é<br>o aumento do ramo esquerdo."
    },
    {
     "t": "p",
     "html": "A Imagem 12 ilustra a rotação para esquerda aplicada no nó “8”."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p38_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 – Rotação para a esquerda."
    },
    {
     "t": "p",
     "html": "O primeiro passo do algoritmo é degenerar a árvore em uma “lista” ordenada. Isto é feito aplicando-se rotações para a direita, a partir da raiz, até não ser mais possível."
    },
    {
     "t": "p",
     "html": "Ao final do processo, a árvore binária de busca será transformada em uma árvore binária de busca zig-zag onde todos os nós têm somente filhos à direita. A Imagem 3 ilustra o processo."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p39_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 3 – Transformação da árvore."
    },
    {
     "t": "p",
     "html": "Na Imagem 3, a raiz, o nó “10”, possui filho esquerdo, sendo assim, aplica-se a rotação para a direita na raiz, resultando na árvore da letra “B”. O nó “8” é a nova raiz da árvore, o nó “8” ainda possui filho à esquerda."
    },
    {
     "t": "p",
     "html": "Sendo assim, aplica-se a rotação para a direita na nova raiz, resultando na árvore da letra “C”. A árvore da letra “C” possui raiz “2” que não possui filho esquerdo. O filho direito da raiz é o nó “8”, que também não possui filho esquerdo. Não há nenhuma operação que deva ser feita com este nó. Seu filho direito, o nó “10”, possui filho esquerdo. Sendo assim, aplica-se a rotação para a direita neste nó, resultando na árvore zig-zag da letra “D”."
    },
    {
     "t": "p",
     "html": "O segundo passo do algoritmo é a construção da árvore completa. A construção é feita por níveis, das folhas para raiz."
    },
    {
     "t": "p",
     "html": "Para ilustrar o funcionamento do algoritmo, tomaremos como exemplo uma árvore com doze nós e com o conjunto de chaves S={1,2,3,4,5,6,7,8,9,10,11,12}."
    },
    {
     "t": "p",
     "html": "Não importa a topologia inicial da árvore, que após o passo 1 do algoritmo irá se transformar na árvore zig-zag da Imagem 4."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p40_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 4 – Árvore obtida após a execução do passo 2."
    },
    {
     "t": "p",
     "html": "O objetivo é obter a árvore da Imagem 5."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p40_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 5 – Árvore objetivo."
    },
    {
     "t": "p",
     "html": "Observe que temos cinco nós no último nível da árvore, os nós “1”, “3”, “5”, “7” e “9”. Destacaremos estes nós na árvore zig-zag da Imagem 6."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p41_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 6 – Aplicação da rotação nos nós folha."
    },
    {
     "t": "p",
     "html": "Aplicando a rotação para a esquerda nos nós “1”, “3”, “5”, “7” e “9”, que são os nós do último nível da árvore, obtemos a árvore da Imagem 6 (B). O processo de execução dessas rotações é simples. Basta executar cinco rotações na árvore da Imagem 20 (A), a partir da raiz, e em seguida aplicar a rotação no filho esquerdo do nó rotacionado."
    },
    {
     "t": "p",
     "html": "A Imagem 7 ilustra o processo passo a passo. Destacadas em amarelo temos as folhas e são sobre essas folhas que aplicaremos as rotações."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p41_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 7 – Rotações para destaque das folhas do último nível."
    },
    {
     "t": "p",
     "html": "Foram aplicadas cinco rotações, uma vez que temos como objetivo a árvore da Imagem 7, que tem cinco nós no último nível. Entretanto, esta informação, a quantidade de nós no último nível, pode ser obtida aritmeticamente."
    },
    {
     "t": "p",
     "html": "Sabe-se que uma árvore binária cheia (todos os nós com subárvores vazias no último nível) de altura h possui n=2h-1 nós."
    },
    {
     "t": "p",
     "html": "Sabe-se também que a altura de uma árvore binária completa é h=1+⌊log2n⌋."
    },
    {
     "t": "p",
     "html": "Assim, a quantidade k de nós no último nível é: k=n-(2⌊log2 n⌋)+1."
    },
    {
     "t": "p",
     "html": "Na nossa árvore exemplo, temos que log212 = 3,58, assim, k = 12 – (23) + 1 = 5."
    },
    {
     "t": "p",
     "html": "O log2 n também traz a informação de quantos níveis temos na árvore, sabemos que o número de níveis é igual à altura da árvore, e a altura da árvore completa é h=1+⌊log2 n⌋. Sabemos também que no nível l temos k = 2l-1 nós. Lembre-se de que a raiz tem nível “1”."
    },
    {
     "t": "p",
     "html": "Voltando ao nosso exemplo, devemos agora evidenciar o penúltimo nível da árvore, que está no nível 3, lembre-se de que o nível 4 já foi evidenciado (em amarelo)."
    },
    {
     "t": "p",
     "html": "A Imagem 8 mostra que para evidenciar o nível 3, devemos realizar as rotações dos nós na cor verde."
    },
    {
     "t": "p",
     "html": "O nó “12” não recebe a rotação por ser o último nó do nível 3, o nó “12” não tem descendentes, mas, mesmo que tivesse, já estaria ajustado."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p42_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 8 – Ajuste do nível 3."
    },
    {
     "t": "p",
     "html": "Observe que as estruturas coloridas fazem parte da árvore da Imagem 19. Além disso, realizamos nr = 23-1-1=3 rotações. Para ajuste do nível l, realizamos nr = 2l-1-1 rotações."
    },
    {
     "t": "p",
     "html": "O próximo passo é o ajuste do nível 2. Pela fórmula, realizaremos nr=22-1-1=1 rotações. Vejamos na Imagem 9."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p42_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 9 – Ajuste do nível 2."
    },
    {
     "t": "p",
     "html": "O ajuste do nível 2 faz com que a árvore binária de busca seja completa e isto completa o algoritmo."
    },
    {
     "t": "p",
     "html": "A seguir, apresentaremos o pseudocódigo dos passos 1 e 2 do algoritmo."
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "função rot_dir_dsw (ref registro no *r)\ninicio\n   registro no *aux= r-&gt;esq;\n   r-&gt;esq = aux-&gt;dir;\n   aux-&gt;dir = r;\n   r = aux;\nfim\nfunção passo1_dsw (ref registro no *raiz)\ninicio\n   registro no **aux;\n   aux = &amp; raiz;\n   enquanto (*aux != NULO)\n     inicio\n       se ((*aux)-&gt;esq != NULO)\n           rot_dir_dsw (aux);\n       senão\n           aux = &amp;((*aux)-&gt;dir);\n     fim\nfim"
    },
    {
     "t": "p",
     "html": "O passo 2 é executado pelo algoritmo a seguir."
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "função rot_esq_dsw (ref registro no *r)\ninicio\n   registro no *aux= r-&gt;dir;\n   r-&gt;dir = aux-&gt;esq;\n   aux-&gt;esq = r;\n   r = aux;\nfim\nfunção passo2_dsw (ref registro no *raiz, int n)\ninicio\n  registro no **aux = &amp; raiz;\n  int alt, i, k;\n  int nr_ult_nv;\n  nr_ult_nv = n – (2ˆ(int(log2(n)))+1;\n  alt = 1 + int (log2(n));\n  se (nr_ult_nv != 2ˆ(alt-1)\n    inicio\n      para i=1 ate nr_ult_nv faça\n        inicio\n          rot_esq_dsw(aux);\n          aux = &amp;((*aux)-&gt;dir);\n        fim\n      alt --\n    fim\n  para i = alt ate 2 faça\n    inicio\n      aux = raiz;\n      para k = 1 ate 2ˆ(i-1)-1\n         inicio\n           rot_esq_dsw(aux);\n           aux = &amp;((*aux)-&gt;dir);\n         fim\n    fim\nfim"
    },
    {
     "t": "p",
     "html": "Análise de complexidade do algoritmo DSW No passo 1, o pior caso que pode ser apresentado ao algoritmo é a árvore zig-zag totalmente à esquerda."
    },
    {
     "t": "p",
     "html": "Neste caso, cada nó da árvore será analisado duas vezes. Na primeira vez, ocorrerá a rotação, na segunda vez, prosseguiremos para o nó à direita."
    },
    {
     "t": "p",
     "html": "A Imagem 10 ilustra esta situação."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p44_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 10 – Ajuste da árvore zig-zag totalmente à esquerda."
    },
    {
     "t": "p",
     "html": "Como executamos a análise de cada nó duas vezes no passo 1, a sua complexidade computacional é O(n)."
    },
    {
     "t": "p",
     "html": "No passo 2, executamos a rotação para a direita por nível ajustando todos os nós uma única vez. Assim, a complexidade computacional do passo 2 é O(n) também, fazendo com que o algoritmo DSW tenha complexidade de O(n)."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e conheça mais sobre empregando o algoritmo DSW."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-3",
   "modulo": "Módulo 3 · Conceito de árvore balanceada",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "As árvores são estruturas de dados empregadas com o objetivo de obter melhor desempenho no processo de busca de elementos. Marque a opção correta sobre árvores balanceadas.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Toda árvore balanceada tem altura proporcional a log n."
      },
      {
       "letra": "B",
       "html": "Toda árvore balanceada é completa."
      },
      {
       "letra": "C",
       "html": "Toda árvore balanceada é cheia."
      },
      {
       "letra": "D",
       "html": "Toda árvore balanceada é zig-zag."
      },
      {
       "letra": "E",
       "html": "Toda árvore balanceada tem altura proporcional a n."
      }
     ],
     "correta": "A",
     "explicacao": "Para que uma árvore seja considerada balanceada, ela deve ter sua altura proporcional a log n, sendo n o número de nós da árvore."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Podemos afirmar que a complexidade computacional em uma árvore binária de busca balanceada é:",
     "alternativas": [
      {
       "letra": "A",
       "html": "O(n) para busca"
      },
      {
       "letra": "B",
       "html": "O(log n) para busca"
      },
      {
       "letra": "C",
       "html": "O(n log n) para busca"
      },
      {
       "letra": "D",
       "html": "O(n2) para busca"
      },
      {
       "letra": "E",
       "html": "O(1) para busca"
      }
     ],
     "correta": "B",
     "explicacao": "A complexidade é proporcional à altura, logo, a altura de uma árvore binária de busca balanceada é O(log n)."
    }
   ]
  },
  {
   "id": "arvores-avl",
   "modulo": "Módulo 4 · Conceito de árvores AVL",
   "titulo": "Árvores AVL",
   "blocos": [
    {
     "t": "p",
     "html": "Estudamos as árvores binárias de busca e seus algoritmos de manipulação dinâmica, isto é, algoritmos que são capazes de realizar busca, inserção e remoção, mantendo a propriedade fundamental das árvores binárias de busca."
    },
    {
     "t": "p",
     "html": "Entretanto, ao estudar a complexidade destes algoritmos, observamos que a estrutura de dados, apesar de complexa, não tinha desempenho teórico superior às listas desorganizadas. Isto se deve ao fato de que, no pior caso, a complexidade das operações de busca, inserção e remoção é O(n)."
    },
    {
     "t": "p",
     "html": "Em seguida, vimos que, para uma redução de complexidade, temos que ter árvores binárias de busca com altura proporcional a O(log n) e as árvores com esta propriedade são chamadas de árvores balanceadas."
    },
    {
     "t": "p",
     "html": "Vimos também um algoritmo estático capaz de transformar qualquer árvore binária de busca em uma árvore balanceada em um tempo proporcional a O(n)."
    },
    {
     "t": "p",
     "html": "A evolução deste cenário é a obtenção de uma estrutura de dados completamente dinâmica que suporte inserções, remoções e buscas em O(log n). As árvores AVL fornecem esta funcionalidade."
    },
    {
     "t": "p",
     "html": "A sigla AVL corresponde às iniciais dos autores Adelson-Velsky e Landis."
    },
    {
     "t": "p",
     "html": "Definição: Uma árvore binária de busca T é uma árvore AVL se, para qualquer nó r de T, vale a propriedade:"
    },
    {
     "t": "p",
     "html": "."
    },
    {
     "t": "p",
     "html": "Observação: é a altura da subárvore esquerda de r e é a altura da subárvore direita."
    },
    {
     "t": "p",
     "html": "Dizemos que um nó r de uma árvore binária de busca está regulado se ."
    },
    {
     "t": "p",
     "html": "Ou seja, em uma árvore AVL, todos os nós estão regulados. A Imagem 1 mostra o exemplo da topologia de uma árvore AVL."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p48_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Topologia de uma árvore AVL – exemplo."
    },
    {
     "t": "p",
     "html": "As árvores completas são AVL. Este fato deriva da própria definição das árvores completas."
    },
    {
     "t": "p",
     "html": "Além disso, sabemos que as árvores completas com n nós têm altura mínima, isto é, não existe topologia com n nós com altura inferior à da árvore completa (h=1+⌊log⁡n⌋)."
    },
    {
     "t": "p",
     "html": "Ou seja, este resultado garante que a altura mínima de uma árvore AVL é proporcional a log n."
    },
    {
     "t": "p",
     "html": "Entretanto, as árvores completas são o melhor caso, isto é, as árvores AVL de altura mínima. Vejamos a árvore AVL da Imagem 1."
    },
    {
     "t": "p",
     "html": "Esta árvore não é completa, uma vez que existe um nó na topologia que tem subárvore vazia e este nó está no antepenúltimo nível da árvore. Assim, o teorema que versa sobre a altura das árvores completas não garante que a árvore da Imagem 1 tem altura proporcional à log n."
    },
    {
     "t": "p",
     "html": "Analisemos a família de árvores AVL com pior desempenho, isto é, dada uma quantidade n de nós a maior altura possível. Se esta família de árvores AVL tiver altura proporcional a log n, então garantiremos que no melhor caso e no pior caso a altura de uma árvore AVL é proporcional a log n."
    },
    {
     "t": "p",
     "html": "Vamos construir a família de árvores AVL com altura máxima e menor número de nós possível. A construção será recursiva."
    },
    {
     "t": "h3",
     "html": "Etapa 1"
    },
    {
     "t": "h3",
     "html": "Etapa 2"
    },
    {
     "t": "p",
     "html": "Para h=1 só existe uma solução, que é a árvore unitária."
    },
    {
     "t": "p",
     "html": "Para h=2, podemos construir a árvore com n=2 nós, a raiz e um dos filhos, à esquerda ou à direita. Para fins de análise, não há diferença."
    },
    {
     "t": "p",
     "html": "A Imagem 2 mostra estas topologias."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p49_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 – Árvores AVL com altura máxima e número mínimo de nós."
    },
    {
     "t": "p",
     "html": "Para construir as árvores com altura h e número mínimo de nós, comporemos as árvores da seguinte forma recursiva:"
    },
    {
     "t": "p",
     "html": "1 – Arbitra-se uma nova raiz."
    },
    {
     "t": "p",
     "html": "2 – Agrega-se a esta raiz como subárvores esquerda e direita as árvores de altura h-1 e h-2."
    },
    {
     "t": "p",
     "html": "Assim, teremos as estruturas da Imagem 3."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p50_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 3 – Árvores AVL com altura h e número mínimo de nós."
    },
    {
     "t": "p",
     "html": "Provamos que a árvore tem altura h e número mínimo de nós com a seguinte argumentação: Em qualquer uma da árvores T(1) a T(5), qualquer folha que seja removida causa a destruição da propriedade AVL ou a redução da altura da árvore, isto é, ou a árvore deixa de ser AVL ou perde a altura proposta."
    },
    {
     "t": "p",
     "html": "Sendo assim, as topologias da Imagem 3 representam as árvores AVL com altura h e número mínimo de nós. Observe que estas estruturas não são únicas, dependendo de como fazemos a composição, alteramos a topologia, mas não o número de nós."
    },
    {
     "t": "p",
     "html": "Observe que podemos encontrar o número mínimo de nós em função da altura com a seguinte soma recursiva Isto é: A cardinalidade da árvore com altura h é igual à soma da cardinalidade da árvore de altura h-1 com a cardinalidade da árvore de altura h-2 mais 1."
    },
    {
     "t": "p",
     "html": "A Tabela 1 apresenta a evolução desta série."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p51_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Tabela 1 – Comparação da sequência Th com Fh (Sequência de Fibonacci)."
    },
    {
     "t": "p",
     "html": "Da tabela, vemos que para . Ou seja, o valor mínimo de n para que possamos construir uma árvore AVL com altura h é ."
    },
    {
     "t": "p",
     "html": "O termo geral da série de Fibonacci é:"
    },
    {
     "t": "p",
     "html": "Sendo assim, é:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p52_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Isto é, a altura da árvore AVL é proporcional a log n. Ou seja, as árvores AVL são balanceadas."
    },
    {
     "t": "p",
     "html": "A família de árvores AVL com esta propriedade é chamada de Árvores de Fibonacci."
    },
    {
     "t": "p",
     "html": "Piores árvores AVL Melhores árvores AVL"
    },
    {
     "t": "p",
     "html": "Isto é, que têm altura máxima e<br>número mínimo de nós, que são as<br>árvores de Fibonacci, também têm<br>altura proporcional a log n."
    },
    {
     "t": "p",
     "html": "Isto é, as que têm altura mínima são as árvores completas e têm altura proporcional a log n."
    },
    {
     "t": "p",
     "html": "De fato, não determinamos a função matemática para calcular a altura de uma árvore AVL com n nós."
    },
    {
     "t": "p",
     "html": "Entretanto, sabemos que esta função é limitada superiormente pela altura das árvores de Fibonacci e inferiormente pela altura das árvores completas, ambas proporcionais a log n. Sendo assim, a função que calcula a altura de uma árvore AVL com n nós é “sanduichada” por duas funções logarítmicas com bases diferentes."
    },
    {
     "t": "p",
     "html": "O comportamento da altura de uma árvore AVL qualquer é proporcional a log n, garantindo que as árvores AVL são balanceadas."
    }
   ]
  },
  {
   "id": "busca-em-uma-arvore-avl",
   "modulo": "Módulo 4 · Conceito de árvores AVL",
   "titulo": "Busca em uma árvore AVL",
   "blocos": [
    {
     "t": "p",
     "html": "Uma árvore AVL é uma árvore binária de busca, portanto, não existe diferença entre o algoritmo da busca em uma árvore binária de busca e o da busca em uma árvore AVL. O algoritmo é rigorosamente o mesmo."
    },
    {
     "t": "p",
     "html": "Quando estudamos a busca nas árvores binárias de busca, concluímos que a complexidade era O(n). Isto acontece uma vez que o pior caso, isto é, as árvores com altura máxima e menor quantidade de nós são as árvores zig-zag, que têm altura n."
    },
    {
     "t": "p",
     "html": "Nas árvores AVL, as piores árvores – isto é, as árvores com altura máxima e menor quantidade de nós – são as árvores de Fibonacci que têm altura proporcional a log n, sendo assim, a complexidade do algoritmo da busca, quando aplicado em árvores AVL, é O(log n)."
    },
    {
     "t": "p",
     "html": "Observe que o que define a complexidade da busca é a altura da árvore, não o algoritmo propriamente dito. Isto se deve ao fato de que o algoritmo de busca tem como operação fundamental a comparação e que este algoritmo executa uma comparação por nível na árvore e que, no pior caso, a chave encontrada está no último nível da árvore, que é igual à altura da árvore."
    }
   ]
  },
  {
   "id": "insercao-em-uma-arvore-avl",
   "modulo": "Módulo 4 · Conceito de árvores AVL",
   "titulo": "Inserção em uma árvore AVL",
   "blocos": [
    {
     "t": "p",
     "html": "Seja T uma árvore AVL na qual iremos inserir uma nova chave. Como uma árvore AVL é uma árvore binária de busca, então o funcionamento do algoritmo de inserção, isto é, onde a nova chave deve ser inserida, é definido da mesma forma que já estudamos."
    },
    {
     "t": "p",
     "html": "A busca determina a posição, que é a subárvore vazia onde a busca deveria prosseguir para encontrar a chave que desejamos inserir. Todo o processo já foi estudado e o algoritmo apresentado."
    },
    {
     "t": "p",
     "html": "Sendo assim, vamos nos concentrar em verificar o que pode acontecer com a propriedade fundamental das árvores AVL, isto é, a regulagem dos nós."
    },
    {
     "t": "p",
     "html": "Recordemos que em uma árvore AVL deve valer para todos os nós Quando isto ocorre, dizemos que o nó está regulado."
    },
    {
     "t": "p",
     "html": "Para fins de análise, consideremos a árvore da Imagem 1."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p53_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Árvore AVL."
    },
    {
     "t": "p",
     "html": "Na árvore da Imagem 1, se inserirmos uma nova chave, a chave “10”, por exemplo, não haverá a perda da regulagem dos nós da árvore. A árvore resultante continuará a ser uma árvore AVL (Imagem 2)."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p54_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 – Árvore resultante após inserção da chave “10”."
    },
    {
     "t": "p",
     "html": "Contudo, se ao invés de inserirmos a chave “10”, inserirmos a chave “30”, a árvore resultante deixa de ser AVL. Na Imagem 30, temos a árvore resultante e, nesta árvore, temos que o nó “20” está regulado, porém o nó “15” está desregulado."
    },
    {
     "t": "p",
     "html": "A altura de sua subárvore esquerda é 0 e sua subárvore direita tem altura 2 (Imagem 3)."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p55_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 3 – Árvore resultante após a inserção da chave “30” – Não é AVL."
    },
    {
     "t": "p",
     "html": "Observe que na árvore da Imagem 3, o nó “15” é o nó mais profundo desregulado. O nó mais profundo é aquele de maior nível, ou seja, “15” é o nó de maior nível na árvore da Imagem 36 desregulado. Concentremos a análise neste nó, seja “u” este nó."
    },
    {
     "t": "p",
     "html": "A situação que analisaremos é a da Imagem 4."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p55_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 4 – inserção de uma chave x&gt;u na árvore AVL."
    },
    {
     "t": "p",
     "html": "Destacando a raiz de T2, temos as seguintes possíveis situações (Imagem 5) antes da inserção da chave x."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p56_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 5 – Árvore da Figura 28 antes da inserção de x."
    },
    {
     "t": "p",
     "html": "Observe que o único cenário viável é o da Imagem 32(A). Ao inserir x na árvore da Imagem 5(A), T2 ou T3 podem crescer e este crescimento não desregula o nó “v”. Nas árvores das Imagens 5(B) e (C), a inserção de “x” na árvore iria desregular “v”, o que contraria nossa premissa de que “u” é o nó mais profundo desregulado, ou não desregula nó algum, o que também contraria nossa premissa."
    },
    {
     "t": "p",
     "html": "Análise semelhante deve ser feita para o caso de inserirmos uma chave y &lt; u. Neste caso, pode-se concluir que o único cenário de estudo é o da Imagem 33."
    },
    {
     "t": "p",
     "html": "Chamaremos de Caso 1 o correspondente à Imagem 32(A) e Caso 2 o da Imagem 6."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p56_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 6 – Caso 2."
    },
    {
     "t": "p",
     "html": "Voltando à análise do Caso 1, veremos que este caso pode ser dividido em dois subcasos. O subcaso 1.a, que corresponde a inserir uma chave x &gt; u e x &gt; v e o subcaso 1.b, que corresponde a inserir uma chave x, tal que u &lt; x &lt; v."
    },
    {
     "t": "p",
     "html": "Vejamos o subcaso 1.a."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p57_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 7 – Inserção de chave x &gt; v e ajuste da estrutura."
    },
    {
     "t": "p",
     "html": "Na Imagem 7, temos a ilustração do subcaso 1a. Suponhamos que ao inserir a chave “x” o ramo T3 da árvore cresce."
    },
    {
     "t": "p",
     "html": "Definindo balanço de x como , temos que o nó “v” continua regulado (bal(v)=1), conforme nossa hipótese de análise, entretanto “u” está desregulado (bal(u)=2). Após a inserção, a subárvore esquerda de u tem altura h e a subárvore direita tem altura h+2."
    },
    {
     "t": "p",
     "html": "A operação que reajusta a estrutura é a rotação para a esquerda. Trata-se de transformar o nó “v” como raiz da subárvore, fazer “u” seu filho esquerdo (u &lt; v, lembre-se, trata-se de uma árvore binária de busca) e fazer T1 subárvore esquerda de “u” (os nós k de T1 satisfazem a propriedade k &lt; u), T2 subárvore direita de “u” (os nós k de T2 satisfazem a propriedade u &lt; k &lt; v e T3 subárvore direita de v (os nós k de T3 satisfazem a propriedade k &gt; v)."
    },
    {
     "t": "p",
     "html": "Outro fato importante deve ser destacado. Após a rotação, a árvore resultante tem mesma altura que a árvore original. Isto garante que, para os ascendentes de u, se houverem, e porventura existirem e tivessem se tornado desregulados após a inserção, a aplicação da rotação iria ajustá-los automaticamente."
    },
    {
     "t": "p",
     "html": "Vejamos esta situação na árvore da Imagem 8."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p57_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 8 – Inserção da chave “90”."
    },
    {
     "t": "p",
     "html": "Na Imagem 8, inserimos a chave “90” na estrutura. O resultado da inserção é que o nó “60” é o nó mais profundo desregulado. Entretanto, os nós “50” e “30” também estão desregulados."
    },
    {
     "t": "p",
     "html": "Conforme vimos, aplicamos a rotação para a esquerda no nó “60” que resulta na estrutura com as chaves “60”, “80” e “90” com altura 2."
    },
    {
     "t": "p",
     "html": "A rotação regula a estrutura e, como a subárvore resultante tem altura 2, assim como o ramo original, os nós “50” e “30” voltam a estar regulados automaticamente."
    },
    {
     "t": "p",
     "html": "O caso 2a é análogo ao caso 1a. Após a inserção de uma chave y &lt; k na árvore da Imagem 9(A), podemos ter como resultado a árvore da Imagem 9(B), e após a aplicação da rotação para a direita (Imagem 9(C)), a árvore volta a estar regulada. Todas as observações feitas para o caso 1a são análogas para o caso 2a."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p58_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 9 – Caso 2a, inserção de chave y &lt; k."
    },
    {
     "t": "p",
     "html": "Vejamos agora a análise do Caso 1.b, isto é, a inserção de uma chave x tal que u &lt; x &lt; v. A Imagem 10 ilustra o caso 1.b."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p58_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 10 – Inserindo u &lt; x &lt; v."
    },
    {
     "t": "p",
     "html": "Destacando a raiz de T2 antes da inserção da nova chave, podemos ter as configurações da Imagem 11. Veja as implicações e possibilidades destas configurações:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p58_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 11 – Análise do subcaso 1.b."
    },
    {
     "t": "p",
     "html": "No caso da Imagem 11(A), caso a nova chave seja maior ou menor que w, pode implicar no crescimento do ramo direito ou esquerdo da árvore com raiz w."
    },
    {
     "t": "p",
     "html": "No caso da Imagem 11(A), T2 ou T3, caso estas árvores não cresçam, isto é, mantenham sua altura original, nada precisamos fazer. Contudo, se T2 ou T3 crescer devido à inclusão, teremos w regulado, v regulado e u desregulado. Coerente com que assumimos inicialmente. Então, o cenário da Imagem 11(A) é um dos focos do nosso estudo."
    },
    {
     "t": "p",
     "html": "No caso da Imagem 11(B) e (C), observe que os casos são semelhantes, divergem somente no ramo de maior altura esquerdo (Imagem 11(B)) e direito (Imagem 11(C))."
    },
    {
     "t": "p",
     "html": "Analisando a árvore da Imagem 11(B), se inserirmos uma nova chave no ramo direito (T3), poderá ocorrer o crescimento de T3, contudo, se T3 crescer, a árvore de raiz w tem balanço zero, não repercutindo nos nós v e u."
    },
    {
     "t": "p",
     "html": "Entretanto, se T2 crescer, isto é, passar a ter altura h, o nó w passará a estar desregulado, o que fere o que supomos inicialmente, isto é, que u é o nó mais profundo desregulado. Desta feita, o único cenário plausível para análise é o da Imagem 11(A)."
    },
    {
     "t": "p",
     "html": "Vejamos o que pode ocorrer quando inserimos uma nova chave na subárvore de raiz w da Imagem 11(A)."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p59_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 12 – Rotação dupla para esquerda."
    },
    {
     "t": "p",
     "html": "A Imagem 12 ilustra a situação, observe que u é o nó desregulado. A rotação dupla para a esquerda resolve a regulagem de u. Nesta rotação, w é posto como raiz da subárvore. Como u é menor que w, u é inserido como filho esquerdo de w e v como filho direito de w (v &gt; w)."
    },
    {
     "t": "p",
     "html": "Observe que os nós de T1 são menores que u, os nós z de T2 obedecem à propriedade u &lt; z &lt; w, os nós z de T3 obedecem à propriedade w &lt; z &lt; v e os nós z de T4 obedecem z &gt; v."
    },
    {
     "t": "p",
     "html": "Vejamos um exemplo na Imagem 13:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p59_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 13 ‒ Inserção da chave 65."
    },
    {
     "t": "p",
     "html": "Observe que na árvore do exemplo, após a inserção da chave 65, o nó 50 e 70 permanecem regulados e 30 desregulado."
    },
    {
     "t": "p",
     "html": "Após a inserção dupla para esquerda, todos os nós ficam regulados."
    },
    {
     "t": "p",
     "html": "Outro fato importante sobre a rotação dupla para esquerda é que, após sua aplicação, a árvore resultante tem a mesma altura que a árvore original, antes da inserção da nova chave. Essa propriedade garante que regulando o nó u, todos os ancestrais de u ficam automaticamente regulados, como ocorreu no caso 1a."
    },
    {
     "t": "p",
     "html": "A análise do caso 2b é análoga a do caso 1b."
    },
    {
     "t": "p",
     "html": "A Imagem 14 mostra como identificar e aplicar a rotação dupla para a direita."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p60_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 14 – Caso 2b."
    },
    {
     "t": "p",
     "html": "Para concluir a análise do algoritmo de inclusão de nós na árvore AVL, resta determinar como é feita a identificação das rotações pelo algoritmo. Observe que na análise nos referimos à diferença de altura entre o ramo direito e esquerdo. Esta diferença foi chamada balanço do nó."
    },
    {
     "t": "p",
     "html": "Contudo, se calcularmos a altura das subárvores esquerda e direita de um nó para determinar o balanço, não será possível manter a complexidade de O(log n) da operação de inserção, uma vez que, para calcular a altura de uma árvore, é necessário executar um algoritmo com complexidade O(n). A solução para este problema é armazenar o balanço do nó com a chave."
    },
    {
     "t": "p",
     "html": "Conforme definido, . O crescimento do módulo do balanço de uma chave indica que o ramo cresceu, sendo necessário atualizar o balanço incrementando-o, caso o ramo que tenha crescido seja o direito ou decrementando-o, caso o ramo que tenha crescido seja o esquerdo."
    },
    {
     "t": "p",
     "html": "A identificação do caso ocorre quando um nó tem balanço 2 indicando o caso 1 ou balanço -2 indicando o caso 2."
    },
    {
     "t": "p",
     "html": "O subcaso é identificado pelo balanço do filho direito, no caso 1, se o balanço do filho direito for 1, temos o subcaso 1a."
    },
    {
     "t": "p",
     "html": "Se o balanço do filho direito for -1, temos o subcaso 1b."
    },
    {
     "t": "p",
     "html": "Analogamente, o balanço do filho esquerdo identifica o subcaso do caso 2."
    },
    {
     "t": "p",
     "html": "Caso o balanço do filho esquerdo seja -1, temos o caso 2a."
    },
    {
     "t": "p",
     "html": "Caso seja 1, temos o subcaso 2b."
    },
    {
     "t": "p",
     "html": "O pseudocódigo do algoritmo será omitido, entretanto, pode ser facilmente encontrado na internet."
    }
   ]
  },
  {
   "id": "remocao-2",
   "modulo": "Módulo 4 · Conceito de árvores AVL",
   "titulo": "Remoção",
   "blocos": [
    {
     "t": "p",
     "html": "A análise da remoção é muito semelhante à da inserção de novos nós na árvore. Toda a análise da inserção baseia-se no estudo do crescimento de um ramo da árvore devido ao novo nó contendo a nova chave. A remoção no encurtamento do ramo que removemos a chave."
    },
    {
     "t": "p",
     "html": "Além disto, a árvore AVL é uma árvore binária de busca, a remoção recai nos três subcasos estudados no módulo 2."
    },
    {
     "t": "p",
     "html": "Como exemplo, vejamos a remoção de um nó de T3 que resulta no encurtamento de T3 (Imagem 1)."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p61_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Remoção de uma chave y &gt; v."
    },
    {
     "t": "p",
     "html": "O ajuste aplicado na estrutura foi o do caso 2a. Porém, observe que há uma sutil diferença em relação ao balanço de k, filho esquerdo de v, no exemplo, k tem balanço 0 e resultou na rotação para a direita. Na inclusão, a rotação para a direita ocorria quando o balanço de k era igual a -1."
    },
    {
     "t": "p",
     "html": "Sendo assim, a aplicação da rotação para direita ocorre quando bal(v)=-2 e o balanço do filho esquerdo de v, no caso do exemplo k, é 0 ou -2, isto é, bal(k)=0 ou bal(k)=-1 (Imagem 2)."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p61_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 – Aplicação da rotação do caso 2a, possibilidade 2."
    },
    {
     "t": "p",
     "html": "A Imagem 2 mostra que, na aplicação da rotação na remoção, existe a possibilidade de a estrutura resultante ter seu tamanho reduzido de uma unidade."
    },
    {
     "t": "p",
     "html": "Neste caso, caso haja ancestrais de v na árvore original, isto é, antes da remoção de y, o efeito da remoção pode propagar-se para os ancestrais de v."
    },
    {
     "t": "p",
     "html": "Esta situação ocorre, por exemplo, na árvore de Fibonacci. A Imagem 3 mostra um exemplo."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p62_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 3 – Árvore de Fibonacci."
    },
    {
     "t": "p",
     "html": "Ao removermos o nó 10, temos que o bal(11)=2 e bal(12)=1, que corresponde ao caso 1a."
    },
    {
     "t": "p",
     "html": "Aplicando a rotação para esquerda, temos a configuração da Imagem 4."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p62_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 4 – Resultado da aplicação da rotação para esquerda no nó 11."
    },
    {
     "t": "p",
     "html": "Observe que após a rotação, o nó “14” tem balanço 2 e o nó “17” tem balanço 1, também o caso 1a."
    },
    {
     "t": "p",
     "html": "Aplicando a rotação, temos a árvore da Imagem 5."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p62_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 5 – Resultado da aplicação da rotação para a esquerda no nó “14”."
    },
    {
     "t": "p",
     "html": "Após a rotação, o nó “22” tem balanço 2 e o nó “30” tem balanço 1, também caso 1a."
    },
    {
     "t": "p",
     "html": "Aplicando a rotação para a esquerda no nó “22”, temos a árvore da Imagem 6."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-05/fig-p63_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 6 – Resultado da aplicação da rotação para a esquerda no nó “22”."
    },
    {
     "t": "p",
     "html": "Observe que as rotações em sequência reestruturam a propriedade AVL após a remoção. A árvore de Fibonacci é o pior caso da remoção."
    },
    {
     "t": "p",
     "html": "Conforme visto, nas árvores de Fibonacci, é necessário realizar todas as rotações do pai do nó removido, no caso do exemplo da Imagem 44, o nó “11” até a raiz."
    },
    {
     "t": "p",
     "html": "Cada rotação tem complexidade da O(1), assim, a aplicação da rotação no caminho da folha removida até a raiz não tem impacto na complexidade da remoção que é O(log n)."
    },
    {
     "t": "p",
     "html": "Concluindo, o algoritmo de remoção recai nos subcasos estudados no módulo 2 e após a aplicação destes subcasos, o balanço do nó pai do nó removido deve ser atualizado e aplicadas as rotações conforme os casos estudados na inserção caso 1, subcaso 1a e 1b ou caso 2, subcaso 2a e 2b."
    },
    {
     "t": "p",
     "html": "Na remoção, os subcasos 1a e 2a ocorrem quando bal(v) =2 e do filho direito é 1 ou 0 ou bal(v) = -2 ou o balanço do filho esquerdo é -1 ou 0 respectivamente. Os subcasos 1b e 2b são identificados da mesma forma que na inclusão."
    }
   ]
  },
  {
   "id": "estudo-da-complexidade-da-arvore-avl",
   "modulo": "Módulo 4 · Conceito de árvores AVL",
   "titulo": "Estudo da complexidade da árvore AVL",
   "blocos": [
    {
     "t": "p",
     "html": "Vimos que as árvores AVL são balanceadas, isto é, toda árvore AVL tem altura proporcional a log n. Deste fato, decorre que a complexidade da busca é O(log n)."
    },
    {
     "t": "p",
     "html": "Foi visto que a complexidade da busca é proporcional à altura da árvore, no caso da árvore AVL, log n e que toda árvore AVL é uma árvore binária de busca, sendo assim, aplica-se o mesmo algoritmo visto no módulo 2."
    },
    {
     "t": "p",
     "html": "A inclusão de uma nova chave na árvore AVL também tem complexidade O(log n), isto decorre do fato de que a inclusão é consequência direta da busca e a busca executa em O(log n)."
    },
    {
     "t": "p",
     "html": "No pior caso, a inclusão de uma nova chave pode resultar em uma rotação, que é uma operação simples, que executa em O(1). Não é impactante na complexidade, mas vimos que após a aplicação da rotação na inclusão, o ramo alterado pela inclusão preserva sua altura original, isto é, antes da inserção da nova chave, fazendo com que novas rotações nos ancestrais sejam desnecessárias."
    },
    {
     "t": "p",
     "html": "Finalmente, o pior caso da remoção é a remoção da folha menos profunda de uma árvore de Fibonacci. Neste caso, realizamos todas as rotações da folha removida até a raiz."
    },
    {
     "t": "p",
     "html": "Contudo, cada rotação tem complexidade da O(1) e são realizadas O(log n) rotações até regular toda árvore. Assim, as árvores AVL fornecem algoritmos totalmente dinâmicos capazes de realizar busca, inserção e remoção em O(log n)."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e conheça mais sobre realizando operações em uma árvore AVL."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-4",
   "modulo": "Módulo 4 · Conceito de árvores AVL",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Marque a opção correta sobre as árvores de Fibonacci.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Toda árvore de Fibonacci é completa."
      },
      {
       "letra": "B",
       "html": "A altura de uma árvore de Fibonacci é ."
      },
      {
       "letra": "C",
       "html": "As árvores de Fibonacci são as árvores AVL com maior altura e menor quantidade de nós."
      },
      {
       "letra": "D",
       "html": "As árvores de Fibonacci não são balanceadas."
      },
      {
       "letra": "E",
       "html": "As árvores de Fibonacci têm altura log n e a busca tem complexidade é O(n)."
      }
     ],
     "correta": "C",
     "explicacao": "Não é possível construir uma árvore AVL com altura superior à árvore de Fibonacci de altura h, mantendose a quantidade de nós original."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Marque a opção correta relativa à inserção de uma nova chave em uma árvore AVL.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Toda inserção numa árvore AVL implica na aplicação de uma rotação."
      },
      {
       "letra": "B",
       "html": "Quando há necessidade de aplicar uma rotação para preservar a propriedade AVL, esta rotação deve ser aplicada no nó de menor nível que se encontra desregulado."
      },
      {
       "letra": "C",
       "html": "Podemos sempre afirmar que após a aplicação de uma rotação, a altura da árvore AVL é igual à altura da árvore antes da inserção da nova chave."
      },
      {
       "letra": "D",
       "html": "A operação de rotação tem complexidade de O(log n)."
      },
      {
       "letra": "E",
       "html": "A inserção de qualquer elemento em uma árvore AVL obriga sempre a rotação da raiz da árvore."
      }
     ],
     "correta": "B",
     "explicacao": "Após a rotação, a altura da subárvore que sofreu a alteração é preservada, isto é, igual à altura da árvore original antes da inserção da nova chave."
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
     "html": "Neste conteúdo, estudamos o uso de uma estrutura de dados capaz de realizar operações de busca, inserção e remoção com complexidade computacional de O(log n), garantindo alto desempenho mesmo diante de grandes volumes de informações. Iniciamos revisando o conceito de árvores binárias, explorando os diferentes tipos de percursos utilizados para acessar e organizar dados. Em seguida, aprofundamos a compreensão das árvores binárias de busca e de seus principais algoritmos, comparando sua eficiência com listas lineares e estruturas de dados não organizadas, evidenciando as vantagens práticas que oferecem."
    },
    {
     "t": "p",
     "html": "Também abordamos o conceito de balanceamento, essencial para manter a eficiência das operações. Analisamos como identificar quando uma árvore está desbalanceada e aprendemos métodos para transformála em uma estrutura balanceada, preservando a velocidade de execução dos algoritmos. Avançando nesse princípio, conhecemos as árvores AVL, estruturas dinâmicas que mantêm o balanceamento automaticamente após cada operação, assegurando que o tempo de execução permaneça proporcional ao logaritmo do número de elementos armazenados."
    },
    {
     "t": "p",
     "html": "Por fim, reforçamos a importância dessas estruturas para a indexação de informações em repositórios de dados, ressaltando como sua aplicação representa uma otimização significativa em relação às estruturas de dados não organizadas, que necessitam de O(n) passos para executar as mesmas operações. Esse conhecimento fornece uma base sólida para selecionar e implementar soluções computacionais mais rápidas e eficientes, contribuindo para o desenvolvimento de sistemas de alto desempenho e para o uso otimizado dos recursos computacionais."
    },
    {
     "t": "h3",
     "html": "Podcast"
    },
    {
     "t": "p",
     "html": "Para encerrar, ouça entenda mais sobre algoritmos em árvores binárias e árvores AVL."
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
     "html": "Para saber mais sobre os assuntos tratados neste conteúdo, pesquise na internet sobre bibliotecas existentes para a linguagem Python."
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
     "html": "ADELSON-VELSKY, G. M.; LANDIS, E. M. An Algorithm for the Organization of Information. In: Soviet Mathematics Doklady, v. 3, 1962, p. 1259-1263."
    },
    {
     "t": "p",
     "html": "STOUT, Q.; WARREN, B. Tree Rebalancing in Optimal Time and Space. In: Communications of the ACM, v. 29, Nr. 9, 1986."
    }
   ]
  }
 ]
};
