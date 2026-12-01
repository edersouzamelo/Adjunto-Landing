# Adjunto

Página oficial do Adjunto em https://adjunto-app.vercel.app/. Site estático em HTML e CSS, sem dependências de execução, funções ou banco de dados.

## Atualizar os destinos

Edite apenas o campo `destination` da rota correspondente em `vercel.json`. Preserve o campo `source` e mantenha `permanent: false` para usar HTTP 307.

| Endereço permanente | Conteúdo |
| --- | --- |
| [https://adjunto-app.vercel.app/download](https://adjunto-app.vercel.app/download) | Baixar a versão mais recente |
| [https://adjunto-app.vercel.app/instalar](https://adjunto-app.vercel.app/instalar) | Como baixar e instalar a extensão Adjunto |
| [https://adjunto-app.vercel.app/combater](https://adjunto-app.vercel.app/combater) | Como extrair documentos e despachar em lote |
| [https://adjunto-app.vercel.app/adestrar](https://adjunto-app.vercel.app/adestrar) | Como configurar o acesso e criar regras de automação |
| [https://adjunto-app.vercel.app/apoiar](https://adjunto-app.vercel.app/apoiar) | Como organizar rotinas e receber alertas |
| [https://adjunto-app.vercel.app/canal](https://adjunto-app.vercel.app/canal) | Canal oficial do Adjunto no YouTube |

## Atualizar as imagens

- Troque `public/panfleto.webp` pela arte aprovada. Se mudarem as dimensões ou as posições dos cartões, atualize os atributos de dimensão em `public/index.html` e os percentuais em `public/estilo.css`. Divida as coordenadas horizontais pela largura e as verticais pela altura da imagem.
- Substitua `public/compartilhar.jpg` por uma imagem JPEG pública de 1200 × 630. Caso mude seu nome ou tamanho, atualize as metatags Open Graph e Twitter em `public/index.html`.
- Substitua `public/favicon.png` se o símbolo da marca mudar.

## Publicar

Faça commit na branch `main` deste repositório vinculado à Vercel. Aguarde o deploy de produção ficar READY. Confira a página, a imagem de compartilhamento e as seis rotas. Localmente, `python -m http.server --directory public` permite conferir o visual. Os redirecionamentos são aplicados pela Vercel.
