# CLAUDE.md

## Descrição do projeto

`tabnews-ai` é um projeto de estudos do curso **curso.dev**, em que o objetivo é
construir uma cópia do [TabNews](https://www.tabnews.com.br) (plataforma de
notícias/comunidade) com **funcionalidades de IA** — a implementação de
referência do curso é chamada "tabnews".

O projeto está em estágio **inicial**: por enquanto existe apenas a página
inicial exibindo o texto "Danilo" centralizado em maiúsculas, sem nenhuma
feature de IA ou de TabNews implementada ainda.

## Tecnologias utilizadas até agora

- **Next.js 16** (App Router)
- **React 19**
- **JavaScript** (sem TypeScript por enquanto)
- **CSS** puro via `app/globals.css`
- **Node.js v24** / npm 11

## Estrutura

```
app/
  layout.js      # Layout raiz: <html lang="pt-BR">, metadata title "Danilo"
  page.js        # Página inicial: <h1>Danilo</h1>
  globals.css    # Centralização em tela cheia + texto em maiúsculas
package.json     # Deps: next, react, react-dom; scripts dev/build/start
```

O `index.html` na raiz é o protótipo estático original e **não** é usado pelo
Next.js.

## Comandos

```bash
npm run dev     # servidor de desenvolvimento (http://localhost:3000)
npm run build   # build de produção
npm start       # servir o build de produção
```

## Notas

- Não há testes automatizados ainda.
- `.env` (credenciais de API) e `node_modules/`/`.next/` são ignorados pelo
  git — nunca commitar segredos.
