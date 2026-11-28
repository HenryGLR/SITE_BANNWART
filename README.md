# Bannwart Studio

Site institucional em português para apresentar a Bannwart Studio na Penha, em São Paulo. Desenvolvido com React, Vite, CSS e Lucide React. O build gera HTML estático para a página inicial e para `/sobre-a-fundadora/`, com metadados e dados estruturados próprios.

## Executar localmente

Use Node.js 22.12 ou superior.

```sh
npm ci
npm run dev
```

O terminal informa o endereço local. Para conferir o artefato de produção:

```sh
npm run build
npm run preview
```

O build grava a saída em `dist/`. Sem `VITE_SITE_URL`, o HTML recebe `noindex` e o sitemap fica sem URLs para revisão local.

O comando `npm run dev` mostra a prévia dos espaços de conteúdo que aguardam material. Para conferir a mesma prévia a partir de um build local, use `VITE_CONTENT_PREVIEW=true npm run build` e depois `npm run preview`. Gere novamente com `npm run build` antes de publicar. Builds com `VITE_SITE_URL` exibem somente os campos preenchidos.

## Publicar no Vercel

1. Envie o código deste projeto para um repositório Git e importe o repositório no Vercel.
2. Use a raiz deste projeto e o Node.js 22.x. O arquivo `vercel.json` configura o preset Vite, a instalação com `npm ci`, o comando `npm run build` e a saída `dist`.
3. Mantenha as variáveis de sistema do Vercel disponíveis para o build adotar automaticamente o endereço de produção. Para usar um domínio específico, cadastre a URL HTTPS completa em `VITE_SITE_URL` nas variáveis de **Production** e gere um novo deploy.
4. Abra o endereço do deploy de produção em uma janela anônima e confirme que ele abre para quem receber o link.

[Documentação do Vite no Vercel](https://vercel.com/docs/frameworks/frontend/vite)

## Publicar no GitHub Pages

1. Envie o código do projeto para o repositório, incluindo o arquivo oculto `.github/workflows/pages.yml`. O workflow gera o conteúdo de `dist/` no GitHub.
2. Em **Settings → Pages → Build and deployment**, escolha **GitHub Actions**.
3. Em **Actions**, abra **Publicar no GitHub Pages**, clique em **Run workflow** e selecione a branch principal.
4. Abra o endereço indicado no resultado do workflow e confirme o acesso em uma janela anônima. Para publicar mudanças, execute o workflow novamente.

O workflow recebe do GitHub o endereço do site e configura os caminhos de imagens, vídeo e arquivos estáticos. Em um endereço de projeto, como `https://usuario.github.io/repositorio/`, o sitemap fica em `/repositorio/sitemap.xml`. As regras de crawler em `robots.txt` se aplicam quando o arquivo está na raiz do domínio. [Documentação do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Publicar na Cloudflare Pages

1. Conecte o repositório a um projeto do Cloudflare Pages ou crie um projeto do tipo Direct Upload.
2. Configure Node 22, o comando `npm run build` e o diretório de saída `dist`.
3. Defina `VITE_SITE_URL` com a origem HTTPS pública final. Use uma variável do ambiente de produção no Pages ou um arquivo local `.env.production.local` com base em `.env.example`, caso faça upload de `dist/`.
4. Gere o build de produção. Confira se o canonical, a imagem de compartilhamento e a URL em `sitemap.xml` usam o domínio escolhido. No modo Direct Upload, envie o conteúdo de `dist/`.
5. Valide a página e os contatos aprovados no domínio publicado.

Consulte a [configuração oficial para React no Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-a-react-site/).

## Atualizar conteúdo

- [src/data.js](src/data.js) concentra os dados institucionais, da fundadora, das modalidades, das imagens, dos vídeos, dos depoimentos e do FAQ.
- [src/components](src/components) contém os componentes compartilhados, menu, galeria e seções com conteúdo aprovado.
- [src/styles/site.css](src/styles/site.css) contém a identidade visual e os estilos responsivos.
- [public/images](public/images) contém as fotografias fornecidas, em WebP de 480, 800 e 1280 pixels, e um JPEG para compartilhamento social.
- As imagens `entrada-*.webp` e `sala-pilates-tratada-*.webp` passaram por tratamento com ImageGen para reduzir reflexos e equilibrar a luz com base nas fotos fornecidas.
- [public/videos](public/videos) reúne a demonstração no reformer e os dois vídeos da visita ao estúdio. As capas foram extraídas das gravações.
- [scripts/build.mjs](scripts/build.mjs) gera a marcação de SEO local, Open Graph, canonical, robots, sitemap e HTML estático.

Preencha o WhatsApp geral em `studio.whatsapp` e os números específicos em `locations[].whatsapp`, incluindo código do país e DDD. Os botões de agendamento passam a abrir o WhatsApp quando o número correspondente é cadastrado. Com números apenas por unidade, os botões gerais levam ao contato para escolha da unidade. Preencha `studio.instagram` com a URL oficial completa.

Para cada unidade, preencha `photo` com uma entrada de `photos` e adicione as listas `hours` e `modalities`. Para incluir uma nova foto, coloque as três variantes WebP em `public/images/` seguindo a convenção `nome-480.webp`, `nome-800.webp` e `nome-1280.webp`. Registre o nome-base e um texto alternativo descritivo em `photos`.

O FAQ aceita `{ question, answer }`. Depois de editar o conteúdo, gere um novo build.

O retrato da fundadora está em `founder.portrait`. Os depoimentos são cadastrados em `testimonials` com texto, autoria e nota. Quando usar um trecho, marque `excerpt: true`.

Para trocar a demonstração, coloque o vídeo autorizado em `public/videos/` e cadastre o caminho em `pilatesVideo.src`. O campo `poster` define a capa. Para uma gravação com fala, coloque as legendas em WebVTT e informe o caminho em `pilatesVideo.captions`. Use `pilatesVideo.transcript` para incluir a descrição do que é dito e dos movimentos demonstrados. O player usa controles nativos e inicia apenas quando o visitante dá play.

Para atualizar a visita em vídeo, edite `studioVideos` em `src/data.js`. Cada vídeo aceita um título, uma descrição, o arquivo MP4, a capa e, se disponíveis, legendas.

## Pendências de aprovação

- Arquivo original da logomarca e códigos oficiais exatos de cor. O site usa uma versão digital redesenhada a partir da placa fotografada e cores baseadas nessa referência. Para trocar o arquivo, atualize `studio.logo` e `public/favicon.svg`.
- URL oficial do Instagram.
- Horários e procedimento de agendamento para quem usa Wellhub Golden ou TotalPass TP2.
- Detalhes biográficos adicionais da fundadora, caso a cliente queira ampliar o perfil.
- Domínio final para os metadados, indexação e sitemap.
