# Estacio local — Engenharia de Software (8 disciplinas)

Cópia local navegável de **Tópicos de Big Data em Python** (7 temas),
**Desenvolvimento de Back-end** (6 temas), **Linhas de Produtos de
Software** (5 temas) e **História dos Povos Indígenas e
Afro-descendentes** (7 temas) e **Medidas de Esforço de
Desenvolvimento de Software** (5 temas) e **Engenharia de
Usabilidade** (3 temas da fonte), **Arquitetura de Sistemas**
(Temas 1–3 + 2 complementares) e **Algoritmos e Complexidade**
(Temas 1, 3–7), da Engenharia de Software da
Estácio, para estudo offline, com layout e funcionalidades fiéis ao
conteúdo online.

## Como abrir

Abra o arquivo `index.html` no navegador (duplo clique). Não precisa de
servidor nem de internet: texto, imagens, estilos e scripts estão todos
nesta pasta. A página inicial lista as disciplinas; cada disciplina lista
seus temas com o progresso de cada um.

Os únicos links externos são os botões dos vídeos/podcast, que abrem o
conteúdo online da Estácio quando clicados (vídeo é etapa posterior).
URLs que aparecem dentro de textos e códigos do material são apenas
texto do conteúdo, sem requisição.

## Disciplinas e temas

### Tópicos de Big Data em Python

1. Apresentação da Disciplina
2. Princípios de Big Data
3. Hadoop e Armazenamento de Dados
4. Princípios de Desenvolvimento de Spark com Python
5. Análise de Dados em Python com Pandas
6. Big Data Analytics
7. Prepare (Praticando) — estudo de caso e 25 desafios com gabarito

### Desenvolvimento de Back-end

1. Apresentação da Disciplina
2. Tecnologias de Transmissão de Dados em Sistemas Web
3. Programação Servidor com Java
4. Persistência com Spring Data
5. Serviços de Mensageria
6. Web Services em Java

### Linhas de Produtos de Software

1. Apresentação da Disciplina
2. Conceitos de Linhas de Produtos de Software (LPS)
3. Variabilidade em LPS
4. Engenharia do Domínio
5. Engenharia da Aplicação

### História dos Povos Indígenas e Afro-descendentes

1. Apresentação da Disciplina
2. Primeiras Populações do Brasil
3. Negros da Terra: Formas de Escravismo Indígena
4. Índios Idealizados: Romantismo e as Políticas de Rondom
5. Ancestralidade e Tradições Africanas
6. Quilombos e Cultura Africana no Brasil
7. Movimentos Negros na História do Brasil

### Medidas de Esforço de Desenvolvimento de Software

1. Fundamentos de Métricas e Medidas
2. Análise de Pontos de Função (+ simulado SM1, 10 questões sem gabarito no material)
3. Aplicação dos Pontos de Função
4. Técnicas de Estimativa de Esforço e Custo
5. Técnicas de Estimativas com Base Estatística (+ simulado SM2, 10 questões sem gabarito no material)

### Engenharia de Usabilidade

Ordem de leitura adotada a partir dos PDFs de `falta construir/02`, com a
numeração dos arquivos-fonte preservada (dois "Tema 2" e um "Tema 4";
não havia Tema 1 nem Tema 3 na pasta):

1. Tema 2 — Ergonomia em Interação Humano-Computador (+ lista de exercícios de Ergonomia, 10 questões, e simulado SM1, 10 questões, ambos sem gabarito no material)
2. Tema 2 — Desenvolvimento de Interface Humano-Computador
3. Tema 4 — Avaliação de Interface Humano-Computador (+ simulado SM2, 10 questões sem gabarito no material)

## O que funciona offline

