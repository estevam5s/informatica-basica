# Informática Básica

Site e painel de treino do LTD Estácio, em Florianópolis, para quem está começando a usar o computador. No ar em https://informatica.ltdestacio.com.br

- **Site:** 18 aulas, 10 atividades com lista para conferir, atalhos de teclado em português, segurança, glossário, apostilas e perguntas.
- **Painel (`/painel`):** 23 telas: digitação, mouse, atalhos, pastas, peças, planilha, editor de texto, slides, currículo, orçamento, golpes, endereço, senha, medidas, exercícios, cartões, simulado, caderno e relatório.
- Sem cadastro, sem banco de dados e sem inteligência artificial. O estudo fica no `localStorage` do navegador.

## Rodar

```bash
npm install
npm run dev        # http://localhost:9008
npm run testes     # planilha, senha, endereço, arquivos, CSV e conteúdo
npm run typecheck
npm run build && npm start
PW=/pasta/com/playwright-core/x node testes/telas.mjs   # todas as rotas, no computador e no celular
PW=/pasta/com/playwright-core/x node testes/uso.mjs     # uso real de cada tela
```

## Onde fica cada coisa

| Pasta | O que tem |
|---|---|
| `lib/motor` | planilha com fórmulas em português, senha, endereço, disco de treino, medidas e CSV |
| `lib/c` | aulas, atividades, atalhos, glossário, mensagens de treino e textos do site |
| `lib/exercicios.ts` | questões; nas de planilha e medidas a resposta sai do mesmo motor |
| `lib/legal.ts` | nove documentos legais |
| `components/telas` | telas do painel; `lib/telas.ts` é o índice delas |
| `components/site` | peças do site e as ilustrações |
| `scripts/marca.py` | gera o símbolo, o ícone e `components/marca.tsx` |
| `components/abertura.tsx` | gerado por `ferramentas/abertura-animada`; não editar à mão |

Fotos com autor e licença em `lib/fotos.json` e na página `/projeto`. Autores do projeto em `AUTORES.md`.
As pastas `socioeducativo/` e `materiais-pdf/` guardam o material original do projeto e não são publicadas no site.
