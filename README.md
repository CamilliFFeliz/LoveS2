# LoveS2 — site de Dia dos Namorados

Site estático, romântico e responsivo feito para rodar no GitHub Pages.

## O que tem na página

- Hero com mensagem digitada, polaroid principal e chuva de corações.
- Contador desde 17/12/2018 com progresso até o próximo aniversário de namoro.
- Galeria com 19 fotos, miniaturas, álbum completo, modo aleatório, slideshow e foto ampliada.
- Carta, cartinhas surpresa, mini quest, linha do tempo e cartões temáticos.
- Embalagem de presente com EA Sports FC 2026, tutorial de Steam e segredo de aniversário.
- Animações leves com suporte a `prefers-reduced-motion`.

## Como colocar as 19 fotos

Coloque suas fotos na pasta:

```text
assets/fotos/
```

Nomeie os arquivos exatamente assim:

```text
1.jpg
2.jpg
3.jpg
...
19.jpg
```

O código também tenta carregar `.jpeg`, `.png` e `.webp`, então `1.png` ou `1.webp` também funcionam. Para evitar problema no GitHub Pages, prefira `.jpg` ou `.webp`. Evite `.heic`/`.heif`, porque muitos navegadores não exibem esses formatos.

## Estrutura

- `index.html`: estrutura do site.
- `style.css`: visual romântico, mobile-first e responsivo.
- `script.js`: interações, galeria, contador, cartinhas, corações e carregamento das fotos.
- `photos.js`: textos, legendas e configuração das 19 fotos.
- `assets/fotos/`: coloque aqui as 19 imagens.
- `assets/fotos/Fc2026.jpg`: imagem do presente de FC 2026.
