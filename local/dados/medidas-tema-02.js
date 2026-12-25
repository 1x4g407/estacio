window.TEMAS = window.TEMAS || {};
window.TEMAS["medidas-tema-02"] = {
 "disciplina": "Medidas de Esforço de Desenvolvimento de Software",
 "tema": "Tema 2 - Análise de Pontos de Função",
 "subtitulo": "Pontos de função como medida do tamanho de um software, independente de tecnologia, com base nos requisitos funcionais.",
 "autor": "Marcelo Vasques de Oliveira",
 "online": "",
 "secoes": [
  {
   "id": "introducao",
   "modulo": "Itens iniciais",
   "titulo": "Introdução",
   "blocos": [
    {
     "t": "fig",
     "src": "imagens/medidas-tema-02/fig-p1_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "h3",
     "html": "Descrição"
    },
    {
     "t": "p",
     "html": "Pontos de função como medida do tamanho de um software, independente de tecnologia, com base nos requisitos funcionais."
    },
    {
     "t": "h3",
     "html": "Propósito"
    },
    {
     "t": "p",
     "html": "Medir o tamanho funcional de um software independente de tecnologia possibilita posterior cálculo da medida de esforço e custo para desenvolver, melhorar ou adquirir o mesmo, conhecimento relevante ao profissional de desenvolvimento de sistemas em geral, amparando ações gerenciais de planejamento de projetos."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "p",
     "html": "Descrever o procedimento geral de contagem de pontos de função Calcular o fator de ajuste em pontos de função Empregar o fator de ajuste na contagem dos pontos de função ajustados Descrever como contabilizar as funções de dados e de transações"
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "Neste conteúdo, aprenderemos a aplicar a técnica denominada Análise de Pontos de Função (APF), que mede o tamanho funcional de um software a ser desenvolvido, melhorado ou adquirido de terceiros. Com base nos requisitos funcionais do software, a métrica não depende da tecnologia a ser empregada, por exemplo, da linguagem de programação utilizada na implementação. Descreveremos o procedimento do IFPUG (International Function Point Users Group) para cálculo de pontos de função."
    },
    {
     "t": "p",
     "html": "Introduziremos a métrica, os seus fundamentos, finalidade e demonstraremos o procedimento de contagem de pontos de função, explicando quais funcionalidades do software devem ser consideradas e como quantificá-las, no que chamaremos de “pontos de função não ajustados”. Em um segundo momento, aprenderemos a importância e uso do “fator de ajuste de ponto de função”. Na sequência, aprenderemos a calcular o “ponto de função ajustado”, como sendo uma relação entre “pontos de função não ajustados” e “fator de ajuste”, variando conforme o tipo de contagem a ser aplicada: desenvolvimento ou melhoria de software, ou aplicativo adquirido de terceiros. Por fim, veremos regras e conceitos de como identificar e calcular os componentes das funcionalidades de dados e transações, que interessam na contagem."
    }
   ]
  },
  {
   "id": "fundamentacao",
   "modulo": "Módulo 1",
   "titulo": "Fundamentação",
   "blocos": [
    {
     "t": "p",
     "html": "A Análise de Pontos de Função (APF) ou cálculo de pontos de função é a métrica orientada a funções mais usada. Baseia-se nas características de domínio do problema e na complexidade do software."
    },
    {
     "t": "p",
     "html": "É uma técnica que tem por objetivo medir o que faz um software, sob a ótica das funcionalidades oferecidas a seus usuários. A base da medição na APF são os requisitos do sistema, o que a torna uma técnica independente das tecnologias usadas em sua construção, por exemplo, da linguagem de programação empregada, da eficiência dos algoritmos, do sistema gerenciador de banco de dados, dentre outras."
    },
    {
     "t": "p",
     "html": "A APF mede o que o software faz e não como ele foi construído. Por se basear nos requisitos, a APF consegue medir o tamanho funcional nos momentos iniciais do processo de desenvolvimento, considerando que identificar os requisitos é tarefa base para desenvolver sistemas."
    },
    {
     "t": "p",
     "html": "Ponto de Função (PF) é a unidade de medida usada pela APF, a qual não mede diretamente esforço, produtividade ou custo de um sistema, e sim o seu tamanho funcional, e pode ser usada na medição de qualquer tipo ou porte de sistema."
    },
    {
     "t": "p",
     "html": "A seguir, conheça um pouco da história acerca da APF."
    },
    {
     "t": "h3",
     "html": "1970"
    },
    {
     "t": "p",
     "html": "A APF foi idealizada como alternativa às métricas baseadas em linhas de código (LOC, do inglês Lines of Code ), que dependiam da tecnologia e tornavam inviável comparar produtividade de sistemas desenvolvidos em diferentes linguagens de programação. Buscavam uma técnica que fosse independente da linguagem e da tecnologia empregadas. No final dos anos 1970, a técnica foi apresentada à comunidade e, a partir daí, houve adesões a seu uso."
    },
    {
     "t": "h3",
     "html": "1986"
    },
    {
     "t": "p",
     "html": "Foi fundado o IFPUG (International Function Point Users Group), uma entidade sem fins lucrativos, formada por profissionais e empresas de diversos países. Segundo o site da própria instituição: “A missão do International Function Point Users Group é ser reconhecida como líder em promover e estimular a gestão eficaz das atividades de desenvolvimento e manutenção de software de aplicação, fornecendo padrões de dimensionamento de software e outras técnicas de medição de software.”"
    },
    {
     "t": "p",
     "html": "(IFPUG, s.d.)"
    },
    {
     "t": "h3",
     "html": "1998"
    },
    {
     "t": "p",
     "html": "Foi constituído o BFPUG (Brazilian Function Point Users Group), o capítulo Brasil do IFPUG, que visa promover troca de experiência em APF entre seus membros (estudantes, desenvolvedores, consultores, gerentes e demais interessados)."
    },
    {
     "t": "h3",
     "html": "Conceito De Usuário Na Apf"
    },
    {
     "t": "p",
     "html": "Usuário é toda pessoa ou artefato que interaja com a aplicação, enviando dados ou recebendo informação."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Um funcionário, um sistema, um hardware (como um leitor digital), atores em casos de uso, agentes do governo, departamentos ou setores da corporação."
    },
    {
     "t": "h3",
     "html": "Conceito De Funcionalidade Na Contagem De Pontos De Função"
    },
    {
     "t": "p",
     "html": "Um requisito funcional representa uma necessidade de um ou mais usuários que se transforma em funcionalidades do sistema para atender a essa necessidade. Um requisito funcional pode agregar uma ou mais funcionalidades do sistema."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Um requisito: Diretor de uma fábrica de tijolos precisa que o sistema registre os horários de entrada e saída de cada funcionário, diariamente, na fábrica."
    },
    {
     "t": "p",
     "html": "Duas funcionalidades:"
    },
    {
     "t": "p",
     "html": "Registrar entrada de funcionário."
    },
    {
     "t": "p",
     "html": "Registrar saída de funcionário."
    },
    {
     "t": "p",
     "html": "Um requisito: Investidor precisa de um gráfico, com a variação do preço de uma ação na B3, no tempo gráfico desejado."
    },
    {
     "t": "p",
     "html": "Uma funcionalidade:"
    },
    {
     "t": "p",
     "html": "Plotar gráfico da ação no período desejado."
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-02/fig-p5_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true
    },
    {
     "t": "p",
     "html": "Foto: Shutterstock.com"
    }
   ]
  },
  {
   "id": "funcao",
   "modulo": "Módulo 1",
   "titulo": "Função",
   "blocos": [
    {
     "t": "p",
     "html": "O procedimento geral de medição de um sistema por APF, definido pelo IFPUG, diz que:"
    },
    {
     "t": "p",
     "html": "APF considera como base os requisitos funcionais."
    },
    {
     "t": "p",
     "html": "Mede o software pela quantificação das tarefas e serviços (funcionalidades) que fornece ao usuário."
    },
    {
     "t": "p",
     "html": "O procedimento de medição funcional do IFPUG compreende seis etapas, ilustradas a seguir:"
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-02/fig-p5_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": true
    },
    {
     "t": "p",
     "html": "Imagem: VAZQUEZ et al., 2013, p.48 Etapas da medição funcional do IFPUG Vamos explorar cada passo desse procedimento, sabendo que a identificação do “Propósito da contagem” conduz ao restante do procedimento."
    },
    {
     "t": "h3",
     "html": "Reunir A Documentação Disponível"
    },
    {
     "t": "p",
     "html": "Implica em reunir os documentos com especificações e modelos confeccionados durante o desenvolvimento ou a manutenção do sistema. Em geral, não haverá um documento único que abranja as necessidades de informação para APF, devendo-se reunir um conjunto mínimo disponível. A qualidade da medição depende do levantamento da documentação, além da clareza e qualidade na declaração dos requisitos. Alguns documentos que podem ser usados:"
    },
    {
     "t": "p",
     "html": "Descrições dos requisitos do sistema."
    },
    {
     "t": "p",
     "html": "Modelo de entidade e relacionamento (MER); na ausência deste, modelo lógico (relacional, objeto ou objeto-relacional), e na ausência de ambos, modelo físico de dados."
    },
    {
     "t": "p",
     "html": "Diagramas de fluxos de dados (DFD) e dicionário de dados (DD) em sistemas legados; diagramas e especificações de casos de uso, em sistemas orientados a objetos."
    },
    {
     "t": "p",
     "html": "Diagramas estruturais: classes ou componentes na ausência dos anteriores, para sistemas orientado a objetos."
    },
    {
     "t": "p",
     "html": "Descrições procedurais, como processos de um DFD."
    },
    {
     "t": "p",
     "html": "Layout de relatórios e telas."
    },
    {
     "t": "p",
     "html": "Formulários usados para entrada de dados no sistema."
    },
    {
     "t": "p",
     "html": "Manuais do sistema, do usuário, de operações, dentre outros."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Se não houver documentação suficiente para a contagem, deve-se prover esforço adicional para criá-la, demandando custos adicionais."
    },
    {
     "t": "p",
     "html": "Ao final desta etapa, deve-se ter em mãos, minimamente:"
    },
    {
     "t": "p",
     "html": "Uma lista não ambígua e clara dos requisitos funcionais e respectivas funcionalidades do sistema."
    },
    {
     "t": "p",
     "html": "Identificação das funcionalidades que interessam à APF."
    },
    {
     "t": "h3",
     "html": "Identificar Diretrizes Da Contagem"
    },
    {
     "t": "p",
     "html": "Compreende os quatro passos a seguir."
    },
    {
     "t": "h3",
     "html": "Identificar O Propósito Da Contagem"
    },
    {
     "t": "p",
     "html": "Passo que vai nortear todas as demais atividades, além das premissas do procedimento de contagem. Dependendo do propósito, a contagem pode ter mais ou menos detalhes. O propósito determina o tipo de contagem, influencia a identificação do escopo, afeta os limites (fronteira) da aplicação, define os detalhes da contagem e indica se será uma estimativa (mais rápida) ou uma contagem."
    },
    {
     "t": "p",
     "html": "Os possíveis propósitos para aplicar APF são:"
    },
    {
     "t": "p",
     "html": "Projeto de desenvolvimento de software novo;"
    },
    {
     "t": "p",
     "html": "Projeto de melhoria do software (manutenção);"
    },
    {
     "t": "p",
     "html": "Aquisição de software ou componente de terceiros"
    },
    {
     "t": "h3",
     "html": "Identificar O Tipo De Contagem"
    },
    {
     "t": "p",
     "html": "De acordo com o propósito, teremos três tipos de contagem:"
    },
    {
     "t": "p",
     "html": "Desenvolvimento de um novo software: Mede a funcionalidade oferecida por uma versão instalada do software."
    },
    {
     "t": "p",
     "html": "Devem ser consideradas, na contagem, as funcionalidades de importação/conversão de dados para o novo sistema."
    },
    {
     "t": "p",
     "html": "Medições realizadas antes da 1ª versão do sistema são estimativas, pois os requisitos ainda podem mudar."
    },
    {
     "t": "p",
     "html": "Melhoria de um software existente: Considera as funcionalidades adicionadas, modificadas e eliminadas do sistema, bem como as de importação/conversão de dados. A contagem ocorre ao final das melhorias, quando a versão estiver pronta. Factível apenas para a manutenção adaptativa, considerando que as corretivas e perfectivas são imprevisíveis."
    },
    {
     "t": "p",
     "html": "Aquisição de uma aplicação: Servindo de base para comparações entre produtos concorrentes, de prateleira, que se intencione adquirir de terceiros."
    },
    {
     "t": "h3",
     "html": "Determinar O Escopo Da Contagem"
    },
    {
     "t": "p",
     "html": "O escopo será determinado pelo propósito da contagem e definirá:"
    },
    {
     "t": "p",
     "html": "Subconjunto do sistema a ser medido:"
    },
    {
     "t": "p",
     "html": "Conjunto de requisitos funcionais Conjunto de funções incluídas na contagem."
    },
    {
     "t": "p",
     "html": "Pode envolver uma ou mais aplicações."
    },
    {
     "t": "h3",
     "html": "Determinar A Fronteira Da Aplicação"
    },
    {
     "t": "p",
     "html": "A fronteira determina o que está dentro e fora da aplicação. Os usuários estão fora, e o que está dentro será medido. Uma má definição da fronteira, implicará contagem errada. Se o escopo considera a existência de mais de uma aplicação, existirá mais de uma fronteira (uma por aplicação). O IFPUG especifica as seguintes regras para definir fronteiras:"
    },
    {
     "t": "p",
     "html": "Tomar por base o ponto de vista do usuário. O foco está no entendimento e descrição da interação usuário-sistema."
    },
    {
     "t": "p",
     "html": "A separação das funções para delimitar a fronteira deve considerar o negócio e não a implementação física do sistema."
    },
    {
     "t": "p",
     "html": "Em projetos de melhoria, considere a fronteira do projeto original"
    },
    {
     "t": "h3",
     "html": "Medir Funções De Dados"
    },
    {
     "t": "p",
     "html": "As funções de dados são as funcionalidades para armazenamento de dados ou informações de controle, podendo ser:"
    },
    {
     "t": "h3",
     "html": "Arquivo Lógico Interno Ou Ali"
    },
    {
     "t": "p",
     "html": "São grupos de dados, logicamente relacionados, conhecidos pelos usuários e armazenados pelo sistema, por uma ou mais transações da aplicação. Exemplo: dados dos fornecedores em um sistema de contas a pagar."
    },
    {
     "t": "h3",
     "html": "Arquivo De Interface Externa Ou Aie"
    },
    {
     "t": "p",
     "html": "São grupos de dados, logicamente relacionados, conhecidos pelos usuários e armazenados fora da fronteira do sistema, ou seja, por outras aplicações. Exemplo: Um sistema de contas a pagar pode usar o cadastro de fornecedores mantido pelo sistema de compras. O AIE é, obrigatoriamente, ALI em outro sistema."
    },
    {
     "t": "h3",
     "html": "Dica"
    },
    {
     "t": "p",
     "html": "O que chamamos de arquivo, no contexto da APF, não se refere a um arquivo de dados, a uma tabela de banco de dados ou a uma entidade do modelo de dados. São dados logicamente relacionados e reconhecidos pelos usuários. Não se referem à forma como os sistemas implementam fisicamente os dados, e sim como estão logicamente relacionados."
    },
    {
     "t": "p",
     "html": "Na APF, os dois tipos de funções de dados, ALI e AIE, são contabilizados, e a maioria dos arquivos internos e externos estão associados a transações de consulta, entrada e saída de dados, que serão contabilizadas à parte. ALI está dentro da fronteira da aplicação e AIE está fora."
    },
    {
     "t": "p",
     "html": "Identificamos as funções de dados ALI e AIE e apuramos a complexidade de cada uma, conforme dois parâmetros:"
    },
    {
     "t": "h3",
     "html": "Tipo De Dado (Td)"
    },
    {
     "t": "p",
     "html": "Um campo único, sem repetição, reconhecido pelo usuário."
    },
    {
     "t": "h3",
     "html": "Tipo De Registro (Tr)"
    },
    {
     "t": "p",
     "html": "São subgrupos de dados que compõem os arquivos (interno e externo)."
    },
    {
     "t": "p",
     "html": "Considere um cadastro de clientes, mantidos pelo sistema, contendo 25 campos de dados (nome, identidade, CPF, nacionalidade...). Esse cadastro é um ALI com 25 campos e um tipo de registro. Consultando a tabela a seguir, apuramos que tal função tem complexidade BAIXA."
    },
    {
     "t": "p",
     "html": "Considere um arquivo, do sistema de Vendas (aplicação) com os pedidos de roupas de clientes; teremos dois tipos de registros:"
    },
    {
     "t": "p",
     "html": "Dados gerais do pedido, com quatro campos (data, cliente, número e tipo)."
    },
    {
     "t": "p",
     "html": "Dados dos itens do pedido com três campos (nome do item, quantidade e valor unitário)."
    },
    {
     "t": "p",
     "html": "Esse arquivo é um AIE com dois tipos de registros (TR) e sete tipos de dados (TD). Consultando a tabela a seguir, apuramos que a complexidade desse AIE é baixa."
    },
    {
     "t": "p",
     "html": "Tipo de dados (campos ou TD)"
    },
    {
     "t": "p",
     "html": "Tipo de registro<br>1 a 19<br>20 a 50<br>51 ou mais"
    },
    {
     "t": "p",
     "html": "1<br>Baixa<br>Baixa<br>Média"
    },
    {
     "t": "p",
     "html": "2 a 5<br>Baixa<br>Média<br>Alta"
    },
    {
     "t": "p",
     "html": "6 ou mais<br>Média<br>Alta<br>Alta"
    },
    {
     "t": "p",
     "html": "Tabela: Complexidade das funções de dados: Arquivo lógico interno (ALI) e Arquivo de interface externa (AIE)."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "h3",
     "html": "Medir Funções De Transações"
    },
    {
     "t": "p",
     "html": "As funções de transação correspondem às funcionalidades de processamento, fornecidas pelo sistema aos usuários, podendo ser:"
    },
    {
     "t": "h3",
     "html": "Entrada Externa Ou Ee"
    },
    {
     "t": "p",
     "html": "É uma transação de entrada de dados ou informação de controle, que altera o estado interno dos dados do sistema. Tem por objetivo manter ALIs e/ou alterar o comportamento do sistema. São transações típicas de inclusão, alteração e exclusão de dados cadastrais, como clientes, fornecedores, dentre outros."
    },
    {
     "t": "h3",
     "html": "Saída Externa Ou Se"
    },
    {
     "t": "p",
     "html": "É uma transação que remete dados ou informações de controle, para além da fronteira do sistema, ou seja, apresenta informações ao usuário, sendo que ao menos um dado precisa ser processado ou calculado (dados derivados). Um exemplo seria um relatório com os 10 produtos mais vendidos ou um relatório com total de vendas de cada produto."
    },
    {
     "t": "h3",
     "html": "Consulta Externa Ou Ce"
    },
    {
     "t": "p",
     "html": "É uma transação que envia dados ou informações de controle para além da fronteira da aplicação. Apresenta ao usuário dados previamente armazenados nos ALIs ou AIEs, pela simples recuperação (leitura) desses dados (sem qualquer processamento)."
    },
    {
     "t": "p",
     "html": "Você pode estar se perguntando: qual é a diferença entre SE e CE?"
    },
    {
     "t": "p",
     "html": "A diferença entre SE e CE está na existência ou não de processamento dos dados lidos. Caso positivo, é uma SE; caso contrário, é uma CE."
    },
    {
     "t": "p",
     "html": "Identificamos as funções de transações EE, SE e CE, e apuramos a complexidade de cada uma, sendo a complexidade dessas funções determinada por dois parâmetros:"
    },
    {
     "t": "h3",
     "html": "Tipo De Dado (Td)"
    },
    {
     "t": "p",
     "html": "Representa um campo único, sem repetição e reconhecido pelo usuário. Na prática, veremos que essa relação não é tão exata."
    },
    {
     "t": "h3",
     "html": "Arquivos Referenciados (Ar)"
    },
    {
     "t": "p",
     "html": "Contabiliza todo ALI lido ou mantido ou AIE lido."
    },
    {
     "t": "p",
     "html": "A tabela, a seguir, mostra como derivar a complexidade das funções de EE."
    },
    {
     "t": "p",
     "html": "Tipo de dados (TD)"
    },
    {
     "t": "p",
     "html": "AR<br>1 a 4<br>5 a 15<br>16 ou mais"
    },
    {
     "t": "p",
     "html": "0 a 1<br>Baixa<br>Baixa<br>Média"
    },
    {
     "t": "p",
     "html": "2<br>Baixa<br>Média<br>Alta"
    },
    {
     "t": "p",
     "html": "3 ou mais<br>Média<br>Alta<br>Alta"
    },
    {
     "t": "p",
     "html": "Tabela: Complexidade da função de transação chamada: Entrada externa (EE)."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "A próxima tabela mostra como derivar a complexidade para as funções de transação SE e CE."
    },
    {
     "t": "p",
     "html": "Tipo de dados (TD)"
    },
    {
     "t": "p",
     "html": "AR<br>1 a 5<br>6 a 19<br>20 ou mais"
    },
    {
     "t": "p",
     "html": "0 a 1<br>Baixa<br>Baixa<br>Média"
    },
    {
     "t": "p",
     "html": "2 a 3<br>Baixa<br>Média<br>Alta"
    },
    {
     "t": "p",
     "html": "4 ou mais<br>Média<br>Alta<br>Alta"
    },
    {
     "t": "p",
     "html": "Tabela: Complexidade das funções de transação chamada: Saída externa (SE) e Consulta externa (CE)."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "h3",
     "html": "Calcular Tamanho Funcional"
    },
    {
     "t": "p",
     "html": "A etapa 5 se desdobra em três passos:"
    },
    {
     "t": "h3",
     "html": "Cálculo Dos Pfs Não Ajustados"
    },
    {
     "t": "p",
     "html": "Considera as complexidades das funcionalidades de dados e transações."
    },
    {
     "t": "p",
     "html": "Cada tipo de contagem (projeto de desenvolvimento, de melhoria e aquisição de aplicação) possui uma fórmula específica para determinar os PFs."
    },
    {
     "t": "p",
     "html": "Depois de identificar a complexidade (baixa, média e alta) de cada função de transação e arquivo, conforme as respectivas tabelas, pode-se obter o tamanho funcional do sistema (PF), aplicando os dados da tabela a seguir:"
    },
    {
     "t": "p",
     "html": "Complexidade e tamanho funcional (PF)"
    },
    {
     "t": "p",
     "html": "Tipo de função<br>Baixa<br>Média<br>Alta"
    },
    {
     "t": "p",
     "html": "Entrada externa (EE) 3 4 6 Consulta externa (CE)"
    },
    {
     "t": "p",
     "html": "Saída externa (SE)<br>4<br>5<br>7"
    },
    {
     "t": "p",
     "html": "Arquivo lógico interno (ALI)<br>7<br>10<br>15"
    },
    {
     "t": "p",
     "html": "Arquivo de interface externa (AIE)<br>5<br>7<br>10"
    },
    {
     "t": "p",
     "html": "Tabela: Complexidade x Pontos de função de cada tipo de função de dado e transação."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "O número de pontos de função não ajustados do sistema será a soma de todos os pontos de função não ajustados obtido para cada funcionalidade considerada na contagem."
    },
    {
     "t": "h3",
     "html": "Fator De Ajuste (Opcional, Pelo Ifpug)"
    },
    {
     "t": "p",
     "html": "O fator de ajuste (FA) é um valor que será aplicado aos pontos de função não ajustados, e que objetiva avaliar 14 características gerais que se aplicam aos requisitos funcionais. Ajusta os pontos de função não ajustados na ordem de mais ou menos 35%."
    },
    {
     "t": "h3",
     "html": "Calcular Pontos De Função Ajustados (Fator De Ajuste Diferente De 1)"
    },
    {
     "t": "p",
     "html": "É o resultado da aplicação do fator de ajuste sobre os pontos de função não ajustados. No módulo 2, aprenderemos a calcular o fator de ajuste (VFA), e no módulo 3, a calcular PF ajustado, conforme o propósito da contagem."
    },
    {
     "t": "h3",
     "html": "Documentar E Reportar"
    },
    {
     "t": "p",
     "html": "Ao informar a contagem em PF, é preciso apresentar dados da memória de cálculo, para que a pessoa conheça como cada elemento contribuiu na contagem."
    },
    {
     "t": "p",
     "html": "O nível de detalhamento da documentação pode variar e depende do propósito da contagem, do tamanho e da complexidade do sistema. Além disso, deve ser acordado entre as partes."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Um ponto importante na listagem de funções é a disposição delas no documento, impactando o entendimento. É comum haver a separação das funções de conversão na listagem, e o seu agrupamento cabe ao analista responsável pela APF, sendo os critérios: ordem alfabética, agrupamento lógico, agrupamento por complexidade, agrupamento das funções de dados e transações e outros critérios."
    }
   ]
  },
  {
   "id": "procedimento-geral-de-contagem",
   "modulo": "Módulo 1",
   "titulo": "Procedimento Geral De Contagem",
   "blocos": [
    {
     "t": "p",
     "html": "Assista ao vídeo sobre os fundamentos da APF e o procedimento geral de cálculo, de acordo com os preceitos do IFPUG."
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-02/fig-p13_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado",
   "modulo": "Módulo 1",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "A apf surge com a necessidade de avaliar produtividade em programas escritos em diferentes linguagens de programação. seu principal objetivo é medir o tamanho funcional de um sistema, com base em seus requisitos funcionais. avalie as assertivas: é dependente de tecnologia, especialmente de linguagens de programação está pautada na visão do usuário, como ele enxerga as funcionalidades. os cálculos são pautados em funcionalidades de transações e de manutenção dos arquivos lógicos de dados. é uma técnica subjetiva. com base em sua análise, assinale a alternativa que apresenta todas as assertivas verdadeiras:",
     "alternativas": [
      {
       "letra": "A",
       "html": "I e II"
      },
      {
       "letra": "B",
       "html": "I, II e III"
      },
      {
       "letra": "C",
       "html": "II, III e IV"
      },
      {
       "letra": "D",
       "html": "IV"
      },
      {
       "letra": "E",
       "html": "II e IV"
      }
     ],
     "correta": "C",
     "explicacao": "A técnica APF independe de tecnologia, o que configura uma de suas vantagens. Baseia-se nos requisitos funcionais do sistema, que derivam da visão e necessidades dos usuários, e considera os dados do sistema, que podem estar dentro (ALI) ou fora (AIE) da fronteira. É considerada uma técnica subjetiva justamente por refletir a visão do usuário. Logo estão corretas apenas II, III e IV."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Considere a tabela a seguir como resultado da contagem de pf de um sistema bancário. quantidade de funcionalidades função baixa média alta ali 1 1 1 aie 1 1 1 ee 1 1 1 se 1 1 1 ce 1 1 1 tabela: contagem de pf elaborada por: marcelo vasques de oliveira  atenção! para visualização completa da tabela utilize a rolagem horizontal quantos pf possui esse sistema?",
     "alternativas": [
      {
       "letra": "A",
       "html": "95"
      },
      {
       "letra": "B",
       "html": "99"
      },
      {
       "letra": "C",
       "html": "106"
      },
      {
       "letra": "D",
       "html": "109"
      },
      {
       "letra": "E",
       "html": "116"
      }
     ],
     "correta": "A",
     "explicacao": "Converta cada complexidade simples, média ou baixa de cada função da tabela, na quantidade de pontos de função. Some os PF de cada um. O resultado será a contagem de PF dessa aplicação. Pontos de função Função Baixa Média Alta ALI 7 10 15 AIE 5 7 10 EE 3 4 6 SE 3 5 7 CE 3 4 6 TOTAIS 21 30 44 Tabela: Resolução - Contagem de PF Elaborada por: Marcelo Vasques de Oliveira A soma de todos os PF é (21 + 30 + 44) = 95 PF"
    }
   ]
  },
  {
   "id": "consideracoes-sobre-o-fator-de-ajuste-de-pontos-de-funcao",
   "modulo": "Módulo 2",
   "titulo": "Considerações Sobre O Fator De Ajuste De Pontos De Função",
   "blocos": [
    {
     "t": "p",
     "html": "O uso do fator de ajuste tornou-se opcional em 2002, quando o mercado aceitou o método do IFPUG como padrão. O valor do fator e ajuste (VFA) é determinado pela avaliação de 14 características gerais de sistema (CGS), conforme descrito na tabela a seguir:"
    },
    {
     "t": "p",
     "html": "1. Comunicação de dados 8. Atualização on-line 2. Processamento distribuído 9. Complexidade do processamento 3. Performance 10. Reusabilidade 4. Configuração altamente utilizada 11. Facilidade de instalação 5. Volume de transações 12. Facilidade de operação 6. Entrada de dados on-line 13. Múltiplos locais 7. Eficiência de usuário final 14. Facilidade de mudanças Tabela: Características gerais de sistema."
    },
    {
     "t": "p",
     "html": "Extraído de IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "Cada CGS afeta o sistema com maior ou menor influência, resultando numa nota de 0 a 5, conforme a próxima tabela:"
    },
    {
     "t": "p",
     "html": "Pontuação Influência exercida 0 Nenhuma 1 Mínima 2 Moderada 3 Média 4 Significativa 5 Grande Tabela: Pontuação das características gerais de sistema."
    },
    {
     "t": "p",
     "html": "Extraído de IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "O cálculo do fator é subjetivo. O que seria considerada mínima? Qual é a diferença para a influência moderada?"
    },
    {
     "t": "p",
     "html": "Para minimizar essa dificuldade de classificação, o IFPUG fornece as diretrizes que estudaremos adiante."
    },
    {
     "t": "h3",
     "html": "Procedimento Para Calcularmos O Valor Do Fator"
    },
    {
     "t": "h3",
     "html": "De Ajuste (Vfa)"
    },
    {
     "t": "h3",
     "html": "Passo 1"
    },
    {
     "t": "p",
     "html": "Determinar os níveis de influência das 14 CGS."
    },
    {
     "t": "h3",
     "html": "Passo 2"
    },
    {
     "t": "p",
     "html": "Calcular o fator de ajuste."
    },
    {
     "t": "p",
     "html": "O cálculo do fator de ajuste é realizado com a fórmula:"
    },
    {
     "t": "h3",
     "html": "V Fa = (Tdi × 0, 01) + 0, 65"
    },
    {
     "t": "p",
     "html": "Observe que TDI é a soma de todos os níveis de influência das CGS."
    },
    {
     "t": "p",
     "html": "Analisando a fórmula de cálculo do VFA, observamos que:"
    },
    {
     "t": "p",
     "html": "Cada ponto atribuído ao nível de influência interfere 1% (0,01) no resultado."
    },
    {
     "t": "p",
     "html": "O fator pode variar de 0,65 a 1,35, ou seja, de -35% a +35%."
    },
    {
     "t": "h3",
     "html": "Aplicando O Procedimento De Cálculo Do Vfa"
    },
    {
     "t": "p",
     "html": "Vejamos o exemplo de um sistema com 500 PFs não ajustados e as seguintes pontuações para as CGS."
    },
    {
     "t": "p",
     "html": "CGS Pontos Comunicação de dados 5 Processamento distribuído 3 Performance 4 Configuração altamente utilizada 2 Volume de transações 5 Entrada de dados on-line 3 Eficiência de usuário final 3 Atualização on-line 3 Complexidade do processamento 5 Reusabilidade 5 Facilidade de instalação 5 Facilidade de operação 5 Múltiplos locais 0 Facilidade de mudanças 3 Total pontos 51 Tabela: Pontos de influência das CGS em sistema."
    },
    {
     "t": "p",
     "html": "Elaborada por: Marcelo Vasques de Oliveira."
    },
    {
     "t": "p",
     "html": "Aplicando a fórmula do passo 2, temos:"
    },
    {
     "t": "h3",
     "html": "V Fa = (51 × 0, 01) + 0, 65 = 0, 51 + 0, 65 = 1, 16"
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-02/fig-p21_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true
    },
    {
     "t": "p",
     "html": "Imagem: Shutterstock.com"
    }
   ]
  },
  {
   "id": "influencia-das-cgs",
   "modulo": "Módulo 2",
   "titulo": "Influência Das CGS",
   "blocos": [
    {
     "t": "h3",
     "html": "Comunicação De Dados"
    },
    {
     "t": "p",
     "html": "Avalia o nível com que necessidades especiais de comunicação afetam o sistema. Os sistemas stand alone estão no nível inferior do limite de variação. Já os sistemas que trocam informações, usando diferentes protocolos, estão no mais alto nível de avaliação."
    },
    {
     "t": "p",
     "html": "Pontos Diretrizes 0 Aplicação roda em BATCH ou estação de trabalho isolado (stand alone )."
    },
    {
     "t": "p",
     "html": "1 Aplicação roda em BATCH, mas tem entrada ou saída remota."
    },
    {
     "t": "p",
     "html": "2 Aplicação roda em BATCH, mas tem entrada de dados e saída remota."
    },
    {
     "t": "p",
     "html": "3 Há coleta de dados on-line ou front-end de teleprocessamento em sistema BATCH ou de consulta."
    },
    {
     "t": "p",
     "html": "4 A aplicação é superior a um front-end , contudo, suporta APENAS 1 de protocolo de comunicação."
    },
    {
     "t": "p",
     "html": "5 A aplicação é superior a um front-end e suporta MAIS de 1 de protocolo de comunicação."
    },
    {
     "t": "p",
     "html": "Tabela: CGS: Comunicação de dados."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "Considerações:"
    },
    {
     "t": "p",
     "html": "Poucas aplicações, atualmente, pontuariam menos de 2 ou 3 (não rodam em BATCH)."
    },
    {
     "t": "p",
     "html": "Aplicações cliente-servidor com 2 camadas pontuam 4."
    },
    {
     "t": "p",
     "html": "Em aplicações de tempo real, servidores de aplicação tendem a pontuar 5."
    },
    {
     "t": "h3",
     "html": "Processamento Distribuído"
    },
    {
     "t": "p",
     "html": "Descreve o nível com que a aplicação usa dados distribuídos. Sistemas que armazenam dados no mesmo local ou que precisam distribuir dados, mas não automatizam o procedimento, estão no nível inferior da avaliação. No nível máximo, estão as aplicações que distribuem o processamento de forma dinâmica entre diferentes locais (nodos)."
    },
    {
     "t": "p",
     "html": "Pontos Diretrizes 0 A aplicação não armazena dados ou processa funções entre os componentes do sistema."
    },
    {
     "t": "p",
     "html": "1 Os dados para processamento pelo usuário final são preparados em outro componente do sistema, por exemplo, em planilhas."
    },
    {
     "t": "p",
     "html": "2 A aplicação prepara previamente dados para transferência, em determinado local, que são processados em outro componente (sem ser pelo usuário final)."
    },
    {
     "t": "p",
     "html": "3 Há, na aplicação, processamento distribuído e transferência de dados on-line e numa direção específica."
    },
    {
     "t": "p",
     "html": "4 Há, na aplicação, processamento distribuído e transferência de dados on-line e nas 2 direções."
    },
    {
     "t": "p",
     "html": "5 Há processamento dinâmico das funções, no componente mais indicado da aplicação."
    },
    {
     "t": "p",
     "html": "Tabela: CGS: Processamento distribuído."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "Considerações:"
    },
    {
     "t": "p",
     "html": "Uma aplicação rodando em desktop isolado pontuará zero."
    },
    {
     "t": "p",
     "html": "Uma aplicação de N camadas pontuará 4."
    },
    {
     "t": "p",
     "html": "Uma aplicação com componentes executando em múltiplos servidores ou processadores, selecionado dinamicamente pela disponibilidade, pontuará 5."
    },
    {
     "t": "p",
     "html": "Aplicações cliente-servidor com 2 camadas pontuarão 4."
    },
    {
     "t": "h3",
     "html": "Performance"
    },
    {
     "t": "p",
     "html": "Avalia o quanto itens de performance, como tempo de resposta e taxa de transações no tempo, influenciaram no projeto e no desenvolvimento da aplicação."
    },
    {
     "t": "p",
     "html": "Pontos Diretrizes 0 Não há especificação de qualquer requisito especial sobre performance, pelo usuário."
    },
    {
     "t": "p",
     "html": "1 Houve definição de requisitos de performance e projeto, que não carece de uma ação especial."
    },
    {
     "t": "p",
     "html": "2 Há criticidade no tempo de resposta e taxa de transações nos momentos de pico. Não demanda ação específica para a utilização de CPU."
    },
    {
     "t": "p",
     "html": "3 Há criticidade nos requisitos tempo de resposta e taxa de transações no horário comercial. Não demanda qualquer ação específica para a utilização de CPU."
    },
    {
     "t": "p",
     "html": "4 Requisitos especificados pelo usuário demandam que tarefas de análise de performance sejam aplicados na fase de projeto na aplicação."
    },
    {
     "t": "p",
     "html": "5 Ferramentas de análise de performance devem ser utilizadas nas fases de projeto, desenvolvimento e/ou implementação, atendendo requisitos de performance do usuário."
    },
    {
     "t": "p",
     "html": "Tabela: CGS: Performance."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "h3",
     "html": "Configuração Do Equipamento"
    },
    {
     "t": "p",
     "html": "Avalia o quanto recursos de processamento afetam o projeto do sistema."
    },
    {
     "t": "p",
     "html": "Pontos Diretrizes 0 Os requisitos não demandam restrições operacionais."
    },
    {
     "t": "p",
     "html": "1 Existem restrições operacionais típicas. Não demanda esforço adicional."
    },
    {
     "t": "p",
     "html": "2 Algumas considerações de sincronismo ou segurança são especificadas."
    },
    {
     "t": "p",
     "html": "3 Existem requisitos de processador para uma parte específica da aplicação."
    },
    {
     "t": "p",
     "html": "4 Há restrições operacionais claras que demandam um processador dedicado ou uso intenso do processador central."
    },
    {
     "t": "p",
     "html": "5 Existem restrições em relação aos componentes distribuídos da aplicação."
    },
    {
     "t": "p",
     "html": "Tabela: CGS: Configuração altamente utilizada."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "Considerações:"
    },
    {
     "t": "p",
     "html": "Em geral, a grande maioria dos sistemas pontua 0 ou 1."
    },
    {
     "t": "p",
     "html": "Aplicações científicas ou de engenharia com grande exigência de processamento pontuam de 3 a 5."
    },
    {
     "t": "h3",
     "html": "Volume De Transações (Ou Taxa De Transações)"
    },
    {
     "t": "p",
     "html": "Mede o quanto o alto volume de transações, em um período, afeta o projeto da aplicação."
    },
    {
     "t": "p",
     "html": "Pontos Diretrizes 0 Não é antecipado nenhum período de pico de transações."
    },
    {
     "t": "p",
     "html": "1 Existem momentos de pico de processamento (por exemplo: mensal, quinzenal, periódico, anual)."
    },
    {
     "t": "p",
     "html": "2 Picos de transação regulares (exemplo: semanais) são previstos."
    },
    {
     "t": "p",
     "html": "3 Altos volumes de transações são previstos, impactando o projeto."
    },
    {
     "t": "p",
     "html": "4 Altas taxas de transação nos requisitos ou os níveis de serviço acordados são altos o bastante para demandarem tarefas de análise de performance no projeto."
    },
    {
     "t": "p",
     "html": "5 Existem demandas de ferramentas de análise de performance no projeto, desenvolvimento e/ou instalação da aplicação."
    },
    {
     "t": "p",
     "html": "Tabela: CGS: Volume de transação."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "h3",
     "html": "Entrada De Dados On-Line"
    },
    {
     "t": "p",
     "html": "Mede o nível de entrada interativa de dados, on-line, demandado pela aplicação."
    },
    {
     "t": "p",
     "html": "Pontos Diretrizes 0 Todas as transações são processadas em lote."
    },
    {
     "t": "p",
     "html": "1 De 1% a 7% das entradas de dados são interativas."
    },
    {
     "t": "p",
     "html": "2 De 8% a 15% das entradas de dados são interativas."
    },
    {
     "t": "p",
     "html": "3 De 16% a 23% das entradas de dados são interativas."
    },
    {
     "t": "p",
     "html": "4 De 24% a 30% das entradas de dados são interativas."
    },
    {
     "t": "p",
     "html": "5 Mais de 30% das entradas de dados são interativas."
    },
    {
     "t": "p",
     "html": "Tabela: CGS: Entrada de dados on-line."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "Considerações:"
    },
    {
     "t": "p",
     "html": "A maioria das aplicações, atualmente, pontuam 5."
    },
    {
     "t": "h3",
     "html": "Eficiência Do Usuário Final"
    },
    {
     "t": "p",
     "html": "Mede o quanto a preocupação com facilidade de uso e demais fatores de usabilidade influenciaram o desenvolvimento da aplicação. O projeto deve incluir os seguintes itens de eficiência: auxílio para navegação (teclas de atalho, menus dinâmicos), menus, ajuda on-line e documentação, movimentação automática de cursor, paginação, impressão remota, interface de mouse, janela pop-up , suporte a idiomas (conta como 4 itens), suporte a mais de 1 idioma (conta como 6 itens)."
    },
    {
     "t": "p",
     "html": "Pontos Diretrizes 0 Nenhum dos itens de eficiência mencionados se aplica."
    },
    {
     "t": "p",
     "html": "1 De 1 a 3 itens de eficiência mencionados se aplicam."
    },
    {
     "t": "p",
     "html": "2 De 4 a 5 itens de eficiência mencionados se aplicam."
    },
    {
     "t": "p",
     "html": "3 6 ou mais dos itens, mas não existem requisitos específicos do usuário associados à eficiência."
    },
    {
     "t": "p",
     "html": "4 6 ou mais dos itens se aplicam, porém foram requisitados pelos usuários que demandam tarefas de projeto, que incluam fatores humanos na aplicação."
    },
    {
     "t": "p",
     "html": "5 6 ou mais dos itens se aplicam, porém foram requisitados pelos usuários que demandam ferramentas e processos especiais, demonstrando o alcance dos objetivos."
    },
    {
     "t": "p",
     "html": "Tabela: CGS: Eficiência do usuário final."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "Considerações:"
    },
    {
     "t": "p",
     "html": "Algumas dessas diretrizes estão defasadas para as propriedades das aplicações atuais."
    },
    {
     "t": "p",
     "html": "Aplicações BATCH ou servidora não possuem interação usuário-sistema e pontuam 0."
    },
    {
     "t": "p",
     "html": "Aplicações interativas pontuam de 3 a 5."
    },
    {
     "t": "h3",
     "html": "Atualização On-Line"
    },
    {
     "t": "p",
     "html": "Descreve o nível de atualização dos ALIs de forma on-line."
    },
    {
     "t": "p",
     "html": "Pontos Diretrizes 0 Não há atualização on-line."
    },
    {
     "t": "p",
     "html": "1 Atualização on-line de 1 a 3 arquivos, com baixo volume e fácil recuperação."
    },
    {
     "t": "p",
     "html": "2 Atualização on-line de 4 ou mais arquivos, com baixo volume e fácil recuperação."
    },
    {
     "t": "p",
     "html": "3 Atualização da maioria dos ALIs são on-line."
    },
    {
     "t": "p",
     "html": "4 Atualização da maioria dos ALIs são on-line. Houve preocupação com a perda de dados, projetada e programada."
    },
    {
     "t": "p",
     "html": "5 Atualização da maioria dos ALIs são on-line. Inclusão de mecanismos automatizados de recuperação de dados, com mínima participação do usuário."
    },
    {
     "t": "p",
     "html": "Tabela: CGS: Atualização on-line."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "Considerações:"
    },
    {
     "t": "p",
     "html": "Algumas das diretrizes estão defasadas para os dias de hoje."
    },
    {
     "t": "p",
     "html": "As aplicações atualmente pontuam, se não for BATCH, pelo menos 3. A maioria das aplicações pontuam 4 ou 5."
    },
    {
     "t": "h3",
     "html": "Complexidade De Processamento"
    },
    {
     "t": "p",
     "html": "Para que a lógica de processamento seja complexa, avalia-se os seguintes itens:"
    },
    {
     "t": "p",
     "html": "Controle sensível e/ou processamento de segurança da aplicação."
    },
    {
     "t": "p",
     "html": "Processamento lógico extensivo, como sistemas bancários."
    },
    {
     "t": "p",
     "html": "Processamento matemático extensivo, como sistemas de cálculos de seguros."
    },
    {
     "t": "p",
     "html": "Muitos processamentos de exceção, que resultam em transações incompletas, que necessitam de novo processamento, por exemplo, transações incompletas em caixas eletrônicos."
    },
    {
     "t": "p",
     "html": "Processamento para manipular múltiplas possibilidades de entrada e saída, por exemplo, multimídia."
    },
    {
     "t": "p",
     "html": "Pontos Diretrizes 0 Não há processamento complexo."
    },
    {
     "t": "p",
     "html": "1 Há 1 dos itens de processamento complexo."
    },
    {
     "t": "p",
     "html": "2 Há pelo menos 2 dos itens de processamento complexo."
    },
    {
     "t": "p",
     "html": "3 Há pelo menos 3 dos itens de processamento complexo."
    },
    {
     "t": "p",
     "html": "4 Há pelo menos 4 dos itens de processamento complexo."
    },
    {
     "t": "p",
     "html": "5 Há todos os itens de processamento complexo."
    },
    {
     "t": "p",
     "html": "Tabela: CGS: Processamento complexo."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "h3",
     "html": "Reusabilidade"
    },
    {
     "t": "p",
     "html": "Avalia-se o quanto de planejamento e desenvolvimento houve para que o código da aplicação possa ser usado em outras aplicações."
    },
    {
     "t": "p",
     "html": "Pontos Diretrizes 0 A aplicação não reutiliza código nem viabiliza que outras aplicações reutilizem os seus."
    },
    {
     "t": "p",
     "html": "1 Há reutilização de código na aplicação."
    },
    {
     "t": "p",
     "html": "2 Menos de 10% do código foi construído para uso em outras aplicações."
    },
    {
     "t": "p",
     "html": "3 10% ou mais do código foi construído para uso em outras aplicações."
    },
    {
     "t": "p",
     "html": "4 Aplicação é customizável pelo usuário ao nível de código e possui fácil reutilização."
    },
    {
     "t": "p",
     "html": "5 A aplicação é customizável pelo usuário por meio de manutenção de parâmetros."
    },
    {
     "t": "p",
     "html": "Tabela: CGS: Reusabilidade."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "Considerações:"
    },
    {
     "t": "p",
     "html": "Critério subjetivo e difícil de avaliar sem documentação da aplicação ou código fonte."
    },
    {
     "t": "h3",
     "html": "Facilidade De Instalação"
    },
    {
     "t": "p",
     "html": "Deve-se responder e avaliar, partindo da premissa: “um plano ou ferramentas de conversão e instalação foram fornecidos e testados durante a fase de teste da aplicação”?"
    },
    {
     "t": "p",
     "html": "Pontos Diretrizes 0 Não houve preocupação com implantação e o usuário não definiu nada nesse sentido."
    },
    {
     "t": "p",
     "html": "1 É necessário um setup para instalação, embora o usuário não tenha definido nada nesse sentido."
    },
    {
     "t": "p",
     "html": "2 Requisitos de instalação e conversão foram definidos pelo usuário, bem como fornecidos e testados os respectivos programas, apesar do impacto da conversão não ser relevante."
    },
    {
     "t": "p",
     "html": "3 Requisitos de instalação e conversão foram definidos pelo usuário, bem como fornecidos e testados os respectivos programas, e o impacto da conversão é relevante."
    },
    {
     "t": "p",
     "html": "Requisitos de instalação e conversão foram definidos pelo usuário, bem como fornecidos e testados os 4 respectivos programas, apesar do impacto da conversão não ser relevante. As ferramentas de conversão e instalação são automáticas."
    },
    {
     "t": "p",
     "html": "Requisitos de instalação e conversão foram definidos pelo usuário, bem como fornecidos e testados os 5 respectivos programas, e o impacto da conversão é relevante. As ferramentas de conversão e instalação são automáticas."
    },
    {
     "t": "p",
     "html": "Tabela: CGS: Facilidade de manutenção."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "Considerações:"
    },
    {
     "t": "p",
     "html": "Atualmente, os procedimentos de conversão e instalação são automáticos e com pouca intervenção humana, pontuando de 3 a 5."
    },
    {
     "t": "h3",
     "html": "Facilidade De Operação"
    },
    {
     "t": "p",
     "html": "Avalia em que grau a aplicação realiza procedimentos automáticos de backup, recuperação de falhas e inicialização."
    },
    {
     "t": "p",
     "html": "Pontos Diretrizes 0 Usuário não estabeleceu nenhum procedimento, a não ser os normais de segurança."
    },
    {
     "t": "p",
     "html": "Cada item abaixo vale 1 ponto. Um, alguns ou todos os itens são válidos."
    },
    {
     "t": "p",
     "html": "Procedimentos de inicialização, salvamento e recuperação foram fornecidos, mas é necessária a intervenção do operador."
    },
    {
     "t": "p",
     "html": "Procedimentos de inicialização, salvamento e recuperação foram fornecidos, não é necessária a 1 a 4 intervenção do operador – conte como 2 itens."
    },
    {
     "t": "p",
     "html": "A aplicação minimiza a necessidade de montagem de mídias de backup."
    },
    {
     "t": "p",
     "html": "A aplicação minimiza a necessidade de manipulação de papel."
    },
    {
     "t": "p",
     "html": "5 Não é necessária nenhuma intervenção do operador, a não ser inicialização e término da aplicação, que tem recuperação automática de erros."
    },
    {
     "t": "p",
     "html": "Tabela: CGS: Facilidade de operação."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "Considerações:"
    },
    {
     "t": "p",
     "html": "Para aplicações nas quais não haja operador e apenas usuário, pontua 5."
    },
    {
     "t": "h3",
     "html": "Múltiplos Locais"
    },
    {
     "t": "p",
     "html": "Descreve em que nível a aplicação foi construída para operar em diferentes plataformas de hardware ou software."
    },
    {
     "t": "p",
     "html": "Pontos Diretrizes 0 Os requisitos não definiram a necessidade de mais de um usuário e local de instalação."
    },
    {
     "t": "p",
     "html": "1 Foi apurada a necessidade de múltiplos locais e a aplicação programada para os mesmos locais."
    },
    {
     "t": "p",
     "html": "2 Foi apurada a necessidade de múltiplos locais e a aplicação programada para locais similares."
    },
    {
     "t": "p",
     "html": "3 Há necessidade de a aplicação rodar em múltiplos locais (hardware e software)."
    },
    {
     "t": "p",
     "html": "4 Considere o descrito acima, referente aos pontos 1 e 2. Além deles, a aplicação forneceu planos de suporte e documentação para aplicação em múltiplos locais."
    },
    {
     "t": "p",
     "html": "5 Considere o descrito acima referente aos pontos do item 3. Além deles, a aplicação forneceu planos de suporte e documentação para aplicação em múltiplos locais."
    },
    {
     "t": "p",
     "html": "Tabela: CGS: Múltiplos locais."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "Considerações:"
    },
    {
     "t": "p",
     "html": "Ambientes de software similares: diferentes versões softwares da família Windows."
    },
    {
     "t": "p",
     "html": "Ambiente de hardware similares: computadores com diferentes processadores da família Intel."
    },
    {
     "t": "h3",
     "html": "Facilidade De Mudanças"
    },
    {
     "t": "p",
     "html": "Descreve o nível de facilidade com que mudanças em seu código ou em suas estruturas de dados podem ser realizadas."
    },
    {
     "t": "p",
     "html": "Avaliar:"
    },
    {
     "t": "h3",
     "html": "Consulta Flexível"
    },
    {
     "t": "p",
     "html": "O usuário pode montar consultas, escolhendo os dados disponíveis."
    },
    {
     "t": "h3",
     "html": "Dados De Controle"
    },
    {
     "t": "p",
     "html": "Manutenção de parâmetros do sistema, on-line, ajustando dados contidos em tabelas."
    },
    {
     "t": "p",
     "html": "Pontos Diretrizes 0 Aplicação não possui nenhum dos aspectos acima."
    },
    {
     "t": "p",
     "html": "1 Aplicação contempla qualquer um dos aspectos acima."
    },
    {
     "t": "p",
     "html": "2 Aplicação contempla 2 dos aspectos acima."
    },
    {
     "t": "p",
     "html": "3 Aplicação contempla 3 dos aspectos acima."
    },
    {
     "t": "p",
     "html": "4 Aplicação contempla 4 dos aspectos acima."
    },
    {
     "t": "p",
     "html": "5 Aplicação contempla todos os 5 aspectos acima."
    },
    {
     "t": "p",
     "html": "Tabela: CGS: Facilidade de mudanças."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "Considere se a aplicação possuir os seguintes aspectos:"
    },
    {
     "t": "p",
     "html": "Consulta flexível, com manipulação de pedidos simples (lógica aplicada a único arquivo) — compute 1 item."
    },
    {
     "t": "p",
     "html": "Consulta flexível, com manipulação de pedidos médio complexos (lógica aplicada a mais de um arquivo) — compute 2 itens."
    },
    {
     "t": "p",
     "html": "Consulta flexível, com manipulação de pedidos complexos (lógica aplicada e combinada a mais de um arquivo) — compute 3 itens."
    },
    {
     "t": "p",
     "html": "Dados de controle por processos interativos, mas o efeito das alterações acontece somente no dia seguinte — compute 1 item."
    },
    {
     "t": "p",
     "html": "Dados de controle, por processos interativos, e o efeito das alterações é imediato — compute 2 itens."
    }
   ]
  },
  {
   "id": "fator-de-ajuste-de-pontos-de-funcao",
   "modulo": "Módulo 2",
   "titulo": "Fator De Ajuste De Pontos De Função",
   "blocos": [
    {
     "t": "p",
     "html": "Assista ao vídeo sobre o significado do fator de ajuste, o porquê de não ser mais adotado pelo IFPUG e sua forma de cálculo."
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-02/fig-p13_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-2",
   "modulo": "Módulo 2",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Considere a seguinte pontuação das cgs (características gerais do sistema) que foram aderentes a um sistema de controle de ponto de funcionários, perfazendo um tdi (soma de todos os níveis de influência das cgs) de 45 pontos. cgs pontos comunicação de dados 5 processamento distribuído 4 performance 4 configuração do equipamento 2 volume de transações 5 entrada de dados on-line 4 eficiência de usuário final 3 atualização on-line 3 complexidade do processamento 5 reusabilidade 5 facilidade de operação 5 total pontos 45 tabela: níveis de influência das cgs. elaborada por: marcelo vasques de oliveira  atenção! para visualização completa da tabela utilize a rolagem horizontal qual o valor do fator de ajuste (vfa)?",
     "alternativas": [
      {
       "letra": "A",
       "html": "2,1"
      },
      {
       "letra": "B",
       "html": "0,1"
      },
      {
       "letra": "C",
       "html": "1,1"
      },
      {
       "letra": "D",
       "html": "-0,20"
      },
      {
       "letra": "E",
       "html": "45,65"
      }
     ],
     "correta": "C",
     "explicacao": "VFA = (TDI x 0,01) + 0,65 TDI = 45 VFA = (45 * 0,01) + 0,65 = 1,1"
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Avalie as assertivas a seguir, no que se refere ao cálculo do valor do fator de ajuste (vfa). lembrando que o tdi é soma de todos os níveis de influência das cgs (características gerais do sistema). sabe-se ainda que: pfa = vfa * pfna, onde pfa = pontos de função ajustado e pfna = pontos de função não ajustado. se tdi = 35 fator de ajuste = 1 e não influenciará na contagem de pfs ajustados (pfa) se tdi &gt; 35, o fator de ajuste &gt; 1 e a contagem dos pfs ajustados (pfa) será superior a contagem dos pfs não ajustados (pfna) se tdi &lt; 35 o fator de ajuste &lt; 1 e a contagem dos pfs ajustados (pfa) será superior a contagem dos pfs não ajustados (pfna) estão corretas apenas:",
     "alternativas": [
      {
       "letra": "A",
       "html": "I e II"
      },
      {
       "letra": "B",
       "html": "I, II e III"
      },
      {
       "letra": "C",
       "html": "I"
      },
      {
       "letra": "D",
       "html": "II"
      },
      {
       "letra": "E",
       "html": "I e III"
      }
     ],
     "correta": "A",
     "explicacao": "Vamos analisar cada assertiva a luz da fórmula de cálculo do VFA (valor do fator e ajuste), que é VFA = (TDI x 0,01) + 0,65 TDI, sendo 35, o VFA será (35 * 0,01) + 0,65 = 1 e não influenciará na contagem de pontos de função, pois PFA = VFA * PFNA, ou seja, PFA = 1 * PFNA VERDADEIRO II. TDI &gt; 35, o VFA será maior que 1 e PFA &gt; PFNA VERDADEIRO TDI &lt; 35, o VFA será menor que 1 e PFA &lt; PFNA FALSO"
    }
   ]
  },
  {
   "id": "funcao-de-ajuste",
   "modulo": "Módulo 3",
   "titulo": "Função De Ajuste",
   "blocos": [
    {
     "t": "p",
     "html": "Aprendemos a calcular os pontos de função não ajustados e o valor do fator de ajuste (VFA). Resta-nos aprender a calcular o tamanho funcional final da aplicação, conforme o tipo de contagem: projeto de desenvolvimento, projeto de melhoria e aplicação."
    },
    {
     "t": "h3",
     "html": "Dica"
    },
    {
     "t": "p",
     "html": "As fórmulas aqui descritas usam as mesmas variáveis do procedimento do IFPUG."
    },
    {
     "t": "p",
     "html": "Para ilustrar as fórmulas em cada tipo de contagem, vamos usar um exemplo: sistema de contas a pagar, com as seguintes funcionalidades do sistema e de conversão. O sistema hoje é usado manualmente em planilhas, o AIE banco e os ALI fornecedores, Caixa e pagamentos existem em planilhas Excel e serão convertidos para os arquivos do sistema, conforme as tabelas a seguir."
    },
    {
     "t": "p",
     "html": "A primeira tabela apresenta as funcionalidades do sistema."
    },
    {
     "t": "p",
     "html": "Função<br>Tipo<br>TD<br>AR ou TR<br>Complexidade<br>Contagem"
    },
    {
     "t": "p",
     "html": "Bancos<br>AIE<br>5<br>1<br>Baixa<br>5"
    },
    {
     "t": "p",
     "html": "Pagamentos<br>ALI<br>11<br>1<br>Baixa<br>7"
    },
    {
     "t": "p",
     "html": "Pagamentos fixos<br>ALI<br>4<br>1<br>Baixa<br>7"
    },
    {
     "t": "p",
     "html": "Fornecedores<br>ALI<br>15<br>1<br>Baixa<br>7"
    },
    {
     "t": "p",
     "html": "Caixa empresa<br>ALI<br>6<br>1<br>Baixa<br>7"
    },
    {
     "t": "p",
     "html": "Login<br>SE<br>4<br>1<br>Baixa<br>4"
    },
    {
     "t": "p",
     "html": "Incluir fornecedor<br>EE<br>17<br>1<br>Baixa<br>3"
    },
    {
     "t": "p",
     "html": "Excluir fornecedor<br>EE<br>3<br>1<br>Baixa<br>3"
    },
    {
     "t": "p",
     "html": "Alterar fornecedor<br>EE<br>17<br>1<br>Média<br>4"
    },
    {
     "t": "p",
     "html": "Consulta fornecedor<br>CE<br>17<br>1<br>Baixa<br>3"
    },
    {
     "t": "p",
     "html": "Incluir pagamentos fixos<br>EE<br>4<br>1<br>Baixa<br>3"
    },
    {
     "t": "p",
     "html": "Alterar pagamentos fixos<br>EE<br>7<br>1<br>Baixa<br>3"
    },
    {
     "t": "p",
     "html": "Excluir pagamentos fixos<br>EE<br>4<br>1<br>Baixa<br>3"
    },
    {
     "t": "p",
     "html": "Incluir pagamentos<br>EE<br>15<br>4<br>Alta<br>6"
    },
    {
     "t": "p",
     "html": "Alterar pagamentos<br>EE<br>15<br>4<br>Alta<br>6"
    },
    {
     "t": "p",
     "html": "Excluir pagamentos<br>EE<br>3<br>2<br>Baixa<br>3"
    },
    {
     "t": "p",
     "html": "Consultar pagamentos<br>CE<br>9<br>2<br>Média<br>4"
    },
    {
     "t": "p",
     "html": "Relatório pagamentos<br>SE<br>15<br>2<br>Média<br>5"
    },
    {
     "t": "p",
     "html": "Pontos de função 83 Tabela: Funcionalidades do sistema de contas a pagar Elaborada por: Marcelo Vasques de Oliveira."
    },
    {
     "t": "p",
     "html": "As funcionalidades de conversão são exibidas na próxima tabela."
    },
    {
     "t": "p",
     "html": "Função<br>Tipo<br>TD<br>AR ou TR<br>Complexidade<br>Contagem"
    },
    {
     "t": "p",
     "html": "Conversão bancos<br>EE<br>5<br>1<br>Baixa<br>3"
    },
    {
     "t": "p",
     "html": "Conversão pagamentos fixos<br>EE<br>4<br>1<br>Baixa<br>3"
    },
    {
     "t": "p",
     "html": "Conversão pagamentos<br>EE<br>11<br>1<br>Baixa<br>3"
    },
    {
     "t": "p",
     "html": "Conversão fornecedores<br>EE<br>15<br>1<br>Baixa<br>3"
    },
    {
     "t": "p",
     "html": "Conversão Caixa empresa<br>EE<br>6<br>1<br>Baixa<br>3"
    },
    {
     "t": "p",
     "html": "Pontos de função 15 Tabela: Funcionalidades de conversão do sistema de contas a pagar Elaborada por: Marcelo Vasques de Oliveira."
    },
    {
     "t": "p",
     "html": "Para efeito de cálculos de pontos de função, precisamos do nome das funcionalidades (obtida dos requisitos funcionais), a fim de entendê-las e chegarmos à sua complexidade. A tabela a seguir tem o mesmo efeito que a tabela anterior."
    },
    {
     "t": "p",
     "html": "Tipo de função<br>Complexidade<br>Ocorrências<br>Peso<br>Contagem PF"
    },
    {
     "t": "p",
     "html": "Entrada externa (EE) = 18 Baixa 6 x3 = 4 Média 1 x4 = 12 Alta 2 x6 Total (EE) = 34 Saída externa (SE) = 4 Baixa 1 x4 = 5 Média 1 x5 = 0 Alta 0 x7 Total (SE) = 9 Consulta externa (CE) = 3 Baixa 1 x3 = 4 Média 1 x4 = 0 Alta 0 x6 Total (SE) = 7 Arquivo lógico interno (ALI) = 28 Baixa 4 x7 = 0 Média 0 x10 = 0 Alta 0 x15 Total (ALI) = 28 = 5 Baixa 1 x5 = 0 Arquivo de interface externa (AIE) Média 0 x7 = 0 Alta 0 x10 = 5 Total Pontos de Função 83 Funções de conversão = 15 Baixa 5 x3 Entrada externa (EE) = 0 Média 0 x4 = 0 Alta 0 x6 Total (EE) = 15 Tabela: Funcionalidades por complexidade do sistema de contas a pagar."
    },
    {
     "t": "p",
     "html": "Elaborada por: Marcelo Vasques de Oliveira."
    }
   ]
  },
  {
   "id": "projeto-de-desenvolvimento",
   "modulo": "Módulo 3",
   "titulo": "Projeto De Desenvolvimento",
   "blocos": [
    {
     "t": "p",
     "html": "O projeto de desenvolvimento de um novo produto de software considera:"
    },
    {
     "t": "p",
     "html": "As funções requisitadas pelos usuários."
    },
    {
     "t": "p",
     "html": "As funções disponíveis na instalação do sistema: a conversão de dados ou outras serão descartadas após a implantação."
    },
    {
     "t": "p",
     "html": "A fórmula de cálculo é:"
    },
    {
     "t": "h3",
     "html": "Dfp = (Add + Cfp)"
    },
    {
     "t": "p",
     "html": "Em que:"
    },
    {
     "t": "h3",
     "html": "Dfp"
    },
    {
     "t": "p",
     "html": "Tamanho funcional do projeto de desenvolvimento."
    },
    {
     "t": "h3",
     "html": "Add"
    },
    {
     "t": "p",
     "html": "Tamanho das funções entregues (pontos de função não ajustados)."
    },
    {
     "t": "h3",
     "html": "Cfp"
    },
    {
     "t": "p",
     "html": "Tamanho das funções de conversão."
    },
    {
     "t": "h3",
     "html": "Procedimento Para Contagem"
    },
    {
     "t": "p",
     "html": "Liste as funcionalidades solicitadas pelo usuário (ADD) e calcule seu tamanho em PF, com base em sua complexidade e nas tabelas de funções de dados e transações."
    },
    {
     "t": "p",
     "html": "Liste as funcionalidades necessárias à conversão de dados. Em geral, serão funções de dados, porém sobre ALIs ou AIEs já computados na aplicação. Deve-se computar apenas as funcionalidades de conversão, como se fossem transações."
    },
    {
     "t": "p",
     "html": "Aplicando a fórmula no exemplo do sistema de contas a pagar, teremos:"
    },
    {
     "t": "h3",
     "html": "DFP = (87 + 15) = 102 pontos de função"
    },
    {
     "t": "p",
     "html": "Em que:"
    },
    {
     "t": "p",
     "html": "ADD = Tamanho das funções entregues = 83."
    },
    {
     "t": "p",
     "html": "CFP = Tamanho das funções de conversão = 15."
    },
    {
     "t": "p",
     "html": "Ou seja, o sistema de contas a pagar tem 98 PFs não ajustados."
    },
    {
     "t": "p",
     "html": "Supomos as seguintes pontuações, conforme tabela a seguir, após análise das CGS que afetam o sistema de conta a pagar."
    },
    {
     "t": "p",
     "html": "CGS Pontos Comunicação de dados 1 Processamento distribuído 3 Performance 1 Configuração do equipamento 2 Volume de transações 1 Entrada de dados on-line 5 Eficiência de usuário final 4 Atualização on-line 4 Complexidade do processamento 2 Reusabilidade 4 Facilidade de instalação 4 Facilidade de operação 3 Múltiplos locais 4 Facilidade de mudanças 5 Total pontos 43 Tabela: Funcionalidades de conversão do sistema de contas a pagar."
    },
    {
     "t": "p",
     "html": "Elaborada por: Marcelo Vasques de Oliveira."
    },
    {
     "t": "p",
     "html": "Aplicando a fórmula do valor do fator de ajuste (VFA), teremos:"
    },
    {
     "t": "h3",
     "html": "V Fa = 0, 65 + (0, 01 * 43) = 0, 65 + 0, 43 = 1, 08"
    },
    {
     "t": "p",
     "html": "Calculando os pontos de função ajustados (PFA), teremos:"
    },
    {
     "t": "h3",
     "html": "Pfa = Dfp * V Fa"
    },
    {
     "t": "p",
     "html": "Em que:"
    },
    {
     "t": "p",
     "html": "PFA = PFs ajustados do sistema."
    },
    {
     "t": "p",
     "html": "DFP = Tamanho das funções entregues = 98 (PFs não ajustados)."
    },
    {
     "t": "p",
     "html": "VFA = Valor do fator de ajuste = 1,08."
    },
    {
     "t": "p",
     "html": "PFA = 98 * 1,08 = 105,84."
    },
    {
     "t": "p",
     "html": "O sistema de contas a pagar possui 105,84 ou 106 pontos de função ajustados."
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-02/fig-p48_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true
    },
    {
     "t": "p",
     "html": "Foto: Shutterstock.com"
    }
   ]
  },
  {
   "id": "projeto-de-melhoria",
   "modulo": "Módulo 3",
   "titulo": "Projeto De Melhoria",
   "blocos": [
    {
     "t": "p",
     "html": "É aplicado para demandas de melhorias funcionais em sistema existente. O método do IFPUG não usa medição para projetos que visem exclusivamente mudanças nos requisitos não funcionais."
    },
    {
     "t": "p",
     "html": "Considera:"
    },
    {
     "t": "h3",
     "html": "Funcionalidades Requisitadas Pelos Usuários"
    },
    {
     "t": "p",
     "html": "Funções a serem adicionadas, eliminadas e alteradas."
    },
    {
     "t": "h3",
     "html": "Funções Para Conversão De Dados"
    },
    {
     "t": "p",
     "html": "Funções que serão descartadas após a implantação e, em geral, são necessárias para ajustes de ALIs e AIEs que tiveram suas estruturas modificadas na nova versão."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Não é mandatória a existência da contagem do projeto original, pois serão medidas apenas as funcionalidades afetadas na nova versão do sistema. Contudo, na existência da contagem da aplicação original, a medição é facilitada, pois bastará alterar a complexidade, se for o caso, das funções alteradas."
    },
    {
     "t": "p",
     "html": "A fórmula de cálculo é: EFP = (ADD + CHGA + CFP + DEL) Em que:"
    },
    {
     "t": "p",
     "html": "EFP = Tamanho do projeto de melhoria."
    },
    {
     "t": "p",
     "html": "ADD = Tamanho das funções incluídas no projeto de melhoria."
    },
    {
     "t": "p",
     "html": "CHGA = Tamanho das funções modificadas."
    },
    {
     "t": "p",
     "html": "CFP = Tamanho das funções de conversão."
    },
    {
     "t": "p",
     "html": "DEL = Tamanho das funções excluídas."
    },
    {
     "t": "h3",
     "html": "Critérios Para Identificar Mudanças Nas Funções De"
    },
    {
     "t": "h3",
     "html": "Dados"
    },
    {
     "t": "p",
     "html": "Para considerarmos que foi feita alteração em uma função de dados, é preciso que haja uma mudança estrutural, com acréscimo, alteração ou exclusão de tipos de dados (campos) ou nos tipos de registro, de forma que alterem a complexidade da função e consequentemente a sua pontuação."
    },
    {
     "t": "p",
     "html": "Toda a funcionalidade deve ser contabilizada e não apenas os campos afetados na mudança."
    },
    {
     "t": "h3",
     "html": "Critérios Para Identificar Mudanças Nas Transações"
    },
    {
     "t": "p",
     "html": "Uma função de transação é considerada alterada quando um de seus elementos, descritos a seguir, são modificados:"
    },
    {
     "t": "h3",
     "html": "Tipos De Dados Ou Arquivos Referenciados"
    },
    {
     "t": "p",
     "html": "Se forem adicionados, eliminados ou alterados, de forma que altere a complexidade."
    },
    {
     "t": "h3",
     "html": "Lógica De Processamento"
    },
    {
     "t": "p",
     "html": "Caso uma consulta externa (CE) passe a ter lógica de processamento, ela deixará de ser uma CE e passará a ser uma saída externa (SE), tendo sua complexidade alterada."
    },
    {
     "t": "p",
     "html": "Da mesma forma que nas funções de dados, havendo alteração nas funções de transação, deve-se contar toda a funcionalidade no projeto de melhoria, e não apenas campos ou arquivos referenciados alterados."
    },
    {
     "t": "h3",
     "html": "Exemplo, Alterando O Sistema De Contas A Pagar"
    },
    {
     "t": "p",
     "html": "Consideremos o exemplo da aplicação de contas a pagar, anteriormente definida. Ela sofrerá melhorias, a saber:"
    },
    {
     "t": "h3",
     "html": "Adição De Funcionalidades"
    },
    {
     "t": "p",
     "html": "AIE adicionado: Senha agora os usuários poderão ter mais de 1 senha para poder associar a diferentes perfis. linha 1 da tabela a seguir."
    },
    {
     "t": "p",
     "html": "SE adicionada: Relatório de contas em atraso linha 2 da tabela a seguir."
    },
    {
     "t": "h3",
     "html": "Alteração De Funcionalidades"
    },
    {
     "t": "p",
     "html": "Alteração da função LOGIN, que passa a referenciar mais 1 arquivo lógico (Senha) linha 3 da tabela a seguir."
    },
    {
     "t": "h3",
     "html": "Exclusão De Funcionalidades"
    },
    {
     "t": "p",
     "html": "Exclusão da funcionalidade consultar pagamentos. linha 4 da tabela a seguir."
    },
    {
     "t": "p",
     "html": "Não haverá a necessidade de conversão de dados para o projeto de melhoria."
    },
    {
     "t": "p",
     "html": "A contagem vai considerar apenas o escopo pertinente ao projeto de melhorias que engloba as inclusões, alterações e exclusões de funcionalidades, conforme tabela."
    },
    {
     "t": "p",
     "html": "Depois do projeto de melhoria Antes do projeto de melhoria Função Tipo"
    },
    {
     "t": "p",
     "html": "TD<br>AR/TR<br>Complexidade<br>PF<br>TD<br>AR/TR<br>Complexidade<br>PF"
    },
    {
     "t": "p",
     "html": "Senha<br>AIE<br>3<br>1<br>Baixa<br>5"
    },
    {
     "t": "p",
     "html": "Relatório contas em"
    },
    {
     "t": "p",
     "html": "SE<br>8<br>1<br>Baixa<br>4"
    },
    {
     "t": "p",
     "html": "atraso"
    },
    {
     "t": "p",
     "html": "Login<br>SE<br>4<br>2<br>Baixa<br>4<br>4<br>1<br>Baixa<br>4"
    },
    {
     "t": "p",
     "html": "Consultar"
    },
    {
     "t": "p",
     "html": "CE<br>9<br>2<br>Média<br>4"
    },
    {
     "t": "p",
     "html": "Pagamentos Tabela: Funcionalidades do projeto de melhorias do sistema de contas a pagar."
    },
    {
     "t": "p",
     "html": "Elaborada por: Marcelo Vasques de Oliveira."
    },
    {
     "t": "p",
     "html": "Aplicando a fórmula de cálculo: EFP = (ADD + CHGA + CFP + DEL), teremos:"
    },
    {
     "t": "p",
     "html": "ADD = 5 + 4 = 9 (funções adicionadas – depois do projeto de melhorias) CHGA = 4 (depois do projeto de melhorias) CFP = 0 (não houve arquivo de conversão) DEL = 4 (antes do projeto de melhorias) Onde:"
    },
    {
     "t": "h3",
     "html": "Efp = 9 + 4 + 0 + 4 = 17 Pf"
    },
    {
     "t": "p",
     "html": "Ou seja, o projeto de melhorias do exemplo tem tamanho funcional de 17 PFs não ajustados."
    },
    {
     "t": "p",
     "html": "Aplicando o mesmo fator de ajuste (VFA) do exemplo de projeto de desenvolvimento, no valor de 1,08 (base na tabela 25), teremos:"
    },
    {
     "t": "h3",
     "html": "Pfa = Efp * V Af"
    },
    {
     "t": "p",
     "html": "Em que:"
    },
    {
     "t": "p",
     "html": "PFA = PFs ajustados do sistema EFP = Tamanho do projeto de melhorias = 18 (PFs não ajustados) VFA = Valor do fator de ajuste = 1,08 PFA = 18 * 1,08 = 19,44 PFs ajustados Ou seja, o projeto de melhorias do exemplo tem tamanho funcional de 19,44 PFs ajustados."
    }
   ]
  },
  {
   "id": "projeto-de-aplicacao",
   "modulo": "Módulo 3",
   "titulo": "Projeto De Aplicação",
   "blocos": [
    {
     "t": "p",
     "html": "Existem duas maneiras de realizar o cálculo do número de pontos de função da aplicação: Contagem inicial da aplicação e contagem após projeto de melhoria (se for o caso). Veremos cada uma delas a seguir."
    },
    {
     "t": "h3",
     "html": "Contagem Inicial Da Aplicação"
    },
    {
     "t": "p",
     "html": "A fórmula AFP = ADD considera todas as funcionalidades solicitadas e implementadas na aplicação entregue, que pode ser: um pacote de software adquirido de terceiros, uma aplicação recentemente construída e instalada, ou ainda um software já instalado e que sofreu atualizações de manutenção recentemente."
    },
    {
     "t": "h3",
     "html": "Dica"
    },
    {
     "t": "p",
     "html": "Atente que, diferentemente da contagem em projetos de desenvolvimento e melhoria, aqui não se considera as funcionalidades de conversão de dados."
    },
    {
     "t": "p",
     "html": "Entenda a fórmula de cálculo AFP = ADD:"
    },
    {
     "t": "p",
     "html": "AFP = Tamanho funcional da aplicação."
    },
    {
     "t": "p",
     "html": "ADD = Tamanho das funções entregues (PFs não ajustados)."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Atente que essa fórmula é quase igual à aplicada em projetos de desenvolvimento, exceto pelo fato de não computar funções de conversão de dados."
    },
    {
     "t": "h3",
     "html": "Contagem Após Projeto De Melhoria Da Aplicação"
    },
    {
     "t": "p",
     "html": "Assim que o projeto de melhoria da aplicação é finalizado, é feita nova contagem de PF, sem considerar as funções de conversão de dados (mesmo que existam). Contudo, é possível que não haja alteração no tamanho funcional da aplicação; basta que não haja inclusões ou exclusões de funcionalidades anteriormente computadas na contagem e/ou as alterações de funcionalidades implementadas não afetem o seu tamanho funcional."
    },
    {
     "t": "p",
     "html": "Quais as possíveis alterações na aplicação?"
    },
    {
     "t": "p",
     "html": "Veja a seguir:"
    },
    {
     "t": "h3",
     "html": "Inclusão De Nova Funcionalidade"
    },
    {
     "t": "p",
     "html": "Aumenta o tamanho funcional."
    },
    {
     "t": "h3",
     "html": "Exclusão De Funcionalidade"
    },
    {
     "t": "p",
     "html": "Diminui o tamanho funcional."
    },
    {
     "t": "h3",
     "html": "Alteração Em Funcionalidade"
    },
    {
     "t": "p",
     "html": "Mantém, diminui ou aumenta o tamanho funcional."
    },
    {
     "t": "p",
     "html": "A fórmula de cálculo é:"
    },
    {
     "t": "h3",
     "html": "Afpa = (Afpb + Add + Chga) – (Chgb + Del)"
    },
    {
     "t": "p",
     "html": "Em que:"
    },
    {
     "t": "p",
     "html": "AFPA = Tamanho funcional da aplicação após melhoria."
    },
    {
     "t": "p",
     "html": "AFPB = Tamanho funcional da aplicação antes da melhoria."
    },
    {
     "t": "p",
     "html": "ADD = Tamanho funcional das funções incluídas no projeto de melhoria."
    },
    {
     "t": "p",
     "html": "CHGA = Tamanho funcional das funções alteradas no projeto de melhoria depois de seu fim."
    },
    {
     "t": "p",
     "html": "CHGB = Tamanho funcional das funções alteradas no projeto de melhoria antes de seu fim."
    },
    {
     "t": "p",
     "html": "DEL = Tamanho funcional das funções eliminadas pelo projeto de melhoria."
    },
    {
     "t": "p",
     "html": "Aplicando aos dados do projeto de desenvolvimento do sistema de contas a pagar (tabela: Funcionalidades do sistema de contas a pagar) e do projeto de melhoria do sistema de contas a pagar (tabela: Funcionalidades de conversão do sistema de contas a pagar), temos:"
    },
    {
     "t": "h3",
     "html": "Afpa = (Afpb + Add + Chga) – (Chgb + Del)"
    },
    {
     "t": "p",
     "html": "Em que:"
    },
    {
     "t": "p",
     "html": "AFPB = 83 (Funcionalidades do sistema) ADD = 9 (Funcionalidades de conversão do sistema) CHGA = 4 (Funcionalidades de conversão do sistema) CHGB = 4 (Funcionalidades de conversão do sistema) DEL = 4 (Funcionalidades de conversão do sistema) Assim, temos a fórmula:"
    },
    {
     "t": "h3",
     "html": "Afpa = (83 + 9 + 4) – (4 – 4) = 96 – 0 = 95"
    },
    {
     "t": "p",
     "html": "O projeto de melhoria da aplicação tem 95 PFs não ajustados."
    },
    {
     "t": "p",
     "html": "Aplicando um VFA (fator de ajuste) de 1,08, teremos:"
    },
    {
     "t": "h3",
     "html": "PFs ajustados = 95 × 1, 08 = 102, 60 ou 103 PFs ajustados."
    }
   ]
  },
  {
   "id": "calculo-de-pontos-de-funcao-ajustados",
   "modulo": "Módulo 3",
   "titulo": "Cálculo De Pontos De Função Ajustados",
   "blocos": [
    {
     "t": "p",
     "html": "Assista ao vídeo sobre as regras e fórmulas dos pontos de função não ajustados conforme o propósito da contagem e a aplicação do fator de ajuste."
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-02/fig-p13_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-3",
   "modulo": "Módulo 3",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Considere a seguinte quantidade de ocorrências das funcionalidades do projeto de desenvolvimento de um sistema de ponto de funcionários de uma fábrica de motores. esse projeto não demanda conversão de dados. função ocorrências 1 entrada externa (ee) 1 2 0 saída externa (se) 0 1 3 consulta externa (ce) 0 1 2 arquivo lógico interno (ali) 0 0 1 arquivo de interface externa (aie) 1 0 tabela: ocorrências das funcionalidades. elaborada por: marcelo vasques de oliveira  atenção! para visualização completa da tabela utilize a rolagem horizontal qual a contagem de pf correta?",
     "alternativas": [
      {
       "letra": "A",
       "html": "68"
      },
      {
       "letra": "B",
       "html": "88"
      },
      {
       "letra": "C",
       "html": "67"
      },
      {
       "letra": "D",
       "html": "78"
      },
      {
       "letra": "E",
       "html": "66"
      }
     ],
     "correta": "C",
     "explicacao": "Tipo de função Ocorrências Pontos de função 1x3 3 Entrada externa (EE) 1x4 4 2x6 12 0x4 0 Saída externa (SE) 0x5 0 1x7 7 3x3 9 Consulta externa (CE) 0x4 0 1x6 6 2x7 14 Arquivo lógico interno (ALI) 0x10 0 0x15 0 1x5 5 Arquivo de interface externa (AIE) 1x7 7 0x10 0 TOTAL 67 DFP = (ADD + CFP) DFP = 67 + 0 = 67, ou seja, o sistema tem 67 PF"
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Avalie as assertivas a seguir, sobre os cálculos de pf das funcionalidades entregues e das funcionalidades de conversão de dados do sistema: em projeto de melhoria de software, não computamos funcionalidades de conversão de dados. em projeto de aplicação, a ser adquirida de terceiros, consideramos apenas funcionalidades entregues. em um projeto de desenvolvimento, são consideradas as funcionalidades entregues e ainda as de conversão de dados. estão corretos apenas:",
     "alternativas": [
      {
       "letra": "A",
       "html": "II e III"
      },
      {
       "letra": "B",
       "html": "I, II e III"
      },
      {
       "letra": "C",
       "html": "I"
      },
      {
       "letra": "D",
       "html": "II"
      },
      {
       "letra": "E",
       "html": "I e II"
      }
     ],
     "correta": "A",
     "explicacao": "Vamos avaliar, cada uma das assertivas. Falsa, computamos sim, pois as melhorias podem demandar conversões de dados. Verdadeira, não consideramos conversões de dados. Verdadeira, consideramos as funcionalidades entregues no software e computamos as funcionalidades de conversão de dados."
    }
   ]
  },
  {
   "id": "medindo-funcoes-de-dados",
   "modulo": "Módulo 4",
   "titulo": "Medindo Funções De Dados",
   "blocos": [
    {
     "t": "h3",
     "html": "Ali (Arquivo Lógico Interno)"
    },
    {
     "t": "p",
     "html": "Um ALI é um grupo de dados ou informações de controle logicamente relacionados, que o usuário identifica e é mantido pela aplicação que está sendo contada. O ALI está dentro da fronteira da aplicação."
    },
    {
     "t": "p",
     "html": "A finalidade de um ALI é alimentar, por uma ou mais transações, os dados a serem mantidos (inclusão, alterações, exclusão) pela aplicação."
    },
    {
     "t": "p",
     "html": "São ALIs: repositório de dados e arquivos de parâmetros (informações de controle) mantidos pela aplicação."
    },
    {
     "t": "h3",
     "html": "Aie (Arquivo De Interface Interna)"
    },
    {
     "t": "p",
     "html": "Um AIE é um grupo de dados ou informações de controle logicamente relacionados, que o usuário identifica e é referenciado (consultados os dados) pela aplicação em contagem. Está fora da fronteira da aplicação."
    },
    {
     "t": "p",
     "html": "O AIE sempre será o ALI de uma ou mais aplicações, mas referenciados pela aplicação em contagem."
    },
    {
     "t": "p",
     "html": "Não são considerados arquivos lógicos e, portanto, não são ALI nem AIE:"
    },
    {
     "t": "p",
     "html": "Dados estáticos."
    },
    {
     "t": "p",
     "html": "Dados temporários."
    },
    {
     "t": "p",
     "html": "Arquivos usados em função de determinada tecnologia ou decisão de projeto."
    },
    {
     "t": "p",
     "html": "A pontuação de ALI e AIE varia em função de sua complexidade, determinada pelos tipos de dado (TD) e dos tipos de registro (TE). Reveja a tabela:"
    },
    {
     "t": "p",
     "html": "Tipo de dados (campos ou TD)"
    },
    {
     "t": "p",
     "html": "Tipo de registro<br>1 a 19<br>20 a 50<br>51 ou mais"
    },
    {
     "t": "p",
     "html": "1<br>Baixa<br>Baixa<br>Média"
    },
    {
     "t": "p",
     "html": "2 a 5<br>Baixa<br>Média<br>Alta"
    },
    {
     "t": "p",
     "html": "6 ou mais<br>Média<br>Alta<br>Alta"
    },
    {
     "t": "p",
     "html": "Tabela: Tabela: Complexidade das funções de dados: Arquivo lógico interno (ALI) e Arquivo de interface externa (AIE)."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "h3",
     "html": "Tipo De Dado (Td)"
    },
    {
     "t": "p",
     "html": "Um tipo de dado (TD) é um campo único, reconhecido pelo usuário e não repetido, mantido ou recuperado por um ALI ou AIE. Pode ser considerado como um campo do repositório, mas a relação não é tão precisa assim."
    },
    {
     "t": "p",
     "html": "Como identificar um TD? Veja algumas dicas: a. Uma data, mesmo que armazenada com 3 campos (dia, mês e ano), é contabilizada como 1 TD. b. Campos calculados, em um ALI, são TD. c. Para um ALI ou AIE que seja mantido ou referenciado por 2 ou mais aplicações, conte apenas os campos usados pela aplicação em contagem. d. Campo endereço segmentado: rua, número, complemento, cidade e CEP. Conta-se 5 TD. e. O(s) campo(s) usado(s) para relacionar diferentes ALIs ou AIEs são computados como TD. Se for 1 campo, conta 1 TD, se forem 2 campos (identificação composta), serão 2 TDs, e assim sucessivamente. f. Suponha uma nota fiscal (NF), no modelo conceitual. Fisicamente, podem ser 2 tabelas implementadas (NF e Itens_NF), contudo representam um único ALI (conforme está no modelo conceitual). Nesse caso, o(s) campo(s) usado(s) como relacionamento entre NF e Itens_NF deve(m) ser computado(s) apenas 1 vez, pois estará(ão) nas 2 tabelas."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Não há necessidade de que os tipos de dados (TD) sejam reconhecidos na quantidade exata, pois nas tabelas de ALI e AIE temos intervalos de valores. Logo, basta identificar o intervalo."
    },
    {
     "t": "h3",
     "html": "Tipo De Registro (Tr)"
    },
    {
     "t": "p",
     "html": "Um tipo de registro (TR) é um subgrupo de dados, reconhecido pelo usuário de um ALI ou AIE. Deve ser contabilizado 1 TR para cada função de dados. Além disso, contabiliza-se 1 TR adicional nas seguintes situações:"
    },
    {
     "t": "h3",
     "html": "Entidade Associativa"
    },
    {
     "t": "p",
     "html": "Associativas são as entidades que servem de elo entre duas ou mais entidades. São dependentes da entidade principal, ou seja, fazem sentido em conjunto com seus pares. Se a entidade possuir dados que não sejam exclusivamente as chaves de relacionamento, contabiliza-se 1 ALI e 1 TR e os atributos não chaves são TDs."
    },
    {
     "t": "h3",
     "html": "Subtipo E Supertipo (Em Generalização-Especialização, Por Exemplo)"
    },
    {
     "t": "p",
     "html": "A entidade geral e suas especializações (exemplo: Imposto — entidade geral e IR, PIS, Cofins — especializações): cada entidade especializada contabiliza como 1 TR."
    },
    {
     "t": "h3",
     "html": "Entidade Atributiva"
    },
    {
     "t": "p",
     "html": "Atributos multivalorados, que fisicamente seriam 2 tabelas, computa 1 ALI de 2 TR, como por exemplo pedido (cabeçalho) e Itens_pedido (detalhes do pedido)."
    },
    {
     "t": "p",
     "html": "Não devem ser contabilizado como tipo de registro (TR):"
    },
    {
     "t": "p",
     "html": "Metadados não são dados reconhecidos pelo usuário, mas um artifício de implementação."
    },
    {
     "t": "h3",
     "html": "Metadados"
    },
    {
     "t": "p",
     "html": "Imagine um sistema de pedidos que pode estar em diferentes status; muitas implementações usam arquivos de dados para associar um código ao nome do status do pedido. Esse é um exemplo clássico, que não deve ser considerado."
    },
    {
     "t": "p",
     "html": "Outro exemplo seria reunir nos arquivos os estados da federação. Abaixo outros exemplos de metadados."
    },
    {
     "t": "p",
     "html": "Arquivos de dados com apenas 1 atributo."
    },
    {
     "t": "p",
     "html": "Arquivos que raramente mudam e representam faixa de valores considerados válidos em um contexto."
    },
    {
     "t": "p",
     "html": "Arquivos de dados que, em geral, possuem poucas ocorrências e cujo conteúdo raramente sofra alteração. Por exemplo, arquivo contendo dados da versão do sistema (nome do sistema, versão do sistema e data da versão)."
    },
    {
     "t": "p",
     "html": "Arquivos com dados de totalização, visando aumentar performance."
    },
    {
     "t": "p",
     "html": "Entidades (em modelos de dados) que contenham apenas chaves como atributos, representativas dos relacionamentos N:M."
    },
    {
     "t": "p",
     "html": "As chamadas entidades de ligação."
    },
    {
     "t": "p",
     "html": "Arquivos temporários, auxiliares de algum tipo de processamento do sistema."
    },
    {
     "t": "p",
     "html": "Arquivos de índice, usados em banco de dados para aumentar a performance das consultas e que não armazenam nem dados nem informações de controle."
    },
    {
     "t": "p",
     "html": "Visões de banco de dados."
    },
    {
     "t": "h3",
     "html": "Complexidade X Ponto De Função"
    },
    {
     "t": "p",
     "html": "Uma vez identificada a complexidade de cada ALI ou AIE, a sua conversão em PF é feita com base na tabela a seguir."
    },
    {
     "t": "p",
     "html": "Complexidade e tamanho funcional (PF)"
    },
    {
     "t": "p",
     "html": "Tipo de função<br>Baixa<br>Média<br>Alta"
    },
    {
     "t": "p",
     "html": "Entrada externa (EE) 3 4 6 Consulta externa (CE)"
    },
    {
     "t": "p",
     "html": "Saída externa (SE)<br>4<br>5<br>7"
    },
    {
     "t": "p",
     "html": "Arquivo lógico interno (ALI)<br>7<br>10<br>15"
    },
    {
     "t": "p",
     "html": "Arquivo de interface externa (AIE)<br>5<br>7<br>10"
    },
    {
     "t": "p",
     "html": "Tabela: Complexidade x Pontos de função de cada tipo de função de dado e transação."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    }
   ]
  },
  {
   "id": "medindo-funcoes-de-transacao",
   "modulo": "Módulo 4",
   "titulo": "Medindo Funções De Transação",
   "blocos": [
    {
     "t": "p",
     "html": "São as funcionalidades do sistema que respondem aos requisitos dos usuários. São elas:"
    },
    {
     "t": "h3",
     "html": "Entrada Externa (Ee)"
    },
    {
     "t": "p",
     "html": "É uma transação que processa dados ou informações de controle, vindos do ambiente externo ao sistema (fora de sua fronteira), com a finalidade de manter um ALI ou alterar o comportamento do sistema. São transações de entrada de dados do usuário para o sistema."
    },
    {
     "t": "h3",
     "html": "Saída Externa (Se)"
    },
    {
     "t": "p",
     "html": "É uma transação que envia dados ou informações de controle para o ambiente externo ao sistema (fora de sua fronteira), com a finalidade de apresentar informação ao usuário, desde que haja processamento dos dados (não apenas ler dados e apresentar ao usuário). O processamento requer um cálculo e/ou derivar dados e/ou manter ALIs, e/ou alterar o comportamento do sistema."
    },
    {
     "t": "h3",
     "html": "Consulta Externa (Ce)"
    },
    {
     "t": "p",
     "html": "É uma transação que envia dados ou informações de controle para o ambiente externo ao sistema (fora de sua fronteira), com a finalidade de apresentar informações ao usuário, que sejam simplesmente a leitura (sem processamento) de dados contidos em ALI ou AIE. Não há cálculos, e ALIs não são mantidos nas CEs."
    },
    {
     "t": "p",
     "html": "As SE e as CE são transações de envio de dados para fora da fronteira da aplicação. A principal diferença entre SE e CE é a existência de lógica de processamento (como totalizações, maior elemento da lista, dentre outros) nas transações de SE."
    },
    {
     "t": "p",
     "html": "A classificação correta das transações requer avaliar:"
    },
    {
     "t": "p",
     "html": "Se a finalidade da transação for manter um ALI ou modificar o comportamento do sistema, tende a ser uma EE, após validadas as suas regras."
    },
    {
     "t": "p",
     "html": "Se a transação não calcula nada, não atualiza dados de ALI e não altera o comportamento do sistema, tende a ser uma CE."
    },
    {
     "t": "p",
     "html": "Se a transação calcula algo, faz derivação de dados, atualiza ALI ou altera o comportamento do sistema, tende a ser uma SE."
    },
    {
     "t": "h3",
     "html": "Processos Elementares"
    },
    {
     "t": "p",
     "html": "Um processo elementar tem significado para o usuário e é uma transação completa. Sua correta identificação é a chave para uma contagem de transação correta. A alimentação de um ALI, com as operações de inclusão, alteração e exclusão, pode ser implementada de diferentes formas. Pode haver uma tela para cada uma dessas três funcionalidades, como pode haver uma tela única (com 3 botões, por exemplo) que contemple as três funcionalidades."
    },
    {
     "t": "p",
     "html": "Em qualquer caso, serão três transações, pois são três processos elementares e distintos: incluir, alterar e excluir. E repare ainda que há uma transação implícita, que é a consulta, que sempre vai preceder a uma alteração ou exclusão, podendo ser considerada uma SE, se nela houver processamento ou CE na ausência deste."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Uma função de “validar o CPF de um cliente”, durante sua inclusão, não é um processo elementar, já que faz parte da inclusão, alteração (se permitir alterar CPF)."
    },
    {
     "t": "h3",
     "html": "Informações De Controle"
    },
    {
     "t": "p",
     "html": "São dados de parâmetros da aplicação. As preferências de usuários são informações de controle. Em cadastramento de clientes, o tipo de cliente (física ou jurídica) é informação de controle, pois a partir daí os dados solicitados variam: se física (CPF, identidade, data de nascimento etc.); se jurídica (CNPJ, inscrição municipal e data de abertura). Outro exemplo: campo Forma de Pagamento, em uma venda, determina a execução de diferentes procedimentos, conforme o pagamento (cartão, cheque, pix, transferência etc.)."
    },
    {
     "t": "h3",
     "html": "Alterar O Comportamento Do Sistema"
    },
    {
     "t": "p",
     "html": "É o mesmo que alterar um parâmetro do negócio."
    },
    {
     "t": "h3",
     "html": "Exemplo"
    },
    {
     "t": "p",
     "html": "Imagine que a partir de uma venda de R$ 500,00, o pagamento poderá ser parcelado em até 10 x sem juros. A empresa deseja aumentar o valor de venda base para parcelamento de R$ 500,00 para R$ 1.000,00, o que afeta o comportamento do sistema."
    },
    {
     "t": "h3",
     "html": "Complexidade Da Função De Transação"
    },
    {
     "t": "p",
     "html": "Cada EE, SE e CE deve ser classificada em sua complexidade com base nos parâmetros:"
    },
    {
     "t": "p",
     "html": "Número de arquivos referenciados (AR) Número de tipo de dado (TD)"
    },
    {
     "t": "h3",
     "html": "Relembrando"
    },
    {
     "t": "p",
     "html": "As tabelas a seguir mostram como chegar à complexidade com base nos dois parâmetros."
    },
    {
     "t": "p",
     "html": "Tipo de dados (campos ou TD)"
    },
    {
     "t": "p",
     "html": "Tipo de registro<br>1 a 19<br>20 a 50<br>51 ou mais"
    },
    {
     "t": "p",
     "html": "1<br>Baixa<br>Baixa<br>Média"
    },
    {
     "t": "p",
     "html": "2 a 5<br>Baixa<br>Média<br>Alta"
    },
    {
     "t": "p",
     "html": "6 ou mais<br>Média<br>Alta<br>Alta"
    },
    {
     "t": "p",
     "html": "Tabela: Complexidade das funções de dados: Arquivo lógico interno (ALI) e Arquivo de interface externa (AIE)."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "Tipo de dados (TD)"
    },
    {
     "t": "p",
     "html": "AR<br>1 a 4<br>5 a 15<br>16 ou mais"
    },
    {
     "t": "p",
     "html": "0 a 1<br>Baixa<br>Baixa<br>Média"
    },
    {
     "t": "p",
     "html": "2<br>Baixa<br>Média<br>Alta"
    },
    {
     "t": "p",
     "html": "3 ou mais<br>Média<br>Alta<br>Alta"
    },
    {
     "t": "p",
     "html": "Tabela: Complexidade da função de transação chamada: Entrada externa (EE)."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "p",
     "html": "Uma CE deve possuir, minimamente, 1 arquivo referenciado (ALI ou AIE)."
    },
    {
     "t": "h3",
     "html": "Como Contabilizar Arquivos Referenciados (Ar)"
    },
    {
     "t": "p",
     "html": "Arquivo referenciado (AR) é um ALI lido ou mantido pela aplicação ou um AIE lido pela aplicação."
    },
    {
     "t": "p",
     "html": "No que tange à atualização de arquivos:"
    },
    {
     "t": "p",
     "html": "Para cada ALI mantido ou lido, teremos 1 arquivo referenciado."
    },
    {
     "t": "p",
     "html": "Para cada AIE lido durante o processamento, teremos 1 arquivo referenciado."
    },
    {
     "t": "p",
     "html": "Cada ALI ou AIE deve ser contado apenas 1 vez."
    },
    {
     "t": "p",
     "html": "Como contabilizar tipo de dado (TD)?"
    },
    {
     "t": "p",
     "html": "1 TD = 1 atributo que entre ou saia do sistema."
    },
    {
     "t": "p",
     "html": "Se o campo entrar e sair, conta apenas 1 vez."
    },
    {
     "t": "p",
     "html": "1 TD para cada capacidade de envio de mensagem pelo sistema (mensagem de erro, de conclusão e de verificação de procedimento). Não contar cada mensagem em si, mas o tipo de mensagem."
    },
    {
     "t": "h3",
     "html": "Atenção"
    },
    {
     "t": "p",
     "html": "Não contabilize como TD: títulos de relatórios, identificadores de telas, cabeçalho de colunas, nomes de campos e títulos de atributos, data e hora, número de página, auxílios de navegação (anterior, próximo, primeiro, último). Também não contabilize atributos gerados por uma transação e armazenado em ALI. Exemplo: a quantidade de itens de uma nota fiscal ou a informação de que um cheque foi cancelado."
    },
    {
     "t": "h3",
     "html": "Contribuição Das Transações Em Pf"
    },
    {
     "t": "p",
     "html": "Após classificar a complexidade, as transações são convertidas na contagem em PF. Observe as linhas Entrada externa, Consulta externa e Saída externa da tabela."
    },
    {
     "t": "p",
     "html": "Complexidade e tamanho funcional (PF)"
    },
    {
     "t": "p",
     "html": "Tipo de função<br>Baixa<br>Média<br>Alta"
    },
    {
     "t": "p",
     "html": "Entrada externa (EE) 3 4 6 Consulta externa (CE)"
    },
    {
     "t": "p",
     "html": "Saída externa (SE)<br>4<br>5<br>7"
    },
    {
     "t": "p",
     "html": "Arquivo lógico interno (ALI)<br>7<br>10<br>15"
    },
    {
     "t": "p",
     "html": "Arquivo de interface externa (AIE)<br>5<br>7<br>10"
    },
    {
     "t": "p",
     "html": "Tabela: Complexidade x Pontos de função de cada tipo de função de dado e transação."
    },
    {
     "t": "p",
     "html": "Extraída de: IFPUG, s.d."
    },
    {
     "t": "h3",
     "html": "Exemplificando A Contagem Com O Sistema De Contas A Pagar"
    },
    {
     "t": "p",
     "html": "Usaremos o sistema de contas a pagar, apresentado no módulo anterior (tabela: Funcionalidades do sistema de contas a pagar), considerando as funcionalidades de transações abaixo."
    },
    {
     "t": "p",
     "html": "Função<br>Tipo<br>TD<br>AR ou TR<br>Complexidade<br>Contagem"
    },
    {
     "t": "p",
     "html": "Login<br>SE<br>4<br>1<br>Baixa<br>4"
    },
    {
     "t": "p",
     "html": "Incluir fornecedor<br>EE<br>17<br>1<br>Baixa<br>3"
    },
    {
     "t": "p",
     "html": "Excluir fornecedor<br>EE<br>3<br>1<br>Baixa<br>3"
    },
    {
     "t": "p",
     "html": "Alterar fornecedor<br>EE<br>17<br>1<br>Média<br>4"
    },
    {
     "t": "p",
     "html": "Incluir pagamentos<br>EE<br>15<br>4<br>Alta<br>6"
    },
    {
     "t": "p",
     "html": "Alterar pagamentos<br>EE<br>15<br>4<br>Alta<br>6"
    },
    {
     "t": "p",
     "html": "Excluir pagamentos<br>EE<br>3<br>2<br>Baixa<br>3"
    },
    {
     "t": "p",
     "html": "Consultar pagamentos<br>CE<br>9<br>2<br>Média<br>4"
    },
    {
     "t": "p",
     "html": "Relatório pagamentos<br>SE<br>15<br>2<br>Média<br>5"
    },
    {
     "t": "p",
     "html": "Tabela: Funções de transação do sistema de contas a pagar."
    },
    {
     "t": "p",
     "html": "Elaborada por: Marcelo Vasques de Oliveira."
    },
    {
     "t": "p",
     "html": "Agora, vamos detalhar as funcionalidades da tabela."
    },
    {
     "t": "h3",
     "html": "Login"
    },
    {
     "t": "p",
     "html": "A finalidade é apresentar ao usuário a informação de que seu acesso foi concedido ou não (quando uma mensagem de erro é enviada). Há criptografia de senha, estando presente a lógica de processamento com fórmulas, logo uma SE. O usuário informa seu login e senha e clica no botão OK (Saída externa)."
    },
    {
     "t": "p",
     "html": "Contagem de tipos de dados (TD) = identificação do usuário e senha (2) + botão OK + mensagem em caso de erro = 4."
    },
    {
     "t": "p",
     "html": "Contagem de arquivos referenciados (AR) = ALI Usuários = 1."
    },
    {
     "t": "p",
     "html": "4 TD e 1 AR = complexidade baixa = 4 PF"
    },
    {
     "t": "h3",
     "html": "Incluir Fornecedor"
    },
    {
     "t": "p",
     "html": "A finalidade é alimentar o ALI fornecedor, com dados digitados pelo usuário (EE)."
    },
    {
     "t": "p",
     "html": "Contagem de tipos de dados (TD) = 15 campos únicos do fornecedor + comando (botão OK) + mensagem para usuário = 17."
    },
    {
     "t": "p",
     "html": "Contagem de arquivos referenciados (AR) = ALI fornecedor = 1."
    },
    {
     "t": "p",
     "html": "17 TD e 1 AR = complexidade baixa = 3 PF"
    },
    {
     "t": "h3",
     "html": "Excluir Fornecedor"
    },
    {
     "t": "p",
     "html": "A finalidade é excluir dados do ALI fornecedor (EE)."
    },
    {
     "t": "p",
     "html": "Contagem de tipos de dados (TD) = Identificação fornecedor + comando (botão OK) + mensagem para usuário = 3."
    },
    {
     "t": "p",
     "html": "Contagem de arquivos referenciados (AR) = ALI fornecedor = 1."
    },
    {
     "t": "p",
     "html": "3 TD + 1 AR = complexidade baixa = 3 PF"
    },
    {
     "t": "h3",
     "html": "Alterar Fornecedor"
    },
    {
     "t": "p",
     "html": "A finalidade é atualizar dados do ALI fornecedor (EE)."
    },
    {
     "t": "p",
     "html": "Contagem de tipos de dados (TD) = 15 campos únicos do fornecedor + comando (botão OK) + mensagem para usuário = 17."
    },
    {
     "t": "p",
     "html": "Contagem de arquivos referenciados (AR) = ALI fornecedor = 1."
    },
    {
     "t": "p",
     "html": "17 TD e 1 AR = complexidade média = 4 PF"
    },
    {
     "t": "h3",
     "html": "Incluir Pagamentos"
    },
    {
     "t": "p",
     "html": "A finalidade é alimentar o ALI pagamentos (EE)."
    },
    {
     "t": "p",
     "html": "Contagem de tipos de dados (TD) = 13 campos únicos do pagamento + comando (botão OK) + mensagem para usuário = 15."
    },
    {
     "t": "p",
     "html": "Contagem de arquivos referenciados (AR) = fornecedor (lido), pagamentos fixos (lido), Caixa da empresa (lido e gravado) e pagamentos (gravado) = 4."
    },
    {
     "t": "p",
     "html": "15 TD + 4 AR = complexidade = alta = 6 PF"
    },
    {
     "t": "h3",
     "html": "Alterar Pagamentos"
    },
    {
     "t": "p",
     "html": "A finalidade é atualizar o ALI pagamentos (EE)."
    },
    {
     "t": "p",
     "html": "Contagem de tipos de dados (TD) = 13 campos únicos do pagamento + comando (botão OK) + mensagem para usuário = 15."
    },
    {
     "t": "p",
     "html": "Contagem de arquivos referenciados (AR) = fornecedor (lido), pagamentos fixos (lido), Caixa da empresa (lido e gravado) e pagamentos (gravado) = 4."
    },
    {
     "t": "p",
     "html": "15 TD + 4 AR = complexidade = alta = 6 PF"
    },
    {
     "t": "h3",
     "html": "Excluir Pagamentos"
    },
    {
     "t": "p",
     "html": "A finalidade é atualizar o ALI pagamentos (EE)."
    },
    {
     "t": "p",
     "html": "Contagem de tipos de dados (TD) = Identificação pagamento + comando (botão OK) + mensagem para usuário = 3."
    },
    {
     "t": "p",
     "html": "Contagem de arquivos referenciados (AR) = ALI pagamentos (gravado) e Caixa da empresa (gravado) = 2."
    },
    {
     "t": "p",
     "html": "3 TD + 2 AR = complexidade baixa = 3 PF"
    },
    {
     "t": "h3",
     "html": "Consultar Pagamentos"
    },
    {
     "t": "p",
     "html": "Informar ao usuário os pagamentos de um período (CE)."
    },
    {
     "t": "p",
     "html": "Contagem de tipos de dados (TD) = Data inicial, data final (dados de entrada) + comando (botão OK) + mensagem para usuário + 5 dados exibidos do pagamento = 9."
    },
    {
     "t": "p",
     "html": "Contagem de arquivos referenciados (AR) = ALI pagamentos, fornecedor (buscar nome do fornecedor e exibir) = 2."
    },
    {
     "t": "p",
     "html": "9 TD + 2 AR = complexidade média = 5 PF"
    },
    {
     "t": "h3",
     "html": "Relatório Pagamentos"
    },
    {
     "t": "p",
     "html": "Informar ao usuário os pagamentos de um período com totais de pagamentos e de despesas fixas, maior despesa e sua representação % (SE)."
    },
    {
     "t": "p",
     "html": "Contagem de tipos de dados (TD) = Data inicial, data final + comando (botão OK) + mensagem para usuário + 7 dados a serem exibidos + total pagamentos + total despesas fixas + maior despesa + representação % maior despesa = 15."
    },
    {
     "t": "p",
     "html": "Contagem de arquivos referenciados (AR) = ALI pagamentos, fornecedor (buscar nome do fornecedor e exibir) = 2."
    },
    {
     "t": "p",
     "html": "15 TD + 2 AR = complexidade Média = 5 PF"
    }
   ]
  },
  {
   "id": "e-controle",
   "modulo": "Módulo 4",
   "titulo": "E Controle",
   "blocos": [
    {
     "t": "p",
     "html": "Assista ao vídeo sobre a classificação adequada das funções de dados e transação."
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-02/fig-p13_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true
    }
   ]
  },
  {
   "id": "verificando-o-aprendizado-4",
   "modulo": "Módulo 4",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Avalie as assertivas a seguir, sobre os cálculos de pf das funcionalidades entregues e ainda das funcionalidades de conversão de dados de um sistema: a diferença entre ce e se é a existência de processamento (cálculo ou alteração do estado do sistema) nas se. para classificar a complexidade de uma transação, precisamos saber o td (total de campos únicos, sem repetição e reconhecido pelo usuário) e os ars (arquivos referenciados). um ar será sempre um ali que a transação consulta. quando temos na modelagem de dados uma entidade nota fiscal, que contém o cabeçalho e os itens da nota fiscal com os detalhes da nota, deve-se considerar apenas 1 ali. iv. é necessário rigor na identificação da quantidade de tipos de dados (td) de uma transação, podendo interferir no resultado final da contagem. estão corretas apenas:",
     "alternativas": [
      {
       "letra": "A",
       "html": "I e III"
      },
      {
       "letra": "B",
       "html": "I, II e III"
      },
      {
       "letra": "C",
       "html": "II e IV"
      },
      {
       "letra": "D",
       "html": "II"
      },
      {
       "letra": "E",
       "html": "I e II e IV"
      }
     ],
     "correta": "A",
     "explicacao": "Vamos avaliar, cada uma das assertivas: Verdadeira. Para que seja SE, deve haver lógica de processamento, como totalizar campos, calcular médias, mostrar maior dentre outras opções. Apenas consulta aos dados do ALI ou AIE, caracteriza-se uma transação de CE. Falsa. Um AR pode ser um ALI lido ou mantido ou ainda um AIE lido. Verdadeira. Sob o ponto de vista do usuário NOTA FISCAL e ITENS_NOTAFISCAL compreendem um único 1 ALI. Falsa. A classificação em complexidade é por intervalos de valores de TDs, logo não carece de tanto rigor."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Em um sistema de folha de pagamento, o aie pessoas é compartilhado por outros 3 sistemas. considere as premissas p1, p2 e p3: p1: o aie pessoas tem 40 td e 4 tr, ou seja, campos únicos, não repetidos e reconhecidos pelo usuário. p2: o sistema de folha de pagamento, usa 10 td e 2 tr do aie pessoas. p3: a transação relatório de folha de pagamento, tem 16 td e 3 ar. pede-se: quantos pfs possuem o aie pessoas, considerando o uso em folha de pagamento? quantos pfs possuem a transação relatório de folha de pagamento, totalizando o valor, maior e menor salários? assinale a alternativa com as corretas respostas aos itens a) e b), acima:",
     "alternativas": [
      {
       "letra": "A",
       "html": "5 e 5"
      },
      {
       "letra": "B",
       "html": "10 e 5"
      },
      {
       "letra": "C",
       "html": "5 e 10"
      },
      {
       "letra": "D",
       "html": "15 e 5"
      },
      {
       "letra": "E",
       "html": "5 e 15"
      }
     ],
     "correta": "A",
     "explicacao": "No sistema folha de pagamento, com 10 TD e 2 TR, o AIE PESSOAS tem complexidade baixa = 5 PF. A transação de relatório de folha é uma Saída externa (o processamento tem cálculos) tem 16 TD e 3 AR, logo complexidade = média = 5 PF Logo as respostas aos itens a) e b) são 5 e 5 , AIE PESSOA e a Saída externa = 5 PF cada."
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
     "html": "Vimos que a APF baseia-se na principal fonte para desenvolvimento de software: seus requisitos funcionais."
    },
    {
     "t": "p",
     "html": "Aprendemos o processo de contagem dos pontos de função, conforme determinado pelo IFPUG."
    },
    {
     "t": "p",
     "html": "Na sequência, observamos que considerar apenas os requisitos funcionais resulta numa métrica incompleta, ignorando a existência dos requisitos não funcionais. Até 2002, o IFPUG considerou a avaliação de 14 características gerais de sistemas (CGS) que afetam as funcionalidades e orientava o uso do fator de ajuste."
    },
    {
     "t": "p",
     "html": "Aprendemos a calcular os pontos de função ajustados, aplicando o fator de ajuste aos PFs não ajustados e, por fim, entendemos como pontuar adequadamente as funcionalidades de dados e transações."
    },
    {
     "t": "fig",
     "src": "imagens/medidas-tema-02/fig-p76_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": true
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
     "html": "BRAZILIAN FUNCTION POINT USERS GOUP (BFPUG). Consultado na internet em: 07 de jul. 2021."
    },
    {
     "t": "p",
     "html": "INTERNATIONAL FUNCTION POINT USERS GROUP (IFPUG). Consultado na internet em: 07 de jul. 2021."
    },
    {
     "t": "p",
     "html": "WAZLAWICK, R. S. Engenharia de Software: conceitos e práticas. Rio de Janeiro: Elsevier, 2013, p. 129-178."
    },
    {
     "t": "p",
     "html": "VAZQUEZ, C. E.; SIMÕES, G. S.; ALBERT R. M. Análise de ponto de função: medição, estimativas e gerenciamento de projeto. 13. ed. ampliada e revisada. São Paulo: Érica, 2013."
    },
    {
     "t": "p",
     "html": "VETTORAZZO, A. S. Engenharia de Software. Porto Alegre: SAGAH, 2018, p. 28-34."
    },
    {
     "t": "p",
     "html": "Para saber mais sobre os assuntos aqui tratados:"
    },
    {
     "t": "p",
     "html": "Conheça a Portaria nº 4, de 06/03/2017, da STI do antigo MPOG, que trata de mensuração de software. Essa portaria revogou a anterior de 2010 que estabelecia os Pontos de Função como métrica para contratação de software pela Administração Pública. Tal mudança influenciou bastante o mercado de desenvolvimento de sistemas, pois o governo é um cliente poderoso que passou a adotar métricas de métodos ágeis para as contratações."
    }
   ]
  },
  {
   "id": "conteudista",
   "modulo": "Conclusão",
   "titulo": "Conteudista",
   "blocos": [
    {
     "t": "p",
     "html": "Marcelo Vasques de Oliveira"
    }
   ]
  },
  {
   "id": "simulado-sm1",
   "modulo": "Simulado",
   "titulo": "Simulado SM1",
   "blocos": [
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Questões do simulado SM1 (Medidas de Esforço), conforme o PDF baixado da sala de avaliações. O gabarito não consta no material; a resposta fica registrada para conferência posterior."
    },
    {
     "t": "quiz",
     "titulo": "SM1 · Questão 1",
     "enunciado": "Sobre o processo de medição de software, assinale a alternativa correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Deve estar integrado ao ciclo de vida de desenvolvimento, e todas as métricas definidas no início do projeto são utilizadas até o final do projeto."
      },
      {
       "letra": "B",
       "html": "A atividade de feedback (realimentação) consiste em filtrar os resultados da medição e transmitir somente os dados positivos à equipe do projeto."
      },
      {
       "letra": "C",
       "html": "O processo de medição é um processo cíclico e fornece uma base para a melhoria contínua do processo."
      },
      {
       "letra": "D",
       "html": "O processo de coleta de dados só é possível com a utilização de ferramentas automatizadas."
      },
      {
       "letra": "E",
       "html": "As medições não são repetíveis, pois observadores diferentes podem fornecer resultados diferentes."
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM1 · Questão 2",
     "enunciado": "Concurso INSTITUTO AOCP - 2015 - EBSERH - Analista de Tecnologia da Informação - Processos (HU-UFJF) De acordo com as métricas de software, a análise de pontos de função é uma técnica de medição das funcionalidades fornecidas por um software sob o ponto de vista",
     "alternativas": [
      {
       "letra": "A",
       "html": "do gerente do projeto."
      },
      {
       "letra": "B",
       "html": "dos usuários."
      },
      {
       "letra": "C",
       "html": "do programador."
      },
      {
       "letra": "D",
       "html": "do analista de sistema."
      },
      {
       "letra": "E",
       "html": "do engenheiro de software."
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM1 · Questão 3",
     "enunciado": "Concurso Analista de Tecnologia da Informação, CRO RJ, Ensino Superior, 2016 No que diz respeito às métricas de projeto de software, é correto afirmar que a metodologia utilizada para dimensionar um produto, quantificando a funcionalidade proporcionada ao usuário a partir do seu desenho lógico, constituindo-se, portanto, em medidas indiretas do produto e do processo por meio do qual ele é desenvolvido, está representada por qual tipo de métrica?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Orientada a seres humanos."
      },
      {
       "letra": "B",
       "html": "Orientada ao tamanho."
      },
      {
       "letra": "C",
       "html": "Orientada ao esforço."
      },
      {
       "letra": "D",
       "html": "Orientada ao objeto."
      },
      {
       "letra": "E",
       "html": "Orientada à função."
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM1 · Questão 4",
     "enunciado": "Concurso CESPE - 2019 - MPC - PA - Analista Ministerial - Tecnologia da Informação A métrica de qualidade de código que mede a complexidade estrutural de um programa computando o número de caminhos linearmente independentes ao longo do código-fonte é denominada",
     "alternativas": [
      {
       "letra": "A",
       "html": "Complexidade ciclomática."
      },
      {
       "letra": "B",
       "html": "Complexidade de Halstead."
      },
      {
       "letra": "C",
       "html": "Contagem de pontos de microfunção ponderados."
      },
      {
       "letra": "D",
       "html": "Índice de manutenibilidade."
      },
      {
       "letra": "E",
       "html": "Extensibilidade."
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM1 · Questão 5",
     "enunciado": "Concurso FAURGS - 2018 - BANRISUL - Teste de Software Considere as seguintes afirmações sobre métricas de projeto. I. Diferentemente das métricas de processo de software, métricas de projeto e os indicadores delas derivados são usados por um gerente de projeto e uma equipe de software para adaptar o fluxo de trabalho do projeto e as atividades técnicas. II. Métricas de projeto são usadas para minimizar o cronograma de desenvolvimento, fazendo os ajustes necessários para evitar atrasos e mitigar problemas e riscos em potencial. III. Métricas de projeto são usadas para avaliar a qualidade do projeto e fornecer indicadores que terão influência na abordagem adotada para geração de código e teste. Quais estão corretas?",
     "alternativas": [
      {
       "letra": "A",
       "html": "Apenas I."
      },
      {
       "letra": "B",
       "html": "Apenas I e II."
      },
      {
       "letra": "C",
       "html": "Apenas I e III."
      },
      {
       "letra": "D",
       "html": "Apenas II e III."
      },
      {
       "letra": "E",
       "html": "I, II e III."
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM1 · Questão 6",
     "enunciado": "(VUNESP - 2015 - TCE-SP - Agente de Fiscalização Financeira - Sistemas, Gestão de Projetos e Governança de TI) A análise por pontos de função constitui uma técnica utilizada para medição da estimativa de esforço no desenvolvimento de software. Um dos tipos de componentes básicos dessa análise introduz dados externos para dentro do domínio do software sob análise. Esse componente é denominado",
     "alternativas": [
      {
       "letra": "A",
       "html": "Consultas Externas"
      },
      {
       "letra": "B",
       "html": "Entradas Externas"
      },
      {
       "letra": "C",
       "html": "Medidas Externas"
      },
      {
       "letra": "D",
       "html": "Números Externos"
      },
      {
       "letra": "E",
       "html": "Saídas Externas"
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM1 · Questão 7",
     "enunciado": "(FUMARC - 2018 - Câmara de Carmo do Cajuru - MG - Analista de Sistemas e Suporte - adaptada) Considerando a técnica de Análise de Pontos de Função, uma função de transação que envia dados ou informações de controle para fora da fronteira da aplicação e, adicionalmente, inclui lógica de processamento é um(a):",
     "alternativas": [
      {
       "letra": "A",
       "html": "Arquivo de Interface Externa"
      },
      {
       "letra": "B",
       "html": "Consulta Externa"
      },
      {
       "letra": "C",
       "html": "Entrada Externa"
      },
      {
       "letra": "D",
       "html": "Saída Externa"
      },
      {
       "letra": "E",
       "html": "Arquivo Lógico Interno"
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM1 · Questão 8",
     "enunciado": "Em um projeto de desenvolvimento de software, considere os seguintes dados derivados da análise de Ponto de Função (APF). Pontuação do TDI da avaliação das CGS que afetam o sistema: 45 Pontos de função não ajustados das funções de dados e transação: 118 Pontos de função não ajustados das funções de conversão de dados: 26 Qual o total de pontos de função ajustados da aplicação em desenvolvimento?",
     "alternativas": [
      {
       "letra": "A",
       "html": "158"
      },
      {
       "letra": "B",
       "html": "160"
      },
      {
       "letra": "C",
       "html": "161"
      },
      {
       "letra": "D",
       "html": "78"
      },
      {
       "letra": "E",
       "html": "190"
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM1 · Questão 9",
     "enunciado": "Considere a tabela abaixo com as complexidades das quantidades de ocorrências de cada uma das funções de dado e transações de um sistema de Fluxo de Caixa descontado. Assinale a alternativa que apresenta a contagem correta dos pontos de função do sistema de Fluxo de Caixa descontado.",
     "alternativas": [
      {
       "letra": "A",
       "html": "335"
      },
      {
       "letra": "B",
       "html": "235"
      },
      {
       "letra": "C",
       "html": "332"
      },
      {
       "letra": "D",
       "html": "256"
      },
      {
       "letra": "E",
       "html": "90"
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado em branco)."
    },
    {
     "t": "quiz",
     "titulo": "SM1 · Questão 10",
     "enunciado": "Assinale a única resposta correta com relação à contagem de TD (tipo dado) em funções ALI ou AIE.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Uma data que seja armazenada internamente como dia, mês e anos separados, contabilizam como 2 tipos de dados (TD)."
      },
      {
       "letra": "B",
       "html": "Mesmo que um ALI ou AIE seja referenciado pela aplicação mais de uma vez, conta-se apenas uma."
      },
      {
       "letra": "C",
       "html": "As entidades OS e Itens da OS, onde a OS representa uma ordem de serviço e Itens_OS, os detalhes constantes da OS, devem ser contabilizadas como 2 ALI."
      },
      {
       "letra": "D",
       "html": "Um TD é um campo, reconhecido ou não pelo usuário, podendo repetir."
      },
      {
       "letra": "E",
       "html": "É necessário precisão máxima para identificar as quantidades de tipos de dados, sob o risco de comprometer a contagem."
      }
     ],
     "correta": "",
     "explicacao": "O gabarito não consta no material baixado (simulado em branco)."
    }
   ]
  }
 ],
 "capa": "imagens/medidas-tema-02/fig-p1_1.jpg"
};
