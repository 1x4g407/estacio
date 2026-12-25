window.TEMAS = window.TEMAS || {};
window.TEMAS["arquitetura-complementar-01"] = {
 "disciplina": "Arquitetura de Sistemas",
 "tema": "Material complementar 1 - Arquitetura de Sistemas de Informação: Evolução e Análise Comparativa de Modelos",
 "subtitulo": "Artigo da revista PRODUÇÃO (vol. 9, n. 1, p. 55-64), citado no Explore + dos Temas 1 a 3: evolução do conceito de Arquitetura de Sistemas de Informação (ASI) e análise comparativa de modelos (Zachman, Gifford, ARIS, IFIP-WG e CIM-OSA).",
 "autor": "Tania Fatima Calvi Tait; Roberto C. S. Pacheco; Aline França de Abreu",
 "online": "",
 "capa": "imagens/arquitetura-complementar-01/capa.jpg",
 "secoes": [
  {
   "id": "resumo",
   "modulo": "Material complementar",
   "titulo": "Resumo",
   "blocos": [
    {
     "t": "callout",
     "titulo": "Sobre este material",
     "html": "Artigo citado no Explore + dos Temas 1 a 3, incluído como item extra, sem numeração de tema (a disciplina tem apenas os Temas 1, 2 e 3 na fonte). O PDF é um escaneamento com OCR: o texto foi extraído da camada OCR e pode conter erros de reconhecimento (acentos e caracteres); os quadros comparativos foram incluídos como imagem da página."
    },
    {
     "t": "h3",
     "html": "Resumo"
    },
    {
     "t": "p",
     "html": "o tcrmo arquitctura, tradicionalmcnrc vinculado à átca dc hardwarc, passa a scr aplicado à :irca dc sistcmas de informação, ao mcsmo tcmpo cm quc são aprcscnrados modclos ou cstruturas dc arquitetura de sistcmas de informação (AS!) vinculados à cssa transformação. O prcscnre arrigo aprcscnra uma evolução do concciro dc ASI c scus cnfoqucs c uma análisc comparativa cntrc alguns modelos de ASI reconhccidos na litcrarura. Para cssa análisc comparativa é utilizada a combinação dos elemcntos: visão da organização,"
    },
    {
     "t": "h3",
     "html": "Abstract"
    },
    {
     "t": "p",
     "html": "The /lJord archicleture has been connected to hardware, btll now it is relationed lO information systems area, 100. This paper presents an evoltltion of/nformarion Systems Architecltlre (/SA), Iheir visions and a comparision belween some /SA models by utilizing ofelements whicb"
    },
    {
     "t": "p",
     "html": "Palavras-Chaves:"
    },
    {
     "t": "p",
     "html": "Arquitetura de Sistemas .de Informação, Sistemas de Informação, Modelos de Arquitetura de Sistemas de Informação."
    },
    {
     "t": "p",
     "html": "Keywords:"
    },
    {
     "t": "p",
     "html": "!nformation Systems Architectllre; Informatiol1 Systems; Information Systems Architecture Models. negócios, sistemas, tecnologia c usu:irios que dcvcm compor uma AS!. are: organizarion view, bllsiness, systems, tecbnology and users."
    }
   ]
  },
  {
   "id": "1-introducao",
   "modulo": "Material complementar",
   "titulo": "1. Introdução",
   "blocos": [
    {
     "t": "p",
     "html": "A perspectiva dos sistemas de informação (SI), inicialmente utilizando o computador como ferramenta para fornecimento de dados objetivando a rapidez das tarefas rotineiras, evoluiu para uma perspectiva de negócios, que ampliou as exigências em relação aos SI, em parte, possibilitadas pelas tecnologias disponibilizadas e pelos avanços específicos em hardware e so.fiware."
    },
    {
     "t": "p",
     "html": "Como forma de contribuir para o processo de desenvolvimento e implantação de SI, neste cenário, surge a abordagem da Arquitetura de Sistemas de Informação (ASI)."
    },
    {
     "t": "p",
     "html": "Inicialmente tratada como arquitetura de dados, a ASI acompanha a evolução dos SI e encampa uma visão mais abrangente, com a inclusão da perspectiva de negócios, a visão organizacional, os próprios SI, a tecnologia disponível e os usuários envolvidos (Tait et ai, 1998)."
    },
    {
     "t": "p",
     "html": "As pesquisas em AS! têm evoluído com a apresentação de modelos de ASI com enfoques diferenciados (Zachman, 1987; Scheer, 1992;"
    },
    {
     "t": "p",
     "html": "Stecher, 1993; Inmon et aI, 1997, entre Qutros). No Brasil, contudo, a pesquisa sobre ASI tem-se apresentado incipiente e os trabalhos, de modo geral, envolvem: a integração entre organização, negócios, sistemas, tecnologia e usuários (Tait, 1994); a apresentação de ferramenta de ASI (Godoy, 1996); e a arquitetura tecnológica (Raskin, 1997)."
    },
    {
     "t": "p",
     "html": "Dentro deste contexto, visando uma compreensão mais adequada da evolução da ASI, são apresentados, neste artigo, o seu conceito e evolução, seus diversos enfoques e uma análise comparativa de alguns modelos de ASI, consolidados na literatura."
    }
   ]
  },
  {
   "id": "2-conceito-e-evolucao-da-asi",
   "modulo": "Material complementar",
   "titulo": "2. Conceito e evolução da ASI",
   "blocos": [
    {
     "t": "p",
     "html": "No final dos anos 80, o termo arquitetura, vinculado à área de hardware, passa a ser utilizado na área de software (Zachman, 1987) e (Richardson et aI, 1990), considerando toda a estrutura dos sistemas de infonnação (SI), desde o planejamento estratégico até o armazenamento de dados, inclusive com a vinculação da AS! com a estratégia de SI (Loftin, 1989)."
    },
    {
     "t": "p",
     "html": "Associada à evolução do termo arquitetura, que pode ser observada no quadro O I, uma série de interpretações começa a surgir e, a arquitetura passa a ser considerada em quatro visões básicas: arquitetura de dados; arquitetura tecnológica (Earl, 1989;"
    },
    {
     "t": "p",
     "html": "Laudon &amp; Laudon, 1996); arquitetura voltada para os negócios (Cook, 1996); e arquitetura abrangente (Zachman, 1987; Scheer, 1992; Ryan &amp; Santucci, 1993; Kim &amp; Everest, 1994), refletindo conceitos abordados em várias pesquisas."
    },
    {
     "t": "p",
     "html": "Contudo, o conceito que mais tem se destacado é o de arquitetura abrangente, que coloca a AS!"
    },
    {
     "t": "p",
     "html": "como o estabelecimento de um conjunto de elementos cuja'finalidade é proporcionar um mapeamento da organização no tocante aos elementos envolvidos com o processo de desenvolvimento/implantação de SI."
    },
    {
     "t": "p",
     "html": "Nesta linha de conceito abrangente, Richardson et aI (1990) afim1am que uma arquitetura não deve ser vista como uma solução formal para todo problema tecnológico, visto que a meta da· arquitetura é interrelacionar dados, deixar disponí vel hardware, software e recursos de comunicação e ter o sla.ff para efetivamente processar transações, produzir informação e suportar uma variedade de domínios de atividade humana."
    },
    {
     "t": "p",
     "html": "Como beneficios da AS!, Cook (1996) coloca, também, que a mesma: dinamiza processos de negócios; reduz complexidade dos sistemas;"
    },
    {
     "t": "p",
     "html": "capacita integração na empresa através do compartilhamento de dados e capacita a evolução mais rápida para novas tecnologias."
    },
    {
     "t": "p",
     "html": "Zachman (1998) salienta, ainda, que toda empresa que pretende ser uma jogadora na era da informação deve ter em mente a elaboração de uma ASI e que a revolução arquitetural é iminente, pois, hoje, a informação é valorizada nas organizações e existem ferramentas automatizadas que facilitan1 a elaboração de uma arquitetura."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-complementar-01/quadro-01.jpg",
     "alt": "Quadro 01 (imagem da página do artigo)",
     "larga": true
    },
    {
     "t": "p",
     "html": "Enfim, a ASI possibilita como contribuições básicas: aprimorar as atividades do planejamento estratégico de SI; melhorar o desenvolvimento de SI computadorizados; racionalizar a execução das atividades; economizar tempo; estabelecer ordem e controle no investimento de recursos de SI; definir e interrelacionar dados; fomecer clareza para a comunicação entre os membros da organização; permitir melhorar e integrar ferramentas e met6dologias de desenvolvimento de software; estabelecer credibilidade e confiança no investimento de recursos do sistema; fornecer condições para aumentar a vantagem competitiva."
    }
   ]
  },
  {
   "id": "3-enfoques-dados-a-asi",
   "modulo": "Material complementar",
   "titulo": "3. Enfoques dados à ASI",
   "blocos": [
    {
     "t": "p",
     "html": "As diferentes visões de AS I, descritas no item anterior, dão suporte tanto para discussões como para a elaboração de modelos de ASI, configurando-se em uma diversificação de enfoques, os quais podem ser observados no quadro 02."
    },
    {
     "t": "p",
     "html": "Para uma compreensão adequada da situação das pesquisas em ASI toma-se conveniente o conhecimento desses enfoques, agrupados em:"
    },
    {
     "t": "p",
     "html": "arquitetura abrangente; desenvolvimento de sistemas;"
    },
    {
     "t": "p",
     "html": "arquitetura e TI e, arquitetura e negócios."
    },
    {
     "t": "p",
     "html": "Na linha de arquitetura abrangente estão as pesquisas que trabalham com a integração dos SI e"
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-complementar-01/quadro-02.jpg",
     "alt": "Quadro 02 (imagem da página do artigo)",
     "larga": true
    },
    {
     "t": "p",
     "html": "organização (Zachman, 1987, Scheer, 1992 e 1997;"
    },
    {
     "t": "p",
     "html": "Sowa &amp; Zachman, 1992; Kim &amp; Everest, 1994), extrapolando a visão de dados ou tecnologia. Aqui, também se enquadram a utilização da abordagem da estrutura de ASI de Zaclm1an para a implementação de da/awarehouse e da/as/ore (lnmon et ai, 1997) e a arquitetura específica, encontrada em Stecher (1993), que apresenta a Retail Application Architecture (RAA), voltada para integrar dados e aplicações em uma empresa varej ista. Uma abordagem no tratamento de ASI como suporte a toda atividade de desenvolvimento de sistemas, devendo ser produzida antes de iniciar qualquer atividade, é dada por Inmon e Caplan (1992). Nesta arquitetura, o projeto pode incluir uma arquitetura de dados, uma arquitetura de aplicação e uma arquitetura técnica."
    },
    {
     "t": "p",
     "html": "Para Earl (1989), a estrutura tecnológica, a qual chama arquitetura, compreende quatro elementos: a computação (hardware e software), as comunicações (redes de telecomunicações), os dados (relacionan1entos entre eles) e aplicações."
    },
    {
     "t": "p",
     "html": "Na visão de Laudon e Laudon (1996), a arquitetura de informação é a forma particular que a TI tem, em uma organização, de alcançar metas selecionadas ou funções, estando estritamente ligada ao aspecto tecnológico, pelo arranjo de hardware, software, dados e redes de computadores, na linha seguida por Earl (1989)."
    },
    {
     "t": "p",
     "html": "Cook (1996) considera que a visão dos negócios de ASI fornece um conjunto conceitual de SI e as ligações entre estes SI, e que a abordagem para a construção de uma arquitetura de informação focaliza em dados ou processos."
    },
    {
     "t": "p",
     "html": "O estudo dos diferentes enfoques mostrou que:"
    },
    {
     "t": "p",
     "html": "I. a estrutura de Zachman (1987), principalmente por ser a pioneira na discussão de arquitetura de sistemas como fator abrangente, extrapolando a dimensão de dados ou tecnologia, tem servido de base para diversos pesquisadores (Sowa &amp; Zachman, 1992; Stecher, 1993; Kim e Everest, 1994; Cook, 1996 e Inmon et ai, 1997); 2. a visão de arquitetura como tecnológica continua sendo elaborada (Laudon &amp; Laudon, 1996; Raskin, 1997);"
    },
    {
     "t": "p",
     "html": "e; 3. alguns modelos de ASI para aplicações específicas (Stecher, 1993), consideram a visão abrangente em sua estruturação."
    }
   ]
  },
  {
   "id": "4-modelos-de-asi",
   "modulo": "Material complementar",
   "titulo": "4. Modelos de ASI",
   "blocos": [
    {
     "t": "p",
     "html": "Os modelos de ASI ou estruturas apresentados a seguir foram selecionados com base na importância que têm para a construção de ASI desde os primórdios do surgimento de pesquisas na área e na visão de ASI abrangente que encampa, minimamente, aspectos organizacionais, de negócios e de sistemas."
    }
   ]
  },
  {
   "id": "4-1-estrutura-de-zachman",
   "modulo": "Material complementar",
   "titulo": "4.1 Estrutura de Zachman",
   "blocos": [
    {
     "t": "p",
     "html": "A estrutura de ASI proposta por Zachman (Zachman, 1987, Sowa &amp; Zachman, 1994;"
    },
    {
     "t": "p",
     "html": "Zachman, 1996; Inmon et ai, 1997) é uma abordagem amplamente utilizada para desenvolver e/ou documentar uma ASI para a empresa, com a finalidade de fornecer uma estrutura básica que suporta: a organização. o acesso. a integração. a interpretação, o desenvolvimento, o gerenciamento e a troca de um conjunto de representações de ASI nas organizações. São apresentados. na estrutura de Zachman, os elementos: escopo, modelo de negócios da empresa; modelo de sistema; modelo de tecnologia e componentes, os quais são cruzados com os elementos dados, função. rede. acrescidos de pessoas."
    },
    {
     "t": "p",
     "html": "tempo e motivação por Sowa &amp; Zachman (1992)."
    }
   ]
  },
  {
   "id": "4-2-modelo-de-gifford",
   "modulo": "Material complementar",
   "titulo": "4.2 Modelo de Gifford",
   "blocos": [
    {
     "t": "p",
     "html": "Gifford (1992) propõe uma ASI que aplique a plataforma de hardware adequada à atividade dos negócios, formada por três dimensões: os componentes; o ciclo de desenvolvimento e a correlação entre as várias platafom1as. Dentro dos componentes devem ser modelados: os dados (Diagrama Entidade-Relacionamento - DER) e funções. associados ao hardware necessário. A correlação entre as várias plataformas envolve o hardware, o sistema operacional, os protocolos de comunicação de dados e. as ferramentas de aplicações e de bancos de dados."
    }
   ]
  },
  {
   "id": "4-3-arquitetura-aris",
   "modulo": "Material complementar",
   "titulo": "4.3 Arquitetura ARIS",
   "blocos": [
    {
     "t": "p",
     "html": "A arquitetura ARIS (Architecture of Integrated Information Systems) (Scheer, 1992), constitui uma estrutura na qual os SI integrados possam ser desenvolvidos. otimizados e convertidos em implementações técnicas EDP (Electronic Data Processing). Funções, organização, dados e controle compõem a arquitetura ARIS."
    },
    {
     "t": "p",
     "html": "Para a arquitetura ARI S, que usa como modelo para a modelagem dos dados. a abordagem ERM (entidade-relacionamento) estendido, é necessário escolher uma linguagem descritiva c unitom1e que seja aplicada a todos os blocos. O modelo da cadeia de processo é tomado como ponto inicial para o desenvolvimento da arquitetura. As funções, na ARIS, descrevem o processo de transformação da infonnação e são consideradas do ponto de vista de sua estrutura de função, sua seqüência de processamento c seu suporte, usando.modelos de decisão."
    }
   ]
  },
  {
   "id": "4-4-arquitetura-ifip-wg",
   "modulo": "Material complementar",
   "titulo": "4.4 Arquitetura IFIP-WG",
   "blocos": [
    {
     "t": "p",
     "html": "A estrutura, descrita na forma de modelo de informação. apresentada por Olle e outros (Scheer, 1992), consiste de dois componentes fundamentais:"
    },
    {
     "t": "p",
     "html": "as perspectivas e os níveis de um ciclo de vida dc um SI. As visões são diferenciadas em: orientada a dados. orientada a processos e orientada a procedimentos. A criação destas visões é baseada cm métodos conhecidos de desenvolvimento dc SI."
    },
    {
     "t": "p",
     "html": "Nesta metodologia, três estágios no processo de desenvolvimento de SI foram selecionados:"
    },
    {
     "t": "p",
     "html": "planejamento de SI. análise de negócios e projeto dc sistemas. O planejamento de SI se refere ao plancjamento cstratégico de SI. No contexto da análise de ncgócios. um sistema de infornlação existente para uma cmprcsa toda ou para alguma sub-área é analisado. O SI é criado no estágio de projeto de sistcmas."
    }
   ]
  },
  {
   "id": "4-5-arquitetura-cim-osa",
   "modulo": "Material complementar",
   "titulo": "4.5 Arquitetura CIM-OSA",
   "blocos": [
    {
     "t": "p",
     "html": "A arquitetura CIM-OSA mistura questões metodológicas gerais Je SI e aspectos especí ficos dc aplicações CIM (Computer Integrated Manutàcturing). Trabalha com as visões de organização, recurso, informação e função."
    },
    {
     "t": "p",
     "html": "Segundo Kosanke e Klevers (1990). a meta do CIM-OSA é fornecer uma arquitetura de sistema aberto (OSA - Open System Architecture) que:"
    },
    {
     "t": "p",
     "html": "cubra todas as necessidades de informação interna e externa em uma empresa de manufatura; suporte todos os níveis de gerenciamento em seu planejamento estratégico. tático e operacional, bem como a operação direta de projeto do produto, manufatura etc; e, suporte os processos de tomada de decisão pelo fornecimento de infornlação necessária."
    }
   ]
  },
  {
   "id": "5-analise-comparativa-dos-modelos-de-asi-apresentados",
   "modulo": "Material complementar",
   "titulo": "5. Análise comparativa dos modelos de ASI apresentados",
   "blocos": [
    {
     "t": "p",
     "html": "Os modelos de ASI são analisados a partir da visão de arquitetura abrangente, configurada na visão mais atual de ASI e que inclui os elementos organização, negócios, sistemas, tecnologia c usuários (Tait et aI, 1998). O quadro comparativo (03) sintetiza esta análise."
    },
    {
     "t": "p",
     "html": "O estudo dos modelos e estrutura de ASI proporcionou o levantamento de algumas lacunas que justificam o aperfeiçoamento das estruturas ou criação de novos modelos: a visão de usuários; a cultura organizacional: os tipos de SI; os tipos de empresas e a integração com desenvolvimento de sortwarc."
    },
    {
     "t": "p",
     "html": "O aspecto usuário é considerado pelos modclos apresentados de forma simplista, ora como participante nas etapas iniciais do processo ora como classificação para a segurança dos sistemas."
    },
    {
     "t": "p",
     "html": "As estruturas pautadas por uma visão mais abrangente vão além desta visão simplista e incluem aspectos de motivação para os participantes usuários."
    },
    {
     "t": "p",
     "html": "ão são realizadas. também, abordagens adequadas na questão do usuário, ignorando-se aspectos de interface humano-computador; as especificidades da organização e formas de participação dos usuários diante das novas tecnologias disponibilizadas."
    },
    {
     "t": "p",
     "html": "Mais abrangente que o aspecto usuário tem-se a cultura organizacional, importante. à medida em que mostra a existência de diversas \"culturas\" operando na empresa: a cultura gerencial, a cultura da basc operacional, a cultura de grupos. a cultura de trabalhadorcs e a cultura da empresa modificada pela cultura local (Moscovici, 1993), cujos aspectos podem interferir no dcsenvolvimento das atividades na organização, inclusive no desenvolvimento e"
    }
   ]
  },
  {
   "id": "quadro-03-quadro-comparativo-de-modelos-de-asi",
   "modulo": "Material complementar",
   "titulo": "Quadro 03. Quadro comparativo de modelos de ASI",
   "blocos": [
    {
     "t": "callout",
     "titulo": "Atenção",
     "html": "Quadro incluído como imagem da página do artigo; o texto da tabela não é legível na camada OCR do PDF escaneado."
    },
    {
     "t": "fig",
     "src": "imagens/arquitetura-complementar-01/quadro-03.jpg",
     "alt": "Quadro 03 (imagem da página do artigo)",
     "larga": true
    }
   ]
  },
  {
   "id": "5-analise-comparativa-dos-modelos-de-asi-apresentados-contin",
   "modulo": "Material complementar",
   "titulo": "5. Análise comparativa dos modelos de ASI apresentados (continuação)",
   "blocos": [
    {
     "t": "p",
     "html": "implantação de SI."
    },
    {
     "t": "p",
     "html": "Para se ter uma idéia da relevância da consideração dos tipos de SI e a importância para o seu desenvolvimento e implantação, estudos (Zachman, 1996) consideram que a maioria das empresas ainda possui uma grande quantidade de sistemas não integrados, construídos de qualquer forn1a e que consomem recursos financeiros, humanos e de tempo em manutenções intern1ináveis. Muitos ainda enquadrados como sistemas transacionais ou legados."
    },
    {
     "t": "p",
     "html": "As estruturas de ASI apresentam-se como ideais para qualquer tipo de empresa. À exceção de poucas estruturas, direcionadas a empresas específicas, a exemplo de Stecher (1993), a maioria desconsidera aspectos particulares encontrados nas diversas estruturas organizacionais."
    },
    {
     "t": "p",
     "html": "A integração com o desenvolvimento de software é um aspecto importante, na medida em que são os software que suportam as atividades dos SI e, em essência, ditam a forma como os processos serão desenvolvidos a partir da implantação dos software. Ignorar o desenvolvimento dos so.ftware na questão dos SI implica em dissociar os procedimentos de sua execução."
    }
   ]
  },
  {
   "id": "6-consideracoes-finais",
   "modulo": "Material complementar",
   "titulo": "6. Considerações finais",
   "blocos": [
    {
     "t": "p",
     "html": "Em sua evolução, a ASI procura acompanhar as novas exigências dadas aos SI, marcadas pela transfonnação do conceito de inforrpação para conhecimento e pelo uso de tecnologias para garantir a confiabilidade das informações."
    },
    {
     "t": "p",
     "html": "A passagem do enfoque de arquitetura tecnológica para arquitetura de sistemas de informação implica em uma visão do conjunto da organização e das informações que transitam pela mesma, desde o nível operacional até o nível executivo."
    },
    {
     "t": "p",
     "html": "Neste cenário. a estruturação de uma ASI, em seu conceito mais abrangente, incluindo as visões de organização, negócios, sistemas, tecnologia e usuários, se torna preponderante pois fornece um mapeamento da organização no tocante aos elementos envolvidos no processo de desenvolvimento/ implantação de um sistema de informação."
    },
    {
     "t": "p",
     "html": "Esta estruturação, contudo, deve considerar as questões específicas de cada organização, as quais são imprescindíveis para o conhecimento da organização e para a identificação de barreiras e oportunidades na implantação de um modelo de AS!."
    }
   ]
  },
  {
   "id": "bibliografia",
   "modulo": "Material complementar",
   "titulo": "Bibliografia",
   "blocos": [
    {
     "t": "p",
     "html": "COOK, M. Building Enterprise Information Architectures - Reengineering Information Systems. Ed. Prentice Hall, USA: 1996."
    },
    {
     "t": "p",
     "html": "EARL, M. 1. Strategies for information Technology. Grã-Bretanha: Prentice Hall, 1989. capo 1 ao 5."
    },
    {
     "t": "p",
     "html": "GIFFORD, R. Implementing the IS Architecture. Infornmtion Systems Management, vol. 9, mA, ppAI-4 7, Fall/1992."
    },
    {
     "t": "p",
     "html": "GODOY, F. A. R. de. O desenvolvimento de uma arquitetura de sistemas de inforn1ação para integrar os planejamentos estratégicos de negócios. tecnologia e sistemas de inforn1ação. Mestrado em Ciência da Computação, Universidade Federal de São Carlos, 1996."
    },
    {
     "t": "p",
     "html": "INMON, W. H. &amp; CAPLAN, 1. H. Information Systems Architecture- Development in the 90's. QED Publishing Group, Wellesley, 1992."
    },
    {
     "t": "p",
     "html": "INMON, W.H.; ZACHMAN, J. A. 7"
    },
    {
     "t": "p",
     "html": "GEIGER, J.G. Data Stores. Data warehousing and the Zachman Fran1ework - Manging enterprise knowledge. McGraw-Hill, USA: 1997."
    },
    {
     "t": "p",
     "html": "KIM, Y.&amp; EVEREST, G. C. Building an IS architecture - coletive wisdom from the field. Information &amp; Management, nr. 26, 1994, pp I-lI ."
    },
    {
     "t": "p",
     "html": "KOSANKE, K. &amp; KLEVERS. T. CIM_ OSA: architecture of enterprise integration - a report on current developments. Vol.3, m.O I, Butterworth&amp;Cpo Ltd, fevereirol1990. LAUDON. K.&amp; LAUDON, J. Management Infomlation Systems-Organization and Technology. Macmillan Publishing Company, EUA, 1996,818 págs."
    },
    {
     "t": "p",
     "html": "LOFTIN, R. The role ofinfomlatiori system architecture in competi tive strategy. In Development the World Class Infomlation Systems Organizations. The Dooley Group. QED Infonnation Sciences.lnc, 1989, pp. 187-203."
    },
    {
     "t": "p",
     "html": "MOSCOVICI, F. Renascença orga.nizacionala revalorização do homem frente à tecnologia para o sucesso da nova empresa. 3.ed, José Olímpio Editora. Rio de Janeiro: 1993. 129 págs."
    },
    {
     "t": "p",
     "html": "RASKIN, S. Uma arquitetura de tecnologia de infomlação. Anais do XXV Seminário Nacional de Inf0l111ática Pública, Salvador, Bahia, 1997."
    },
    {
     "t": "p",
     "html": "RICHARDSON, G.; JACKSON, B.M.&amp;"
    },
    {
     "t": "p",
     "html": "DICKSON, G. W. A. Principles-Based Enterprise Architecture: Lessons from Texaco and Star Enterprise. MIS/Quartely, vo1.14, m.4, dezembro/ 1990, pp. 385-403."
    },
    {
     "t": "p",
     "html": "RYAN, H. &amp;SANTUCCI,J. Buildinga.n enterprise infomlation architecture. Enterprise Computing, 22/03/93, pp. 57-60. SCHEER. A. Architecture oflntegrated Inforrnation Systems Foundations ofEnterprise Modelling, Gennany, 1992."
    },
    {
     "t": "p",
     "html": "SCHEER, A . ARIS Mentor. CD-ROM, 1997. SOW A. J.F. &amp; ZACHMAN. J.A. Extending and fommlising the framework for infomlation systems architecture. IBM Systems joumaL vol.3l, nr.3, 1992.pp. 590-616."
    },
    {
     "t": "p",
     "html": "STECHER, P. Building Business and application systems with the Remil Application Architecture. IBM System Joumal. vol.32. nr.2. 1993. pp. 278-306."
    },
    {
     "t": "p",
     "html": "T AIT, T.r.c. Uma avaliação do processo de planejamento estratégico de sistemas de intormação em empresas do mercado brasileiro e uma proposta simpli ficada de arquitetura de sistemas de infomlação. Dissertação de Mestrado em Ciência da Computação, Universidade Federal de São Carlos. SP. 1994."
    },
    {
     "t": "p",
     "html": "TAIT, T.F.C.; BARCIA. R.M.&amp; PACHECO. R. Uma arquitetura de sistemas de informação para integrar aspectos técnicos e organizacionais nos sistemas de infomlação. Anais do XVIII Encontro Nacional de Engenharia de Produção e IV Congresso Intemacional de Engenharia Industrial, Niterói: 1998."
    },
    {
     "t": "p",
     "html": "ZACHMAN, J.A. A framework for Infomlation Systems Architecture.IBM System Journal. vol. 26. m.3. 1987, pp. 276-285. ZACI-IMAN, J. A. The framework for enterprise architecture: bacground, description and utility. Zachman Intemational, 1996. Enviado por email em 22/agosto/ 1998 por zifa@Zifa.com.br."
    },
    {
     "t": "p",
     "html": "ZACHMAN,1. A. Enterprise architecture: looking back and looking ahead. Oatabase Newsletter, maio de 1998. Enviado por e-mail em 22/agosto/ 1998."
    }
   ]
  }
 ]
};
