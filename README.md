# Portfólio

Portfólio pessoal de João Batista Júnior, migrado para Next.js com App Router,
TypeScript e Tailwind CSS. A interface mantém a identidade escura, as cores e os
detalhes do site original, com os projetos em destaque na página inicial.

## Desenvolvimento

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Idiomas

A página em português fica em `/` e a versão em inglês em `/en`. O seletor no
cabeçalho leva à página equivalente no outro idioma. As antigas URLs de projetos
e “Sobre mim” redirecionam para a página inicial correspondente.

## Projetos

Os projetos em destaque consomem a API
[Projetos-Portfolio](https://github.com/JoaoBatistaJr/Projetos-Portfolio), que
busca os repositórios públicos do GitHub e mantém cache. Os dados são
revalidados pelo Next.js a cada hora. Se a API retornar os 30 itens da paginação
padrão, o servidor consulta também a API pública do GitHub com `per_page=100`
para completar o catálogo de projetos. Se essa consulta complementar falhar,
a interface informa que a lista pode estar incompleta.

A visualização inicial mostra seis projetos definidos em `lib/projects.ts`,
com resumos, categorias e tecnologias revisados. Ao selecionar uma categoria
ou pesquisar, a seção consulta também os demais repositórios públicos elegíveis.
É possível filtrar por site, game, trabalho profissional ou estrelas, além de
buscar por nome, descrição e tecnologia. Categorias podem ser indicadas com
estes tópicos:

- `portfolio-site`
- `portfolio-game`
- `portfolio-professional`

Repositórios arquivados, forks e o README de perfil não são exibidos.

### Imagens dos cards

Para adicionar uma imagem, salve-a no repositório do projeto e inclua uma
imagem Markdown no README. A primeira imagem do documento será usada como capa,
então coloque a prévia antes de badges ou outras imagens:

```md
![Prévia do projeto](./assets/preview.webp)
```

A imagem deve estar commitada no repositório ou hospedada em um endereço GitHub
compatível. Prefira uma capa 16:9, como 1200 × 675 px. Imagens ausentes ou sem
um endereço compatível mantêm o placeholder. A atualização pode levar até uma
hora devido ao cache.

Use o [modelo reutilizável de README](./README_TEMPLATE.md) como ponto de
partida para documentar outros projetos. Para a listagem do portfólio, configure
também a descrição, o link de demonstração e os tópicos em **About** no GitHub:

- `portfolio-site`, `portfolio-game` ou `portfolio-professional` classifica o
  projeto na categoria correspondente.
- `portfolio-featured` marca o projeto como destaque.
- A descrição do repositório é usada como resumo, e a linguagem principal é
  usada como tecnologia, exceto nos projetos com dados revisados manualmente
  em `lib/projects.ts`.

## Formação e tecnologias

A página inicial destaca a formação em Análise e Desenvolvimento de Sistemas,
a formação front-end da Origamid e tecnologias utilizadas nos projetos.

## SEO e descoberta

O App Router gera `robots.txt`, `sitemap.xml` e uma imagem Open Graph. A página
inicial inclui dados estruturados JSON-LD; `public/llms.txt` resume o conteúdo
para ferramentas de IA. Configure `NEXT_PUBLIC_SITE_URL` com a URL canônica do
deploy e `PROJECTS_API_URL` se for usar outra API; veja `.env.example`.

## Verificações

```bash
npm run lint
npm run typecheck
npm run build
```
