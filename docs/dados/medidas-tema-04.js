window.TEMAS = window.TEMAS || {};
window.TEMAS["medidas-tema-04"] = {
 "disciplina": "Medidas de Esforço de Desenvolvimento de Software",
 "tema": "Tema 4 - Técnicas de Estimativa de Esforço e Custo",
 "subtitulo": "custo Definição e aplicação de técnicas de estimativa de esforço e custo para o gerenciamento de projetos de software.",
 "autor": "Prof. Bruno Freitas Braga",
 "online": "",
 "secoes": [
  {
   "id": "introducao",
   "modulo": "Itens iniciais",
   "titulo": "Introdução",
   "blocos": [
    {
     "t": "p",
     "html": "Definição e aplicação de técnicas de estimativa de esforço e custo para o gerenciamento de projetos de software."
    },
    {
     "t": "p",
     "html": "Prof. Bruno Freitas Braga 1. Itens iniciais"
    },
    {
     "t": "h3",
     "html": "Propósito"
    },
    {
     "t": "p",
     "html": "Compreender as técnicas de estimativa de esforço e custo é essencial para os profissionais de Tecnologia de Informação (TI) escolherem a abordagem mais adequada para o gerenciamento de seus projetos de software, em processos de desenvolvimento convencionais ou ágeis."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "p",
     "html": "Aplicar cálculos para fazer estimativas de esforço e custo utilizando COCOMO."
    },
    {
     "t": "p",
     "html": "Empregar as técnicas PERT e CPM para estimar a duração de projetos de software."
    },
    {
     "t": "p",
     "html": "Analisar as métricas utilizadas para fazer estimativas em projetos ágeis."
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "Neste conteúdo, aprenderemos as principais técnicas utilizadas para fazer estimativas de esforço, custo, duração e tamanho, as quais são essenciais para se fazer o planejamento e o acompanhamento de projetos de software."
    },
    {
     "t": "p",
     "html": "Iremos apresentar os modelos matemáticos e aplicar as equações derivadas de estudos e melhores práticas realizados pelos principais Engenheiros de Software do segmento de métricas."
    },
    {
     "t": "p",
     "html": "Vamos fazer cálculos utilizando fórmulas do modelo COCOMO (COnstructive COst MOdel) como referência, para realizar estimativas de esforço e custo a partir de exemplos do cotidiano."
    },
    {
     "t": "p",
     "html": "Utilizando os métodos PERT (Program Evaluation and Review Technique) e CPM (Critical Path Method), iaprenderemos a fazer estimativas de duração do projeto que são essenciais para a elaboração de cronogramas."
    },
    {
     "t": "p",
     "html": "Finalmente, serão apresentadas as métricas utilizadas para o gerenciamento de projetos ágeis e como aplicálas."
    },
    {
     "t": "p",
     "html": "1. Estimativas de esforço e custo utilizando COCOMO"
    }
   ]
  },
  {
   "id": "cocomo-i",
   "modulo": "Módulo 1 · Estimativas de esforço e custo utilizando COCOMO",
   "titulo": "COCOMO I",
   "blocos": [
    {
     "t": "p",
     "html": "O Modelo Construtivo de Custos ou COCOMO (COnstructive COst MOdel) foi desenvolvido e apresentado em 1981, por Barry W. Boehm. É um modelo empírico de custos, baseado no estudo de sessenta e três projetos de software, nos quais se examinaram de 2.000 a 100.000 linhas de código em linguagens de programação diversas, variando de Assembly a PL/I."
    },
    {
     "t": "p",
     "html": "O COCOMO é um modelo matemático de base<br>empírica utilizado para estimativa de esforço,<br>custos e tempo requerido para o<br>desenvolvimento de um projeto. Os parâmetros<br>básicos que definem a qualidade de qualquer<br>produto de software, que também são um<br>resultado do COCOMO, são esforço e duração:"
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-04/fig-p3_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Esforço Construção de projeto Quantidade de trabalho despendido nas atividades de um projeto de software, medido em unidades de pessoas.mês (lê-se pessoas-mês), isto é, o número de pessoas multiplicado pelo número de meses em que elas estiverem envolvidas."
    },
    {
     "t": "p",
     "html": "Duração Tempo necessário para o desenvolvimento do trabalho, isto é, o resultado da divisão do esforço pelo número de pessoas, medido em meses."
    },
    {
     "t": "h3",
     "html": "Classificação dos sistemas para aplicação do COCOMO"
    },
    {
     "t": "p",
     "html": "A versão original do modelo COCOMO passou a ser designada como COCOMO I ou COCOMO 81 após o advento de sua segunda versão, COCOMO II, em 1994. O COCOMO I define três modos de desenvolvimento, ou tipos de projeto a estimar, segundo o tamanho e a complexidade do sistema, para adaptar as fórmulas (que são sempre as mesmas), mudando somente os fatores e os expoentes. As classes de sistema são:"
    },
    {
     "t": "p",
     "html": "Orgânico ou simples Sistemas de complexidade relativamente baixa, com menos de 50 KLOC (mil linhas de código), nos quais se possui experiência em projetos similares e que se encontram em ambientes estáveis de desenvolvimento."
    },
    {
     "t": "p",
     "html": "Semidestacado Sistemas médios em complexidade e tamanho (menores do que 300 KLOC), em que a experiência com esse tipo de projeto é variável e as restrições intermediárias."
    },
    {
     "t": "p",
     "html": "Embutido (embedded) Sistema muito complexo, nos quais se tem pouca experiência e que se encontra em um ambiente de grande inovação técnica. Ademais, o projeto trata de requisitos muito restritivos e de grande volatilidade, problema único, difícil de se basear na experiência."
    },
    {
     "t": "p",
     "html": "A fórmula para calcular o esforço de um projeto de software depende primeiramente da quantidade de linhas de código expressas em KLOC (mil linhas de código), que define o tamanho físico do projeto que se pretende desenvolver. A partir dela, podemos classificar o tipo do projeto, ou seja, Orgânico, Semidestacado ou Embutido, derivando-se valores de constantes obtidas a partir de uma tabela desenvolvida por Boehm. A equação para realizar esse cálculo é dada por:"
    },
    {
     "t": "p",
     "html": "\\begin{equation} \\frac{\\text { d_observado }}{\\text { (d_max - d_min) }} \\end{equation} pessoa.mês Os valores das constantes a e b são derivados da tabela a seguir:"
    },
    {
     "t": "p",
     "html": "Projeto de Software<br>a<br>b<br>c<br>d"
    },
    {
     "t": "p",
     "html": "Orgânico<br>3,2<br>1,05<br>2,5<br>0,38"
    },
    {
     "t": "p",
     "html": "Semidestacado<br>3,0<br>1,12<br>2,5<br>0,35"
    },
    {
     "t": "p",
     "html": "Embutido<br>2,8<br>1,20<br>2,5<br>0,32"
    },
    {
     "t": "p",
     "html": "Tabela: Constantes para o cálculo de estimativas."
    },
    {
     "t": "p",
     "html": "Traduzida e adaptada por Bruno Freitas Braga de Boehm, 1981, p. 209."
    },
    {
     "t": "p",
     "html": "As constantes a e b são utilizadas para calcular o esforço, ou seja, a quantidade do trabalho necessário para concluir o projeto, enquanto as constantes c e d são utilizadas para calcular o tempo de desenvolvimento do projeto em meses. Por exemplo, se o meu projeto for Orgânico, ou seja, com menos do que 50 KLOC, irei aplicar a seguinte fórmula:"
    },
    {
     "t": "p",
     "html": "Já, se o meu projeto for Semidestacado, isto é, entre 50 e 300 KLOC, irei aplicar a fórmula a seguir:"
    },
    {
     "t": "p",
     "html": "E, se o meu projeto for muito complexo e único, como projetos que envolvem algoritmos genéticos, por exemplo, ou um projeto militar de um software com Inteligência Artificial para teleguiar mísseis, podemos aplicar a seguinte fórmula:"
    },
    {
     "t": "p",
     "html": "É importante salientar que nem sempre é possível se obter a quantidade de linhas de código nas fases iniciais do projeto, mesmo utilizando bases de dados históricas de projetos da sua empresa ou obtidas no mercado e, nesse caso, existe uma técnica que faz a previsão de linhas de código a partir do tamanho funcional do projeto utilizando pontos de função, conhecida como Backfiring, que disponibiliza tabelas de conversão entre pontos de função e linhas de código por linguagem de programação ou por área de negócio. Nesse caso, pode-se utilizar essa técnica para estimar o tamanho físico do seu projeto (KLOC) e, a partir dele, fazer as estimativas iniciais de esforço, tempo e custos. Baseado no esforço, que aprendemos a calcular anteriormente, podemos estimar o tempo de desenvolvimento do projeto em meses, utilizando a seguinte equação:"
    },
    {
     "t": "p",
     "html": "Os valores das constantes c e d são obtidos da Tabela 1 já apresentada. Por exemplo, se o meu projeto for classificado como orgânico, irei aplicar a fórmula como está a seguir:"
    },
    {
     "t": "p",
     "html": "Se o projeto for classificado como semidestacado ou embutido, basta substituirmos os valores das constantes c e d pelo seu respectivo valor obtido na Tabela 1. Finalmente, o número médio de pessoas na equipe do projeto, distribuídas ao longo do tempo, pode ser calculado pela seguinte fórmula:"
    },
    {
     "t": "h3",
     "html": "Modelos de estimativa do COCOMO"
    },
    {
     "t": "p",
     "html": "Além da classificação dos projetos para fins de utilização do COCOMO (projeto: Orgânico, Semidestacado ou Embutido), existem diferentes modelos de estimativa que podem ser aplicados dependendo do contexto e da complexidade do projeto:"
    },
    {
     "t": "p",
     "html": "Modelo COCOMO básico Modelo COCOMO intermediário Trata de estimar, de uma maneira rápida, a maioria dos projetos pequenos e médios."
    },
    {
     "t": "p",
     "html": "Introduz 15 atributos de custo para levar em<br>consideração o ambiente de trabalho. Esses 15<br>atributos são como perguntas sobre a<br>viabilidade de desenvolvimento."
    },
    {
     "t": "p",
     "html": "Modelo COCOMO detalhado"
    },
    {
     "t": "p",
     "html": "Incorpora todas as características da versão<br>intermediária e aqui se aplica toda a Engenharia<br>de Software, como o seu ciclo de vida e os<br>modelos."
    },
    {
     "t": "h3",
     "html": "Aplicando o modelo COCOMO básico"
    },
    {
     "t": "p",
     "html": "Para entendermos melhor como fazer a estimativa de custos baseada nos modelos apresentados, faremos um exemplo prático a seguir utilizando o modelo de estimativa básico."
    },
    {
     "t": "h3",
     "html": "1º passo: Estimativa da qualidade da instrução"
    },
    {
     "t": "p",
     "html": "Em que:"
    },
    {
     "t": "p",
     "html": "LOC = Quantidade de linhas de código que o sistema terá."
    },
    {
     "t": "p",
     "html": "FD E/S = Fluxo de entrada + fluxo de saída do sistema (pode-se usar diagrama de casos de uso)."
    },
    {
     "t": "p",
     "html": "O primeiro valor (120) é fixo e foi determinado por Boehm. Supondo que o nosso sistema possua 15 casos de uso, para calcular LOC, substituiremos a variável FD E/S por esse valor, como demonstramos a seguir:"
    },
    {
     "t": "p",
     "html": "Agora, iremos converter o LOC para a unidade de medida KLOC (mil linhas de código) aplicando a equação abaixo:"
    },
    {
     "t": "p",
     "html": "Logo, dividindo 1.800 linhas de código, que foi o resultado que obtivemos, por 1.000, chegaremos ao valor de 1,8 KLOC, ou seja, o nosso sistema terá 1,8 mil linhas de código-fonte."
    },
    {
     "t": "h3",
     "html": "2º passo: Estimativa do esforço ou equação de esforço"
    },
    {
     "t": "p",
     "html": "Como estimamos que o tamanho do nosso projeto será de 1,8 KLOC; então, classificamos o nosso projeto como Orgânico, pois tem menos do que 50 KLOC. A partir dessa informação, podemos utilizar a Tabela 1 para calcular o esforço do projeto em pessoas.mês. Logo:"
    },
    {
     "t": "h3",
     "html": "3º passo: Estimativa de tempo de desenvolvimento"
    },
    {
     "t": "p",
     "html": "Como estimamos que o esforço do nosso projeto será de 5,93; então, podemos aplicar a equação a seguir para calcular o tempo de desenvolvimento do projeto em meses substituindo as constantes c e d pelos valores contidos na tabela Constantes para o cálculo de estimativas, lembrando que o nosso projeto foi classificado como Orgânico."
    },
    {
     "t": "h3",
     "html": "4º passo: Estimativa do pessoal necessário"
    },
    {
     "t": "p",
     "html": "Tendo estimado o esforço e o tempo de desenvolvimento, para calcularmos a quantidade média de pessoas necessárias ao longo do projeto, basta dividir o esforço em pessoas.mês pelo tempo em meses."
    },
    {
     "t": "p",
     "html": "Esse número médio de pessoas significa que, ao longo do tempo de desenvolvimento (aproximadamente 5 meses), a equipe necessária será formada por 1 a 2 pessoas, de modo que, na média, a equipe será de 1,21 pessoas."
    },
    {
     "t": "h3",
     "html": "5º passo: Estimativa de produtividade"
    },
    {
     "t": "p",
     "html": "Antes de estimar o custo do meu projeto, é importante calcularmos com que produtividade devo trabalhar e a que velocidade estou trabalhando. Podemos calcular a produtividade, ou seja, a quantidade de linhas de código que cada programador irá produzir em cada mês, utilizando a equação a seguir:"
    },
    {
     "t": "p",
     "html": "Como já estimamos que o nosso software terá 1.800 LOC (linhas de código) e que o esforço para o desenvolver será de 5,93 pessoas.mês, aplicando a equação de produtividade, chegaremos ao resultado de 303,54, o que dá aproximadamente 304 linhas de código. Devemos nos basear nesse indicador para controlar o que está acontecendo no projeto, ou seja, se a produtividade estiver mais baixa do que esse valor, não iremos alcançar os objetivos do projeto e, se estiver muito superior a essa média, pode indicar que há algum problema no projeto. Devemos procurar manter a produtividade do projeto próximo dessa média."
    },
    {
     "t": "h3",
     "html": "6º passo: Estimativa de custo"
    },
    {
     "t": "p",
     "html": "Para calcularmos o custo da equipe (em reais), iremos utilizar a fórmula a seguir:"
    },
    {
     "t": "p",
     "html": "Sendo ESF igual ao esforço que já calculamos no valor de 5,93 pessoas.mês e a constante CP correspondente ao custo da pessoa por mês, isto é, o salário mensal dos trabalhadores do projeto. Se considerarmos um salário médio de desenvolvedor de software no Brasil, para efeito de cálculo, podemos atribuir o valor de R$3.500,00 ao CP. O valor do CP pode variar e depende muito do nível e da especialidade do profissional que irá ser contratado. A seguir, iremos aplicar a equação para obter o custo da equipe no projeto:"
    },
    {
     "t": "p",
     "html": "Atenção É importante salientar que estamos aqui calculando somente o custo do desenvolvimento do software, desconsiderando outros custos envolvidos, como o do investimento em marketing, o da compra de computadores, dentre outros."
    },
    {
     "t": "p",
     "html": "Veja, a seguir, um demonstrativo de como fazer uma estimativa de custo considerando os outros custos envolvidos, em que se destaca o custo da mão de obra, até porque custos de equipamentos podem ser diluídos em vários projetos."
    },
    {
     "t": "p",
     "html": "Investimento do projeto Custo da equipe R$20.755,00 1 computador i7 de 8ª geração R$5.000,00 Outros equipamentos R$3.000,00 Cartuchos de impressora R$300,00 Custo da implantação R$1.800,00 Total R$30.855,00 Estimativa de custos totais do projeto."
    },
    {
     "t": "p",
     "html": "Elaborada por Bruno Freitas Braga"
    },
    {
     "t": "h3",
     "html": "COCOMO intermediário"
    },
    {
     "t": "p",
     "html": "O modelo do COCOMO básico assume que o esforço é somente uma função baseada no número de linhas de código e algumas constantes avaliadas de acordo com os diferentes tipos de software. Entretanto, na realidade, o esforço e a duração do projeto não devem ser calculados baseando-se somente na quantidade de linhas de código. Existem vários outros fatores que influenciam, como: confiabilidade, experiência, capacidade, dentre outros. Esses fatores são conhecidos como cost drivers (ou fatores de custo) e o COCOMO intermediário utiliza 15 fatores para realizar as estimativas de custos, que são classificados conforme podemos observar na tabela a seguir:"
    },
    {
     "t": "p",
     "html": "Fatores de custo Muito"
    },
    {
     "t": "p",
     "html": "baixo<br>Baixo<br>Nominal<br>Alto<br>Muito"
    },
    {
     "t": "p",
     "html": "ExtraAlto alto Atributos do produto Confiabilidade de software"
    },
    {
     "t": "p",
     "html": "exigida<br>0,75<br>0,88<br>1,00<br>1,15<br>1,40"
    },
    {
     "t": "p",
     "html": "Tamanho do banco de dados<br>0,94<br>1,00<br>1,08<br>1,16"
    },
    {
     "t": "p",
     "html": "Complexidade do produto<br>0,70<br>0,85<br>1,00<br>1,15<br>1,30<br>1,65"
    },
    {
     "t": "p",
     "html": "Atributos de hardware Restrições de desempenho de"
    },
    {
     "t": "p",
     "html": "tempo de execução<br>1,00<br>1,11<br>1,30<br>1,66"
    },
    {
     "t": "p",
     "html": "baixo<br>Baixo<br>Nominal<br>Alto<br>Muito"
    },
    {
     "t": "p",
     "html": "ExtraFatores de custo Muito Alto alto"
    },
    {
     "t": "p",
     "html": "Restrições de memória<br>1,00<br>1,06<br>1,21<br>1,56"
    },
    {
     "t": "p",
     "html": "Volatilidade do ambiente da"
    },
    {
     "t": "p",
     "html": "máquina virtual<br>0,87<br>1,00<br>1,15<br>1,30"
    },
    {
     "t": "p",
     "html": "Tempo de retorno necessário<br>0,87<br>1,00<br>1,07<br>1,15"
    },
    {
     "t": "p",
     "html": "Atributos pessoais"
    },
    {
     "t": "p",
     "html": "Capacidade como analista<br>1,46<br>1,19<br>1,00<br>0,86<br>0,71"
    },
    {
     "t": "p",
     "html": "Experiência com aplicações<br>1,29<br>1,13<br>1,00<br>0,91<br>0,82"
    },
    {
     "t": "p",
     "html": "Capacidade como engenheiro de"
    },
    {
     "t": "p",
     "html": "software<br>1,42<br>1,17<br>1,00<br>0,86<br>0,70"
    },
    {
     "t": "p",
     "html": "Experiência com máquina virtual<br>1,21<br>1,10<br>1,00<br>0,90"
    },
    {
     "t": "p",
     "html": "Experiência em Linguagem de"
    },
    {
     "t": "p",
     "html": "Programação<br>1,14<br>1,07<br>1,00<br>0,95"
    },
    {
     "t": "p",
     "html": "Atributos de projeto Aplicação de métodos de"
    },
    {
     "t": "p",
     "html": "Engenharia de Software<br>1,24<br>1,10<br>1,00<br>0,91<br>0,82"
    },
    {
     "t": "p",
     "html": "Uso de ferramentas de software<br>1,24<br>1,10<br>1,00<br>0,91<br>0,83"
    },
    {
     "t": "p",
     "html": "Cronograma de desenvolvimento"
    },
    {
     "t": "p",
     "html": "necessário<br>1,23<br>1,08<br>1,00<br>1,04<br>1,10"
    },
    {
     "t": "p",
     "html": "Tabela: Fatores de custo do COCOMO Intermediário."
    },
    {
     "t": "p",
     "html": "Traduzida e adaptada por Bruno de Freitas Braga, de Boehm, 1981, p. 210."
    },
    {
     "t": "p",
     "html": "O gerente de projetos deve classificar esses 15 atributos para um projeto específico, na escala de valores “muito baixo” a “muito alto”. Desse modo, o valor de cada fator de custo é obtido da tabela acima. Esses 15 valores são, então, multiplicados para calcular o EAF (fator de ajuste do esforço). Note que o fator de custo de valor nominal será sempre igual a 1, significando que não influirá no valor final de EAF."
    },
    {
     "t": "p",
     "html": "A fórmula do COCOMO intermediário assume a seguinte forma:"
    },
    {
     "t": "p",
     "html": "Os valores das constantes a e b no COCOMO intermediário são os mesmos valores utilizados no modelo COCOMO básico."
    }
   ]
  },
  {
   "id": "cocomo-ii",
   "modulo": "Módulo 1 · Estimativas de esforço e custo utilizando COCOMO",
   "titulo": "COCOMO II",
   "blocos": [
    {
     "t": "p",
     "html": "O modelo COCOMO II é um modelo paramétrico, criado pela USC - University of Southern California, no mesmo departamento do professor Barry Boehm, em meados de 1994. Esse modelo permite calcular o esforço, o custo e o prazo de um projeto através de equações matemáticas complexas, que levam em consideração particularidades de cada projeto, como: características do produto, processo, experiência da equipe e plataforma de desenvolvimento."
    },
    {
     "t": "p",
     "html": "Esses fatores são também denominados cost drivers (ou fatores de custo), como extensão ao modelo intermediário do COCOMO I, sendo alguns fatores de efeito linear e outros de efeito exponencial. Para implantar esse novo modelo, as organizações precisam de uma base histórica de projetos, suficiente para estudos estatísticos. Normalmente, as empresas iniciam o uso do COCOMO II quando as técnicas de estimativas de projetos, como APF (Análise de Pontos de Função) e Nesma (Netherlands Software Metrics Association– Associação de Métricas de Software da Holanda), já estão consolidadas."
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-04/fig-p9_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "O modelo COCOMO II foi desenvolvido a partir do modelo COCOMO I, em virtude do surgimento de novas linguagens de programação e de abordagens mais modernas para o desenvolvimento de software, tais como os ambientes de desenvolvimento rápido (RAD – Rapid Application Development), processos ágeis, componentização e novas tecnologias de banco de dados."
    },
    {
     "t": "p",
     "html": "O COCOMO II é composto por quatro submodelos que são:"
    },
    {
     "t": "p",
     "html": "Modelo de composição da aplicação Modela o esforço necessário para desenvolver sistemas criados a partir de componentes reusáveis, scripts ou programação de banco de dados. Suas estimativas de tamanho baseiam-se em pontos de aplicação. Esses pontos são calculados de acordo com: o número de telas separadas que são exibidas; o número de relatórios que são produzidos; o número de módulos em linguagens de programação imperativas (como o Java); e o número de linhas de linguagem de script ou código de programação de banco de dados (SOMMERVILLE, 2011)."
    },
    {
     "t": "p",
     "html": "Modelo de projeto preliminar Esse modelo é usado durante as fases iniciais de projeto do sistema, após os requisitos serem estabelecidos. Suas estimativas são baseadas nos pontos de função, os quais são convertidos em linhas de código, com uso de tabelas de correspondência dependendo da linguagem de programação."
    },
    {
     "t": "p",
     "html": "Modelo de reuso É usado para calcular o esforço necessário para integrar os componentes reusáveis e/ou códigos de programa gerados automaticamente."
    },
    {
     "t": "p",
     "html": "Modelo de pós-arquitetura Esse modelo inclui um conjunto de 17 multiplicadores, refletindo a capacidade pessoal, o produto e as características do projeto."
    },
    {
     "t": "p",
     "html": "Na imagem a seguir, podemos visualizar os modelos de estimativa que acabamos de descrever:"
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-04/fig-p10_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Modelos de estimativa"
    },
    {
     "t": "h3",
     "html": "Estimativa de esforço e custo de software usando o modelo COCOMO"
    },
    {
     "t": "p",
     "html": "No vídeo a seguir, descrevemos a aplicação de cálculos para estimativa de esforço e custo de desenvolvimento de software usando o modelo COCOMO I (básico e intermediário) e abordamos as extensões do COCOMO II."
    }
   ]
  },
  {
   "id": "vem-que-eu-te-explico",
   "modulo": "Módulo 1 · Estimativas de esforço e custo utilizando COCOMO",
   "titulo": "Vem que eu te explico!",
   "blocos": [
    {
     "t": "p",
     "html": "Os vídeos a seguir abordam os assuntos mais relevantes do conteúdo que você acabou de estudar."
    },
    {
     "t": "h3",
     "html": "COCOMO I básico"
    },
    {
     "t": "h3",
     "html": "Cocomo Ii"
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado",
   "modulo": "Módulo 1 · Estimativas de esforço e custo utilizando COCOMO",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Sobre o modelo COCOMO (COnstructive COst MOdel) analise as seguintes alternativas e marque a opção correta:",
     "alternativas": [
      {
       "letra": "A",
       "html": "O modelo COCOMO é um modelo empírico baseado em pontos de função."
      },
      {
       "letra": "B",
       "html": "O modelo COCOMO classifica os projetos em três classes que variam conforme o tamanho do projeto, em linhas de código, e a sua complexidade."
      },
      {
       "letra": "C",
       "html": "Os projetos classificados como “Orgânicos” são aqueles que possuem complexidade média e tamanho acima de 200 KLOC."
      },
      {
       "letra": "D",
       "html": "O modelo básico do COCOMO leva em consideração um fator de ajuste para realizar o cálculo do esforço do projeto."
      },
      {
       "letra": "E",
       "html": "O modelo avançado do COCOMO é recomendado para projetos estáticos que possuam até 50 KLOC."
      }
     ],
     "correta": "B",
     "explicacao": "O modelo COCOMO classifica os projetos em três classes: Orgânico, Semidestacado e Embutido. O tipo Orgânico é recomendado para projetos pequenos com até 50 KLOC (mil linhas de código), enquanto o tipo Semidestacado é recomendado para projetos intermediários, com até 200 KLOC e, por fim, o tipo Embutido é recomendado para projetos muito complexos, que demandem grande inovação tecnológica."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "O Modelo COCOMO II surgiu devido à evolução da área de Ciência da Computação. Sobre esse modelo, analise as alternativas abaixo e marque a opção correta:",
     "alternativas": [
      {
       "letra": "A",
       "html": "O modelo COCOMO II não é um modelo empírico e sim um modelo baseado em algoritmos matemáticos."
      },
      {
       "letra": "B",
       "html": "O modelo COCOMO II incorpora quatro submodelos que produzem estimativas cada vez mais detalhadas."
      },
      {
       "letra": "C",
       "html": "O submodelo de composição da aplicação se baseia no número de pontos de função da aplicação."
      },
      {
       "letra": "D",
       "html": "O submodelo de reuso é usado por sistemas de protótipo desenvolvidos usando scripts e programação de banco de dados."
      },
      {
       "letra": "E",
       "html": "O submodelo de pós-arquitetura utiliza número de pontos de aplicação para estimar o seu tamanho."
      }
     ],
     "correta": "B",
     "explicacao": "O modelo COCOMO II incorpora quatro submodelos: modelo de composição da aplicação, modelo de projeto preliminar, modelo de reuso e modelo de pós-arquitetura. Cada um desses submodelos é empregado de acordo com o perfil do projeto que se pretende desenvolver, como protótipo, ou integração de componentes reusáveis ao sistema, dentre outros. 2. Técnicas PERT e CPM"
    }
   ]
  },
  {
   "id": "contextualizacao",
   "modulo": "Módulo 2 · Técnicas PERT e CPM",
   "titulo": "Contextualização",
   "blocos": [
    {
     "t": "p",
     "html": "A fase de estimativa da duração de um projeto é um dos principais desafios dos gerentes de projetos e, por se tratar de uma atividade complexa, é um dos pontos que merecem atenção, pois falhas cometidas nessa fase podem comprometer o sucesso do projeto."
    },
    {
     "t": "p",
     "html": "O PMI (Project Management Institute ou Instituto de Gerenciamento de Projetos), desde as primeiras publicações do seu guia PMBOK (Project Management Body of Knowledge ou Conjunto de Conhecimentos em Gerenciamento de Projetos), atualmente na 7ª edição, vem dedicando uma área de conhecimento exclusivamente ao gerenciamento do cronograma do projeto, que fornece as diretrizes e as técnicas mais eficazes utilizadas pelas indústrias de Engenharia, TI, dentre outras."
    },
    {
     "t": "p",
     "html": "Atenção Antes de identificar e listar todas as atividades do projeto a partir das quais são criados o cronograma e o orçamento do projeto, é importante conhecermos de onde são derivadas essas atividades, segundo o guia PMBOK."
    },
    {
     "t": "p",
     "html": "Uma área de conhecimento denominada<br>gerenciamento do escopo do projeto descreve<br>uma ferramenta importante que nos fornece<br>uma visão do projeto como um todo, conhecida<br>como WBS (Work Breakdown Structure ou<br>Estrutura Analítica do Projeto)."
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-04/fig-p13_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Essa ferramenta utiliza uma técnica de decomposição que divide o projeto em partes menores e mais fáceis de gerenciar. São dessas partes menores, conhecidas como entregáveis (deliverables), que derivamos as atividades do projeto."
    },
    {
     "t": "p",
     "html": "Para simplificarmos o entendimento, cada entregável do projeto possui um conjunto de atividades, e a soma dos valores das atividades de cada entregável nos fornecem as estimativas de duração e de custos do entregável em questão. Por fim, a soma das estimativas de todos os entregáveis nos fornecem as estimativas do projeto. Segue um exemplo de uma WBS de um projeto de software organizado em fases de desenvolvimento:"
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-04/fig-p13_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "WBS de um Projeto de Software."
    },
    {
     "t": "p",
     "html": "Essa abordagem mais tradicional proposta pelo PMI é recomendada para o gerenciamento de projetos grandes e complexos como a construção de uma aeronave, a construção de foguetes espaciais ou a criação de um software estratégico de satélite para monitoramento da floresta amazônica, por exemplo."
    },
    {
     "t": "p",
     "html": "Gerenciar projetos desse porte envolve uma série de fatores complexos que precisam ser identificados, planejados e monitorados."
    },
    {
     "t": "p",
     "html": "Com o intuito de elaborar estimativas mais assertivas e gerenciá-los melhor, foram propostos os métodos PERT (Program Evaluation and Review Technique ou Técnica de Revisão e Avaliação de Programa), associado ao CPM (Critical Path Method ou Método do Caminho Crítico), os quais realizam suas análises e avaliações partindo do nível das atividades do projeto. Ambos os métodos são essenciais nas fases de planejamento e de controle do projeto."
    },
    {
     "t": "p",
     "html": "Apesar das técnicas PERT e CPM terem sido desenvolvidas independentemente em torno de 1958, o forte relacionamento entre elas fez com que o termo fosse utilizado corriqueiramente como apenas uma técnica, denominada PERT/CPM."
    },
    {
     "t": "p",
     "html": "Saiba mais É importante salientar que existem outras técnicas para estimar as durações das atividades do projeto, como a estimativa analógica, que obtém os parâmetros de projetos já realizados para realizar as estimativas dos projetos futuros, a estimativa paramétrica, a análise de reservas, dentre outras. Nesse estudo, daremos enfoque aos métodos PERT e CPM."
    }
   ]
  },
  {
   "id": "a-tecnica-de-avaliacao-e-revisao-de-programa-pert",
   "modulo": "Módulo 2 · Técnicas PERT e CPM",
   "titulo": "A técnica de Avaliação e Revisão de Programa (PERT)",
   "blocos": [
    {
     "t": "p",
     "html": "A técnica PERT, conhecida também como<br>estimativa de três pontos, foi criada em 1958<br>nos Estados Unidos pela NASA e consiste em<br>descobrir a duração de uma atividade,<br>baseando-se em três estimativas possíveis<br>para a atividade que são: Otimista, Pessimista e<br>Mais Provável."
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-04/fig-p14_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Essa técnica visa reduzir as chances de falhas na implementação dos novos projetos, levandose em consideração os riscos envolvidos em cada etapa do projeto, para se chegar a uma estimativa mais precisa, e é preciso contar com a experiência de especialistas para empregá-la."
    },
    {
     "t": "p",
     "html": "A combinação das três estimativas possíveis é o grande diferencial do método PERT, porque pondera os riscos e as incertezas pertinentes à atividade em questão do projeto."
    },
    {
     "t": "p",
     "html": "Primeiramente, devemos obter com os especialistas as estimativas Otimista, Pessimista e Mais Provável para uma atividade. O PMBOK define esses três pontos da seguinte forma:"
    },
    {
     "t": "p",
     "html": "Mais Provável ( ) A duração da atividade, dados os prováveis recursos a serem designados, sua produtividade, expectativas realistas de disponibilidade para executar a atividade, dependências de outros participantes e interrupções."
    },
    {
     "t": "p",
     "html": "Otimista( ) A duração da atividade é baseada na análise do melhor cenário para a atividade."
    },
    {
     "t": "p",
     "html": "Pessimista( ) A duração da atividade é baseada na análise do pior cenário para a atividade."
    },
    {
     "t": "p",
     "html": "Usando a média ponderada dessas três estimativas, a análise PERT calcula a duração esperada da atividade , utilizando a equação a seguir:"
    },
    {
     "t": "p",
     "html": "Como podemos observar, a fórmula PERT aplica um peso maior, igual a 4, para a estimativa Mais Provável ( ), mas não deixa de considerar as estimativas Otimista( ) e Pessimista( ), ambas com peso 1. É possível, inclusive, alterar os pesos nos seus projetos de acordo com a sua realidade, porém os pesos não podem ultrapassar a soma total de 6."
    },
    {
     "t": "p",
     "html": "Segundo o PMBOK, estimativas de duração baseadas nessa equação (ou até mesmo usando uma média simples dos três pontos) podem fornecer mais precisão e os três pontos esclarecem a faixa de variabilidade das estimativas de duração."
    },
    {
     "t": "h3",
     "html": "Exemplo de aplicação de PERT"
    },
    {
     "t": "p",
     "html": "Para entendermos a aplicação da técnica PERT, vamos a um exemplo muito simples. Suponhamos que um profissional de TI seja designado para realizar a atividade de implantar o software da empresa em um novo cliente. Essa atividade envolve tarefas, como: criar uma instância do Oracle no servidor de banco de dados do cliente; criar um esquema de banco de dados; fazer a importação do arquivo (dump) nesse esquema; e, por fim, instalar o software correspondente ao servidor de aplicação em um outro servidor reservado para esse fim. Os especialistas de TI se reuniram e fizeram as seguintes estimativas:"
    },
    {
     "t": "p",
     "html": "Estimativa Mais Provável ) = 3 dias Considera que o cliente não irá disponibilizar um profissional de TI para apoiar e acompanhar o procedimento e que o Oracle já estará instalado no servidor de banco de dados, assim como um servidor já estará disponível para instalar o software correspondente ao servidor de aplicação."
    },
    {
     "t": "p",
     "html": "Estimativa Otimista ( ) = 1 dia Considera que o cliente irá disponibilizar um profissional de TI para apoiar e acompanhar o procedimento e que o Oracle já estará instalado no servidor de banco de dados, assim como um servidor já estará disponível para instalar o software correspondente ao servidor de aplicação."
    },
    {
     "t": "p",
     "html": "Estimativa Pessimista ) = 8 dias Considera que o cliente não irá disponibilizar um profissional de TI para apoiar e acompanhar o procedimento e que o Oracle não estará instalado no servidor de banco de dados, muito menos o cliente terá disponibilizado um servidor de banco de dados e um servidor de aplicação para instalar o software. Nesse caso, haverá a necessidade de tarefas adicionais para implantar o software, como instalar e configurar o Oracle, dentre outras."
    },
    {
     "t": "p",
     "html": "A seguir, vamos aplicar a fórmula PERT para estimarmos a duração dessa atividade:"
    },
    {
     "t": "p",
     "html": "O tempo esperado para a atividade ser concluída é de 3,5 dias. Considerando que um dia de trabalho dura 8 horas, podemos converter o tempo esperado para a realização dessa atividade para 28 horas, ou seja, 3 dias e 4 horas."
    },
    {
     "t": "h3",
     "html": "Calculando o desvio padrão da atividade"
    },
    {
     "t": "p",
     "html": "O método PERT leva em consideração também o quanto a duração estimada poderá variar para mais ou para menos. Essa variação é conhecida como desvio padrão e podemos aplicar a fórmula a seguir para efetuar o seu cálculo:"
    },
    {
     "t": "p",
     "html": "Aplicando o desvio padrão na atividade que utilizamos anteriormente como exemplo, onde dias e dia, teremos como resultado um desvio padrão de 1,17 dia. Assim, essa atividade será executada em 3,5 dias com um desvio padrão de +/- 1,17 dia, ou seja, tem duração estimada em um intervalo entre 2,33 dias e 4,67 dias."
    },
    {
     "t": "p",
     "html": "Dica Quanto maior for o desvio padrão, mais incerta é a sua estimativa para a atividade, pois a variação entre os cenários otimista e pessimista é muito significativa."
    },
    {
     "t": "h3",
     "html": "Calculando a variância e o desvio padrão do projeto"
    },
    {
     "t": "p",
     "html": "A variância é uma medida de dispersão, que mostra o quão distante cada valor de um conjunto de dados está do valor central (médio). No caso das estimativas de duração no PERT, calcula-se a variância aplicando a fórmula abaixo:"
    },
    {
     "t": "p",
     "html": "Para a atividade que estamos utilizando como exemplo, o valor da variância será, portanto, igual a Para descobrir qual é o desvio padrão do projeto, não se deve somar os desvios padrões de todas as atividades. Deve-se calcular a variância de cada atividade, somá-las e, por fim, tirar a raiz quadrada do resultado para encontrar o Desvio Padrão do projeto, isto é:"
    },
    {
     "t": "p",
     "html": "Em que n é o número de atividades do projeto."
    },
    {
     "t": "p",
     "html": "Dica A técnica PERT pode ser utilizada para todas as atividades do projeto, ou somente para aquelas que envolvam maior risco, quando não se tem muita certeza da estimativa e a variação entre o melhor e o pior cenário é grande. Após você encontrar a estimativa PERT das atividades, estabelecer a sequência e a dependência entre elas, você conseguirá chegar à duração do Projeto."
    }
   ]
  },
  {
   "id": "o-metodo-do-caminho-critico-cpm",
   "modulo": "Módulo 2 · Técnicas PERT e CPM",
   "titulo": "O método do caminho crítico (CPM)",
   "blocos": [
    {
     "t": "p",
     "html": "Em um projeto, a maior parte das atividades possui relação de dependência umas com as outras e, para entendermos esse conceito, vamos fazer uma analogia com uma situação real na área da construção civil."
    },
    {
     "t": "p",
     "html": "Suponhamos que um engenheiro esteja construindo uma casa: quando a “atividade de fundação” for concluída, a “atividade de levantar as paredes” se inicia, e posteriormente a “atividade de colocar o telhado”, e assim por diante. Ou seja, há uma relação de dependência entre essas três atividades e uma não pode ser iniciada sem a conclusão da outra. No mundo do software, essas relações funcionam da mesma maneira. Não podemos implementar as linhas de código sem conhecermos o requisito em questão, por exemplo. Essas atividades que possuem esse tipo de relação de dependência são fortes candidatas a estarem no caminho crítico do projeto, pois, se ocorrer um atraso em uma delas, o cronograma do projeto será prejudicado."
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-04/fig-p17_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Projeto de construção O CPM (Critical Path Method ou Método do Caminho Crítico) foi criado pela empresa norte-americana Dupont, por volta do ano de 1958, com o objetivo de realizar as paradas de manutenção no menor prazo possível e com o nível constante de utilização dos recursos. Esse método é considerado uma extensão da técnica PERT, pois é utilizado no gerenciamento de projetos mais complexos e extensos, porém pode ser também aplicado em projetos simples."
    },
    {
     "t": "p",
     "html": "Segundo o PMBOK, 6ª edição: o caminho crítico é a sequência de atividades que representa o caminho mais longo de um projeto, que determina a menor duração possível dele."
    },
    {
     "t": "p",
     "html": "(PMBOK 2017, p. 210) Ou seja, em um projeto, há vários caminhos possíveis (sequência de atividades), até que o projeto seja executado em sua totalidade, e o caminho crítico corresponda ao percurso que impacta diretamente no sucesso do projeto, aquele que ofereça maior risco."
    },
    {
     "t": "p",
     "html": "Partindo do princípio de que um projeto é um conjunto de subprojetos, com inúmeras tarefas relacionadas a eles, é preciso compreender qual a relação entre as atividades e como melhorar a interação entre elas. Isso porque as atividades devem ser sequenciadas da melhor maneira para que o projeto flua e seja concluído com o melhor prazo possível, e é justamente para isso que serve o caminho crítico do projeto."
    },
    {
     "t": "p",
     "html": "O método basicamente consiste em criar um diagrama de rede, interligando as atividades em sequência com as suas respectivas dependências. São analisados os caminhos de ida e de volta através da rede. Por fim, o caminho crítico é o caminho percorrido através da sequência das atividades que não tem folga, ou seja, caso uma delas atrase, todo o projeto estará atrasado. Contudo, caso uma atividade de um caminho não crítico atrase, não há problema, pois entre elas há uma folga capaz de absorver esse atraso."
    },
    {
     "t": "p",
     "html": "O caminho crítico aponta quais atividades o gerente de projetos e responsáveis devem ter a atenção redobrada."
    },
    {
     "t": "h3",
     "html": "Aplicando o Método do Caminho Crítico"
    },
    {
     "t": "p",
     "html": "Como pré-requisitos para analisarmos os caminhos possíveis das atividades, devemos primeiramente estimar a duração de cada atividade, e a técnica PERT, como já vimos, possibilita que façamos essa estimativa. Depois, iremos identificar as atividades predecessoras de cada atividade, conforme veremos no exemplo a seguir:"
    },
    {
     "t": "p",
     "html": "Atividade Predecessora Duração Início - 0 A Início 5 B A 5 C A 10 D B,C 15 Fim 15 0 Exemplo de lista de atividades."
    },
    {
     "t": "p",
     "html": "Elaborada por Bruno Freitas Braga Depois, devemos montar o diagrama de rede mostrando a sequência em que as atividades ocorrem e os seus relacionamentos, para analisarmos os caminhos possíveis e encontrarmos o caminho crítico do projeto, conforme podemos ver a seguir no diagrama de rede derivado do quadro anterior:"
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-04/fig-p19_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Exemplo de uso do Método do Caminho Crítico."
    },
    {
     "t": "p",
     "html": "Conforme observamos nesse exemplo, há dois caminhos que podem ser percorridos do início ao fim que são os caminhos A-B-D e A-C-D. Vimos que as atividades A e B tem duração de 5 dias, enquanto a atividade C tem duração de 10 dias, e a atividade D tem duração de 15 dias. Logo, o caminho A-B-D tem duração de 25 dias e o caminho A-C-D tem duração de 30 dias. Portanto, o caminho crítico para esse exemplo é o caminho A-C-D, pois o caminho crítico corresponde ao caminho mais longo que deve ser seguido para que todas as atividades sejam concluídas."
    },
    {
     "t": "p",
     "html": "Outro dado importante que podemos extrair do exemplo anterior é a quantidade total de folga livre ou de flexibilidade do cronograma, ou seja, a quantidade de tempo que uma atividade do cronograma pode atrasar sem adiar a data de início da atividade sucessora. Vimos que a atividade B possui uma folga de 5 dias, isto é, se a atividade B atrasar em até 5 dias não comprometerá o início da atividade D e, por fim, não afetará a conclusão do projeto. Observando também as atividades que fazem parte do caminho crítico, ou seja, as atividades A, C e D, notamos que todas elas possuem folga igual a zero, ou seja, um mínimo de atraso que ocorra em uma delas impactará todo o cronograma."
    },
    {
     "t": "p",
     "html": "Comentário Agora, vamos aprender a calcular as datas dos caminhos de ida (início mais cedo, término mais cedo) e de volta (início mais tarde, término mais tarde), utilizando o diagrama de rede do exemplo anterior. Lembrando que essas datas não correspondem a uma data do calendário, e sim uma indicação dos períodos de tempo dentro dos quais a atividade poderia ser executada."
    },
    {
     "t": "h3",
     "html": "Percorrendo o caminho de ida (início mais cedo, término mais cedo)"
    },
    {
     "t": "p",
     "html": "Obtemos o caminho de ida fazendo a leitura das atividades da esquerda para a direita no diagrama de rede, do início ao fim. Durante essa travessia, preenchemos os quadrados superiores, correspondentes ao início mais cedo e término mais cedo, em cada atividade."
    },
    {
     "t": "p",
     "html": "Por convenção, o início do projeto começa no dia 1, então, continuando com o exemplo anterior, colocamos na atividade A o início mais cedo com o valor = 1. Para calcularmos o término mais cedo, iremos usar a seguinte equação:"
    },
    {
     "t": "p",
     "html": "Subtraímos o resultado por 1, porque incluímos o próprio dia da data de início mais cedo nessa conta, ou seja, consideramos o intervalo total entre as datas."
    },
    {
     "t": "p",
     "html": "Para a atividade A, como o início mais cedo possui valor = 1 e a sua duração = 5, então, aplicando a equação, teremos: término mais cedo = 1 + 5 – 1 = 5."
    },
    {
     "t": "p",
     "html": "Para o início mais cedo das atividades sucessoras, nós adicionamos 1 dia após o término mais cedo da atividade predecessora, pois assumimos que a atividade predecessora foi concluída até o final do dia (de término mais cedo), logo:"
    },
    {
     "t": "p",
     "html": "Assim, as atividades B e C serão iniciadas com o valor = 6. Para descobrirmos o término mais cedo dessas duas atividades, aplicamos a equação anterior e chegamos aos resultados de término mais cedo para as atividades B = 10 e C = 15."
    },
    {
     "t": "p",
     "html": "Para calcularmos o início mais cedo da atividade D, observamos que temos duas atividades predecessoras a esta que são as atividades B e C. Nesse caso, há uma regra que define: quando uma atividade tiver mais de uma predecessora, escolha sempre a predecessora que possua a maior data de término mais cedo como a sua data de início mais cedo. Como a maior data de término está na atividade C, cujo valor = 15, então a atividade D será iniciada um dia após este término, ou seja, valor = 16. Por fim, aplicando-se a equação para encontrarmos o término mais cedo da atividade D, chegamos ao valor = 30. Dessa forma, descobrimos que a duração do projeto é de 30 dias."
    },
    {
     "t": "h3",
     "html": "Percorrendo o caminho de volta (término mais tarde, início mais tarde)"
    },
    {
     "t": "p",
     "html": "O caminho de volta nós obtemos fazendo a leitura das atividades da direita para a esquerda no diagrama de rede, do fim para o início. Durante essa travessia, nós preenchemos os quadrados inferiores, correspondentes ao término mais tarde e início mais tarde, em cada atividade. Por convenção, assumimos que o término mais tarde das atividades predecessoras ao fim corresponde ao maior valor do término mais cedo das atividades ligadas ao fim, logo a atividade D terá o valor = 30 para o término mais tarde."
    },
    {
     "t": "p",
     "html": "Para calcularmos o início mais tarde, iremos usar a seguinte equação:"
    },
    {
     "t": "p",
     "html": "Para o término mais tarde das atividades predecessoras, nós subtraímos 1 dia do início mais tarde da atividade sucessora, logo:"
    },
    {
     "t": "p",
     "html": "Assim, as atividades B e C terão o valor = 15 no seu término mais tarde, considerando que o início mais tarde da atividade D tem valor = 16. Aplicando a equação anterior para descobrirmos o início mais tarde das atividades B e C, chegamos aos resultados de início mais tarde para as atividades B = 11 e C = 6."
    },
    {
     "t": "p",
     "html": "Para calcularmos o término mais tarde da atividade A, observamos que temos duas atividades sucessoras a esta que são as atividades B e C. Nesse caso, há uma regra que define que: quando uma atividade tiver mais de uma sucessora, escolha sempre a menor data de início mais tarde entre as sucessoras como data de término mais tarde da predecessora. Como a menor data de início mais tarde entre as atividades sucessoras B e C está na atividade C cujo valor = 6, então o término mais tarde da atividade A terá o valor = 5. Por fim, aplicando-se a equação para encontrarmos o início mais tarde da atividade A, chegamos ao valor = 1."
    },
    {
     "t": "h3",
     "html": "Calculando as folgas"
    },
    {
     "t": "p",
     "html": "Para calcularmos as folgas, basta subtrairmos os números de baixo pelos números de cima para cada atividade, logo:"
    },
    {
     "t": "p",
     "html": "Ou As atividades que possuírem a folga igual a zero são as atividades que fazem parte do caminho crítico. Assim, a folga da atividade A será 5 - 5 = 0, então essa atividade faz parte do caminho crítico. Já a folga da atividade B será 15 – 10 = 5, portanto essa atividade não faz parte do caminho crítico."
    },
    {
     "t": "p",
     "html": "Dica Para visualizarmos rapidamente o caminho crítico devemos, ainda, observar os números de cima e de baixo em cada atividade do diagrama de rede, e as atividades que possuírem esses números iguais serão as atividades que fazem parte do caminho crítico, ou seja, para o exemplo que vimos é o caminho A-C-D."
    },
    {
     "t": "p",
     "html": "É importante destacar que existem softwares que fazem esses cálculos de forma automatizada, associando a técnica PERT ao método CPM, como o MS-Project, o ProjectLibre, o Primavera, dentre outros."
    },
    {
     "t": "h3",
     "html": "Aplicar o método PERT/com"
    },
    {
     "t": "p",
     "html": "No vídeo a seguir, abordamos a aplicação do método PERT/CPM no gerenciamento de projetos de software."
    }
   ]
  },
  {
   "id": "vem-que-eu-te-explico-2",
   "modulo": "Módulo 2 · Técnicas PERT e CPM",
   "titulo": "Vem que eu te explico!",
   "blocos": [
    {
     "t": "p",
     "html": "Os vídeos a seguir abordam os assuntos mais relevantes do conteúdo que você acabou de estudar."
    },
    {
     "t": "h3",
     "html": "Técnica PERT"
    },
    {
     "t": "h3",
     "html": "Método CPM"
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-2",
   "modulo": "Módulo 2 · Técnicas PERT e CPM",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Sobre a técnica PERT, podemos afirmar que:",
     "alternativas": [
      {
       "letra": "A",
       "html": "baseia-se somente na opinião de especialistas para fazer a estimativa de duração das atividades."
      },
      {
       "letra": "B",
       "html": "baseia-se somente na aplicação de equações matemáticas para se obter a estimativa de duração das atividades."
      },
      {
       "letra": "C",
       "html": "baseia-se na análise de três cenários, que são: Otimista, Mais Provável e Pessimista para cada atividade do projeto."
      },
      {
       "letra": "D",
       "html": "o resultado obtido durante a aplicação desta técnica não leva em consideração a variância da duração da atividade que se está estimando."
      },
      {
       "letra": "E",
       "html": "para se obter o desvio padrão total do projeto, basta somarmos os desvios padrões de cada atividade."
      }
     ],
     "correta": "C",
     "explicacao": "A técnica PERT tem por objetivo estimar a duração de cada uma das atividades do projeto baseando-se na avaliação dos especialistas, os quais analisam os cenários Otimista, Mais Provável e Pessimista, e atribuem uma duração para cada um dos três, e aplicando uma equação obtém o resultado da estimativa de duração da atividade. Esta técnica também utiliza um desvio padrão para indicar o intervalo de tempo em que a atividade poderá ser realizada, para mais ou para menos do que foi estimado."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Sobre o método do caminho crítico, podemos afirmar que:",
     "alternativas": [
      {
       "letra": "A",
       "html": "busca identificar as tarefas de menor prioridade nas sequências de atividades a fim de calcular a duração total do projeto."
      },
      {
       "letra": "B",
       "html": "a partir de uma lista de atividades este método identifica as atividades que são independentes e calcula a duração total do projeto."
      },
      {
       "letra": "C",
       "html": "o caminho crítico corresponde à sequência das atividades que possuem folga superior a zero."
      },
      {
       "letra": "D",
       "html": "utiliza um diagrama de rede para verificar as relações de dependência entre as atividades e identificar o caminho crítico."
      },
      {
       "letra": "E",
       "html": "analisando apenas o caminho de ida, é possível calcular as folgas que têm por objetivo identificar qual é o caminho crítico."
      }
     ],
     "correta": "D",
     "explicacao": "O método do caminho crítico utiliza um diagrama de rede interligando as atividades em sequência com as suas respectivas dependências. Utilizando PERT, estima-se a duração de cada uma das atividades e, percorrendo os caminhos de ida e de volta no diagrama de rede, identificamos as atividades que fazem parte do caminho crítico, ou seja, aquelas atividades que possuem folga igual a zero. 3. Métricas de estimativas em projetos ágeis"
    }
   ]
  },
  {
   "id": "contextualizacao-2",
   "modulo": "Módulo 3 · Métricas de estimativas em projetos ágeis",
   "titulo": "Contextualização",
   "blocos": [
    {
     "t": "p",
     "html": "Os métodos ágeis surgiram em 2001, quando Kent Beck e outros 16 renomados profissionais da área de Engenharia de Software se reuniram nas montanhas nevadas do estado norte-americano de Utah para escreverem um documento, conhecido como Manifesto Ágil, o qual descrevia os valores e os doze princípios da “filosofia” ágil."
    },
    {
     "t": "p",
     "html": "Com o Manifesto Ágil, criou-se uma organização permanente que o representava e, assim, no final do ano de 2001, nasceu a Agile Alliance (Aliança Ágil). Dessa forma, cada método ágil existente hoje, como o Scrum, o Kanban e o XP (eXtreme Programming ou Programação Extrema), carrega consigo os valores e os princípios arraigados no Manifesto Ágil."
    },
    {
     "t": "p",
     "html": "De acordo com Pressman (2016, p. 67):"
    },
    {
     "t": "p",
     "html": "“em essência, os métodos ágeis se desenvolveram em um esforço para sanar fraquezas reais e perceptíveis da engenharia de software convencional”."
    },
    {
     "t": "p",
     "html": "Pressman (2016, p. 67) Vamos analisar a imagem a seguir para entendermos essa declaração do Pressman."
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-04/fig-p24_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Comparação Modelo Cascata x Modelo Iterativo | Imagem: Elaborada por Bruno Freitas Braga."
    },
    {
     "t": "p",
     "html": "Na comparação entre o Modelo de Desenvolvimento de Software Convencional (Cascata) e o Modelo Ágil (Iterativo), podemos observar que:"
    },
    {
     "t": "p",
     "html": "Modelo Ágil (Iterativo) Modelo Convencional (Cascata)"
    },
    {
     "t": "p",
     "html": "Organiza o projeto em iterações, sendo<br>que cada iteração ocorre como se<br>fossem miniprojetos, ou seja, realiza<br>todas as fases contidas no modelo<br>convencional em cada uma das<br>iterações, que, normalmente, ocorrem<br>entre 15 e 30 dias."
    },
    {
     "t": "p",
     "html": "Organiza o projeto inteiro em fases, ou seja, para a fase seguinte começar, a fase anterior deve terminar, e assim sucessivamente. O término de cada uma dessas fases pode durar meses."
    },
    {
     "t": "p",
     "html": "Concluímos que, utilizando o método ágil, o custo de mudanças é menor, pois uma mudança nos requisitos, por exemplo, pode ser implementada mais cedo, sem a necessidade de aguardar o término de uma fase, que poderia durar meses, como ocorria nos métodos convencionais. Dessa forma, os métodos ágeis priorizam as tarefas que agregam mais valor ao negócio para serem realizadas primeiro, isto é, desde as primeiras iterações, a fim de reduzir os riscos que podem afetar o cronograma e o orçamento do projeto, que, se detectados tardiamente, podem levar o projeto ao fracasso."
    },
    {
     "t": "p",
     "html": "Como os métodos ágeis incentivam o desenvolvimento do software sem a necessidade de conhecer detalhadamente todos os requisitos do projeto, como fazer, então, estimativas mediante esse cenário de incertezas? Esse é o objetivo das técnicas que apresentaremos neste estudo."
    }
   ]
  },
  {
   "id": "planning-poker",
   "modulo": "Módulo 3 · Métricas de estimativas em projetos ágeis",
   "titulo": "Planning Poker",
   "blocos": [
    {
     "t": "p",
     "html": "O Planning Poker (ou Planejamento de Pôquer) é uma técnica de obtenção de consenso, similar ao método de Delphi, muito utilizada para se fazer estimativas em projetos ágeis. Consiste na combinação de três técnicas: opinião de especialista, analogia e desagregação, destaca COHN (2005), o que a torna um método bastante interativo e prático."
    },
    {
     "t": "p",
     "html": "As estimativas são obtidas através de um jogo de cartas, que são distribuídas entre os membros da equipe de desenvolvimento (programadores, testadores, analistas, dentre outros), e cada um dos membros utiliza as cartas para avaliar a complexidade de uma história do usuário (user story), levando-se em consideração o fator tempo e esforço."
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-04/fig-p25_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Cada carta possui uma pontuação e as cartas que possuírem pontuação maior correspondem àquelas de maior complexidade."
    },
    {
     "t": "p",
     "html": "Planning Poker É importante salientar que uma equipe ágil não deverá exceder a dez pessoas."
    },
    {
     "t": "p",
     "html": "Para efeito de entendimento, a história do usuário corresponde a uma descrição curta e simples da necessidade do usuário, ou seja, ela nada mais é do que a descrição de um requisito sob o ponto de vista do usuário."
    },
    {
     "t": "p",
     "html": "No Planning Poker, cada integrante tem à sua disposição um baralho com 12 cartas, numeradas numa sequência similar à sequência de Fibonacci (que considera o número seguinte sempre a soma dos dois números anteriores), conforme podemos ver na imagem a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-04/fig-p26_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Cartas de Planning Poker Valores acima de 20 são considerados altos e, portanto, trata-se de uma história grande, que pode não ser completamente finalizada numa única iteração (denominada Sprint na maioria dos métodos ágeis, como o Scrum)."
    },
    {
     "t": "p",
     "html": "Dica Uma alternativa é detalhar mais a história, quebrando-a em pedaços menores, com redução em suas complexidades. O recomendável é que, ao final do Planning Poker, consiga-se fazer com que as histórias da iteração possuam algum valor do intervalo de 1∕2 a 13. No entanto, é necessário evitar outro problema que é deixar que as histórias se tornem muito pequenas, pois isso provavelmente tornará a equipe vítima do microgerenciamento, destaca Kniberg (2009)."
    },
    {
     "t": "p",
     "html": "Depois que os membros recebem as cartas, cada um mostra ao mesmo tempo a carta que corresponde à sua avaliação sobre a complexidade da história em questão. Se elas são todas iguais, a história recebe a estimativa; se não, os membros que propõem a estimativa mais alta e a mais baixa explicam seus pontos de vista e novas rodadas são jogadas até a equipe chegar a um consenso Se um participante atribuir a uma história o valor ‘0’ (zero), significa que a história está finalizada, ou que ela é tão pequena que pode ser resolvida em questão de minutos. No entanto, se um participante levantar a carta com ‘?’ (interrogação) indica que ele não tem o conhecimento necessário para estimar o esforço daquela história. Essas cartas não são frequentemente utilizadas, porém devemos levá-las em consideração durante o jogo e avaliar as opções para a resolução da história em questão, de modo que a equipe chegue ao consenso."
    },
    {
     "t": "p",
     "html": "Saiba mais A grande vantagem de se utilizar essa técnica é que ela incentiva os membros da equipe a pensarem por si próprio na hora de tomar uma decisão de estimativa, pois todos levantam uma carta ao mesmo tempo durante uma rodada do jogo."
    },
    {
     "t": "p",
     "html": "Após a equipe chegar ao consenso durante a avaliação de uma história, começa uma nova rodada do jogo com a leitura da próxima história, e o processo se repete até que se conclua a estimativa de todas as histórias do usuário dos itens do Product Backlog – lista com todos os requisitos que se tem conhecimento e que precisam estar no produto."
    },
    {
     "t": "p",
     "html": "Ao final do jogo, é possível priorizar quais histórias deverão ser realizadas primeiro, ou seja, aquelas que possuem maior pontuação, e ordená-las no Product Backlog. Essas histórias correspondem àquelas que oferecem maior risco ao projeto e que agregam maior valor ao negócio."
    },
    {
     "t": "p",
     "html": "Durante a realização das primeiras iterações, é possível obter o indicador de produtividade da equipe, conhecido no meio ágil como velocity (velocidade), que indica a quantidade de pontos que a equipe consegue entregar ao final de cada iteração. A partir desse indicador, conseguimos prever quantos pontos poderão ser entregues nas próximas iterações. Dessa forma, pode-se estabelecer o comprimento da iteração."
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-04/fig-p27_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Para calcularmos o número de iterações necessárias para se concluir o projeto, nós dividimos o número total de pontos pela velocidade. Assim, para estimarmos a duração do projeto, somamos a quantidade de iterações pelo tempo estimado de realização de cada iteração, que normalmente ocorre entre 15 e 30 dias nos projetos ágeis."
    },
    {
     "t": "p",
     "html": "Planejamento Atenção Essa técnica não é a mais adequada para estimativas de prazo e de alocação de recursos, pois é uma medida de complexidade subjetiva e particular de cada time. No entanto, ela reforça o comprometimento da equipe com as entregas e aumenta a colaboração entre os membros do time, de modo que todos se sentirão responsáveis pelo projeto."
    }
   ]
  },
  {
   "id": "ideal-days",
   "modulo": "Módulo 3 · Métricas de estimativas em projetos ágeis",
   "titulo": "Ideal Days",
   "blocos": [
    {
     "t": "p",
     "html": "Cohn (2005) defende que um Ideal Day (Dia Ideal) corresponde à quantidade de trabalho que um profissional de nível sênior, com fluência nas tecnologias e nas ferramentas envolvidas, consegue realizar em um dia de trabalho sem interrupções. Trata-se de uma estimativa empírica, executada por especialistas para desenvolvimento com base em exploração adaptativa (ALVES; FONSECA, 2008)."
    },
    {
     "t": "p",
     "html": "A produtividade da equipe (velocidade) é calculada a partir do número de horas que a equipe gasta para implementar um trabalho equivalente a um Dia Ideal. Caso não seja possível implementar o item em questão em um dia de trabalho, é sugerido decompor esse item em itens menores para que se consiga implementar em apenas um dia. Segundo Martins (2007), para efetuar o cálculo dos dias estimados, utiliza-se a seguinte fórmula:"
    },
    {
     "t": "p",
     "html": "Em que:"
    },
    {
     "t": "p",
     "html": "DE: Quantidade de dias estimados para concluir a tarefa."
    },
    {
     "t": "p",
     "html": "IED: Prazo necessário para implementar o item, definido pela equipe."
    },
    {
     "t": "p",
     "html": "IED_REAL%: Percentual que indica a estimativa de quanto tempo do dia o desenvolvedor ficará dedicado à implantação do item."
    },
    {
     "t": "h3",
     "html": "Caso prático de aplicação da técnica"
    },
    {
     "t": "p",
     "html": "Alves e Fonseca (2008) exemplificam um caso prático de aplicação da técnica Ideal Day:"
    },
    {
     "t": "p",
     "html": "Jornada Considerando que uma jornada de trabalho de uma equipe tem 4 horas diárias, estipula-se um valor de referência, ou seja, 1 Ideal Day = 4 horas."
    },
    {
     "t": "p",
     "html": "Velocidade Depois, determina-se a velocidade média inicial dessa equipe, por exemplo, velocidade = 10 horas, sendo que este último dado é resgatado de um histórico ou inicialmente definido por um especialista de maneira empírica."
    },
    {
     "t": "p",
     "html": "Backlog Então, avalia-se a lista com os itens do Backlog fazendo as suas estimativas em Ideal Day, as quais são atribuídas via Planning Poker."
    },
    {
     "t": "p",
     "html": "Veja a lista a seguir com o planejamento dos requisitos que serão implementados nessa iteração (Sprint):"
    },
    {
     "t": "p",
     "html": "RF01 – Implementar carrinho de compras – 0,5 ID."
    },
    {
     "t": "p",
     "html": "RF02 – Cadastrar Livros – 0,3 ID."
    },
    {
     "t": "p",
     "html": "RF03 – Consultar livros por autor – 0,1 ID."
    },
    {
     "t": "p",
     "html": "RF04 – Implementar recomendação automática de livros – 0,4 ID."
    },
    {
     "t": "p",
     "html": "Observando a lista dos requisitos funcionais (RF), cada membro da equipe irá retirar uma tarefa e implementála, apropriando as horas gastas para realizar esse desenvolvimento no final do dia, pois, ao final da iteração, será possível determinar quantos Ideal Days foram concluídos, bem como o seu tempo de execução."
    },
    {
     "t": "p",
     "html": "Uma vez definido o valor do requisito em Ideal Days, este não poderá mais ser alterado durante a iteração, somente o esforço para realizá-lo. Por exemplo, suponhamos que o recurso 1 (algum membro do time) irá implementar o RF01, que tem 0,5 ID. Como estamos ainda na primeira iteração e não existem dados históricos para determinar o esforço do recurso, iremos utilizar empiricamente o valor de 10 horas como a velocidade do time, conforme determinamos anteriormente. Aplicando a equação a seguir, faremos uma estimativa de duração da tarefa:"
    },
    {
     "t": "p",
     "html": "Isto é, como o tamanho = 0,5 ID e a velocidade = 10 horas, então chegaremos ao resultado de uma duração prevista de 5 horas (meio Ideal Day) para fazermos o desenvolvimento desse requisito – RF01."
    },
    {
     "t": "p",
     "html": "Recomendação Caso a tarefa não seja concluída em 1 dia, será necessário decompor o requisito em partes menores, e considerar a parte concluída até o final do dia como finalizada para, dessa forma, evidenciarmos o trabalho que foi realizado."
    },
    {
     "t": "p",
     "html": "Após a implementação, poderemos analisar a eficácia das nossas estimativas, comparando o que foi planejado com o que foi realizado, ou seja, medido. Vide o quadro a seguir com os dados apurados após a implementação:"
    },
    {
     "t": "p",
     "html": "Requisito<br>Tamanho previsto<br>Recurso<br>Hora real"
    },
    {
     "t": "p",
     "html": "RF01<br>0,5 ID<br>Recurso 1<br>4,5 horas"
    },
    {
     "t": "p",
     "html": "RF02<br>0,3 ID<br>Recurso 2<br>2,5 horas"
    },
    {
     "t": "p",
     "html": "RF03<br>0,1 ID<br>Recurso 1<br>1,5 horas"
    },
    {
     "t": "p",
     "html": "RF04<br>0,4 ID<br>Recurso 2<br>3 horas"
    },
    {
     "t": "p",
     "html": "TOTAL 1,3 ID 11,5 horas Quadro: Dados apurados."
    },
    {
     "t": "p",
     "html": "Extraída de Alves e Fonseca, 2008, p. 12."
    },
    {
     "t": "p",
     "html": "Analisando esses dados, verificamos que o recurso 1 implementou dois requisitos – RF01 e RF03 – totalizando 0,6 ID, enquanto o recurso 2 implementou outros dois requisitos – RF02 e RF04 – totalizando 0,7 ID. Para calcularmos a nova velocidade, iremos utilizar os dados da tabela a seguir:"
    },
    {
     "t": "p",
     "html": "Velocidade inicial<br>ID previsto<br>ID realizado<br>Horas real"
    },
    {
     "t": "p",
     "html": "Recurso 1<br>10<br>0,6<br>0,6<br>6"
    },
    {
     "t": "p",
     "html": "Recurso 2<br>10<br>0,7<br>0,7<br>5,5"
    },
    {
     "t": "p",
     "html": "Tabela: Dados por recurso."
    },
    {
     "t": "p",
     "html": "Extraída de Alves e Fonseca, 2008, p. 12."
    },
    {
     "t": "p",
     "html": "Aplicando a equação a seguir, que considera as horas de retrabalho, ou seja, o tempo gasto com correções, iremos calcular a velocidade da próxima iteração:"
    },
    {
     "t": "p",
     "html": "Assim, considerando 1 hora de retrabalho para cada recurso, teremos: para o Recurso 1 =&gt; (6 + 1 * 1,3) / 0,6 = 12,2 horas para o Recurso 2 =&gt; (5,5 + 1 * 1,3) / 0,7 = 9,8 horas Portanto, a média da equipe foi de 11 horas, e essa média será considerada para planejar a próxima iteração, ao invés do valor empírico de 10 horas que estávamos utilizando nessa primeira iteração. Já a produtividade da equipe corresponde ao número de Ideal Days entregues ao final da iteração, que para essa primeira foi de 1,3 ID."
    },
    {
     "t": "p",
     "html": "Para calcularmos a produtividade da Release, isto é, a produtividade da entrega de uma versão do produto, poderemos aplicar a seguinte equação:"
    },
    {
     "t": "p",
     "html": "Por exemplo, se planejarmos que o nosso primeiro Release terá 3 iterações, então, como já temos a produtividade do primeiro Sprint que foi de 1,3 ID, e a equipe entregar nos outros dois Sprints 0,9 ID e 1,1 ID respectivamente, a produtividade média da equipe será de 1,1 ID, aplicando-se a equação anterior, ou seja:"
    },
    {
     "t": "p",
     "html": "Resumindo Assim como no Planning Poker, a utilização da técnica de Ideal Day para medir o tamanho de uma atividade utilizando uma unidade de tempo (no caso, dias ideais) nem sempre é uma boa estratégia, pois utiliza critérios subjetivos que podem variar de um time para o outro. Porém, combinando-se as técnicas ágeis com as técnicas tradicionais, pode-se chegar a um denominador comum e obter-se estimativas mais assertivas."
    },
    {
     "t": "h3",
     "html": "Processos ágeis no desenvolvimento de software"
    },
    {
     "t": "p",
     "html": "Está na hora de abordarmos uma visão geral dos métodos ágeis no contexto da Engenharia de Software. Vamos lá!"
    }
   ]
  },
  {
   "id": "vem-que-eu-te-explico-3",
   "modulo": "Módulo 3 · Métricas de estimativas em projetos ágeis",
   "titulo": "Vem que eu te explico!",
   "blocos": [
    {
     "t": "p",
     "html": "Os vídeos a seguir abordam os assuntos mais relevantes do conteúdo que você acabou de estudar."
    },
    {
     "t": "h3",
     "html": "Planning poker"
    },
    {
     "t": "h3",
     "html": "Ideal days"
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-3",
   "modulo": "Módulo 3 · Métricas de estimativas em projetos ágeis",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Sobre a técnica de estimativa para projetos ágeis conhecida como Planning Poker, analise as alternativas abaixo e marque a opção correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "As estimativas baseiam-se nas opiniões dos membros da equipe mais sêniores, a fim de se obter resultados mais precisos e eficazes."
      },
      {
       "letra": "B",
       "html": "As estimativas são obtidas através de um jogo de cartas, as quais possuem uma pontuação de acordo com a complexidade da história que está sendo avaliada."
      },
      {
       "letra": "C",
       "html": "Esta técnica foi desenvolvida para ser realizada por grandes equipes, maior do que 50 pessoas, e busca avaliar as histórias do usuário mais complexas, a fim de se economizar tempo com planejamento que poderia ser despendido na execução do projeto."
      },
      {
       "letra": "D",
       "html": "As pontuações atribuídas às cartas do jogo de baralho não têm relação com a complexidade da história que se está avaliando, e sim com o tempo que será utilizado para desenvolvê-la."
      },
      {
       "letra": "E",
       "html": "Durante uma rodada do jogo, primeiramente, os membros mais sêniores da equipe levantam as suas cartas e, depois, os outros membros mostram as suas, para assim, os outros membros serem influenciados pela opinião dos especialistas e, consequentemente, aprenderem a fazer melhores estimativas."
      }
     ],
     "correta": "B",
     "explicacao": "O Planning Poker é uma técnica que consiste em avaliar as histórias dos usuários, ou seja, os requisitos sob o ponto de vista deles, através de um jogo de baralho, em que cada rodada os membros da equipe avaliam uma história e atribuem uma pontuação a ela, de acordo com a sua avaliação individual sobre a complexidade da história que está sendo analisada. O consenso do grupo será a pontuação final da história."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Sobre a técnica de estimativa ágil conhecida como Ideal Days (Dias Ideais), é correto afirmar que:",
     "alternativas": [
      {
       "letra": "A",
       "html": "define que um dia ideal corresponde à quantidade de trabalho que todos os membros da equipe conseguem entregar considerando o cenário ideal aquele em que a equipe trabalha continuamente sem interrupções."
      },
      {
       "letra": "B",
       "html": "considera que a produtividade da equipe corresponde à média dos dias ideais entregues ao final da Iteração."
      },
      {
       "letra": "C",
       "html": "a métrica utilizada nesta técnica para avaliar o tamanho de um requisito é pontos de função."
      },
      {
       "letra": "D",
       "html": "se um item equivalente a um dia de trabalho não for entregue ao final do dia, este não será considerado finalizado, e continuará sendo desenvolvido no dia seguinte, não havendo a necessidade de decompô-lo em partes menores."
      },
      {
       "letra": "E",
       "html": "um Ideal Day é uma unidade de medida empírica, equivalente ao trabalho produzido por um profissional sênior, expert nas tecnologias e ferramentas usadas no projeto, ao longo de um dia normal de trabalho."
      }
     ],
     "correta": "E",
     "explicacao": "Na técnica Ideal Days (Dia Ideal), um dia ideal é considerado a quantidade de trabalho que um profissional sênior entrega em um dia de trabalho. O valor de 1 ID (Dia Ideal) servirá de referência para calcular o esforço necessário (em horas) para entregar cada um dos itens do Backlog do produto, que correspondem aos requisitos do projeto. Durante a realização dos Sprints, este valor é reestimado conforme os resultados que vão sendo obtidos ao final do Sprint e sendo utilizado nas próximas iterações, a fim de se realizar estimativas mais precisas. 4. Conclusão"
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
     "html": "Como vimos, as técnicas apresentadas para fazer estimativas de esforço, custos, produtividade, tempo e pessoas ajudam os gerentes de projetos a fazer estimativas mais precisas e a obter um entendimento mais claro sobre o andamento do seu projeto."
    },
    {
     "t": "p",
     "html": "Apresentamos o modelo COCOMO (COnstructive COst Model ou modelo Construtivo de Custo), que calcula as estimativas a partir do número de linhas de código e da complexidade do projeto, e utilizamos um exemplo prático para facilitar o entendimento sobre como aplicar as equações matemáticas propostas por esta técnica, adotando como referência o modelo básico."
    },
    {
     "t": "p",
     "html": "Vimos como fazer estimativas de duração de um projeto com os métodos PERT/CPM, utilizando um diagrama de rede para identificar o caminho crítico do projeto, e assim priorizar a realização dessas atividades."
    },
    {
     "t": "p",
     "html": "Para finalizar, analisamos as principais técnicas utilizadas para fazer estimativas em projetos ágeis, como Planning Poker e Ideal Days, e como elas são utilizadas para fazermos o planejamento dos nossos projetos e medirmos o seu progresso."
    },
    {
     "t": "p",
     "html": "Ouça o podcast. Nele, falamos sobre modelos, técnicas e métodos de estimativas de esforço e custo de projetos de software."
    },
    {
     "t": "p",
     "html": "Para saber mais sobre os assuntos explorados neste conteúdo:"
    },
    {
     "t": "p",
     "html": "Pesquise no guia PMBOK 6ª edição (Project Management Body of Knowledge ou Conjunto de Conhecimentos em Gerenciamento de Projetos), publicado pelo PMI (Project Management Institute), as áreas de conhecimento Gerenciamento do Cronograma e Gerenciamento dos Custos do Projeto a fim de conhecer outras técnicas utilizadas para fazer estimativas."
    },
    {
     "t": "p",
     "html": "Veja como o modelo COCOMO é usado atualmente, pesquisando no site do Geeksforgeks sobre Software Engineering - COCOMO Model."
    },
    {
     "t": "p",
     "html": "Leia o Manifesto Ágil para entender a filosofia dos métodos ágeis."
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
     "html": "ALVES, F.; FONSECA, M. Ideal day e priorização: Métodos Ágeis no planejamento. Revista Engenharia de Software, n. 7, p. 8-13, 2008."
    },
    {
     "t": "p",
     "html": "BOEHM, B. W. Software Engineering Economics. New Jersey: Prentice Hall, 1981."
    },
    {
     "t": "p",
     "html": "COHN, M. Agile Estimating and Planning. New Jersey: Prentice Hall, 2005."
    },
    {
     "t": "p",
     "html": "KNIBERG, H.; SKARIN, M., Kanban and Scrum – Making the most of both. InfoQ, 2009."
    },
    {
     "t": "p",
     "html": "MARTINS, J. C. C. Técnicas para Gerenciamento de Projetos de Software. 1. ed. Florianópolis: Brasport Editora, 2007. 465 p."
    },
    {
     "t": "p",
     "html": "PRESSMAN, R. S.; MAXIM, B. R. Engenharia de Software: Uma Abordagem Profissional. 8. ed. Porto Alegre: AMGH, 2016."
    },
    {
     "t": "p",
     "html": "PROJECT MANAGEMENT INSTITUTE. PMI. Guia PMBOK: Um Guia para o Conjunto de Conhecimentos em Gerenciamento de Projetos. 6. ed. Pennsylvania: PMI, 2017."
    },
    {
     "t": "p",
     "html": "SOMMERVILLE, I. Engenharia de Software. 9. ed. São Paulo: Pearson Education, 2011"
    }
   ]
  }
 ],
 "capa": "imagens/medidas-tema-04/fig-p3_1.jpg"
};
