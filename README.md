# LoveS2 — site de Dia dos Namorados

Site estático feito para rodar no GitHub Pages.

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
- `script.js`: interações, galeria, contador, corações e carregamento das fotos.
- `photos.js`: textos, legendas e configuração das 19 fotos.
- `assets/fotos/`: coloque aqui as 19 imagens.
