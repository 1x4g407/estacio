window.TEMAS = window.TEMAS || {};
window.TEMAS["algoritmos-tema-06"] = {
 "disciplina": "Algoritmos e Complexidade",
 "tema": "Tema 6 - Algoritmos em Grafos",
 "subtitulo": "Você vai conhecer os conceitos básicos de grafos, seus tipos e subclassificações, além de estudar algoritmos de busca e de menor custo, aplicados em redes sociais, definição de rotas e outros problemas de otimização.",
 "autor": "Prof. Marcelo Nascimento Costa",
 "online": "",
 "capa": "imagens/algoritmos-tema-06/capa.jpg",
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
     "html": "O domínio dos conceitos e algoritmos de grafos é essencial para profissionais de TI, pois possibilita resolver problemas complexos de conectividade, otimização e rotas, como no caso do custo mínimo e do caixeiroviajante, aplicáveis em diversas áreas tecnológicas."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "p",
     "html": "Definir os conceitos básicos de grafos Identificar as diferentes representações de grafos Descrever os algoritmos de busca em grafos Descrever o problema do custo mínimo sobre um grafo ponderado"
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "A teoria dos grafos, estudada desde o século XVIII, muito antes do surgimento dos computadores, permanece extremamente relevante para a resolução de uma ampla variedade de problemas contemporâneos. Sua aplicação se estende a diversas áreas, sendo especialmente expressiva no desenvolvimento e funcionamento de redes sociais. Nesses ambientes digitais, os grafos são a base para recursos como a identificação de quais amigos curtiram uma publicação, a sugestão de novos contatos e a recomendação de conteúdos personalizados."
    },
    {
     "t": "p",
     "html": "Com o avanço da tecnologia, surgiram bancos de dados especializados no armazenamento e na recuperação de grafos, capazes de lidar com grandes volumes de informações e de oferecer respostas rápidas a consultas complexas. Esses sistemas são usados, por exemplo, para analisar interações entre usuários, detectar padrões de comportamento e otimizar conexões dentro das redes."
    },
    {
     "t": "p",
     "html": "Neste conteúdo, vamos explorar os conceitos fundamentais de grafos, abordando os diferentes tipos e suas subclassificações, bem como as principais formas de representação e operações associadas. Além disso, serão apresentados os algoritmos de busca em grafos e os algoritmos voltados para percorrer um grafo com o menor custo possível. Essas técnicas são essenciais para resolver problemas práticos de otimização, como a definição de rotas de transporte coletivo, o planejamento de entregas ou o desenho de percursos eficientes em diversas aplicações logísticas."
    },
    {
     "t": "p",
     "html": "Ao compreender e aplicar esses conceitos, você estará preparado para enfrentar desafios que exigem modelagem e análise de redes, aproveitando o poder da teoria dos grafos para propor soluções eficazes e inovadoras em diferentes contextos profissionais."
    }
   ]
  },
  {
   "id": "conceitos-de-grafos",
   "modulo": "Módulo 1 · Conceitos básicos de grafos",
   "titulo": "Conceitos de grafos",
   "blocos": [
    {
     "t": "p",
     "html": "A teoria dos grafos é uma estrutura matemática que vem sendo estudada desde o século XVII na Matemática. Vários autores publicaram artigos nesse período, com destaque para o problema descrito por Euler, conhecido como As Pontes de Königsberg."
    },
    {
     "t": "p",
     "html": "Numa cidade chamada Königsberg, sete pontes estabelecem ligações entre as margens do rio Pregel e duas de suas ilhas. Proposto em um artigo publicado em 1736, o problema consiste em, a partir de um determinado ponto, passar por todas as pontes somente uma vez e retornar ao ponto inicial."
    },
    {
     "t": "p",
     "html": "Esse ficou conhecido como o problema do Caminho Euleriano, que ilustra o problema das Pontes de Königsberg, foi representado na Imagem 1 (CARVALHO, 2005)."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p3_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 − As Pontes de Königsberg."
    },
    {
     "t": "p",
     "html": "Com o passar dos séculos, foi obtido bastante conhecimento teórico e prático para aplicação da teoria dos grafos, como no problema anterior."
    },
    {
     "t": "p",
     "html": "No entanto, com o surgimento da computação, a estrutura ganhou uma importância extraordinária por servir como base para modelagem de diversos processos e simulações matemáticas que são processados pelo computador."
    },
    {
     "t": "p",
     "html": "Muitos problemas NP-difícil e NP-completos possuem a solução ótima obtida através de algoritmos de caminho em estruturas como grafos."
    }
   ]
  },
  {
   "id": "grafos",
   "modulo": "Módulo 1 · Conceitos básicos de grafos",
   "titulo": "Grafos",
   "blocos": [
    {
     "t": "p",
     "html": "O grafo, em algumas literaturas, é nomeado como um modelo matemático e, em outras, como uma estrutura. Vamos considerá-lo como uma estrutura."
    },
    {
     "t": "p",
     "html": "Sua função é ajudar a simplificar problemas matemáticos complexos, e pode ser definido como:"
    },
    {
     "t": "p",
     "html": "Um grafo é um par ordenado de conjuntos disjuntos (V,E), onde V é um conjunto arbitrário que se designa por conjunto dos vértices e E, um multiconjunto de pares não ordenados de elementos (distintos) de V que se designa por conjunto das arestas."
    },
    {
     "t": "p",
     "html": "(ARAÚJO, 2020) Neste tema, utilizaremos tanto o nome vértice como nós para referenciarmos os elementos de V."
    },
    {
     "t": "p",
     "html": "Existem duas restrições para a definição:"
    },
    {
     "t": "p",
     "html": "Deve ser V um conjunto não vazio. Cada aresta é indivisível. Como exemplo, temos o conjunto V, onde, V = {v0, v1, v2, v3, v4, v5} e v0...vn são vértices."
    },
    {
     "t": "p",
     "html": "É um conjunto de arestas que, por sua vez, são pares de vértices distintos e não ordenados."
    },
    {
     "t": "p",
     "html": "As arestas de um grafo podem ter um peso associado, podem ter direção, pode ser permitido ou não ligar um nó a ele mesmo. Se um grafo tem as arestas direcionadas, chamamos de dígrafo."
    },
    {
     "t": "p",
     "html": "Para representar visualmente um grafo são, normalmente, empregados círculos para representarem os nós, ou vértices, e linhas para representar as arestas que interligam os nós. Caso o grafo seja direcionado, a linha será substituída por uma seta."
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "Existem algumas outras formas de representar um grafo, conforme será apresentado mais adiante, mas, por enquanto, focaremos apenas nesse tipo de representação para facilitar a compreensão."
    },
    {
     "t": "p",
     "html": "Para exemplificar, podemos apresentar um grafo para interligação entre os estados da região Sudeste do Brasil:"
    },
    {
     "t": "p",
     "html": "O grafo terá a seguinte representação na notação de grafos G (V, E), onde:"
    },
    {
     "t": "p",
     "html": "."
    },
    {
     "t": "p",
     "html": "Consideramos como arestas apenas os estados que possuem fronteira geográfica entre si. Um grafo é construído considerando par de arestas “ligando” dois nós."
    },
    {
     "t": "p",
     "html": "Adição da aresta representada na Imagem 1."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p5_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 − Criação do grafo com aresta (SP, MG)."
    },
    {
     "t": "p",
     "html": "Adição da aresta representada na Imagem 2."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p5_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 − Adição da aresta (RJ, SP)."
    },
    {
     "t": "p",
     "html": "Adição da aresta representada na Imagem 3."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p6_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 3 − Adição da aresta (RJ, SP)."
    },
    {
     "t": "p",
     "html": "Adição da aresta representada na Imagem 4."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p6_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 4 − Adição da aresta (MG, ES)."
    },
    {
     "t": "p",
     "html": "Finalização do grafo com adição da aresta representada na Imagem 5."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p7_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 5 − Adição da aresta (MG, ES)."
    },
    {
     "t": "p",
     "html": "Assim, finaliza a construção do grafo-exemplo, que, nesse caso, representa a fronteira geográfica entre os estados."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Importante ressaltar que o grafo é um conjunto não ordenado de pontos, portanto, não existe uma aresta que seja, obrigatoriamente, construída primeiro, segundo etc. Isso significa que esse grafo pode ser construído de diferentes maneiras e o resultado será sempre o mesmo."
    },
    {
     "t": "p",
     "html": "Partindo do grafo final, vários problemas podem ser resolvidos através dos algoritmos de caminhos sobre grafos, por exemplo: O menor caminho para se percorrer todos os estados sem repetir um nó; considerando um conjunto de produtos com determinado peso, como otimizar a entrega carregando a maior quantidade de produtos por cada trecho da viagem, entre outros."
    }
   ]
  },
  {
   "id": "definicoes-sobre-grafos",
   "modulo": "Módulo 1 · Conceitos básicos de grafos",
   "titulo": "Definições sobre grafos",
   "blocos": [
    {
     "t": "p",
     "html": "Vamos considerar o seguinte conjunto de arestas e nós para montar um grafo:"
    },
    {
     "t": "p",
     "html": "1 Conjunto de nós V(G) = (a, b, c d)."
    },
    {
     "t": "p",
     "html": "2 Conjunto de arestas E(G) = {e1, e2, e3, e4, e5, e6}."
    },
    {
     "t": "p",
     "html": "3 Cada aresta é representada pelo par nomeado ψG(e1) = ac, ψG(e2) = ab, ψG(e3) =ab, ψG(e4) = bd, ψG(e5) = cb e ψG(e6) = cc."
    },
    {
     "t": "p",
     "html": "O conceito ψG é uma função que associa cada aresta de G a um par não ordenado de vértices de G."
    },
    {
     "t": "p",
     "html": "No item 3, representamos o grafo da Imagem 1 usando a função ψ."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p8_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 − Grafo exemplo."
    },
    {
     "t": "p",
     "html": "A partir desses grafos serão apresentadas algumas definições a respeito dos mesmos."
    },
    {
     "t": "p",
     "html": "Definição 1 − Extremidades Se e é uma aresta de G e ψG(e) = uv, então u e v são extremidades de e. Portanto, no grafo da imagem 1, a e b são as extremidades de e2 e e3."
    },
    {
     "t": "p",
     "html": "Definição 2 – Vértices adjacentes Se dois vértices são extremidades de uma mesma aresta, eles são ditos adjacentes. Algumas referências tratam como vértices vizinhos. Na imagem 1, a e b (ψG(e2) = ab) são adjacentes, enquanto c e d não são. Ou seja, não existe uma aresta que se inicie em c e finalize em d."
    },
    {
     "t": "p",
     "html": "Definição 3 – Laço É uma aresta cujas duas extremidades são idênticas, ou seja, as extremidades são o mesmo nó. Na imagem 1, e6 é um laço. Utilizando a definição de arestas ψG(e6) = cc."
    },
    {
     "t": "p",
     "html": "Definição 4 – Arestas paralelas Essa definição consiste em duas arestas distintas com extremidades idênticas, ou seja, as duas chegam nos mesmos nós. Na imagem 1, e2 e e3 são arestas paralelas. Utilizando a definição de arestas ψG(e2) = ab, ψG(e3) =ab."
    },
    {
     "t": "p",
     "html": "Definição 5 – Grafos simples Um grafo é dito simples se não contém arestas paralelas nem laços. O grafo da imagem 1 não é simples, pois, conforme as definições apresentadas anteriormente, possui um laço na aresta e6 e arestas paralelas e2 e e3. Ele pode, porém, ser redesenhado para se tornar um grafo simples, conforme a imagem 2."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p9_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 − Transformação para grafo simples."
    },
    {
     "t": "p",
     "html": "Outro conceito novo é o nó e, que não é vizinho a nenhum vértice do grafo, tornando-se um grafo isolado. Os grafos simples são mais utilizados de forma didática para simplificação dos problemas."
    },
    {
     "t": "p",
     "html": "Definição 6 – Grau de vértices Na imagem 1, o vértice a tem 3 arestas ligadas a ele, o vértice c tem 3 arestas ligadas a ele e assim por diante. Dizemos que essas arestas são incidentes ao vértice."
    },
    {
     "t": "p",
     "html": "O número de vezes que as arestas incidem sobre o vértice v é chamado grau do vértice v, simbolizado por d(v). No nosso exemplo, d(a) = 3; d(c) = 3. Completando o grau do restante dos vértices, d(b) = 4 e d(v) 1."
    },
    {
     "t": "p",
     "html": "Considerando o grafo da imagem 3 dos estados da região Sudeste."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p10_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 3 – Grafo dos estados da região Sudeste."
    },
    {
     "t": "p",
     "html": "O grau dos vértices: d(SP) = 2, d(MG) = 2, d(ES) = 2 e d(RJ) = 3. Se algum programa computacional interpretasse esse grafo, poderia indicar que o RJ é o estado que faz fronteira com 3 estados, porque 3 vértices incidem no nó RJ, e assim por diante."
    },
    {
     "t": "p",
     "html": "Definição 7 – Grafo conexo Um grafo G = (V,E) é dito conexo quando existe um caminho entre quaisquer pares de vértices. Por exemplo, o grafo apresentado na imagem 3 é considerado conexo porque é possível alcançar qualquer um dos estados a partir de qualquer nó."
    },
    {
     "t": "p",
     "html": "Podemos concluir que caso haja um vértice não alcançável, este grafo será denominado desconexo. A imagem 2 é um exemplo de um grafo desconexo."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e conheça mais sobre conhecendo melhor a aplicação dos grafos."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado",
   "modulo": "Módulo 1 · Conceitos básicos de grafos",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Considerando o seguinte conjunto de nós e arestas: V = {A, B, C, D, E} e E= {(E,E), (A,A), (A,E), (A,B), (C,E), (D,D)}. Indique o grafo que representa corretamente esse conjunto de nós e arestas:",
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
     "correta": "B",
     "explicacao": "Analisando o grafo do enunciado V = {A, B, C, D, E} e E= {(E,E), (A,A), (A,E), (A,B), (C,E), (D,D)}, temos os vértices A, B, C, D e E e as arestas definidas no conjunto E. O desenho do grafo é formado por laços no nó E, no nó A e no nó D. Também temos ligações entre os nós A e E; A e B; C e E. Portanto, o desenho que representa corretamente é o apresentado em b)."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p11_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Considerando o grafo abaixo: I. O grau dos vértices a é 2 e do nó c é 4. II. A soma de todos os graus é 15. III. O número de arestas é 7. IV. O número de nós é 6. Estão corretas apenas as afirmativas:",
     "alternativas": [
      {
       "letra": "A",
       "html": "I e III"
      },
      {
       "letra": "B",
       "html": "I e IV"
      },
      {
       "letra": "C",
       "html": "II e IV"
      },
      {
       "letra": "D",
       "html": "I e II"
      },
      {
       "letra": "E",
       "html": "I, II e III"
      }
     ],
     "correta": "A",
     "explicacao": "Estão corretas a I e a III. No item I, o grau do nó é definido pelo número de arestas ligadas a ele, portanto, temos grau 2 para o nó a e para o nó c, grau 4. No item II, o somatório correto são 14 nós, e no item IV o correto são 5 nós."
    }
   ]
  },
  {
   "id": "representacao-de-grafo",
   "modulo": "Módulo 2 · Diferentes representações de grafos",
   "titulo": "Representação de grafo",
   "blocos": [
    {
     "t": "p",
     "html": "Para o entendimento e para a aplicação de grafos, é necessário conhecer alguns teoremas e tipos de grafos."
    },
    {
     "t": "p",
     "html": "A partir dos tipos, existirão diversos algoritmos para se caminhar sobre os grafos."
    },
    {
     "t": "p",
     "html": "Para essas representações, iremos considerar um grafo pela letra G e representaremos por V(G) e A(G), respectivamente, os conjuntos de vértices e das arestas de G."
    }
   ]
  },
  {
   "id": "teorema-soma-dos-graus-dos-vertices",
   "modulo": "Módulo 2 · Diferentes representações de grafos",
   "titulo": "Teorema soma dos graus dos vértices",
   "blocos": [
    {
     "t": "p",
     "html": "Para todo grafo G, a soma dos graus dos vértices de um grafo é sempre o dobro do número de arestas."
    },
    {
     "t": "p",
     "html": "Esse teorema pode ser representado pela fórmula:"
    },
    {
     "t": "p",
     "html": "Onde:"
    },
    {
     "t": "p",
     "html": "Todas as arestas dos grafos O grau de cada vértice m – Arestas do vértice Esse teorema pode ser demonstrado através da contagem dos vértices, pois quando contamos os graus dos vértices, estamos contando as extremidades das arestas uma vez."
    },
    {
     "t": "p",
     "html": "Como cada aresta tem duas extremidades, cada aresta foi contada duas vezes."
    },
    {
     "t": "p",
     "html": "Segue um exemplo para contagem na Imagem 1, que representa o grafo de estados da região Sudeste que têm fronteira entre si."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p14_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Grafo para contagem dos vértices."
    },
    {
     "t": "p",
     "html": "Utilizando o teorema, temos que:"
    },
    {
     "t": "p",
     "html": "Onde: m = 5 = número de arestas = 2 + 3 + 3 + 2 = 10 Pela demonstração, realmente concluímos que em um grafo com 5 arestas a soma do grau de todos os vértices é igual a 10, ou seja, corresponde a 2.m = 10."
    },
    {
     "t": "p",
     "html": "Corolário: Todo grafo G possui um número par de vértices de grau ímpar."
    },
    {
     "t": "p",
     "html": "Demonstração:"
    },
    {
     "t": "p",
     "html": "Se tivéssemos um número ímpar de vértices de grau ímpar a soma dos graus seria ímpar. Mas a soma dos graus é o dobro do número de arestas e, portanto, é um número par."
    },
    {
     "t": "p",
     "html": "(JURKIEWICZ, 2009) Novamente, pode ser utilizada a resolução do grafo da imagem 1: d(SP) + d(MG) + d(RJ) + d(ES) = 2 + 3 + 3 + 2 = 10 =&gt; existem dois vértices(d(MG) e d(RJ)) com grau ímpar de vértices (3)."
    }
   ]
  },
  {
   "id": "operacoes-em-grafos",
   "modulo": "Módulo 2 · Diferentes representações de grafos",
   "titulo": "Operações em grafos",
   "blocos": [
    {
     "t": "p",
     "html": "a) Remoção de vértices Quando se remove um vértice v, retira-se todas as arestas que têm v como extremidade. A partir da retirada do vértice, o novo grafo resultante é V(G) – {V} pela remoção do vértice v ∈ V (G), conforme apresentado na imagem 1."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p15_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Remoção do vértice e do grafo."
    },
    {
     "t": "p",
     "html": "No grafo da esquerda, temos o grafo com todas os nós V(G) = (a,b,c,d,e) e todas as arestas E= {(a,c), (a,b), (c,b), (b,d), (c,d), (c,e), (e,d)}. Com a retirada do vértice e, o novo grafo resultante será V(G) = (a,b,c,d) e E= {(a,c), (a,b), (c,b), (b,d), (c,d)}, conforme exemplificado na representação do grafo à direita. b) Remoção de arestas Quando se remove uma aresta e, considerando um grafo G = (V, E), obtém-se o grafo G′ = (V, E′), onde E ′ = E − {e}."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p16_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 – Remoção da aresta e5 do grafo."
    },
    {
     "t": "p",
     "html": "O grafo representado à esquerda da Imagem 2 está com todas as arestas. Com a retirada da aresta e5, o novo grafo resultante será V(G) = (a,b,c,d,e) e E= {(a,c), (a,b), (c,b), (b,d), (c,d), (c,e), (e,d)}, conforme a Imagem 2 à direita."
    }
   ]
  },
  {
   "id": "tipos-especiais-de-grafos",
   "modulo": "Módulo 2 · Diferentes representações de grafos",
   "titulo": "Tipos especiais de grafos",
   "blocos": [
    {
     "t": "h3",
     "html": "Grafo completo"
    },
    {
     "t": "p",
     "html": "O grafo é dito completo quando existem arestas ligando todos os nós do mesmo."
    },
    {
     "t": "p",
     "html": "Segundo Jurkiewicz (2009), um grafo completo é aquele no qual todo par de vértices é ligado por uma aresta. Um grafo completo com n vértices é denotado por Kn."
    },
    {
     "t": "p",
     "html": "Veja um exemplo:"
    },
    {
     "t": "p",
     "html": "Considere um campeonato no qual todos os times devem jogar com todos os times. As equipes seriam formadas pelas respectivas turmas do ensino médio: 11A, 11B, 21A, 22B, 31A e 31 B. Esse tipo de exemplo apresenta uma situação que pode ser representada através de um grafo completo."
    },
    {
     "t": "p",
     "html": "Na imagem 1, foi representado o grafo da tabela desse campeonato."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p17_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 − Grafo representativo da tabela do campeonato."
    },
    {
     "t": "p",
     "html": "Cada nó representa um time do campeonato, e cada aresta representa um jogo do campeonato. Nesse nosso exemplo é K6."
    },
    {
     "t": "p",
     "html": "Pelo teorema de grafos, a quantidade de arestas em um grafo com n nós possui a seguinte fórmula:"
    },
    {
     "t": "p",
     "html": "Como podemos chegar a esse valor?"
    },
    {
     "t": "p",
     "html": "Uma maneira de chegar a esse resultado é considerar o fato que o número de arestas em um grafo completo de n vértices corresponde a todos os pares possíveis uv, onde u e v são vértices."
    },
    {
     "t": "p",
     "html": "Assim, o número de vértices é um fatorial de n de 2 a 2:"
    },
    {
     "t": "p",
     "html": "Equação da quantidade de áreas de um grafo completo."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p18_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 – Remoção da aresta e5 do grafo."
    },
    {
     "t": "p",
     "html": "Considerando o grafo completo da Imagem 2 com 6 nós, temos o seguinte resultado:"
    },
    {
     "t": "p",
     "html": "Equação da quantidade de áreas de um grafo completo."
    },
    {
     "t": "h3",
     "html": "Grafo complementar"
    },
    {
     "t": "p",
     "html": "Considerando o exemplo apresentado anteriormente do campeonato, vamos supor que exista a necessidade de construir um grafo que represente os jogos do campeonato que ainda não foram disputados."
    },
    {
     "t": "p",
     "html": "Na Imagem 3(a), temos o grafo que apresenta todos os jogos disputados."
    },
    {
     "t": "p",
     "html": "Para saber quais são os que não foram disputados, podemos inserir todas as arestas faltantes em (a) e remover todas as arestas que já estavam lá."
    },
    {
     "t": "p",
     "html": "O resultado dessa operação é o grafo apresentado na Imagem 3(b), que representa os jogos não disputados. Esse grafo resultante é complementar de (a)."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p18_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 3 – Grafos complementares dos jogos restantes."
    },
    {
     "t": "p",
     "html": "Portanto, na Imagem 3, o grafo (b) é chamado de grafo complementar do grafo G (a) denotado por ."
    },
    {
     "t": "p",
     "html": "Analisando os grafos (a) e (b) chega-se à conclusão que: e que a união dos conjuntos de arestas dos dois grafos inclui todas as arestas de G."
    },
    {
     "t": "p",
     "html": "Uma propriedade derivada é que o complementar de um grafo sem arestas é um grafo completo e vice-versa."
    },
    {
     "t": "h3",
     "html": "Grafo nulo ou vazio"
    },
    {
     "t": "p",
     "html": "Um grafo G é nulo ou vazio quando o conjunto de arestas A(G) é vazio. Considerando, ainda, o exemplo do campeonato, antes do seu começo nenhum jogo havia sido jogado."
    },
    {
     "t": "p",
     "html": "O exemplo é apresentado na Imagem 4."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p19_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 4 – Grafo nulo ou vazio do campeonato."
    },
    {
     "t": "h3",
     "html": "Grafo conexo regular"
    },
    {
     "t": "p",
     "html": "Um grafo é regular (de grau k, ou ainda k-regular) quando todos os seus vértices têm o mesmo grau (k), ou seja, possuem a mesma quantidade de arestas."
    },
    {
     "t": "p",
     "html": "Na Imagem 5, é representado um grafo 3-regular, isto é, todos os vértices têm grau 3."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p20_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 5 – Grafo conexo regular."
    },
    {
     "t": "h3",
     "html": "Ciclo"
    },
    {
     "t": "p",
     "html": "O ciclo é considerado uma especialização do grafo conexo regular onde todos os grafos possuem vértice grau 2."
    },
    {
     "t": "p",
     "html": "Na Imagem 6, foi realizada uma transformação do grafo da Imagem 5 para um considerado como grafo ciclo."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p20_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 6 – Grafo conexo regular."
    },
    {
     "t": "h3",
     "html": "Grafos direcionados"
    },
    {
     "t": "p",
     "html": "Um grafo G = (V,E) é um conjunto não vazio V, cujos elementos são chamados vértices, e um conjunto E de arestas. Uma aresta é um par ordenado (vj,vk)."
    },
    {
     "t": "p",
     "html": "Diz-se que cada aresta (vj,vk) possui uma única direção de vj para vk. Também a aresta (vj,vk) é dita divergente de vj e convergente a vk."
    },
    {
     "t": "p",
     "html": "O número de arestas divergentes e convergentes de um vértice são chamados grau de saída e grau de entrada, respectivamente."
    },
    {
     "t": "p",
     "html": "(FEOFILOFF; KOHAYAKAWA; WAKABAYASHI, 2011) A Imagem 7 ilustra um exemplo de grafo direcionado."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p21_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 7 – Grafo Direcionado V."
    },
    {
     "t": "p",
     "html": "O grafo direcionado da Imagem 7 pode ser representado com os seguintes nós e arestas:"
    },
    {
     "t": "p",
     "html": "V = (a,b,c,d,e) E = {(a,c),(b,a),(b,d),(e,d),(c,e),(c,d),(d,c)}"
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "É importante ressaltar a ordenação das arestas dos grafos. Por exemplo, a aresta e1 deve ser representada por (a,c), indicando que é divergente do nó a e convergente no nó c."
    },
    {
     "t": "p",
     "html": "Teorema 1-6: A soma dos graus de saída (de entrada) de um grafo direcionado é igual ao número de arestas no grafo."
    },
    {
     "t": "p",
     "html": "O teorema 1-6 é fácil de ser compreendido, considerando que cada aresta contribui exatamente para um grau de entrada e um grau de saída."
    },
    {
     "t": "p",
     "html": "(FEOFILOFF; KOHAYAKAWA; WAKABAYASHI, 2011) Partindo do grafo direcionado da Imagem 7, obtém-se os seguintes valores:"
    },
    {
     "t": "h3",
     "html": "Grafo subjacente do grafo direcionado"
    },
    {
     "t": "p",
     "html": "O grafo obtido substituindo cada aresta de um grafo direcionado G por uma aresta não direcionada é chamado grafo subjacente de G. A Imagem 8 ilustra o grafo subjacente do grafo direcionado da imagem 7."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p22_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 8 – Grafo Subjacente V’."
    }
   ]
  },
  {
   "id": "representacao-dos-grafos",
   "modulo": "Módulo 2 · Diferentes representações de grafos",
   "titulo": "Representação dos grafos",
   "blocos": [
    {
     "t": "h3",
     "html": "Representação por matrizes"
    },
    {
     "t": "p",
     "html": "As matrizes são um modelo matemático comum de “informar” uma estrutura de grafo para um computador."
    },
    {
     "t": "p",
     "html": "Lembrando que uma matriz nada mais é do que uma tabela com linhas e colunas."
    },
    {
     "t": "p",
     "html": "Uma das formas mais utilizadas para representar grafos é via a matriz de adjacência. Mas o que é uma matriz de adjacência?"
    },
    {
     "t": "p",
     "html": "Segundo explicação de Carvalho (2005), seja A = [aij] uma matriz n × n, onde n é o número de nós de um grafo G = (V, E) qualquer. A matriz de adjacência A é construída da seguinte forma, apresentada na Imagem 2.13:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p23_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2.13 – Fórmula representação do grafo em matriz."
    },
    {
     "t": "p",
     "html": "Considerando o grafo da Imagem 2.14."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p23_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2.14 − Grafo exemplo."
    },
    {
     "t": "p",
     "html": "Para que possamos montar a matriz de adjacência, é necessário que os nós sejam rotulados, ou seja, que sejam numerados e correspondam à linha e coluna."
    },
    {
     "t": "p",
     "html": "Então, para montar a matriz de adjacência da Imagem 2.14, vamos partir da matriz a seguir, rotulando cada linha e cada coluna com o nome do nó do grafo G."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p24_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Como na Imagem 2.14 existe uma aresta ligando o vértice a aos vértices b e e, as posições da matriz de adjacência (a,b) e (a,e) terão valor 1."
    },
    {
     "t": "p",
     "html": "Na Imagem 2.15, obtemos a matriz de adjacência para a Imagem 2.14:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p24_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2.15 − Matriz de adjacência resultante."
    },
    {
     "t": "p",
     "html": "A complexidade em termos de espaço de memória de um algoritmo que use uma matriz de adjacência para armazenar o grafo é O(n2)."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Uma observação importante é que apenas grafos que não possuem arestas paralelas é que podem ser representados através de uma matriz de adjacência.Vale ressaltar ainda que as entradas ao longo da diagonal principal de X são todas nulas se, e somente se, o grafo não possuir laços."
    },
    {
     "t": "h3",
     "html": "Matriz de incidência"
    },
    {
     "t": "p",
     "html": "Seja G um grafo com n vértices e m arestas. Sua matriz de incidência é uma matriz de ordem n × m."
    },
    {
     "t": "p",
     "html": "Então, a matriz de incidência B = [bij] de um grafo G = (V, E), com V = (v1, v2, . . . , vn) e E = (e1, e2, . . . , em), é definida da seguinte forma apresentada na Imagem 2.16:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p25_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2.16 – Fórmula de representação do grafo incidente em matriz."
    },
    {
     "t": "p",
     "html": "Vamos considerar o grafo da Imagem 2.17 para montar nossa matriz de incidência."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p25_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2.17 − Grafo exemplo incidente."
    },
    {
     "t": "p",
     "html": "Para que possamos montar a matriz de incidência, é necessário que os nós sejam rotulados, isto é, que sejam numerados e correspondam à linha e coluna."
    },
    {
     "t": "p",
     "html": "Portanto, para montar a matriz de incidência da Imagem 2.17, vamos partir da matriz a seguir, rotulando cada linha com o nome do nó do grafo e cada coluna com o nome da aresta."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p25_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Como na Imagem 2.17 existem três arestas (e1, e3 e e4) incidindo no vértice a, então as posições da matriz de incidência (e1,a), (e3,a) e (e4,a) terão valor 1."
    },
    {
     "t": "p",
     "html": "Na Imagem 2.18, temos a matriz de incidência resultante do grafo da Imagem 2.17."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p26_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2.18 − Matriz incidente resultante."
    },
    {
     "t": "p",
     "html": "A complexidade em termos de espaço de memória de um algoritmo que use uma matriz de adjacência para armazenar o grafo é O(nm)."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Uma observação importante é que somente grafos que não possuam laços podem ser representados através de uma matriz de incidência."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e conheça mais sobre representando os grafos computacionalmente."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-2",
   "modulo": "Módulo 2 · Diferentes representações de grafos",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p27_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Considerando o grafo da imagem a seguir: I. O somatório do grau de todos os nós é o somatório de todas as arestas menos um. II. O grafo representado não é completo. III. O grafo representado é direcionado. Está(ão) correta(s) apenas a(s) afirmativa(s):",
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
       "html": "I e II"
      },
      {
       "letra": "D",
       "html": "II e III"
      },
      {
       "letra": "E",
       "html": "I, II e III"
      }
     ],
     "correta": "B",
     "explicacao": "O grafo não é completo, porque para isso devem existir arestas ligando todos os nós e, como pode-se observar na figura, essa condição não existe porque falta, por exemplo, a aresta entre c e e, entre outras. O somatório do grau de todos os nós é maior que o número de arestas, portanto, o item I é falso. Para que o grafo seja direcionado, as arestas devem indicar um sentido, o que não ocorre no gráfico apresentado, portanto, o item III também é falso."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p28_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Considerando o grafo da imagem a seguir: A matriz adjacente resultante será:",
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
     "correta": "B",
     "explicacao": "Matriz de adjacência é composta por uma matriz n x n onde a posição do elemento da matriz aij (sendo i e j os vértices do grafo) é 1 caso exista uma aresta conectando os vértices i e j. Caso contrário, o elemento aij vale 0. Para isso, cada linha e cada coluna da matriz devem ser rotuladas com os nomes dos vértices do grafo. Portanto, para o nó a, as posições da matriz aab, aac e aae valem 1. Análise semelhante deve ser realizada para os outros nós do grafo."
    }
   ]
  },
  {
   "id": "algoritmos-de-busca",
   "modulo": "Módulo 3 · Algoritmos de busca em grafos",
   "titulo": "Algoritmos de busca",
   "blocos": [
    {
     "t": "p",
     "html": "A busca visa a resolver uma questão básica: como explorar um grafo? Ou seja, deseja-se obter um processo de como caminhar pelos nós e arestas de um grafo."
    },
    {
     "t": "p",
     "html": "Algoritmos de busca são bastante utilizados em aplicações da área de inteligência artificial e também para algoritmos de redes sociais."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Descobrir qual a distância entre dois perfis, ou seja, quantas arestas existem entre dois nós em um grafo representando a rede social. No caso, cada nó é um perfil e cada aresta representa um outro perfil que está adicionado à rede social do primeiro, ou seja, são dois perfis que se relacionam."
    },
    {
     "t": "p",
     "html": "Basicamente, existem duas técnicas de busca em grafos, de acordo com Feofiloff (2019):"
    },
    {
     "t": "p",
     "html": "Busca em profundidade Busca em largura (depth-first search − DFS)."
    },
    {
     "t": "p",
     "html": "(breadth-first search)."
    },
    {
     "t": "p",
     "html": "Tipicamente, os dois exemplos são algoritmos recursivos, pois, a partir do resultado da visita de um nó, chama-se o próximo nó a ser visitado."
    }
   ]
  },
  {
   "id": "busca-em-profundidade",
   "modulo": "Módulo 3 · Algoritmos de busca em grafos",
   "titulo": "Busca em profundidade",
   "blocos": [
    {
     "t": "p",
     "html": "A busca em profundidade é um algoritmo para percorrer o grafo, com a estratégia de buscar o vértice “mais profundo” no mesmo, sempre que possível."
    },
    {
     "t": "p",
     "html": "De forma simples, podemos dizer que uma busca em profundidade inicia selecionando um dos nós como raiz, e depois vai descendo em cada um dos ramos, até não ser mais possível."
    },
    {
     "t": "p",
     "html": "Quando isso acontecer, o algoritmo retrocede até um nó que não tenha sido explorado. Cada nó visitado é considerado marcado e é atribuído um número a ele."
    },
    {
     "t": "p",
     "html": "Uma busca é dita em profundidade quando o critério de escolha de vértice marcado (visitado) obedecer a: Dentre todos os vértices marcados e incidentes a alguma aresta ainda não explorada, escolher aquele mais recentemente alcançado na busca."
    },
    {
     "t": "p",
     "html": "(CARVALHO, 2005) Caso o vértice não possua mais arestas a serem exploradas, deve-se voltar para o vértice anterior, até encontrar um que possua arestas a serem exploradas – conhecido como backtrack na área de inteligência artificial."
    },
    {
     "t": "p",
     "html": "Vamos considerar um grafo G = (V, E) que contém n vértices. Seja também uma representação que indica, para cada vértice, se ele foi visitado ou não."
    },
    {
     "t": "p",
     "html": "A seguir, apresentamos uma versão recursiva do algoritmo de busca em profundidade que visita todos os vértices de um grafo G:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  procedimento Busca(G: Grafo, v: vérticeInicial)\n2\n3      Para Cada vértice v de G:\n4          Marque v como não visitado\n5      Para Cada vértice v de G:\n6          Se v não foi visitado:\n7              Busca-Prof(v)\n8  procedimento Busca-Prof(v: vértice)\n9      Marque v como visitado\n10     Para Cada vértice w adjacente a v:\n11         Se w não foi visitado:\n12             Busca-Prof(w)"
    },
    {
     "t": "p",
     "html": "Esse algoritmo funciona em grafos conexos, dessa forma, pode-se chamar diretamente a função Busca-Prof, escolhendo arbitrariamente um vértice inicial e a partir desse percorrer os outros vértices."
    },
    {
     "t": "p",
     "html": "Vamos agora visualizar como funciona a execução do algoritmo para o grafo da Imagem 1, que é conexo."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p32_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Grafo exemplo para busca em profundidade."
    },
    {
     "t": "p",
     "html": "1. Inicialmente, o algoritmo percorre todos os vértices v do grafo G e os marca como não lidos."
    },
    {
     "t": "p",
     "html": "Após essa etapa, a busca irá começar de forma efetiva a partir de um vértice do grafo."
    },
    {
     "t": "p",
     "html": "2. Após essa etapa, a busca irá começar de forma efetiva a partir de um vértice do grafo."
    },
    {
     "t": "p",
     "html": "3. Para nosso exemplo, iniciamos pelo vértice A. Como ele não foi visitado, ele vai chamar a função Busca- Prof(A)."
    },
    {
     "t": "p",
     "html": "4. Ao chamar a função Busca-Prof, o nó A vai ser marcado como visitado e, para cada nó não visitado de A, ele irá chamar a função Busca-Prof. Nesse caso, será a chamada Busca-Prof(B), porque é o primeiro nó na estrutura de adjacências para o vértice A."
    },
    {
     "t": "p",
     "html": "5. A chamada Busca-Prof(B) vai percorrer a lista B da estrutura de adjacências. Como o nó A já foi visitado, ele agora irá visitar o nó D, chamando Busca-Prof(D)."
    },
    {
     "t": "p",
     "html": "6. Será percorrida então a lista do nó D. Como o nó B já foi visitado, será chamado Busca-Prof(E)."
    },
    {
     "t": "p",
     "html": "7. Quando o algoritmo chega ao vértice E, não há nenhum vértice vizinho que não tenha sido visitado pelo algoritmo. Este, então, realizará a estratégia de backtracking retornando dessa chamada para continuar a busca a partir do vértice anterior, que é o D."
    },
    {
     "t": "p",
     "html": "8. A busca continua com o próximo vizinho de D que não foi visitado: o vértice C."
    },
    {
     "t": "p",
     "html": "9. Como o vértice C não tem vizinhos que não foram visitados, o algoritmo retorna imediatamente ao D, para continuar a busca com o vértice F."
    },
    {
     "t": "p",
     "html": "10. Por sua vez, o vértice F possui dois vértices vizinhos que não foram buscados: G e H."
    },
    {
     "t": "p",
     "html": "11. A busca é feita no nó G e depois no nó H, chegando ao último vértice do grafo."
    },
    {
     "t": "p",
     "html": "Para facilitar a implementação do algoritmo, deve-se usar uma estrutura de adjacência como apresentada a seguir na Imagem 2."
    },
    {
     "t": "p",
     "html": "Essa estrutura de adjacência é montada criando uma lista para cada vértice do grafo indicando quem são seus vizinhos. Por exemplo, para o nó A nós temos os nós B e C como vizinhos, portanto, temos a lista encadeada A, B e C. De forma análoga, podemos analisar os outros nós."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p33_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 – Estrutura de adjacências representado o grafo exemplo."
    },
    {
     "t": "p",
     "html": "Considerando o grafo apresentado na Imagem 1 e a estrutura de adjacência apresentada na Imagem 2, vamos ver a simulação da execução do algoritmo de busca em profundidade:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1   Busca-Prof(A)\n2\n3     Busca-Prof(B)\n4\n5       Busca-Prof(D)\n6\n7         Busca-Prof(E)\n8           Busca-Prof(C)\n9             Busca-Prof(F)\n10\n11               Busca-Prof(G)\n12\n13                   Busca-Prof(H)\n14                     Retorna H\n15               Retorna G\n16             Retorna F\n17           Retorna C\n18         Retorna E\n19       Retorna D\n20     Retorna B\n21   Retorna A"
    },
    {
     "t": "p",
     "html": "A árvore de busca obtida após a execução do algoritmo é apresentada na Imagem 3."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p34_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 3 – Árvore gerada após execução do algoritmo."
    },
    {
     "t": "p",
     "html": "Exemplo 1 – Busca em profundidade Baseada no grafo da Imagem 4:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p35_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 4 – Grafo para busca em profundidade."
    },
    {
     "t": "p",
     "html": "A simulação da execução do algoritmo da busca em profundidade é:"
    },
    {
     "t": "codigo",
     "linguagem": "pseudocódigo",
     "html": "1  Busca-Prof(0)\n2    Busca-Prof(1)\n3      Busca-Prof(2)\n4        Busca-Prof(4)\n5          Retorna 4\n6        Busca-Prof(5)\n7          Retorna 5\n8      Retorna 2\n9      Busca-Prof(3)\n10       Retorna 3\n11   Retorna 1\n12   Retorna 0"
    },
    {
     "t": "h3",
     "html": "Análise da complexidade do algoritmo"
    },
    {
     "t": "p",
     "html": "Para implementar esse algoritmo, a estrutura de adjacência aparece como candidata ideal. Isso porque a principal operação efetuada pelo algoritmo é a escolha de um vértice adjacente."
    },
    {
     "t": "p",
     "html": "Supondo então que a estrutura de adjacência é utilizada para implementar a busca, podemos ver que o tempo de execução do algoritmo é em O (max(a, n)), onde a e n representam o número de arestas e de vértices, respectivamente."
    },
    {
     "t": "p",
     "html": "Como cada vértice deve ser visitado, o algoritmo necessariamente fará n chamadas do procedimento Busca- Prof, muitas delas recursivas."
    },
    {
     "t": "p",
     "html": "Em cada chamada, todos os vértices adjacentes serão testados."
    },
    {
     "t": "p",
     "html": "No total, o número de testes realizados será igual ao número de arestas. Então, o tempo total gasto para as chamadas Busca-Prof é em O(a)."
    },
    {
     "t": "p",
     "html": "A esse tempo devemos acrescentar o tempo gasto no procedimento busca: O tempo de inicialização e o tempo para testar, para cada vértice, se ele foi marcado. No total, isso dá um tempo em O(2n) = O(n) – considerando a função assintótica."
    },
    {
     "t": "p",
     "html": "Portanto, a busca em profundidade tem um tempo de execução em O(a+n)."
    },
    {
     "t": "p",
     "html": "Na verdade temos um tempo em O(max(a,n)): Se o grafo tem mais arestas que vértices, temos um tempo em O(a). No caso contrário, temos um tempo em O(n)."
    },
    {
     "t": "p",
     "html": "(CORMEN et al., 2002)"
    }
   ]
  },
  {
   "id": "busca-em-largura",
   "modulo": "Módulo 3 · Algoritmos de busca em grafos",
   "titulo": "Busca em largura",
   "blocos": [
    {
     "t": "p",
     "html": "Em uma busca em largura a partir de um vértice v, esperamos que todos os vizinhos de v sejam visitados antes de continuar a busca mais profundamente."
    },
    {
     "t": "p",
     "html": "Contrariamente à busca em profundidade, o algoritmo de busca em largura não é recursivo. Em outras palavras, a ideia da busca em largura consiste em processar todos os nós em um dado nível antes de caminhar para um nível mais alto."
    },
    {
     "t": "p",
     "html": "Considerando um grafo G = (V,E) que contém n vértices e uma representação que indica, para cada vértice, se ele foi visitado ou não."
    },
    {
     "t": "p",
     "html": "Agora, vamos conferir um algoritmo iterativo de busca em profundidade que visita todos os vértices:"
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "1procedimento Busca(G: Grafo)\n2Para cada vértice v de G:\n3Marcar v como não visitado\n4Para cada vértice v de G:\n5Se v não foi visitado:\n6Busca-Largura(v)\n7\n8procedimento Busca-Largura(v: vértice)\n9Inicializar F\n10Marcar v como visitado\n11Colocar v no final de F\n12Enquanto F não vazio:\n13u := primeiro elemento de F\n14Retirar u de F\n15Para cada vértice w adjacente a u:\n16Se w não foi visitado:\n17Marcar w como visitado\n18Colocar w no final de F"
    },
    {
     "t": "p",
     "html": "Utilizando o algoritmo de busca em largura acima, vamos realizar a simulação da execução do algoritmo para o grafo apresentado na Imagem 1, utilizando uma fila F."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p37_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Grafo exemplo para busca em profundidade."
    },
    {
     "t": "p",
     "html": "Esta se comporta da seguinte forma de acordo com a execução do algoritmo:"
    },
    {
     "t": "p",
     "html": "A – Visita A e coloca A no final da Fila F C B – Visita C e coloca C no final da Fila F B E D – Visita B e coloca B no final da Fila F E D – Visita E e coloca E no final da Fila F D F – Visita D e coloca D no final da Fila F F G H – Visita F e coloca F no final da Fila F G H – Visita G e coloca G no final da Fila F H – Visita H e coloca H no final da Fila F Os valores retornados no algoritmo serão A, C, B, E, D, F, G, H."
    },
    {
     "t": "p",
     "html": "A árvore de busca obtida após a execução do algoritmo é apresentada na Imagem 2."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p38_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 – Árvore gerada após execução do algoritmo de busca em largura."
    },
    {
     "t": "p",
     "html": "Exemplo 2 – Busca em largura Agora, vamos utilizar o algoritmo de busca em largura para percorrer o grafo da Imagem 3."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p39_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 3 – Grafo para busca em largura."
    },
    {
     "t": "p",
     "html": "A fila F se comporta da seguinte forma, de acordo com a execução do algoritmo:"
    },
    {
     "t": "p",
     "html": "0 – Visita 0 e coloca 0 no final da Fila F 2 3 4 – Visita 2 e coloca 2 no final da Fila F 3 4 – Visita 3 e coloca 3 no final da Fila F 4 5 – Visita 4 e coloca 4 no final da Fila F 5 – Visita 5 e coloca 5 no final da Fila F 1 – Visita 1 e coloca 1 no final da Fila F"
    },
    {
     "t": "h3",
     "html": "Análise da complexidade do algoritmo"
    },
    {
     "t": "p",
     "html": "É fácil perceber que o tempo de execução da busca em largura é o mesmo que o da busca em profundidade: O(n+a), ou O(max(n,a)). Mas, se consideramos a memória, o desempenho é pior."
    },
    {
     "t": "p",
     "html": "Segundo Cormen et al. (2002), na busca em profundidade, somente um \"ramo\" da árvore é empilhado em qualquer momento, então a pilha não conterá mais de n elementos. Na busca em largura, porém, como todos os filhos de um nó são enfileirados a cada etapa, o espaço ocupado em memória tende a ser exponencial."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e conheça mais sobre realizando buscas em grafos."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-3",
   "modulo": "Módulo 3 · Algoritmos de busca em grafos",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p40_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Considerando o grafo abaixo: Tendo em conta um algoritmo de busca em profundidade, indique qual a ordem correta de retorno da busca dos nós, usando esse algoritmo, iniciando a partir do nó 1.",
     "alternativas": [
      {
       "letra": "A",
       "html": "1,0,5,4,2,3."
      },
      {
       "letra": "B",
       "html": "2,3,4,5,0,1."
      },
      {
       "letra": "C",
       "html": "3,2,0,4,5,1."
      },
      {
       "letra": "D",
       "html": "1,0,4,5,2,3."
      },
      {
       "letra": "E",
       "html": "5,0,1,3,2,4."
      }
     ],
     "correta": "B",
     "explicacao": "A alternativa correta é a b, onde é feita a busca de profundidade primeiro dos nós mais à esquerda, empilhando os percorridos. Então, a visita iniciará pelo nó 1, depois 0, 4, chegando ao nó 2, que será o primeiro retorno. Portanto, o algoritmo realizará o backtrack, retornando a 4 e visitando seu outro ramo, que é o nó 3. Depois desse segundo retorno, continuará a varredura, retornando os nós subsequentes, conforme ele não tenha mais vizinhos para percorrer."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p41_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Considerando o grafo abaixo: Levando em consideração um algoritmo de busca em largura, indique qual a ordem correta de retorno da busca dos nós usando esse algoritmo.",
     "alternativas": [
      {
       "letra": "A",
       "html": "1,0,4,5,2,3."
      },
      {
       "letra": "B",
       "html": "1,0,4,2,3,5."
      },
      {
       "letra": "C",
       "html": "3,2,0,4,5,1."
      },
      {
       "letra": "D",
       "html": "2,3,4,0,5,1."
      },
      {
       "letra": "E",
       "html": "2,3,4,0,5,1."
      }
     ],
     "correta": "A",
     "explicacao": "A busca em largura funcionará realizando a busca de todos os vizinhos de cada nó, antes de aprofundar, caminhando pela esquerda. Portanto, o primeiro retorno será o 1, depois o 0, 4, 5, 2 e 3."
    }
   ]
  },
  {
   "id": "caminho",
   "modulo": "Módulo 4 · O custo mínimo sobre um grafo ponderado",
   "titulo": "Caminho",
   "blocos": [
    {
     "t": "p",
     "html": "Um caminho em um grafo G = (V, E) é uma sequência de vértices V = (v1,..,vn), tal que (vi,vi+1) é um elemento de E, para 1 i &lt; n-1. Essa sequência é dita um caminho de v1 a vn."
    },
    {
     "t": "p",
     "html": "Segundo Feofiloff, Kohayakawa e Wakabayashi (2011), um caminho que não passa duas vezes pelo mesmo vértice é um caminho simples (ou elementar), enquanto um que não contém duas vezes a mesma aresta é um trajeto. Essa definição, porém, só funciona realmente com grafo simples."
    },
    {
     "t": "p",
     "html": "No grafo ilustrado na Imagem 1, a sequência [a,b,c,d,e] é um caminho simples e também um trajeto. A sequência [a,b,c,d,e,a,c] é um trajeto, mas não um caminho simples."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p43_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Grafo exemplo."
    },
    {
     "t": "p",
     "html": "Um caminho onde o primeiro vértice da sequência é igual ao último é um circuito, se todas as arestas são distintas. Se, além disso, não há vértice repetido no circuito, dizemos que ele é um ciclo."
    },
    {
     "t": "p",
     "html": "Na Imagem 1, a sequência [a,b,c,d,e,a] é um ciclo: Nenhum vértice se repete, com a exceção do primeiro e do último."
    },
    {
     "t": "p",
     "html": "A distância − outro conceito importante − entre dois vértices u e v (d(u, v)) em um grafo G é o comprimento do menor caminho entre u e v em G. A distância entre a e d na Imagem 4.1 é 2."
    }
   ]
  },
  {
   "id": "caminho-minimo",
   "modulo": "Módulo 4 · O custo mínimo sobre um grafo ponderado",
   "titulo": "Caminho mínimo",
   "blocos": [
    {
     "t": "p",
     "html": "O problema do caminho mínimo − ou mais curto − consiste em encontrar o melhor caminho entre dois nós. Isso pode significar o custo mínimo ou o menor tempo de viagem."
    },
    {
     "t": "p",
     "html": "Numa rede qualquer, dependendo das suas características, podem existir vários caminhos entre um par de nós, definidos como origem e destino. Entre os vários existentes, aquele que possui o menor “peso” é chamado de caminho mínimo."
    },
    {
     "t": "p",
     "html": "Esse peso representa a soma total dos valores dos arcos que compõem o caminho, cujos valores podem ser:"
    },
    {
     "t": "p",
     "html": "O tempo de viagem."
    },
    {
     "t": "p",
     "html": "A distância percorrida."
    },
    {
     "t": "p",
     "html": "Um custo qualquer do arco."
    },
    {
     "t": "p",
     "html": "A seguir, as entradas e saídas do algoritmo:"
    },
    {
     "t": "h3",
     "html": "Entrada"
    },
    {
     "t": "h3",
     "html": "Saída"
    },
    {
     "t": "p",
     "html": "Grafo ponderado G = (N, E) e nó origem O N, de modo que todos os custos das arestas sejam não negativos."
    },
    {
     "t": "p",
     "html": "Comprimentos de caminhos mais curtos (ou os<br>caminhos mais curtos em si) de um<br>determinado nó origem O N para todos os<br>outros nós."
    },
    {
     "t": "h3",
     "html": "Comentário"
    },
    {
     "t": "p",
     "html": "O algoritmo de Dijkstra é um dos algoritmos de busca de caminhos mais conhecidos. Dijkstra identifica, a partir do nó O, qual é o custo mínimo entre esse nó e todos os outros do grafo."
    },
    {
     "t": "p",
     "html": "No início, o conjunto S contém somente esse nó, chamado origem."
    },
    {
     "t": "p",
     "html": "A cada passo, selecionamos no conjunto de nós sobrando o que está mais perto da origem."
    },
    {
     "t": "p",
     "html": "Depois atualizamos, para cada nó que está sobrando, a sua distância em relação à origem. Se passando pelo novo nó acrescentado a distância ficar menor, é essa nova distância que será memorizada."
    },
    {
     "t": "p",
     "html": "Escolhido um nó como origem da busca, esse algoritmo calcula, então, o custo mínimo deste para todos os demais do grafo."
    },
    {
     "t": "p",
     "html": "O procedimento é iterativo, determinando, na iteração 1, o nó mais próximo do O; na segunda iteração, o segundo nó mais próximo do O, e assim sucessivamente, até que em alguma iteração todos os n nós sejam atingidos."
    },
    {
     "t": "p",
     "html": "A seguir, os passos do algoritmo Dijkstra. Seja G = (N,E) um grafo orientado e s um nó de G:"
    },
    {
     "t": "p",
     "html": "Atribua valor zero à estimativa do custo mínimo do nó O (a origem da busca) e infinito às demais estimativas."
    },
    {
     "t": "p",
     "html": "Atribua um valor qualquer aos precedentes (o precedente de um nó t é o nó que precede t no caminho de custo mínimo de s para t)."
    },
    {
     "t": "p",
     "html": "Enquanto houver nó aberto:"
    },
    {
     "t": "ul",
     "items": [
      "Seja k um nó ainda aberto cuja estimativa seja a menor dentre todos os nós abertos;"
     ]
    },
    {
     "t": "ul",
     "items": [
      "Feche o nó k.- Para todo nó j ainda aberto que seja sucessor de k faça:"
     ]
    },
    {
     "t": "p",
     "html": "Some a estimativa do nó k com o custo do arco que une k a j."
    },
    {
     "t": "p",
     "html": "Caso essa soma seja melhor que a estimativa anterior para o nó j, substitua-a e anote k como precedente de j."
    },
    {
     "t": "p",
     "html": "Agora, vamos conferir um algoritmo Dijkstra:"
    },
    {
     "t": "codigo",
     "linguagem": "c",
     "html": "1Entrada: Grafo conectado com pesos nos arcos (matriz w), nós a e z.\n2Saída: L(z) - comprimento do menor caminho entre a e z.\n3L(a) ← 0\n4Para todo nó x ϵ a Faça\n5L(x) ← ∞\n6Fim Para\n7T ← conjunto de todos os nós cuja menor distância até a ainda não foi calculada.\n8Enquanto z ∈ T Faça\n9Escolha v ∈ T com menor L(v)\n10T = T − {v}\n11Para x ∈ T vizinho a v Faça\n12L(x) ← min {L (x), L (v) + w (v, x)}\n13Fim Para\n14Fim Enquanto"
    },
    {
     "t": "p",
     "html": "Utilizando o algoritmo de Dijkstra, vamos calcular o menor caminho entre os vértices 1 e 6 do grafo apresentado na Imagem 1, que apresenta os vértices, as arestas e seus respectivos pesos."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p46_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Grafo exemplo."
    },
    {
     "t": "p",
     "html": "Inicialmente, vamos atribuir valor zero à estimativa do custo mínimo do nó 1 (a origem da busca) e infinito às demais estimativas, conforme Imagem 2."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p46_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 – Passo 1 do algoritmo do caminho mínimo."
    },
    {
     "t": "p",
     "html": "Em seguida, vamos avaliar o nó com menor custo no caminho entre 1 e 6. A partir de 1, iremos verificar o menor custo entre as arestas (1,2), (1,3) e (1,4), conforme a Imagem 3."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p46_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 3 – Passo 2 do algoritmo do caminho mínimo."
    },
    {
     "t": "p",
     "html": "A aresta com o custo mínimo entre as arestas é (1,4). Portanto, o caminho com custo mínimo é inicialmente (1,4), conforme a Imagem 4."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p47_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 4 – Passo 3 do algoritmo do caminho mínimo."
    },
    {
     "t": "p",
     "html": "Realizamos, então, uma avaliação em todos os vizinhos do nó 4 para chegar ao valor mínimo. O menor custo é obtido entre as arestas (4,5), conforme a Imagem 5. Vale ressaltar que já foi avaliada a aresta (4,6), que é o objetivo final. Porém, pelo algoritmo de Dijkstra, não é o valor mínimo a ser obtido:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p47_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 5 – Passo 4 do algoritmo do caminho mínimo."
    },
    {
     "t": "p",
     "html": "Uma avaliação em todos os vizinhos do nó 5 deve ser feita para chegar ao valor mínimo. Pela avaliação, o menor custo é obtido entre as arestas (5,6), conforme a Imagem 6:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p48_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 6 – Passo 5 do algoritmo do caminho mínimo."
    },
    {
     "t": "p",
     "html": "Chegamos ao caminho final com custo mínimo 5, após análise de todos os nós, conforme a Imagem 7 que apresenta o custo mínimo para cada um dos nós do vértice:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p48_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 7 – Passo 6 do algoritmo do caminho mínimo."
    },
    {
     "t": "p",
     "html": "O caminho final pode ser analisado na Imagem 8, a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p48_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 8 – Caminho final percorrido."
    }
   ]
  },
  {
   "id": "problema-do-caixeiro-viajante",
   "modulo": "Módulo 4 · O custo mínimo sobre um grafo ponderado",
   "titulo": "Problema do caixeiro-viajante",
   "blocos": [
    {
     "t": "p",
     "html": "Esse problema consiste na determinação da viagem do custo mínimo, partindo e regressando ao mesmo local."
    },
    {
     "t": "p",
     "html": "Devido às inúmeras variáveis para sua resolução, este é considerado um problema NP-Completo, ou seja, a solução é obtida apenas através de algoritmos exponenciais ou fatoriais."
    },
    {
     "t": "p",
     "html": "Para se encontrar o custo mínimo, deve-se considerar os pesos de cada aresta, que representam a distância entre as cidades, conforme grafo ilustrado na Imagem 1."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p49_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 1 – Caminho final percorrido."
    },
    {
     "t": "p",
     "html": "A resolução desse problema é importante para aplicações, como entrega de encomendas, recolha de objetos, planificação de viagens, leitura de contadores, entre outros. Alguns algoritmos mais simples são: da força bruta; e do vizinho mais próximo."
    },
    {
     "t": "h3",
     "html": "Algoritmo da força bruta"
    },
    {
     "t": "p",
     "html": "O algoritmo da força bruta tem as seguintes características:"
    },
    {
     "t": "p",
     "html": "1. Lista de todos os circuitos possíveis."
    },
    {
     "t": "p",
     "html": "2. Cálculo do custo total de cada circuito."
    },
    {
     "t": "p",
     "html": "3. Escolha de um circuito com o custo total mínimo."
    },
    {
     "t": "p",
     "html": "O resultado obtido para a Imagem 4.11 utilizando o algoritmo da força bruta é apresentado na Imagem 2, a seguir, com custo total de R$676, percorrendo os nós A, E, C, B, D e A."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p50_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 2 – Resultado da aplicação do algoritmo da força bruta."
    },
    {
     "t": "h3",
     "html": "Algoritmo do vizinho mais próximo"
    },
    {
     "t": "p",
     "html": "O algoritmo, de forma simplificada, pode ser executado da seguinte forma:"
    },
    {
     "t": "p",
     "html": "1. Selecionamos um ponto de partida (casa)."
    },
    {
     "t": "p",
     "html": "2. Das arestas adjacentes, escolhemos a que tem menor peso, e partimos para o vértice correspondente (vizinho mais próximo)."
    },
    {
     "t": "p",
     "html": "3. Continuamos a construir o circuito, indo sempre para o vizinho mais próximo, a não ser que a aresta que o liga feche um circuito havendo ainda vértices por visitar. Prosseguimos até que todos os vértices sejam visitados."
    },
    {
     "t": "p",
     "html": "4. Chegando ao último vértice, regressamos a “casa”."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p50_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Imagem 3 – Resultado da aplicação do algoritmo do vizinho mais próximo."
    },
    {
     "t": "p",
     "html": "Utilizando o grafo definido na Imagem 1, o algoritmo do vizinho mais próximo obteve o caminho A, C, E, D, B, A, com custo total de R$773."
    },
    {
     "t": "h3",
     "html": "Comparação entre os algoritmos"
    },
    {
     "t": "p",
     "html": "Realizando uma comparação entre os resultados obtidos pelos algoritmos, chegamos às seguintes conclusões:"
    },
    {
     "t": "p",
     "html": "Os resultados são diferentes para cada algoritmo."
    },
    {
     "t": "p",
     "html": "O algoritmo da força bruta é conhecido como um algoritmo ineficiente, pois possui complexidade fatorial. Portanto, fica restrito a pequenos problemas. Para casos, por exemplo, com 10 cidades, teriam que ser avaliadas 10! possibilidades, o equivalente a 3.628.800 caminhos."
    },
    {
     "t": "p",
     "html": "O algoritmo do vizinho mais próximo é um exemplo de algoritmo eficiente, pois se resolve O (n) arestas. Contudo, o resultado pode estar longe de ser um circuito ótimo."
    },
    {
     "t": "p",
     "html": "Assista ao vídeo e conheça mais sobre calculando caminhos."
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-4",
   "modulo": "Módulo 4 · O custo mínimo sobre um grafo ponderado",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p51_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Considerando o grafo ponderado a seguir: Utilizando o algoritmo do menor caminho, qual sequência de nós deverá ser percorrida partindo do ponto A para chegar ao ponto E?",
     "alternativas": [
      {
       "letra": "A",
       "html": "A, B, D, F, E"
      },
      {
       "letra": "B",
       "html": "A, C, E"
      },
      {
       "letra": "C",
       "html": "A, B, D, E"
      },
      {
       "letra": "D",
       "html": "A, B, F, E"
      },
      {
       "letra": "E",
       "html": "A, B, F, D, E"
      }
     ],
     "correta": "C",
     "explicacao": "Partindo do nó A e analisando o custo para chegar aos seus vizinhos, podemos perceber que o nó com menor custo é o B (10). A partir deste, calculamos os menores custos, o que nos leva a D, com custo 22 e, por fim, a partir de D, temos o custo mínimo de 24. Essa alternativa representa, portanto. o caminho com o custo mínimo."
    },
    {
     "t": "fig",
     "src": "imagens/algoritmos-tema-06/fig-p52_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Uma empresa de transportes deseja fazer uma entrega em todas as capitais do Sudeste. Considerando o grafo ponderado a seguir das capitais da região Sudeste: Utilizando o algoritmo do caixeiro-viajante, qual o menor trajeto para percorrer todas as capitais partindo de SP?",
     "alternativas": [
      {
       "letra": "A",
       "html": "São Paulo, Belo Horizonte, Vitória, Rio de Janeiro e São Paulo"
      },
      {
       "letra": "B",
       "html": "São Paulo, Rio de Janeiro, Belo Horizonte, Vitória e São Paulo"
      },
      {
       "letra": "C",
       "html": "São Paulo, Vitória, Belo Horizonte, Rio de Janeiro e São Paulo"
      },
      {
       "letra": "D",
       "html": "São Paulo, Belo Horizonte, Rio de Janeiro, Vitória e São Paulo"
      },
      {
       "letra": "E",
       "html": "São Paulo, Rio de Janeiro, Vitória, Belo Horizonte e São Paulo"
      }
     ],
     "correta": "B",
     "explicacao": "Partindo de São Paulo, o menor custo é até o Rio de Janeiro, percorrendo 429km. Do Rio de Janeiro, o menor custo é percorrendo 339km até Belo Horizonte. De Belo Horizonte chegamos a Vitória com 378km, retornando a São Paulo com 741km. Vale ressaltar que não pode fechar um circuito durante a aplicação do algoritmo."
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
     "html": "Neste conteúdo, estudamos a teoria dos grafos como uma estrutura matemática versátil e amplamente empregada para resolver problemas clássicos, como o cálculo do custo mínimo ou a determinação do menor caminho entre dois pontos, seja em um único trajeto urbano ou entre várias cidades. Abordamos que esses desafios, frequentemente classificados como problemas NP-completos, são intensamente pesquisados devido à sua relevância na solução de questões práticas da indústria e da logística."
    },
    {
     "t": "p",
     "html": "Para construir essa compreensão, apresentamos os conceitos fundamentais de grafos, suas principais propriedades e as formas de representação computacional mais utilizadas, como as matrizes de adjacência e de incidência, que permitem manipular e processar essas estruturas de forma eficiente em sistemas computacionais."
    },
    {
     "t": "p",
     "html": "Exploramos também problemas clássicos de otimização de rotas, com destaque para o algoritmo de Dijkstra, aplicado à busca do caminho mais curto, e para o problema do caixeiro-viajante, que envolve determinar a rota de menor custo percorrendo todos os pontos de um conjunto."
    },
    {
     "t": "p",
     "html": "Por fim, ressaltamos o papel das redes sociais na ampliação do uso de grafos, uma vez que toda a arquitetura dessas plataformas é baseada nessa estrutura. Essa demanda, somada à facilidade de aplicação e à capacidade de modelar relações complexas, consolidou os grafos como uma ferramenta essencial para o desenvolvimento de soluções inovadoras em diversos setores."
    },
    {
     "t": "h3",
     "html": "Podcast"
    },
    {
     "t": "p",
     "html": "Para encerrar, ouça sobre algoritmos em grafos."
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
     "html": "Graph-based social media analysis, de Ioannis Pitas."
    },
    {
     "t": "p",
     "html": "Graph databases in action, de Josh Perryman e Dave Bechberger."
    },
    {
     "t": "p",
     "html": "Graph databases: New opportunities for connected data, de Emil Elfrem, Ian Robinson e Jim Webber."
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
     "html": "ARAÚJO, A. As pontes de Königsberg. Coimbra: Universidade de Coimbra, 2020."
    },
    {
     "t": "p",
     "html": "CARVALHO, M. A. G. de. Teoria dos grafos: Uma introdução. Limeira: Ceset/Unicamp,2005."
    },
    {
     "t": "p",
     "html": "CORMEN, T. H. et al. Algoritmos: Teoria e prática. [S. l.]: Campus, 2002."
    },
    {
     "t": "p",
     "html": "FEOFILOFF, P. Busca em profundidade. São Paulo: IME/USP, 2019."
    },
    {
     "t": "p",
     "html": "FEOFILOFF, P.; KOHAYAKAWA, Y.; WAKABAYASHI, Y. Uma introdução sucinta à teoria dos grafos. São Paulo: IME/USP, 2011."
    },
    {
     "t": "p",
     "html": "JURKIEWICZ, S. Grafos: Uma introdução. Rio de Janeiro: OBMEP, 2009."
    },
    {
     "t": "p",
     "html": "WILHELM, V. E. Problema do caminho mínimo. Curitiba: UFPR, 2020."
    }
   ]
  }
 ]
};
