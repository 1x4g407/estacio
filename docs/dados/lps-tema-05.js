window.TEMAS = window.TEMAS || {};
window.TEMAS["lps-tema-05"] = {
 "disciplina": "Linhas de Produtos de Software",
 "tema": "Tema 5 - Engenharia da Aplicação",
 "subtitulo": "Engenharia de requisitos de aplicação, documentando os artefatos de requisitos para uma aplicação específica, por meio da reutilização dos artefatos de requisitos de domínio.",
 "autor": "Prof. Sylvio Jorge de Souza Junior",
 "online": "https://conteudo.ensineme.com.br/ti/04834?brand=estacio",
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
     "html": "É importante ao profissional que atua no desenvolvimento de softwares conhecer que a reutilização de artefatos de requisitos de domínio para cada aplicativo suporta o objetivo geral de obter muita reutilização de artefatos de domínio, explorando a semelhança e a variabilidade da linha de produtos de software durante o desenvolvimento de uma aplicação."
    },
    {
     "t": "h3",
     "html": "Objetivos"
    },
    {
     "t": "ul",
     "items": [
      "Reconhecer os objetivos e os processos envolvidos na engenharia de aplicação que definem e documentam artefatos de requisitos.",
      "Reconhecer a arquitetura da aplicação como especialização da arquitetura de referência na engenharia de requisitos de domínio.",
      "Reconhecer interações do design de aplicação e os processos das aplicações testadas e levadas ao mercado com qualidade assegurada.",
      "Reconhecer as relações envolvidas entre os subprocessos e os testes de aplicação."
     ]
    },
    {
     "t": "h3",
     "html": "Introdução"
    },
    {
     "t": "p",
     "html": "Neste conteúdo será abordada a engenharia de aplicação, que tem por propósitos: obter o mais alto grau possível de reúso dos ativos de domínio; explorar a semelhança e a variabilidade da linha de produtos de software durante o desenvolvimento de uma aplicação da linha de produtos; documentar os artefatos de aplicação, relacionando-os com os artefatos de domínio e vincular as variabilidades conforme as necessidades da aplicação, desde os requisitos definidos na arquitetura até os componentes e os casos de testes. Veremos que a identificação, construção e validação da engenharia de aplicação são realizadas em quatro atividades que podem ser executadas em ordem aleatória. Isso significa que, a qualquer momento da etapa da construção da engenharia de aplicação, o engenheiro de software poderá voltar a outras etapas para realizar melhorias constantes. As etapas são: engenharia de requisitos de aplicação, projeto de aplicação, realização de aplicação e teste de aplicação. Durante o desenvolvimento dessas etapas, também é recomendada a documentação das variabilidades nos diferentes artefatos. Para cada etapa, existe uma forma mais adequada para realizar a documentação. Assista o vídeo a seguir e tenha um breve resumo do conteúdo que será abordado neste estudo."
    }
   ]
  },
  {
   "id": "interacoes-com-outros-subprocessos",
   "modulo": "Módulo 1 · Engenharia de requisitos de aplicação",
   "titulo": "Interações com outros subprocessos",
   "blocos": [
    {
     "t": "p",
     "html": "Assista o vídeo a seguir e conheça as interações da engenharia da aplicação com outros subprocessos."
    },
    {
     "t": "h3",
     "html": "Inter-relação com o gerenciamento de produtos"
    },
    {
     "t": "p",
     "html": "A engenharia de requisitos de aplicação é conectada com o gerenciamento de produtos, a engenharia de requisitos de domínio e o projeto de aplicação, conforme a imagem a seguir."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p3_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Subprocessos e artefatos relacionados com a engenharia de requisitos da aplicação.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Na próxima imagem são apresentados os fluxos de informação entre os subprocessos inter-relacionados com a engenharia de requisitos de aplicação."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p3_3.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Fluxos de informação entre os subprocessos inter-relacionados com a engenharia de requisitos da aplicação.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "O <em>gerenciamento de produto</em> define as principais características das aplicações para todas as aplicações da linha de produtos de software, e o desenvolvimento dessas aplicações é suportado pela semelhança e variabilidade da plataforma. A engenharia de requisitos de aplicação reutiliza as partes comuns e seleciona as partes variáveis que se ajustam às características definidas pelo gerenciamento de produtos para a aplicação em particular. Como certas características são específicas para somente algumas aplicações, os artefatos respectivos não são definidos na engenharia de requisitos de domínio, cabendo à engenharia de requisitos de aplicação essa tarefa."
    },
    {
     "t": "p",
     "html": "Por isso, o gerenciamento de produto envia para a engenharia de requisitos de aplicação as features (características) das aplicações, recebendo dela sugestões para alterações ou inclusões na lista (<em>seta 1 e seta</em> <em>2</em>)."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p4_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true,
     "legenda": "Seta 1 e seta 2"
    },
    {
     "t": "h3",
     "html": "Inter-relação com a engenharia de requisitos de domínio"
    },
    {
     "t": "p",
     "html": "A engenharia de requisitos de domínio proporciona à engenharia de requisitos de aplicação artefatos de requisitos comuns e variáveis e o modelo de variabilidade do domínio (<em>seta 3</em>), e a engenharia de requisitos de aplicação utiliza esses produtos para identificar as variantes e os requisitos de domínio que devem ser reutilizados na aplicação."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p5_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seta 3 No entanto, a engenharia de requisitos de aplicação solicita à engenharia de requisitos de domínio (<em>seta 4</em>) que sejam feitas alterações ou inclusões nos requisitos de domínio e passa artefatos de requisitos a serem incluídos nos artefatos de requisitos do domínio, como resultado das atividades desenvolvidas."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p5_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": true,
     "legenda": "Seta 4"
    },
    {
     "t": "h3",
     "html": "Inter-relação com o design de aplicação"
    },
    {
     "t": "p",
     "html": "A engenharia de requisitos de aplicação informa ao design da aplicação seu principal produto, que é a especificação dos requisitos de aplicação (<em>seta 5</em>). Ele contém o modelo de variabilidade da aplicação (derivado do modelo de variabilidade de domínio), os artefatos de requisitos reusados dos artefatos de requisitos de domínio e os requisitos delta. O delta se refere à diferença entre os requisitos do domínio e os requisitos da aplicação. Quando o requisito é idêntico no domínio e na aplicação, o delta não existe."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p6_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seta 5 Quando o requisito da aplicação se deve à alguma adaptação do requisito do domínio, é criada uma nova variante."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Na autenticação do usuário, no domínio existem as variantes teclado, cartão e digital. Na aplicação, devido à adaptação, surge a variante reconhecimento de íris. Quando o requisito da aplicação não existe no domínio, é criado um novo ponto de variação. Por exemplo, na aplicação decide-se que o sistema deve informar sobre o clima, ou seja, sobre chuva, umidade, ventos etc. O que significa um novo ponto de variação (informação climática) com as respectivas variantes (chuva, umidade etc.). Baseado na especificação dos requisitos da aplicação, o design da aplicação deriva a arquitetura da aplicação. Os requisitos delta podem acarretar mudanças significativas na arquitetura e nos componentes reusáveis e aumento nos custos de desenvolvimento. O design da aplicação deve dar suporte à engenharia de requisitos de aplicação para avaliar essas mudanças, o que é feito a partir da análise dos requisitos delta (<em>seta</em> <em>6</em>)."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p7_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true,
     "legenda": "Seta 6"
    }
   ]
  },
  {
   "id": "atividades-da-engenharia-de-requisitos-da-aplica",
   "modulo": "Módulo 1 · Engenharia de requisitos de aplicação",
   "titulo": "Atividades da engenharia de requisitos da aplicação",
   "blocos": [
    {
     "t": "p",
     "html": "Abordaremos as atividades da engenharia de requisitos da aplicação no vídeo a seguir."
    },
    {
     "t": "h3",
     "html": "Comunicar a semelhança e variabilidade externa da linha de produtos"
    },
    {
     "t": "p",
     "html": "Devido às decisões de troca nos requisitos realizadas na engenharia de requisitos de aplicação em relação aos requisitos de domínio, os requisitos dos stakeholders (aqueles que stakeholders desejam que sejam realizados em uma aplicação) podem não ser necessariamente refletidos nos requisitos da aplicação. Existem três situações relacionadas às aplicações e aos requisitos de stakeholders, eles podem ser:"
    },
    {
     "t": "ul",
     "items": [
      "Totalmente realizados",
      "Parcialmente realizados",
      "Não realizados"
     ]
    },
    {
     "t": "p",
     "html": "A seguir, são vistas as três atividades essenciais para a elicitação e documentação dos requisitos da aplicação. Observe a próxima imagem."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p8_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Fluxos de informação em relação ao stakeholder.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Considerando a semelhança e variabilidade da linha de produtos na engenharia de requisitos da aplicação, o nível de reutilização de artefatos de domínio pode ser aumentado. O modelo de variabilidade ortogonal desempenha um papel central nessa atividade, pois permite que o engenheiro de requisitos comunique os artefatos de requisitos de domínio ao stakeholder (<em>seta 1</em>)."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p8_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seta 1 Além disso, o modelo de variabilidade e seus links de rastreabilidade para os requisitos de domínio permitem que o engenheiro descreva a funcionalidade e a qualidade de uma variante específica. Os stakeholders pesquisam a semelhança da linha de produtos e a variabilidade externa e comunicam seus requisitos para a aplicação ao engenheiro de requisitos (<em>seta 2</em>)."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p9_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true,
     "legenda": "Seta 2"
    },
    {
     "t": "h3",
     "html": "Avaliando deltas entre os requisitos do domínio e do aplicativo"
    },
    {
     "t": "p",
     "html": "Os deltas ocorrem quando os requisitos das partes interessadas não podem ser completamente satisfeitos pelos artefatos dos requisitos do domínio. Esses deltas devem ser avaliados em relação ao esforço de realização necessário. O processo se dá da seguinte maneira:"
    },
    {
     "t": "p",
     "html": "Avaliação",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Durante o processo de avaliação, são analisados os deltas do modelo de variabilidade de domínio causados pelos requisitos das partes interessadas."
    },
    {
     "t": "p",
     "html": "Impacto",
     "destaque": true
    },
    {
     "t": "p",
     "html": "É analisado o impacto dos deltas do modelo de variabilidade nos artefatos de requisitos de domínio correspondentes."
    },
    {
     "t": "p",
     "html": "Resultados",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Os resultados dessa análise são modelos de variabilidade e deltas de artefatos de requisitos. Eles são comunicados ao arquiteto de aplicativos, que estima o esforço de realização com base nos deltas."
    },
    {
     "t": "p",
     "html": "O feedback sobre o esforço de realização estimado (<em>seta 3</em>) permite que o stakeholder decida se os deltas do artefato de requisitos devem ser realizados ou não, comunicando a decisão ao engenheiro de requisitos (<em>seta</em> <em>4</em>). Como resultado da atividade de avaliação delta, são definidos os requisitos da aplicação e os deltas do artefato de requisitos e do modelo de variabilidade correspondentes."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p10_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true,
     "legenda": "Seta 3, Seta 4"
    },
    {
     "t": "h3",
     "html": "Documentação dos requisitos da aplicação"
    },
    {
     "t": "p",
     "html": "A documentação produzida nesse subprocesso deve conter:"
    },
    {
     "t": "ul",
     "items": [
      "Artefatos de requisitos de aplicação.",
      "Deltas entre os artefatos de requisitos de aplicação e de domínio.",
      "Rastreabilidade entre os artefatos de requisitos de aplicação e os de domínio correspondentes.",
      "Modelo de variabilidade do aplicativo (que é o resultado da incorporação dos deltas do modelo de variabilidade).",
      "Links de rastreabilidade dos requisitos da aplicaçãoepara o modelo de variabilidade específico do aplicativo."
     ]
    },
    {
     "t": "p",
     "html": "Além disso, os custos de realização estimados são relacionados aos deltas para manter as decisões rastreáveis. A especificação de requisitos de aplicação resultante é a base para as fases posteriores de desenvolvimento."
    }
   ]
  },
  {
   "id": "comunicacao-da-variabilidade-da-linha-de-produto",
   "modulo": "Módulo 1 · Engenharia de requisitos de aplicação",
   "titulo": "Comunicação da variabilidade da linha de produtos",
   "blocos": [
    {
     "t": "p",
     "html": "Abordaremos a comunicação da variabilidade da linha de produtos no vídeo a seguir."
    },
    {
     "t": "h3",
     "html": "Pontos de variação e variantes"
    },
    {
     "t": "p",
     "html": "O modelo de variabilidade fornece uma visão coerente da variabilidade da linha de produtos. O engenheiro de requisitos navega entre o modelo de variabilidade e os diferentes artefatos de requisitos, para oferecer às partes interessadas informações mais detalhadas sobre a funcionalidade e a qualidade das variantes em consideração. A comunicação da variabilidade externa baseada no <em>modelo de variabilidade ortogonal (MVO)</em>, normalmente, começa com os pontos de variação que fornecem o nível mais alto de abstração. A comunicação de um único ponto de variação - ou variation point VP -envolve a comunicação:"
    },
    {
     "t": "ul",
     "items": [
      "Das variantes relacionadas ao ponto de variação, bem como das dependências de variabilidade e escolhas alternativas definidas para o ponto de variação.",
      "Dos pontos de variação dependentes e/ou variantes seguindo as dependências de restrição existentes."
     ]
    },
    {
     "t": "p",
     "html": "A imagem a seguir mostra o recorte de um MVO, com padrão de segurança e autenticação de dois pontos de variação."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p11_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Pontos de variação padrão de segurança e autenticação.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Se o stakeholder estiver interessado na “autenticação” do ponto de variação, pode receber a comunicação da forma descrita a seguir."
    },
    {
     "t": "ul",
     "items": [
      "A linha de produtos oferece dois mecanismos de autenticação, e somente uma delas deve ser selecionada: autenticação via senha ou impressão digital.",
      "Para a variante “senha”, o ponto de variação “padrão de segurança” deve ser vinculado. O stakeholder deve selecionar a segurança “básica” ou “avançada”."
     ]
    },
    {
     "t": "h3",
     "html": "Artefatos de requisitos de domínio"
    },
    {
     "t": "p",
     "html": "O stakeholder pode precisar de informações mais detalhadas sobre a funcionalidade ou qualidade associada, para tomar uma decisão a favor ou contra uma variante, pois os recursos relacionados à variante em consideração podem ser usados para formar uma visão de gerenciamento. Os requisitos baseados em modelo relacionados, como um diagrama de classes, fornecem uma visão mais detalhada e orientada para a solução. A imagem anterior ilustra a comunicação dos artefatos de requisitos de domínio relacionados à variante “senha”. No exemplo, o stakeholder está interessado em mais detalhes sobre a variante “senha”. Ao seguir o link de rastreabilidade para os artefatos de requisitos de domínio, o engenheiro de requisitos encontra a autenticação do caso de uso por senha."
    },
    {
     "t": "p",
     "html": "Ao considerar a descrição do caso de uso, as partes interessadas obtêm uma ideia mais detalhada dos benefícios desse caso de uso."
    },
    {
     "t": "p",
     "html": "Como a variante “senha” está relacionada com o ponto de variação “padrão de segurança”, para explicar a variante com mais detalhes, são mostrados os requisitos de segurança associados à variante “básica” e à variante “avançada”."
    },
    {
     "t": "h3",
     "html": "Resultado da atividade de comunicação"
    },
    {
     "t": "p",
     "html": "O resultado da atividade de comunicação é uma classificação dos requisitos das partes interessadas em duas categorias:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Requisitos dos stakeholders",
       "html": "Requisitos que podem ser satisfeitos pela variabilidade de vinculação definida em artefatos de requisitos de domínio. Tais artefatos são documentados como requisitos de aplicação de uma forma que suporte a reutilização de artefatos de domínio em engenharia da aplicação. Observe a imagem a seguir."
      },
      {
       "t": "cartao",
       "titulo": "Requisitos das partes interessadas",
       "html": "Requisitos que não correspondem aos artefatos de requisitos de domínio. Nesse caso, existem deltas entre os artefatos de requisitos de domínio e os de aplicação que satisfazem os requisitos das partes interessadas."
      }
     ]
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p12_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Links de rastreabilidade entre variantes e artefatos de requisitos de domínio.",
     "destaque": true
    }
   ]
  },
  {
   "id": "analise-de-deltas-de-requisitos",
   "modulo": "Módulo 1 · Engenharia de requisitos de aplicação",
   "titulo": "Análise de deltas de requisitos",
   "blocos": [
    {
     "t": "h3",
     "html": "Deltas do modelo de variabilidade"
    },
    {
     "t": "p",
     "html": "O principal objetivo da análise delta é apoiar a decisão sobre se os deltas devem ser realizados na aplicação ou não. São analisados os deltas causados pelos requisitos da aplicação em relação ao modelo de variabilidade, artefatos de requisitos de domínio e arquitetura do aplicativo. Com base nos resultados da análise, os stakeholders decidem se o delta deve ser realizado ou não. Os deltas do modelo de variabilidade são diferenças entre o modelo de variabilidade de domínio e o modelo de variabilidade de aplicação e são de dois tipos, como veremos a seguir."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Parte da variabilidade externa existente Uma parte invariável deve ser deve ser modificada",
       "html": "Uma nova variante deve ser adicionada, ou uma variabilidade ou dependência de restrição deve ser modificada."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Impacto no modelo de variabilidade"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "transformada em uma parte variável",
       "html": "Parte dos requisitos comuns deve ser transformada em variável. Nesse caso, a variabilidade externa é estendida pela introdução de um novo ponto de variação."
      }
     ]
    },
    {
     "t": "p",
     "html": "Se o stakeholder quiser uma nova funcionalidade ou qualidade em relação a determinado ponto de variação, uma nova variante deve ser incluída no modelo de variabilidade da aplicação; se desejar alterar a funcionalidade ou qualidade de uma variante existente, uma nova variante (representando a variante alterada) que representa a funcionalidade ou qualidade alterada é definida. Assim, as duas variantes (a original e a alterada) são selecionáveis. O stakeholder também pode querer modificações da variabilidade ou dependências de restrição, podendo ocorrer os seguintes casos:"
    },
    {
     "t": "ul",
     "items": [
      "Rejeição de uma variante obrigatória.",
      "Seleção de um número de variantes diferente do que o alcance de uma escolha alternativa permite.",
      "Seleção de duas variantes relacionadas por uma dependência “excluir”.",
      "Seleção de apenas uma das duas variantes relacionadas por uma dependência &quot;requer&quot;."
     ]
    },
    {
     "t": "h3",
     "html": "Impacto nos artefatos de requisitos"
    },
    {
     "t": "p",
     "html": "Os requisitos de aplicação e os fatos que são afetados por cada mudança no modelo de variabilidade devem ser determinados. É possível que haja necessidade de adaptações nos artefatos de requisitos da aplicação, bem como nas dependências de artefatos para as variantes. Dois tipos de mudanças são possíveis:"
    },
    {
     "t": "ul",
     "items": [
      "Causadas pela introdução de novas variantes e/ou pelos novos pontos de variação.",
      "Causadas por adaptações à variabilidade e às dependências de restrições."
     ]
    },
    {
     "t": "h3",
     "html": "Impacto na arquitetura"
    },
    {
     "t": "p",
     "html": "O stakeholder necessita obter feedback sobre as consequências dos deltas no esforço de realização. O esforço de realização de um delta de modelo de variabilidade específico e os respectivos deltas de artefatos de requisitos são avaliados em relação ao esforço de:"
    },
    {
     "t": "ul",
     "items": [
      "Adaptação para a arquitetura da linha de produtos.",
      "Realização para os componentes.",
      "Manutenção."
     ]
    },
    {
     "t": "p",
     "html": "O delta do modelo de variabilidade e os deltas de artefatos de requisitos associados são fornecidos ao arquiteto de aplicativos que os mapeia para a arquitetura de referência usando os links de rastreabilidade estabelecidos entre artefatos de requisitos de domínio e artefatos de design de domínio no processo de engenharia de domínio. O esforço de adaptação para a arquitetura de referência é estimado de maneira aproximada determinando a categoria das mudanças arquitetônicas (por exemplo, mudanças de interfaces, a estrutura ou a textura da arquitetura). Para uma estimativa mais detalhada, o esforço de realização dos componentes também deve ser levado em consideração. São quatro categorias de adaptação arquitetônica."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Categoria A",
       "html": "Sem esforço de adaptação: a realização do delta não tem impacto na estrutura e textura arquitetônicas (nenhuma adaptação)."
      },
      {
       "t": "cartao",
       "titulo": "Categoria B",
       "html": "Esforço de adaptação moderado, em que são necessárias adaptações arquitetônicas locais (alterações em componentes individuais)."
      },
      {
       "t": "cartao",
       "titulo": "Categoria C",
       "html": "Alto esforço de adaptação, em que a arquitetura de referência precisa de mudanças globais (um número significativo de componentes e/ou interfaces alterados)."
      },
      {
       "t": "cartao",
       "titulo": "Categoria D",
       "html": "Altíssimo esforço de adaptação, isto é, nenhuma realização economicamente razoável do delta é possível dentro da linha de produtos de software. Observe a tabela a seguir. <em>Categoria</em> <em>Categoria A</em> <em>Categoria B</em> <em>Categoria C</em> <em>Categoria D</em> <em>Sem</em> <em>esforço de</em> <em>esforço de</em> <em>esforço de</em> <em>esforço de</em> <em>adaptação</em> <em>adaptação</em> <em>adaptação</em> <em>Delta</em> <em>adaptação</em> <em>moderado</em> 1. Nova variante <em>alto</em> <em>muito alto</em> X 2. Adaptação de dependências de X X variabilidade 3. Adaptação de dependências de restrição 4. Novo ponto de variação X X X X X X X X"
      }
     ]
    },
    {
     "t": "p",
     "html": "Tabela: Relação entre deltas e categorias de esforços de adaptação da arquitetura. POHL, 2005, p. 324."
    }
   ]
  },
  {
   "id": "documentacao-dos-requisitos-de-aplicacao",
   "modulo": "Módulo 1 · Engenharia de requisitos de aplicação",
   "titulo": "Documentação dos requisitos de aplicação",
   "blocos": [
    {
     "t": "p",
     "html": "A especificação de requisitos da aplicação é a base para os outros subprocessos de engenharia da aplicação e define todos os requisitos de aplicação. Sendo assim, os resultados das atividades relacionadas devem ser documentados. A especificação de requisitos de aplicação inclui os segmentos descritos adiante."
    },
    {
     "t": "ul",
     "items": [
      "Os artefatos de requisitos de aplicação correspondem aos artefatos de requisitos de domínio, incluindo a rastreabilidade respectiva. Essa parte da documentação contém todos os artefatos de requisitos da aplicação reutilizados sem adaptações. Consiste nas semelhanças e nos pontos de variação vinculados, ou seja, vinculados às variantes selecionadas.",
      "O modelo de variabilidade de aplicação descreve o modelo de variabilidade de aplicação com as variantes selecionadas, ou seja, com as ligações de variabilidade.",
      "Os deltas do modelo de variabilidade são incluídos no modelo de variabilidade de aplicação e a rastreabilidade para os elementos do modelo de variabilidade original.",
      "A relação dos artefatos de requisitos de aplicação para as variantes selecionadas no modelo de variabilidade do aplicativo captura a rastreabilidade entre os requisitos e as variantes selecionadas para a aplicação.",
      "Os deltas de requisitos, incluindo os traços para os artefatos de requisitos de domínio originais, contêm todos os artefatos de requisitos que são novos ou que foram modificados especificamente para o aplicativo."
     ]
    },
    {
     "t": "p",
     "html": "Os rastreamentos de artefatos de requisitos de domínio contidos na especificação de requisitos de aplicação são um meio essencial para dar suporte à reutilização de artefatos de domínio no design de aplicação, na realização de aplicação e no teste do aplicativo."
    },
    {
     "t": "ul",
     "items": [
      "As vinculações da variabilidade nos artefatos de requisitos de aplicação fornecem a base para derivar as ligações para pontos de variação na arquitetura de referência, nos componentes e nos artefatos de teste.",
      "As vinculações de mudanças no modelo de variabilidade permitem, por exemplo, que o arquiteto de aplicação refine os deltas do modelo de variabilidade em relação à variabilidade arquitetônica."
     ]
    },
    {
     "t": "p",
     "html": "Os rastros dos artefatos de requisitos modificados para os artefatos do domínio original permitem que o arquiteto do aplicativo identifique os artefatos correspondentes da arquitetura de referência e os adapte conforme o necessário."
    }
   ]
  },
  {
   "id": "modulo-1-quiz",
   "modulo": "Módulo 1 · Engenharia de requisitos de aplicação",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "A engenharia de aplicação tem por objetivo definir e documentar os artefatos de requisitos para uma aplicação específica, reutilizando os artefatos de requisitos de domínio. Para isso, interage com outros subprocessos. Assinale, a seguir, a alternativa correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "O gerenciamento de produto define as principais características das aplicações, para todas as aplicações da linha de produtos de software."
      },
      {
       "letra": "B",
       "html": "Apesar de certas características serem específicas de somente algumas aplicações, os artefatos respectivos são definidos na engenharia de requisitos do domínio."
      },
      {
       "letra": "C",
       "html": "Como as características são genéricas para todas as aplicações, os artefatos respectivos são definidos na engenharia de requisitos do domínio."
      },
      {
       "letra": "D",
       "html": "O gerenciamento de produto envia para a engenharia de requisitos da aplicação as sugestões para alterações ou inclusões na lista de features das aplicações."
      },
      {
       "letra": "E",
       "html": "A engenharia de requisitos da aplicação proporciona à engenharia de requisitos do domínio os artefatos de requisitos comuns e variáveis."
      }
     ],
     "correta": "A",
     "explicacao": "O gerenciamento de produto define as principais características das aplicações, para todas as aplicações da linha de produtos de software, e envia para a engenharia de requisitos da aplicação a lista de features das aplicações, recebendo daquele subprocesso as sugestões para alterações ou inclusões nessa lista. Como certas características são específicas de somente algumas aplicações, os artefatos respectivos são definidos na engenharia de requisitos da aplicação."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "A especificação de requisitos de aplicação é a base para os outros subprocessos da engenharia de aplicação e define todos os requisitos de aplicação, sendo de fundamental importância uma documentação precisa. Assinale, a seguir, a alternativa correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "A especificação de requisitos de aplicação não deve incluir os artefatos de requisitos da aplicação que correspondem aos artefatos de requisitos de domínio."
      },
      {
       "letra": "B",
       "html": "Os deltas do modelo de variabilidade devem ser incluídos no modelo de variabilidade do domínio."
      },
      {
       "letra": "C",
       "html": "O modelo de variabilidade de aplicação descreve o modelo de variabilidade do aplicativo com as variantes selecionadas."
      },
      {
       "letra": "D",
       "html": "Os rastreamentos de artefatos de requisitos de aplicação contidos na especificação de requisitos do domínio são um meio essencial para dar suporte à reutilização de artefatos de domínio no design do aplicativo."
      },
      {
       "letra": "E",
       "html": "O modelo de variabilidade de aplicação descreve o modelo de variabilidade do domínio com as variantes selecionadas."
      }
     ],
     "correta": "C",
     "explicacao": "A especificação de requisitos de aplicação inclui os artefatos de requisitos da aplicação que correspondem aos artefatos de requisitos de domínio. Os deltas do modelo de variabilidade são incluídos no modelo de variabilidade do aplicativo, e o modelo de variabilidade de aplicação descreve o modelo de variabilidade do aplicativo com as variantes selecionadas. Os rastreamentos de artefatos de requisitos de domínio contidos na especificação de requisitos da aplicação dão suporte à reutilização de artefatos de domínio no design do aplicativo. O modelo de variabilidade de aplicação descreve o modelo de variabilidade do aplicativo com as variantes selecionadas, ou seja, com as ligações de variabilidade."
    }
   ]
  },
  {
   "id": "interacoes-com-outros-subprocessos-2",
   "modulo": "Módulo 2 · Projeto de aplicação",
   "titulo": "Interações com outros subprocessos",
   "blocos": [
    {
     "t": "p",
     "html": "Assista ao vídeo a seguir para conhecer as interações do projeto da aplicação com outros subprocessos."
    },
    {
     "t": "h3",
     "html": "Inter-relações com a engenharia de requisitos de aplicação"
    },
    {
     "t": "p",
     "html": "Produzir a arquitetura de aplicação, que é uma especialização da arquitetura de referência desenvolvida no design de domínio, vem a ser o principal objetivo do subprocesso de design. Os arquitetos da aplicação vinculam a variabilidade da arquitetura de referência e introduzem alterações específicas da aplicação, de acordo com a especificação de requisitos de aplicação."
    },
    {
     "t": "p",
     "html": "A arquitetura de aplicação é passada para a realização do aplicativo, em que os componentes e interfaces reutilizáveis são montados e os componentes e interfaces específicos do aplicativo são desenvolvidos.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Os subprocessos e artefatos intimamente relacionados ao subprocesso de design de aplicação são destacados na imagem a seguir."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p18_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Subprocessos e artefatos relacionados com o projeto de aplicativo.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Observe os principais fluxos de informações entre o design do aplicativo e seus subprocessos relacionados com mais detalhes."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p19_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Fluxo de informações entre o projeto de aplicativo e outros subprocessos.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "A engenharia de requisitos de aplicação é responsável pelo desenvolvimento da especificação de requisitos de aplicação. A especificação inclui o modelo de variabilidade do aplicativo, bem como todos os requisitos da aplicação, incluindo os requisitos reutilizados dos artefatos do domínio e os requisitos específicos do aplicativo."
    },
    {
     "t": "p",
     "html": "Ele também contém links de rastreabilidade para artefatos de domínio, bem como a relação com variantes selecionadas no modelo de variabilidade. Toda a especificação de requisitos da aplicação é passada para o projeto de aplicação (<em>seta 1</em>)."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p19_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seta 1 O design de aplicativo considera as decisões de compensação feitas na engenharia de requisitos de aplicação, determinando o esforço de realização estimado (<em>seta 2</em>). As decisões de compensação sobre requisitos específicos do aplicativo fazem parte da negociação com as partes interessadas no subprocesso de engenharia de requisitos de aplicação."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p20_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true,
     "legenda": "Seta 2"
    },
    {
     "t": "h3",
     "html": "Inter-relações com design de domínio"
    },
    {
     "t": "p",
     "html": "O design de domínio desenvolve a arquitetura de referência, a base para a arquitetura de aplicação. O arquiteto de aplicação associa a variabilidade arquitetônica de acordo com as vinculações definidas no modelo de variabilidade de aplicação. A seleção de artefatos de domínio reutilizável indica os artefatos de domínio reutilizáveis (<em>seta 3</em>)."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p20_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seta 3 O design de aplicativo fornece feedback por meio de solicitações de alterações e inclusões no design, que podem levar a uma melhoria da arquitetura de referência. Além disso, o design de aplicação também cria artefatos de design, que precisam ser reprojetados para flexibilidade e reutilização e incorporados à plataforma, para design de domínio (<em>seta 4</em>)."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p21_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true,
     "legenda": "Seta 4"
    },
    {
     "t": "h3",
     "html": "Inter-relação com a realização de aplicação"
    },
    {
     "t": "p",
     "html": "A realização de aplicação constrói o aplicativo com base na arquitetura de aplicação recebida do design de aplicação (<em>seta 5</em>). A arquitetura de aplicação determina a estrutura bem como as regras de como construí-lo, que estão contidas na textura."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p21_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seta 5 A arquitetura também determina a configuração de componentes e interfaces de domínio reutilizados que fazem parte do aplicativo, bem como sua inter-relação com componentes e interfaces específicos."
    },
    {
     "t": "p",
     "html": "A realização de aplicação fornece feedback sobre todos os tipos de erros de projeto (<em>seta 6</em>) que surgem durante a realização e precisam ser resolvidos pelo design de aplicação. Isso inclui, entre os erros normais de projeto, componentes e interfaces que não são reutilizáveis, e configurações que não funcionam corretamente."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p22_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true,
     "legenda": "Seta 6"
    }
   ]
  },
  {
   "id": "desenvolvimento-da-arquitetura-da-aplicacao",
   "modulo": "Módulo 2 · Projeto de aplicação",
   "titulo": "Desenvolvimento da arquitetura da aplicação",
   "blocos": [
    {
     "t": "p",
     "html": "A seguir, apresentaremos o desenvolvimento da arquitetura da aplicação. Assista ao próximo vídeo."
    },
    {
     "t": "h3",
     "html": "Modelagem especí fi ca da aplicação"
    },
    {
     "t": "p",
     "html": "Um arquiteto de aplicativos tem responsabilidades semelhantes às do arquiteto tradicional, tais como: <em>abstração</em>, <em>modelagem</em>, <em>simulação</em> e <em>prototipagem</em>. Entretanto, todas essas atividades devem ser executadas apenas para as partes específicas do aplicativo. A arquitetura de referência inclui muitas decisões que podem ser reutilizadas na engenharia de aplicação. O arquiteto de aplicativos começa com a arquitetura de referência e a especializa para a arquitetura do aplicativo. Os modelos de arquitetura de referência são especializados por meio da associação de variantes, de acordo com as associações no modelo de variabilidade do aplicativo e pela inclusão de partes específicas do aplicativo."
    },
    {
     "t": "p",
     "html": "No design de aplicação são introduzidas abstrações necessárias para a aplicação específica em questão, ou seja, o arquiteto adiciona abstrações para aspectos específicos da aplicação que não são cobertos pelos artefatos de domínio.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "As abstrações adicionais, geralmente, estão relacionadas a requisitos específicos do aplicativo –especialmente quando há requisitos de qualidade muito rígidos, novas abstrações de aplicativos precisam ser introduzidas."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Se os requisitos de desempenho do aplicativo forem mais rigorosos do que os definidos na linha de produtos, o arquiteto do aplicativo adiciona abstrações para sincronização e comunicação de threads. Também no caso em que a aplicação suporta um recurso que não é fornecido pela linha de produtos, são adicionadas abstrações relacionadas ao novo recurso. As abstrações da arquitetura do aplicativo devem ser integradas com as abstrações definidas na arquitetura de referência para obter uma arquitetura de aplicativo consistente. As abstrações específicas do aplicativo têm conexões com os conceitos e modelos definidos pela arquitetura de referência, e modelos específicos de aplicativos são criados para estabelecer e lidar com essas conexões. Modelos adicionais são criados para acomodar preocupações específicas do aplicativo, como comportamento específico ou requisitos de qualidade específicos. Como a arquitetura do aplicativo é mais concreta que a arquitetura de referência, simulações mais realistas podem ser realizadas. Os arquitetos de aplicativos empregam simulações para obter uma visão das propriedades de uma configuração específica e avaliar variantes específicas do aplicativo."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Simulações de desempenho podem ser usadas para determinar a configuração que melhor atende aos requisitos de desempenho específicos do aplicativo. Quanto à simulação, a prototipagem pode ser mais concreta no nível do aplicativo e se relacionar com seus requisitos específicos."
    },
    {
     "t": "h3",
     "html": "Vinculação de variantes"
    },
    {
     "t": "p",
     "html": "As variantes devem ser vinculadas aos pontos de variação da arquitetura de referência, conforme definido no modelo de variabilidade do aplicativo. Se é um trabalho fácil ou não, decorre da qualidade da arquitetura de referência. Isso depende dos seguintes fatores:"
    },
    {
     "t": "ul",
     "items": [
      "A forma como a customização em massa é incorporada, o que determina quais estilos, estruturas e padrões são usados para lidar com a variabilidade.",
      "As abstrações utilizadas, determinando quais pontos de variação e variantes estão disponíveis.",
      "A rastreabilidade entre a variabilidade em artefatos de requisitos de domínio e a arquitetura de referência."
     ]
    },
    {
     "t": "p",
     "html": "O uso de artefatos de domínio reutilizáveis serve para reduzir ao máximo o trabalho de realização do aplicativo. A arquitetura de referência determina componentes e interfaces comuns. Ao vincular os pontos de variação, o arquiteto de aplicativos seleciona artefatos de design de domínio adicionais que podem ser reutilizados. Se nenhum artefato de domínio estiver disponível, o arquiteto do aplicativo deve definir um específico do aplicativo a ser realizado durante a realização do aplicativo. Certas variantes devem ser realizadas apenas para uma única aplicação. Podem envolver novos componentes ou interfaces, mas às vezes também partes maiores da estrutura, como configurações de componentes e interfaces, novos padrões e até novas estruturas. Veja, a seguir, a descrição de mais alguns processos importantes."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Determinando a configuração",
       "html": "A configuração específica dos componentes em uma aplicação é o resultado da associação dos pontos de variação com as variantes selecionadas. Certos componentes de domínio não são necessários no aplicativo e, portanto, estão ausentes. Se diferentes variantes realizadas em diferentes componentes de plug-in estiverem presentes simultaneamente na aplicação, será necessário mais de um plug-in. Os componentes específicos do aplicativo são projetados como plugins adicionais, se possível, sendo conectados nos locais planejados para eles na arquitetura de referência."
      },
      {
       "t": "cartao",
       "titulo": "Seleção consistente de variantes de componentes",
       "html": "No projeto do aplicativo é decidido quais variantes têm consequências globais no aplicativo. Como as informações sobre variantes são distribuídas pelos diferentes componentes, deve-se tomar cuidado para selecionar uma configuração consistente de variantes de componentes. Parte da variabilidade da linha de produtos lida com as especificidades de hardware da aplicação, como tamanho da memória e quantidade de hardware periférico. As variações específicas de hardware são limitadas pela seleção dos componentes apropriados ou pela definição dos parâmetros de configuração de um ou mais componentes com os valores adequados."
      },
      {
       "t": "cartao",
       "titulo": "Feedbacks do projeto da aplicação",
       "html": "As variantes do projeto da aplicação também podem ser usadas em outros aplicativos. Isso vale para outras soluções técnicas fornecidas pelo arquiteto de aplicativos, que discute com o arquiteto do domínio para identificar possíveis artefatos reutilizáveis que possam ter um escopo mais amplo do que o presente aplicativo. Em muitos casos, os artefatos são produzidos primeiro para uma única aplicação. Se tudo funcionar bem e o gerenciamento do produto decidir que os novos artefatos devem ser integrados aos artefatos do domínio, o arquiteto do domínio assume e cuida de um redesenho para tornar os artefatos reutilizáveis."
      }
     ]
    }
   ]
  },
  {
   "id": "esforco-e-custo-de-variantes",
   "modulo": "Módulo 2 · Projeto de aplicação",
   "titulo": "Esforço e custo de variantes",
   "blocos": [
    {
     "t": "p",
     "html": "No vídeo a seguir, o esforço e o custo de variantes são abordados."
    },
    {
     "t": "p",
     "html": "O custo de selecionar uma variante para a arquitetura do aplicativo depende do que deve ser feito para realizá-la. Esses custos são enquadrados em categorias, veja os detalhes a seguir."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Categoria A",
       "html": "Nenhum esforço de adaptação: o custo é pequeno por ser realizada na plataforma. O principal custo e o esforço são causados pela determinação dos parâmetros corretos."
      },
      {
       "t": "cartao",
       "titulo": "Categoria B",
       "html": "Esforços moderados de adaptação: o custo e o esforço de desenvolvimento são moderados quando os componentes específicos do aplicativo fornecem e usam apenas interfaces específicas de domínio. No caso em que componentes específicos da aplicação precisam ser desenvolvidos, os custos, geralmente, são muito mais altos."
      },
      {
       "t": "cartao",
       "titulo": "Categoria C",
       "html": "Esforços de adaptação altos: em muitos casos, a realização da aplicação pode usar outros componentes como modelos para os componentes específicos do aplicativo. No caso em que uma grande parte da nova estrutura deve ser fornecida, os custos e o esforço são normalmente altos, pois novas interfaces devem ser fornecidas e realizadas. Além disso, simulação e validação devem ser executadas antes que a arquitetura do aplicativo seja concluída."
      },
      {
       "t": "cartao",
       "titulo": "Categoria D",
       "html": "Esforços de adaptação muito altos: quando grandes partes da arquitetura precisam ser adicionadas, as mudanças podem ser muito grandes, de tal modo que não podem ser realizadas usando a arquitetura de referência. Por exemplo, a introdução de um novo framework suportando um novo recurso (ou uma variante)."
      }
     ]
    },
    {
     "t": "p",
     "html": "Determinados fatores influenciam o esforço e os custos necessários para a seleção de variantes para a arquitetura do aplicativo. Tais fatores estão enumerados a seguir."
    },
    {
     "t": "ul",
     "items": [
      "Número de novos componentes a serem realizados.",
      "Número de interfaces a serem realizadas.",
      "Número de pequenos componentes e adaptações de interface – cuidado para que grandes componentes e adaptações de interface não custem quase o mesmo ou até mais do que escrever um novo.",
      "Simulações para verificar o comportamento correto de adaptações e ampliações – a necessidade de simulação de fato depende do tipo de mudança, mas quando novos requisitos de qualidade estão envolvidos, a simulação é muitas vezes inevitável.",
      "Adaptações a aspectos transversais – isso pode exigir adaptações para todos ou para muitos componentes. Pode exigir a adição de novas interfaces a serem fornecidas ou usadas por muitos componentes. Normalmente, isso também envolve custos de simulações ou outras formas de verificação.",
      "Testes a serem realizados em componentes reutilizados e configurações.",
      "Testes a serem realizados em novos componentes – isso exige mais esforço, pois novos casos de teste precisam ser criados."
     ]
    },
    {
     "t": "p",
     "html": "Para estimar o esforço e os custos, a organização pode ter números padronizados que se aplicam à maioria das situações. Em situações específicas, a organização pode ter que adaptar esses custos."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Se uma mudança não difere muito de outra, os custos podem ser menores. Se um novo design completo tiver que ser introduzido, os custos podem ser estimados mais altos. O custo da introdução de uma nova variante é comunicado aos engenheiros de requisitos e outras partes interessadas, que, no final, decidem se os custos valem o que proporcionarão. Se os custos forem muito altos, as adaptações dos requisitos de aplicação podem levar a custos de desenvolvimento acessíveis. Nos casos em que o aplicativo é usado como banco de testes para um novo recurso, custos adicionais podem ser aceitáveis para a organização, pois o novo recurso também pode ser reutilizado em futuras aplicações da linha de produtos."
    }
   ]
  },
  {
   "id": "modulo-2-quiz",
   "modulo": "Módulo 2 · Projeto de aplicação",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "A arquitetura de aplicação, uma especialização da arquitetura de referência desenvolvida no design de domínio, é o principal objetivo do subprocesso de design de aplicação. Assinale, a seguir, a alternativa correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Os componentes e interfaces reutilizáveis são montados na engenharia de requisitos da aplicação."
      },
      {
       "letra": "B",
       "html": "A arquitetura do domínio é passada para o design do aplicativo."
      },
      {
       "letra": "C",
       "html": "A arquitetura do aplicativo é passada para a realização do aplicativo."
      },
      {
       "letra": "D",
       "html": "A engenharia de requisitos da aplicação é responsável pelo desenvolvimento da especificação de requisitos do domínio."
      },
      {
       "letra": "E",
       "html": "A especificação de requisitos de aplicação inclui o modelo de variabilidade do aplicativo, mas não todos os requisitos da aplicação."
      }
     ],
     "correta": "C",
     "explicacao": "Os componentes e interfaces reutilizáveis são montados e os componentes e interfaces específicos do aplicativo desenvolvidos na realização do aplicativo. A arquitetura do aplicativo é passada para a realização do aplicativo. A engenharia de requisitos da aplicação é responsável pelo desenvolvimento da especificação de requisitos da aplicação, e a especificação de requisitos de aplicação inclui o modelo de variabilidade do aplicativo bem como todos os requisitos da aplicação."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "Um arquiteto de aplicativos e um arquiteto tradicional têm responsabilidades semelhantes, tais como: abstração, modelagem, simulação e prototipagem. Mas, no caso do arquiteto de aplicativos, todas essas atividades devem ser executadas apenas para as partes específicas do aplicativo. Em relação ao desenvolvimento da arquitetura da aplicação, assinale, a seguir, a alternativa correta.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Nada do que é decidido em relação à arquitetura de referência pode ser reutilizado na engenharia da aplicação."
      },
      {
       "letra": "B",
       "html": "Tudo o que é decidido em relação à arquitetura de referência pode ser reutilizado na engenharia da aplicação."
      },
      {
       "letra": "C",
       "html": "O arquiteto de aplicativos começa com a arquitetura do aplicativo e a especializa para a arquitetura de referência."
      },
      {
       "letra": "D",
       "html": "Requisitos de qualidade muito rígidos não demandam a introdução de novas abstrações de aplicativos."
      },
      {
       "letra": "E",
       "html": "No design da aplicação são introduzidas abstrações necessárias para a aplicação específica em questão."
      }
     ],
     "correta": "E",
     "explicacao": "A arquitetura de referência inclui muitas decisões que podem ser reutilizadas na engenharia da aplicação. O arquiteto de aplicativos começa com a arquitetura de referência e a especializa para a arquitetura do aplicativo. Quando há requisitos de qualidade muito rígidos, novas abstrações de aplicativos precisam ser introduzidas. As abstrações necessárias para a aplicação específica são introduzidas no design da aplicação."
    }
   ]
  },
  {
   "id": "interacoes-com-outros-subprocessos-3",
   "modulo": "Módulo 3 · Realização de aplicação",
   "titulo": "Interações com outros subprocessos",
   "blocos": [
    {
     "t": "p",
     "html": "Assista ao vídeo a seguir para conhecer as interações da realização da aplicação com outros subprocessos."
    },
    {
     "t": "h3",
     "html": "Inter-relação com o design de aplicação"
    },
    {
     "t": "p",
     "html": "Desenvolver aplicativos que possam ser testados e levados ao mercado após garantir uma qualidade suficiente é o principal objeto da realização de aplicação. Esse subprocesso fornece o design detalhado e a implementação de componentes específicos da aplicação e os configura com as variantes corretas dos ativos de domínio em aplicativos. Seus principais resultados são componentes e interfaces específicos do aplicativo, as variantes selecionadas de componentes reutilizados e a configuração. Os subprocessos e artefatos intimamente relacionados ao subprocesso de realização da aplicação estão destacados na imagem a seguir."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p28_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Subprocessos e artefatos relacionados à realização do aplicativo.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Os principais fluxos de informações entre a realização da aplicação e seus subprocessos relacionados estão descritos na imagem a seguir."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p29_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Fluxo de processos entre realização de aplicação e outros subprocessos.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "O design de aplicativo fornece a arquitetura do aplicativo para a realização de aplicativo. A arquitetura determina a configuração de componentes e interfaces, os quais são reutilizados da plataforma ou projetados especificamente para o aplicativo considerado (<em>seta 1</em>)."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p29_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seta 1 A realização de aplicação fornece um feedback em relação a todos os tipos de erros de projeto (<em>seta 2</em>) descobertos durante a realização e que precisam ser corrigidos pelo projeto do aplicativo. Um exemplo de tal erro é uma configuração que não funciona corretamente."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p30_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true,
     "legenda": "Seta 2"
    },
    {
     "t": "h3",
     "html": "Inter-relação com o teste de aplicação"
    },
    {
     "t": "p",
     "html": "A realização da aplicação entrega um aplicativo completo (primeiro ponto da <em>seta 3</em>), pronto para teste. O teste da aplicação executa testes de unidade, integração e sistema com base nos requisitos de aplicação, design e artefatos de realização (ou seja, o design detalhado de componentes e interfaces)."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p30_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seta 3 A realização da aplicação suporta o teste do aplicativo fornecendo as descrições da interface necessárias (segundo ponto da <em>seta 3</em>), por exemplo, para o teste de unidade."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p31_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seta 3 Como feedback, a realização da aplicação obtém resultados de teste, incluindo a aceitação ou rejeição do aplicativo, e relatórios de problemas descrevendo de que forma o item de teste falha (<em>seta 4</em>). O feedback é usado para melhorar o aplicativo até que a aceitação seja alcançada."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p31_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seta 4 Além disso, os testes de aplicativos relatam os defeitos nas descrições de interface detectados, pois dificultam o desenvolvimento de casos de teste."
    },
    {
     "t": "h3",
     "html": "Inter-relação com realização de domínio"
    },
    {
     "t": "p",
     "html": "A entrada para a realização da aplicação a partir da realização do domínio (<em>seta 5</em>) consiste em componentes e interfaces reutilizáveis projetados, implementados e prontos para reutilização."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p32_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seta 5 As interfaces são reutilizadas sem alterações, mas os componentes geralmente têm pontos de variação internos, que precisam ser vinculados. Para poder integrar esses artefatos em um aplicativo, a realização de domínio também fornece suporte à configuração."
    },
    {
     "t": "p",
     "html": "O feedback fornecido pela realização da aplicação é feito por meio de solicitações de realização adicional e alterada (primeiro ponto da <em>seta 6</em>). As solicitações dizem respeito à funcionalidade ou qualidade que deve ser fornecida pela plataforma. Além disso, a realização da aplicação desenvolve componentes e interfaces específicos do aplicativo para possíveis integrações aos artefatos de domínio (segundo ponto da <em>seta 6</em>)."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p32_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": true,
     "legenda": "Seta 6, Seta 6"
    }
   ]
  },
  {
   "id": "configuracao-e-realizacao-de-componentes-especif",
   "modulo": "Módulo 3 · Realização de aplicação",
   "titulo": "Configuração e realização de componentes específicos da aplicação",
   "blocos": [
    {
     "t": "h2",
     "html": "Con fi guração e realização de componentes especí fi cos da"
    },
    {
     "t": "p",
     "html": "Trataremos da configuração e da realização de componentes específicos da aplicação no próximo vídeo. Assista!"
    },
    {
     "t": "h3",
     "html": "Con fi guração"
    },
    {
     "t": "p",
     "html": "Muitas interfaces entre os componentes de um aplicativo são interfaces de domínio reutilizáveis. A maioria dos componentes do aplicativo as utilizam, pois são um meio importante para suportar a textura e implementar pontos de variação, já que diferentes variantes de um único componente geralmente exigem e fornecem as mesmas interfaces."
    },
    {
     "t": "p",
     "html": "Os componentes de domínio reutilizáveis costumam ter pontos de variação internos, e a realização de domínio fornece mecanismos para dar suporte à seleção de variantes."
    },
    {
     "t": "p",
     "html": "As variantes internas a um componente podem ser selecionadas, por exemplo, por associações de parâmetros. Guiada pela arquitetura do aplicativo e por seu modelo de variabilidade, a realização da aplicação seleciona as variantes apropriadas dos componentes para fazer parte do aplicativo. Para cada componente reutilizável, a realização da aplicação determina a escolha certa dos parâmetros do componente para vincular a variante necessária."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Em muitos casos, vários componentes precisam conhecer o mesmo tipo de informação, o que pode resultar em muita redundância no conjunto de parâmetros. Como o erro humano no fornecimento dos parâmetros pode levar a inconsistências, a realização da aplicação precisa acompanhar os parâmetros e seus relacionamentos para manter consistente a configuração dos componentes. A qualidade da arquitetura de referência e os designs de componentes resultantes determinam se é uma tarefa simples ou complexa selecionar os parâmetros dos componentes de forma consistente. Para reduzir a redundância de parâmetros, o projeto e a realização do domínio podem introduzir componentes de configuração ou empregar suporte de ferramentas."
    },
    {
     "t": "h3",
     "html": "Realização de componentes especí fi cos da aplicação"
    },
    {
     "t": "p",
     "html": "Os componentes específicos da aplicação são realizados da mesma forma que na engenharia de sistema único, mas, em muitos casos, as interfaces de domínio podem ser reutilizadas para componentes específicos do aplicativo."
    },
    {
     "t": "callout",
     "titulo": "Exemplo",
     "html": "Um componente de plug-in específico do aplicativo deve transportar todas as interfaces determinadas pela arquitetura de domínio para tal plug-in. Sempre que não houver um componente de domínio reutilizável adequado disponível, componentes e interfaces específicos do aplicativo são necessários. Tornar os componentes específicos do aplicativo reutilizáveis não é de interesse para o desenvolvedor, cujo foco está em apenas um único aplicativo. Se o"
    },
    {
     "t": "p",
     "html": "componente tiver que ser integrado aos artefatos do domínio, a realização do domínio assume em um momento apropriado, não atrapalhando a realização do aplicativo. No entanto, um componente de aplicativo pode se assemelhar a componentes de domínio já existentes. Por exemplo, pode ser que o componente do aplicativo e alguns componentes reutilizáveis sejam variantes de um ponto de variação comum. Nesse caso, é uma boa ideia usar o design das variantes existentes como entrada para o design da nova variante."
    }
   ]
  },
  {
   "id": "construindo-a-aplicacao",
   "modulo": "Módulo 3 · Realização de aplicação",
   "titulo": "Construindo a aplicação",
   "blocos": [
    {
     "t": "p",
     "html": "Observe, no vídeo seguinte, como se realiza o processo de construção da aplicação."
    },
    {
     "t": "p",
     "html": "A tarefa final da realização da aplicação é a realização da configuração que é realmente entregue como o aplicativo. As variantes de componentes devem ser compiladas, vinculadas e implantadas no hardware real. Em todas essas etapas, a variabilidade pode ser limitada, dependendo do mecanismo de configuração usado. Uma variante de componente é realizada como uma coleção de arquivos, que abrange arquivos de códigofonte, arquivos de cabeçalho e definições de parâmetros. As interfaces, geralmente, são realizadas em um ou mais arquivos de cabeçalho. Esses arquivos são necessários para as interfaces, a fim de poder compilar a variante do componente."
    },
    {
     "t": "p",
     "html": "Observe que as interfaces fornecidas não precisam ser incluídas. A vinculação combina as variantes do componente com executáveis ou bibliotecas de vínculo dinâmico. O aplicativo é composto por um ou mais executáveis e bibliotecas de links dinâmicos."
    },
    {
     "t": "p",
     "html": "Como na engenharia de sistema único, ao longo do tempo, componentes e interfaces existem em várias versões. As novas versões originam-se da manutenção, bem como da incorporação de novos requisitos. A última situação ocorre especialmente se um componente for usado para mais de um aplicativo, que é a situação normal para ativos de plataforma. A seleção de variantes de componentes também deve levar em consideração a versão a ser usada. Uma versão posterior, geralmente, é melhor em relação à qualidade do componente."
    },
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "No entanto, é possível que uma nova versão de um componente não possa ser introduzida em um aplicativo, pois não é capaz de interagir com outros componentes. Isso pode ser devido a mudanças na funcionalidade, mudanças no suporte de qualidade e mudanças nas interfaces, por exemplo. Além disso, pode ser que o aplicativo tenha uma combinação de componentes que ainda não tenha sido exaustivamente testada. Durante os testes de integração e a manutenção em campo, são emitidos relatórios de problemas. A engenharia de aplicação é responsável por resolver os problemas relatados. Quando os problemas estão relacionados a componentes e interfaces específicos do aplicativo, é responsabilidade da realização da aplicação corrigi-los. No entanto, quando o problema está relacionado a artefatos de domínio, o relatório do problema deve ser assumido pela engenharia de domínio para correção."
    }
   ]
  },
  {
   "id": "modulo-3-quiz",
   "modulo": "Módulo 3 · Realização de aplicação",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "A realização de aplicação é o terceiro subprocesso da engenharia de aplicação, tendo alguns objetivos bem específicos. São objetivos da realização de aplicação, exceto",
     "alternativas": [
      {
       "letra": "A",
       "html": "desenvolver aplicações que possam ser testadas."
      },
      {
       "letra": "B",
       "html": "detalhar e refinar o projeto e implementar componentes específicos da aplicação."
      },
      {
       "letra": "C",
       "html": "desenvolver componentes de domínio que possam ser testados e levados ao mercado."
      },
      {
       "letra": "D",
       "html": "configurar componentes de projeto conforme as variantes adequadas a partir dos ativos do domínio."
      },
      {
       "letra": "E",
       "html": "levar ao mercado aplicações, após assegurar a qualidade suficiente."
      }
     ],
     "correta": "C",
     "explicacao": "Os objetivos da realização da aplicação são: desenvolver aplicações que possam ser testadas pelo teste da aplicação, de maneira que possam ser levadas ao mercado com a qualidade suficiente; e detalhar e refinar o projeto; e implementar componentes específicos da aplicação, configurando esses componentes conforme as variantes adequadas a partir dos ativos do domínio."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "A realização de aplicação se relaciona com alguns subprocessos, tanto da engenharia de domínio quanto da engenharia de aplicação. Assinale a seguir a opção que só contém subprocessos com os quais a realização da aplicação se relaciona.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Teste de aplicação e realização de domínio."
      },
      {
       "letra": "B",
       "html": "Teste de domínio e realização de domínio."
      },
      {
       "letra": "C",
       "html": "Projeto de domínio, teste de aplicação e realização de domínio."
      },
      {
       "letra": "D",
       "html": "Projeto de aplicação, teste de domínio e realização de domínio."
      },
      {
       "letra": "E",
       "html": "Projeto de aplicação, teste de aplicação e realização de domínio."
      }
     ],
     "correta": "E",
     "explicacao": "A realização da aplicação se relaciona diretamente, enviando e recebendo artefatos e informações, com os subprocessos projeto de aplicação, teste da aplicação e realização do domínio."
    }
   ]
  },
  {
   "id": "interacoes-com-outros-subprocessos-4",
   "modulo": "Módulo 4 · Teste de aplicação",
   "titulo": "Interações com outros subprocessos",
   "blocos": [
    {
     "t": "p",
     "html": "Assista ao vídeo a seguir para conhecer as interações do teste de aplicação com outros subprocessos."
    },
    {
     "t": "h3",
     "html": "Inter-relação com engenharia de requisitos de aplicação"
    },
    {
     "t": "p",
     "html": "Os subprocessos e artefatos intimamente relacionados ao subprocesso de teste de aplicação são destacados na imagem a seguir."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p37_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Subprocessos e artefatos relacionados ao teste de aplicação.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "O <em>teste de aplicação</em> reutiliza artefatos de teste de domínio. O <em>teste de unidade</em> no teste de aplicativos requer entrada da realização do aplicativo; o <em>teste de integração</em> requer entrada do design do aplicativo; e o <em>teste do</em> <em>sistema</em> é realizado com base nos requisitos da aplicação. Os resultados dos testes de aplicação são fornecidos como feedback para os subprocessos relacionados. A imagem a seguir mostra os fluxos de informações entre o teste do aplicativo e os subprocessos relacionados."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p38_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Fluxo de processos entre o teste da aplicação e outros subprocessos.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "O teste da aplicação valida o aplicativo criado em relação à especificação dos requisitos da aplicação (<em>seta 1</em>). O <em>teste de sistema</em> do aplicativo, executado no teste da aplicação, emprega os requisitos da aplicação como referências de teste. O teste deve garantir que o aplicativo cumpra adequadamente os requisitos da aplicação e que nenhum tenha sido omitido."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p38_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seta 1 Além disso, o modelo de variabilidade do aplicativo define as vinculações de variabilidade para o aplicativo e, portanto, as variantes selecionadas para o aplicativo específico."
    },
    {
     "t": "p",
     "html": "O teste de aplicação vincula os pontos de variação nos artefatos de teste de domínio de acordo com as ligações de variabilidade no modelo de variabilidade de aplicação."
    },
    {
     "t": "p",
     "html": "A criação de casos de teste é também uma validação dos requisitos da aplicação. Defeitos de requisitos, como ambíguos ou incompletos, bem como erros na configuração de variantes são relatados à engenharia de requisitos da aplicação (<em>seta 2</em>). Os engenheiros devem corrigir esses defeitos antes da conclusão do teste."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p39_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true,
     "legenda": "Seta 2"
    },
    {
     "t": "h3",
     "html": "Inter-relação com o projeto de aplicação"
    },
    {
     "t": "p",
     "html": "O projeto de aplicação determina a arquitetura do aplicativo, incluindo sua estrutura estática e seu comportamento dinâmico. A arquitetura de aplicação (<em>seta 3</em>) é usada como entrada para o <em>teste de</em> <em>integração</em> do aplicativo."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p39_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seta 3 Devido à vinculação dos pontos de variação, todos os componentes do aplicativo estão disponíveis para teste. Os componentes que fazem parte do aplicativo podem ser separados em componentes que são reutilizados dos artefatos de domínio e em componentes específicos do aplicativo, que englobam componentes de domínio modificados e componentes específicos do aplicativo recém-desenvolvidos. Durante o <em>teste de integração</em> do aplicativo, o design é validado."
    },
    {
     "t": "p",
     "html": "Os engenheiros de teste devem garantir que a variabilidade no projeto tenha sido vinculada corretamente e que o projeto do aplicativo seja testável.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Sempre que o engenheiro não puder determinar completamente os casos de <em>teste de integração</em> e os dados necessários para um caso de teste, uma incompletude ou ambiguidade terá sido detectada. Quaisquer defeitos nos artefatos de design (<em>seta 4</em>) detectados no teste do aplicativo são relatados de volta ao design do aplicativo."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p40_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true,
     "legenda": "Seta 4"
    },
    {
     "t": "h3",
     "html": "Inter-relação com a realização de aplicação"
    },
    {
     "t": "p",
     "html": "A realização de aplicação constrói o aplicativo e fornece as descrições da interface a serem usadas como referências de teste para o <em>teste de unidade</em> do aplicativo (<em>seta 5</em>). O <em>teste de unidade</em> do aplicativo valida os componentes recentemente desenvolvidos ou modificados pela realização do aplicativo, mas também repete os testes já realizados no teste de domínio."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p40_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seta 5 O <em>teste da aplicação</em> relata todos os resultados do teste, juntamente com relatórios de problemas, bem como os defeitos descobertos nas descrições da interface, de volta à realização do aplicativo (<em>seta 6</em>). Os resultados do teste capturam quais casos de teste foram executados e se o objeto em teste passou ou falhou no teste. Os relatórios de problemas capturam os desvios de comportamento observados em relação ao comportamento esperado, de acordo com a referência de teste."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p41_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true,
     "legenda": "Seta 6"
    },
    {
     "t": "h3",
     "html": "Inter-relação com o teste de domínio"
    },
    {
     "t": "p",
     "html": "Para evitar o desenvolvimento de testes do zero para cada aplicativo, o teste de domínio fornece testes de aplicativos com artefatos de teste reutilizáveis (<em>seta 7</em>). Para realizar os testes, os engenheiros de teste da aplicação devem vincular os pontos de variação nos projetos de teste de domínio, de acordo com o modelo de variabilidade da aplicação."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p41_2.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Seta 7 Quaisquer defeitos nos próprios artefatos de teste de domínio são relatados de volta e artefatos de teste específicos do aplicativo criados durante a testagem podem ser passados para o teste de domínio, para serem integrados aos artefatos de testes de domínio, caso sejam relevantes para mais de um aplicativo (<em>seta</em> <em>8</em>)."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p42_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": true,
     "legenda": "Seta 8"
    }
   ]
  },
  {
   "id": "reuso-dos-artefatos-de-testes-de-dominio",
   "modulo": "Módulo 4 · Teste de aplicação",
   "titulo": "Reúso dos artefatos de testes de domínio",
   "blocos": [
    {
     "t": "p",
     "html": "O reúso dos artefatos de testes de domínio é abordado no vídeo a seguir."
    },
    {
     "t": "h3",
     "html": "Lidando com a variabilidade"
    },
    {
     "t": "p",
     "html": "A ideia-chave de estabelecer a reutilização de artefatos de teste é desenvolvê-los uma vez para toda a linha de produtos, incluí-los nos artefatos de domínio e reutilizá-los para várias aplicações. Para alcançar um grau suficiente de reutilização, os artefatos de teste de domínio devem ser reutilizados para partes comuns e variáveis do aplicativo. Se a estratégia de testes de domínio for a <em>estratégia da similaridade e do reúso (ESR)</em>, o teste de domínio prepara os casos de teste com partes comuns e variáveis explícitas."
    },
    {
     "t": "callout",
     "titulo": "Comentário",
     "html": "Os casos de teste para peças comuns podem ser reutilizados como estão. Mas para casos de testes que contêm variabilidade, os pontos de variação devem ser vinculados de acordo com o modelo de variabilidade do aplicativo, antes que possam ser executados. Se a <em>estratégia de aplicativo de exemplo (EAE)</em> for aplicada como estratégia de testes de domínio, os casos de teste desenvolvidos para o aplicativo de amostra podem ser usados como base para o desenvolvimento de casos de teste para o aplicativo em teste. As variantes selecionadas para o aplicativo de amostra são comparadas com as variantes selecionadas para o aplicativo em teste."
    },
    {
     "t": "p",
     "html": "Com base nas diferenças de variabilidade, as adaptações necessárias dos artefatos de teste podem ser determinadas."
    },
    {
     "t": "p",
     "html": "Se forem grandes diferenças, pode ser necessário retrabalho significativo para criar os artefatos de teste do aplicativo. A seguir são apresentados dois pré-requisitos essenciais para estabelecer uma reutilização eficiente de artefatos de teste:"
    },
    {
     "t": "ul",
     "items": [
      "Lidar com a variabilidade",
      "Uso de links de rastreabilidade"
     ]
    },
    {
     "t": "p",
     "html": "Apesar de concentrados em testes de sistema, os princípios básicos apresentados valem para integração e testes de unidade."
    },
    {
     "t": "p",
     "html": "O engenheiro de teste da aplicação deve entender os pontos de variação e variantes definidos nos artefatos de domínio e saber como vincular a variabilidade definida nesses artefatos, pois os artefatos de teste de aplicativo são construídos com base neles."
    },
    {
     "t": "p",
     "html": "Os planos de teste, casos de teste e cenários de casos de teste devem ser adaptados para a aplicação específica, de acordo com o modelo de variabilidade do aplicativo."
    },
    {
     "t": "h3",
     "html": "Uso de links de rastreabilidade"
    },
    {
     "t": "p",
     "html": "Para permitir uma reutilização eficiente de artefatos de teste, é necessário apoiar a recuperação dos casos de teste de domínio aplicáveis. As informações de rastreabilidade capturadas pela engenharia de requisitos da aplicação são usadas para detectar os artefatos de requisitos de domínio reutilizados. A partir do teste de domínio, fica claro qual artefato de teste se relaciona com qual requisito. Assim, com base nos requisitos de domínio, os artefatos reutilizáveis de teste de domínio podem ser recuperados e usados para testar os requisitos da aplicação que correspondem aos requisitos de domínio relacionados aos artefatos de teste de domínio, como visto na imagem a seguir."
    },
    {
     "t": "fig",
     "src": "imagens/lps-tema-05/fig-p43_1.jpg",
     "alt": "Figura do conteúdo",
     "larga": false
    },
    {
     "t": "p",
     "html": "Rastreabilidade entre requisitos e artefatos de testes de sistema.",
     "destaque": true
    },
    {
     "t": "p",
     "html": "A <em>rastreabilidade</em> é a primeira pedra angular para a reutilização estruturada. A segunda pedra angular são as <em>informações delta</em> de requisitos contidas na especificação de requisitos da aplicação. Os deltas são a base para determinar se um caso de teste pode ser reutilizado sem alterações, adaptado ou criado novamente. Uma descrição detalhada do processo para teste de aplicativos define quando registrar e quando usar as informações de rastreamento, e regras claras para registro e uso de informações de rastreamento são necessárias na engenharia de linha de produto de software industrial, para facilitar a reutilização de artefatos de teste de domínio."
    }
   ]
  },
  {
   "id": "testes-relacionados-a-variabilidade",
   "modulo": "Módulo 4 · Teste de aplicação",
   "titulo": "Testes relacionados à variabilidade",
   "blocos": [
    {
     "t": "p",
     "html": "A tarefa do teste da aplicação é validar se o aplicativo está em conformidade com as referências de teste da engenharia de domínio. Isso implica que a vinculação da variabilidade e a configuração realizada no aplicativo sejam verificadas quanto à exatidão. Mais precisamente, deve ser verificado se:"
    },
    {
     "t": "ul",
     "items": [
      "Os aplicativos têm variantes vinculadas que não devem fazer parte do aplicativo.",
      "Variantes que devem ser vinculadas ao aplicativo foram omitidas.",
      "O aplicativo foi configurado de uma maneira que viola as dependências de restrição e/ou variabilidade."
     ]
    },
    {
     "t": "p",
     "html": "Essas situações podem afetar a usabilidade do aplicativo, como veremos a seguir."
    },
    {
     "t": "ul",
     "items": [
      "O cliente pode considerar a variante vinculada erradamente impraticável ou ela pode consumir recursos adicionais e afetar o desempenho do sistema.",
      "A funcionalidade e/ou qualidade relacionada a uma variante omitida ficará ausente no aplicativo.",
      "Se uma dependência &quot;requer&quot; for violada e, portanto, se uma variante exigida por outra variante ou um ponto de variação não estiver incluído no aplicativo, os componentes que exigem essa variante podem não funcionar corretamente.",
      "Se uma dependência &quot;exclui&quot; for violada e, portanto, uma variante que está em conflito com outra variante ou ponto de variação for incluído no aplicativo, os conflitos entre as diferentes variantes podem levar a erros."
     ]
    },
    {
     "t": "p",
     "html": "Testes específicos são necessários para detectar defeitos na vinculação da variabilidade e na configuração de um aplicativo, pois o funcionamento adequado de um aplicativo pode ser afetado por tais defeitos. Dois tipos de testes para detectar defeitos nas vinculações de variabilidade e na configuração de um aplicativo são apresentados a seguir."
    },
    {
     "t": "h3",
     "html": "Teste de ausência de variante"
    },
    {
     "t": "p",
     "html": "Teste que garante que um aplicativo não inclua variantes que não foram definidas para ser incluídas no aplicativo, verificando se apenas as variantes selecionadas são incorporadas ao aplicativo."
    },
    {
     "t": "p",
     "html": "Para verificar se uma variante está presente ou não, o teste pode chamar uma função fornecida pela variante e observar a reação do aplicativo."
    },
    {
     "t": "p",
     "html": "Esse teste afeta todos os níveis ao verificar a ausência de variantes que influenciam o código dentro de um componente (teste de unidade), influenciam componentes inteiros (teste de integração), e influenciam a ausência de variantes nas principais características do sistema (teste de sistema)."
    },
    {
     "t": "h3",
     "html": "Teste de dependência da aplicação"
    },
    {
     "t": "p",
     "html": "Esse teste verifica se o aplicativo está em conformidade com as dependências de restrição e variabilidade especificadas nos modelos de variabilidade do domínio e da aplicação. O teste deve detectar configurações de variantes que não são permitidas de acordo com os modelos de variabilidade de domínio e aplicativo. Essa tarefa pode ser subdividida em duas subtarefas:"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Verificar se a presença de variantes viola Verificar se a ausência de variantes viola quaisquer restrições impostas por alguma restrição",
       "html": "Por exemplo, se possui variabilidade &quot;obrigatória&quot;."
      },
      {
       "t": "cartao",
       "titulo": "dependências de variabilidade e restrição.",
       "html": "Por exemplo, &quot;exclui&quot; dependências de restrição."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Testando a variabilidade em diferentes níveis"
    },
    {
     "t": "p",
     "html": "Conheça, a seguir, diferentes tipos de testes."
    },
    {
     "t": "p",
     "html": "Teste de unidade da aplicação",
     "destaque": true
    },
    {
     "t": "p",
     "html": "O objetivo do teste é validar componentes individuais em relação às especificações do componente. Os engenheiros de teste de aplicativos reutilizam os casos de teste de unidade de domínio para a funcionalidade comum da unidade. É necessário repetir os testes de unidade mesmo para funcionalidades comuns, pois a configuração específica do aplicativo pode influenciar os resultados do teste."
    },
    {
     "t": "p",
     "html": "As partes comuns de um componente podem não funcionar corretamente devido a uma combinação específica de variantes ou a modificações específicas do aplicativo."
    },
    {
     "t": "p",
     "html": "Por exemplo, um plug-in de um sensor de porta, um componente do subsistema de controle de trava de porta, suporta dispositivos de controle aos quais podem ser conectados até oito sensores. Durante o teste de domínio, o plug-in pode ser testado com diferentes configurações de sensores e ser aprovado."
    },
    {
     "t": "p",
     "html": "Os casos de teste de unidade de domínio são executados novamente durante o teste do aplicativo, pois ainda não está claro se o componente do plug-in se comporta corretamente para a configuração específica de sensores necessários para o aplicativo."
    },
    {
     "t": "p",
     "html": "Teste de integração da aplicação",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Seu objetivo é validar as interações entre os componentes do aplicativo. Isso inclui a validação das interações entre componentes comuns, variantes vinculadas de componentes variáveis, bem como componentes específicos do aplicativo."
    },
    {
     "t": "p",
     "html": "Durante o teste de integração do aplicativo, os casos de teste que já foram executados no teste de domínio podem ter que ser reexecutados para validar as interações de todos os componentes no contexto específico do aplicativo. As entradas para o teste de integração do aplicativo são componentes que passaram no teste de unidade do aplicativo. Teste de sistema da aplicação"
    },
    {
     "t": "p",
     "html": "Busca validar se o aplicativo atende a especificação de requisitos da aplicação. Idealmente, todos os requisitos são testados a fim de obter uma avaliação detalhada da qualidade da aplicação. A maioria dos casos de teste do sistema deve ser realizada durante o teste do sistema da aplicação devido à ausência de variantes específicas de aplicação na engenharia de domínio e à configurabilidade de artefatos de domínio."
    },
    {
     "t": "p",
     "html": "Se a estratégia de similaridade e reutilização for aplicada, os engenheiros de teste de aplicativo podem reutilizar artefatos de teste de sistema de domínio predefinidos vinculando as variantes definidas no modelo de variabilidade de aplicativo.",
     "destaque": true
    }
   ]
  },
  {
   "id": "cobertura-e-atividades-do-teste",
   "modulo": "Módulo 4 · Teste de aplicação",
   "titulo": "Cobertura e atividades do teste",
   "blocos": [
    {
     "t": "p",
     "html": "No vídeo seguinte, apresentamos a cobertura e as atividades do teste."
    },
    {
     "t": "h3",
     "html": "Cobertura do teste da aplicação"
    },
    {
     "t": "p",
     "html": "Os diferentes tipos de testes que devem ser executados no teste do sistema aplicativo são baseados em uma classificação dos requisitos da aplicação. Esses requisitos são descritos a seguir."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Artefatos de requisitos comuns reutilizados",
       "html": "Todos os requisitos de aplicativos que são requisitos de domínio comuns reutilizados."
      },
      {
       "t": "cartao",
       "titulo": "Requisitos de variáveis reutilizadas",
       "html": "Todos os requisitos de aplicativos que são requisitos de domínio reutilizados com variabilidade limitada."
      },
      {
       "t": "cartao",
       "titulo": "Requisitos adaptados",
       "html": "Todos os requisitos da aplicação que são reutilizados a partir de requisitos de domínio contendo adaptações específicas do aplicativo."
      },
      {
       "t": "cartao",
       "titulo": "Novos requisitos",
       "html": "Todos os requisitos de aplicativo que são específicos do aplicativo e não são derivados de requisitos de domínio. Confira, a seguir a descrição de dois dos tipos de teste."
      },
      {
       "t": "cartao",
       "titulo": "Teste de comunalidade da aplicação",
       "html": "Esse teste abrange as partes comuns dos modelos de requisitos, garantindo que os requisitos comuns da linha de produtos sejam testados no contexto de uma aplicação. Como casos de teste para requisitos comuns são desenvolvidos e executados em testes de domínio, um componente comum colocado no contexto de uma aplicação específica, com sua seleção específica de variantes, pode falhar mesmo que não tenha mudado. Variáveis ou heranças podem causar tais falhas, mesmo que os componentes tenham sido testados extensivamente. Consequentemente, os casos de teste de domínio para requisitos comuns são reexecutados no teste de aplicativos."
      },
      {
       "t": "cartao",
       "titulo": "Teste de variante de aplicação",
       "html": "Verifica se todas as variantes selecionadas fazem parte do aplicativo e garante o comportamento correto dessas variantes. Os artefatos para o teste de variante de aplicativo podem ser reutilizados a partir de artefatos de teste de domínio. Os engenheiros vinculam as variantes baseadas no modelo de variabilidade do aplicativo."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Testes especí fi cos do aplicativo"
    },
    {
     "t": "p",
     "html": "Lidam com o teste de novos requisitos de aplicação e requisitos de domínio adaptado. Veja a descrição a seguir."
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Teste de modificação do aplicativo",
       "html": "Abrange requisitos adaptados, ou seja, as partes dos modelos de requisitos da aplicação que são versões modificadas dos modelos de requisitos de domínio. Para essa categoria de requisitos não é possível reutilizar os artefatos de teste de domínio sem adaptá-los."
      }
     ]
    },
    {
     "t": "h3",
     "html": "Atividades de teste da aplicação"
    },
    {
     "t": "cartoes",
     "cartoes": [
      {
       "t": "cartao",
       "titulo": "Teste de extensão do aplicativo",
       "html": "Abrange partes dos modelos de requisitos da aplicação que foram desenvolvidas recentemente para um aplicativo específico. Os artefatos de teste para essa categoria de requisitos devem ser criados do zero."
      }
     ]
    },
    {
     "t": "p",
     "html": "A descrição do processo de teste da aplicação fornece orientação para todo o processo de teste de aplicação. Inclui instruções sobre como derivar artefatos de teste da aplicação, a partir de artefatos de teste de domínio. O processo de teste da aplicação consiste em três atividades principais:"
    },
    {
     "t": "p",
     "html": "Planejamento de teste da aplicação",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Durante o seu planejamento, os engenheiros de teste criam um plano de teste da aplicação para a aplicação na linha de produtos. O plano de teste difere de aplicativo para aplicativo. Por exemplo, pode haver algumas variantes que já foram testadas, ou pode haver novos requisitos específicos do aplicativo, que exigem a definição de um novo plano de teste."
    },
    {
     "t": "p",
     "html": "Consequentemente, o esforço necessário para o teste de aplicativos também difere de aplicativo para aplicativo. A estimativa do esforço de teste pode ser baseada em um esquema comum definido pelo teste de domínio, pois a estratégia de teste e o suporte da ferramenta para execução dos testes já foram determinados durante a engenharia de domínio. Especificação de teste da aplicação"
    },
    {
     "t": "p",
     "html": "Durante a especificação do teste da aplicação, os engenheiros de teste criam casos de teste lógicos, casos de teste detalhados, bem como os respectivos cenários de casos de teste para a aplicação. O esforço para a atividade de especificação depende do grau alcançável de reutilização de artefatos de teste de domínio."
    },
    {
     "t": "ul",
     "items": [
      "Para testes de comunalidade de aplicação, casos de teste lógicos e detalhados estão disponíveis no teste de domínio e podem ser reutilizados no teste de aplicativos.",
      "Para testes de variantes de aplicação e, até certo ponto, para testes específicos de aplicação, casos de testes lógicos podem ser reutilizados a partir de artefatos de teste de domínio. Os casos de teste detalhados devem ser desenvolvidos pelos engenheiros de teste de aplicação.",
      "Testes específicos de aplicação devem ser desenvolvidos do zero (incluindo os casos de testes lógicos e detalhados) ou obtidos adaptando artefatos de teste de domínio."
     ]
    },
    {
     "t": "p",
     "html": "Execução de teste da aplicação",
     "destaque": true
    },
    {
     "t": "p",
     "html": "Durante sua execução, os engenheiros de testes da aplicação executam os casos de teste especificados no aplicativo. Eles registram os resultados e concluem os testes determinando as classes de erro. Isso também inclui relatar os defeitos detectados aos outros subprocessos.",
     "destaque": true
    }
   ]
  },
  {
   "id": "modulo-4-quiz",
   "modulo": "Módulo 4 · Teste de aplicação",
   "titulo": "Verificando o aprendizado",
   "blocos": [
    {
     "t": "h2",
     "html": "Veri fi cando o aprendizado"
    },
    {
     "t": "quiz",
     "titulo": "Questão 1",
     "enunciado": "Os testes de aplicação se relacionam com diversos subprocessos, trocando informações e artefatos. Assinale a seguir a opção que contém somente subprocessos com os quais o teste da aplicação se relaciona.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Realização de domínio e design de domínio."
      },
      {
       "letra": "B",
       "html": "Engenharia de requisitos de aplicação e design de domínio."
      },
      {
       "letra": "C",
       "html": "Realização de aplicação e realização de domínio."
      },
      {
       "letra": "D",
       "html": "Engenharia de requisitos de aplicação e realização de aplicação."
      },
      {
       "letra": "E",
       "html": "Teste de domínio e realização de domínio."
      }
     ],
     "correta": "D",
     "explicacao": "O subprocesso de teste da aplicação se relaciona com todos os subprocessos da engenharia de aplicação (engenharia de requisitos de aplicação, design de aplicação e realização de aplicação), além de se relacionar com o teste de domínio, único subprocesso da engenharia de domínio com o qual se relaciona."
    },
    {
     "t": "quiz",
     "titulo": "Questão 2",
     "enunciado": "O teste de aplicação tem por objetivo validar se o aplicativo está em conformidade com as referências de teste da engenharia de domínio. Isso exige que a vinculação da variabilidade e a configuração realizada no aplicativo sejam verificadas quanto à exatidão. Assinale a opção que apresenta os dois tipos de testes para detectar defeitos nas vinculações de variabilidade e na configuração de um aplicativo.",
     "alternativas": [
      {
       "letra": "A",
       "html": "Testes de dependência de domínio e testes ausência de aplicação."
      },
      {
       "letra": "B",
       "html": "Testes de ausência de domínio e testes dependência de aplicação."
      },
      {
       "letra": "C",
       "html": "Testes de realização variante e testes domínio de aplicação."
      },
      {
       "letra": "D",
       "html": "Testes de ausência de aplicativo e testes de dependência de aplicação."
      },
      {
       "letra": "E",
       "html": "Teste de ausência de variante e teste de dependência de aplicativo."
      }
     ],
     "correta": "E",
     "explicacao": "Para detectar defeitos na vinculação da variabilidade e na configuração de um aplicativo é necessário realizar testes específicos. Dois dos tipos de testes para detectar esses defeitos são os de ausência de variante e os de dependência de aplicativo."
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
     "html": "A engenharia de aplicação busca derivar uma aplicação de linha de produto de software pela reutilização do maior número possível de artefatos de domínio. Para isso, exploram-se a semelhança e a variabilidade da linha de produtos estabelecidas na engenharia de domínio. Neste conteúdo, foi visto como o modelo de variabilidade ortogonal é usado nos subprocessos de engenharia de aplicação para: definir os requisitos para uma aplicação específica, considerando a semelhança e a variabilidade da linha de produtos, documentando as variantes selecionadas; vincular as variantes selecionadas dos requisitos à arquitetura, aos componentes e aos casos de teste; estimar os impactos originados de diferenças entre os requisitos de aplicativo e os requisitos de domínio na arquitetura, nos componentes e nos testes. O modelo de variabilidade ortogonal mantém a reutilização consistente dos ativos do domínio, ou seja, os requisitos de domínio, arquitetura, componentes e casos de teste."
    },
    {
     "t": "callout",
     "titulo": "Podcast",
     "html": "Para encerrar ouça o podcast com uma entrevista que abordará os principais pontos estudados neste conteúdo."
    },
    {
     "t": "callout",
     "titulo": "Explore +",
     "html": "O assunto <em>Engenharia de aplicação de linha de produto de software</em> é vastamente documentado na internet. Pesquise sobre o tema, visando tornar o aprendizado mais consistente. No artigo <em>Software product line engineering and variability management: achievements and challenges</em> é encontrado um resumo das realizações de pesquisa sobre o tema, nos últimos anos."
    },
    {
     "t": "h3",
     "html": "Referências"
    },
    {
     "t": "p",
     "html": "CLEMENTS, P.; NORTHROP, L. <em>Software product lines</em>: practices and patterns. Londres: Addison-Wesley, 2002. p. 131 -132."
    },
    {
     "t": "p",
     "html": "CLEMENTS, P. ; NORTHROP, L . et al. <em>A Framework for Software Product Line Practice, Version 5.0</em>. Pittsburgh, PA: Software Engineering Institute, 2012."
    },
    {
     "t": "p",
     "html": "SILVA, F. A. P. da et al. <em>Linhas de produtos de software</em>: uma tendência da indústria. Porto Alegre: Sociedade Brasileira de Computação, 2011."
    },
    {
     "t": "p",
     "html": "POHL, K.; BOCKLE, G.; LINDEN, F. van der. <em>Software product line engineering</em>: foundations, principles, and techniques. Essen: Springer, 2005."
    }
   ]
  }
 ],
 "capa": "imagens/lps-tema-05/fig-p3_2.jpg"
};
