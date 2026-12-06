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
para localizar os projetos selecionados. Se essa consulta complementar falhar,
a interface informa que a lista pode estar incompleta.

Os seis cards da página inicial exibem projetos definidos em `lib/projects.ts`,
com resumos, categorias e tecnologias revisados. A seção permite filtrar por
site, game, trabalho profissional ou estrelas, além de buscar por nome,
descrição e tecnologia. Para incluir um projeto na seleção, marque-o na
curadoria ou use o tópico `portfolio-featured` no repositório. Categorias podem
ser indicadas com estes tópicos:

- `portfolio-site`
- `portfolio-game`
- `portfolio-professional`

Repositórios arquivados, forks e o README de perfil não são exibidos.

### Imagens dos cards

Para adicionar uma imagem, salve-a no repositório do projeto e inclua uma
imagem Markdown no README, por exemplo:

```md
![Prévia do projeto](./assets/preview.webp)
```

A primeira imagem Markdown ou tag `<img>` hospedada no próprio GitHub será
usada no card. Imagens ausentes ou sem um endereço compatível mantêm o
placeholder. A atualização pode levar até uma hora devido ao cache.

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