- Página do curso e de cada disciplina, com progresso por tema/disciplina
- Menu de módulos com seções, progresso e marcações por tema (salvos no navegador)
- Navegação Avançar/Voltar, entre temas e disciplinas, e retomada da última seção
- Acordeões, abas, cartões, figuras com legenda, destaques e blocos de código com botão Copiar
- Questões "Verificando o aprendizado" e desafios com correção e explicação
- Questões discursivas com chave de resposta em acordeão (História, Tema 5)
- Busca em todas as disciplinas (botão Buscar ou Ctrl+K), com destaque do termo
- Avaliação por estrelas por seção
- Layout responsivo: no celular o menu vira gaveta

## Estrutura

- `index.html` — página do leitor
- `css/app.css` — visual
- `js/app.js` — funcionalidades
- `dados/tema-01.js` … `dados/tema-07.js` — temas de Big Data
- `dados/backend-tema-01.js` … `dados/backend-tema-06.js` — temas de Back-end
- `dados/lps-tema-01.js` … `dados/lps-tema-05.js` — temas de Linhas de Produtos de Software
- `dados/historia-tema-01.js` … `dados/historia-tema-07.js` — temas de História dos Povos Indígenas e Afro-descendentes
- `dados/medidas-tema-01.js` … `dados/medidas-tema-05.js` — temas de Medidas de Esforço
- `dados/ihc-tema-01.js` … `dados/ihc-tema-03.js` — temas de Engenharia de Usabilidade (Ergonomia, Desenvolvimento de IHC e Avaliação de IHC, nessa ordem)
- `imagens/` — figuras extraídas do material oficial (Big Data Tema 2 na
  raiz, demais temas em subpastas)

## Limitações conhecidas

- Vídeos e podcast são cartões com link para o online (não baixados).
- Os Temas 1 (apresentação) vieram de capturas de página única: em Big
  Data a captura corta no início do item 4 de "O que você irá estudar";
  em Back-end, em Linhas de Produtos de Software e em História a
  captura contém apenas o parágrafo de abertura e o vídeo.
  O que não constava na fonte não foi inventado; há avisos nas páginas.
- Parte do código do Tema 4 de Back-end consta no PDF oficial como
  imagem (captura de tela), então aparece como figura, sem botão Copiar.
- Progresso/marcações ficam no navegador usado (localStorage), sem
  sincronização com a conta da Estácio.

- Medidas de Esforço foi gerada dos PDFs em `falta construir` (Temas 1–5 e
  simulados SM1/SM2). Tabelas e fórmulas dos PDFs aparecem como texto/figuras
  extraídas; vídeos são cartões para o conteúdo online, como nas demais
  disciplinas. SM1/SM2 estavam em branco, sem gabarito: as respostas ficam
  registradas sem correção.
- Engenharia de Usabilidade foi gerada dos PDFs em `falta construir/02`
  (Ergonomia, Desenvolvimento de IHC, Avaliação de IHC, lista de exercícios
  de Ergonomia e simulados SM1/SM2). A pasta tinha dois arquivos "Tema 2" e
  um "Tema 4", sem Tema 1 nem Tema 3; a numeração foi preservada e o que
  faltava não foi inventado. As Atividades dos temas têm gabarito e
  explicação; lista, SM1 e SM2 estavam em branco, sem gabarito: as
  respostas ficam registradas sem correção. Na lista, as alternativas da
  questão 9 eram imagens no PDF e foram extraídas como figuras.

### Arquitetura de Sistemas

Temas 1–3 + 2 materiais complementares, dos PDFs de
`falta construir/03`. Não havia Tema 4+ na fonte; nada foi inventado.
66 seções, 24 questões com gabarito, 82 imagens.

### Algoritmos e Complexidade

Temas 1, 3, 4, 5, 6, 7 dos PDFs de `falta construir/04`. Não havia
Tema 2 de Algoritmos na pasta (os PDFs Tema 1/2 com nome de Medidas
são de Medidas de Esforço e foram excluídos); numeração preservada.
Vídeo de 568 MB da pasta não incorporado. 128 seções, 64 questões
(63 com gabarito), 176 imagens.
