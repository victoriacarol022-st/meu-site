# Portfólio: como publicar e atualizar

## Arquivos (todos na mesma pasta)
- `index.html`: estrutura das seções
- `estilo.css`: cores e layout (cores no começo, em `:root`)
- `dados.js`: seus textos, contatos, ferramentas e projetos
- `site.js`: filtros, menu e gráficos
- `foto.jpg`: sua foto

## Publicar grátis no GitHub Pages
1. Crie uma conta em github.com.
2. Toque em **New repository**, nomeie como `portfolio`, marque **Public** e crie.
3. Em **uploading an existing file**, envie os arquivos (descompactados) e toque em **Commit changes**.
4. Abra **Settings > Pages**. Em *Branch*, escolha `main` e `/ (root)` e salve.
5. Em alguns minutos o link aparece: `https://SEU-USUARIO.github.io/portfolio/`

Alternativa pelo computador: arraste a pasta para app.netlify.com/drop.

## Atualizar
No GitHub, abra o arquivo, toque no lápis, edite e salve em **Commit changes**.

- **Textos, e-mail, LinkedIn:** `dados.js`
- **Nível de uma ferramenta:** `{ nome: "Excel", nivel: "Intermediário" },`
- **Novo projeto:** cole em `projetos`, separando os blocos por vírgula:

```js
{ tipo: "real", titulo: "Nome do projeto",
  resumo: "O problema, o que você fez e o que entregou.",
  tags: ["Excel", "RH"], link: "" }
```

- **Trocar a foto:** envie outra com o mesmo nome, `foto.jpg`.
- **Nome na aba do navegador:** também está no topo do `index.html` (`<title>` e `og:title`).
- **Números da prévia do Projeto 01:** `const QTD` em `site.js`.
- **Indicadores de exemplo:** `const KPI` em `site.js`.

Depois de editar, abra o site e confira. Se algo sumir, quase sempre é uma vírgula ou aspas faltando.

## Antes de divulgar
Não publique nomes, datas de nascimento, custos, logotipos ou telas internas da empresa sem autorização.
