# Estacio — site local de estudos (privado)

Repositório **privado**, para estudo pessoal: site local navegável, responsivo
e offline com o material das disciplinas de Engenharia de Software EaD
(Estácio, período 2026.4). Sem publicação aberta — o GitHub Pages não é
ativado neste repositório.

## Estrutura

```
├── README.md            (este arquivo)
├── manual/conteudo.md   (descrição e estado do conteúdo)
├── docs/                (cópia do site — sem Pages, repositório privado)
├── local/
│   ├── index.html       (mesmo site, para uso local)
│   ├── server.py        (servidor local só em 127.0.0.1, sem dependências)
│   ├── run-local.bat    (atalho Windows)
│   └── README.md
├── build_site.py        (sincroniza docs/ e local/ a partir de local/)
└── .gitignore
```

## Rodar local

- Abrir `local/index.html` direto no navegador, ou
- `python3 local/server.py` e abrir http://localhost:8000
  (escuta só em 127.0.0.1, não envia dados para fora).
