/*
  Como adicionar suas 19 fotos:
  1. Crie/abra a pasta: assets/fotos
  2. Coloque as fotos com estes nomes: 1.jpg, 2.jpg, 3.jpg ... 19.jpg
  3. Também funciona com .jpeg, .png ou .webp. O código testa automaticamente essas extensões.
  4. Para GitHub Pages, evite HEIC/HEIF, pois muitos navegadores não exibem esse formato.
*/

const PHOTO_FOLDER = "assets/fotos";
const PHOTO_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];

const PHOTOS = [
  {
    number: 1,
    title: "Capítulo 01 · Nosso ponto de spawn",
    caption: "A primeira imagem da página, porque você é meu começo favorito e meu lugar de voltar.",
    label: "spawn do amor"
  },
  {
    number: 2,
    title: "Capítulo 02 · Meu par de aventura",
    caption: "Com você, qualquer dia comum vira arco especial, com risadas, carinho e um toque de caos fofo.",
    label: "party perfeita"
  },
  {
    number: 3,
    title: "Capítulo 03 · Meu tesouro",
    caption: "Se existe um One Piece no meu mundo, ele tem seu sorriso, seu abraço e esse jeitinho de ser meu lar.",
    label: "tesouro encontrado"
  },
  {
    number: 4,
    title: "Capítulo 04 · Checkpoint salvo",
    caption: "17.12.2018 ficou salvo em mim como a data em que meu coração escolheu você de verdade.",
    label: "checkpoint"
  },
  {
    number: 5,
    title: "Capítulo 05 · Universo particular",
    caption: "Em qualquer dimensão, realidade ou portal estranho, eu ainda iria procurar pelo meu Xiro.",
    label: "portal do amor"
  },
  {
    number: 6,
    title: "Capítulo 06 · Nosso anime de romance",
    caption: "A gente tem filler, abertura, encerramento, cena pós-créditos e um roteiro que eu amo viver.",
    label: "episódio especial"
  },
  {
    number: 7,
    title: "Capítulo 07 · Sete Dias dos Namorados",
    caption: "Nosso 7º Dia dos Namorados chega como uma saga longa, bonita e cheia de evolução.",
    label: "7ª temporada"
  },
  {
    number: 8,
    title: "Capítulo 08 · Modo KonoSuba",
    caption: "Às vezes é bagunça, às vezes é drama, mas sempre é divertido quando é com você na minha party.",
    label: "quest aceita"
  },
  {
    number: 9,
    title: "Capítulo 09 · Rir junto é magia",
    caption: "Seu sorriso tem um poder absurdo de transformar meu dia e deixar tudo mais leve.",
    label: "magia rara"
  },
  {
    number: 10,
    title: "Capítulo 10 · Minha tripulação",
    caption: "Eu não preciso de um navio enorme quando tenho você como meu porto seguro.",
    label: "tripulação"
  },
  {
    number: 11,
    title: "Capítulo 11 · Foto de carinho",
    caption: "Essas pequenas cenas nossas são as que eu guardo como tesouros secretos no coração.",
    label: "tesouro secreto"
  },
  {
    number: 12,
    title: "Capítulo 12 · Meu mozão",
    caption: "Você é meu namorado, meu companheiro, meu Xiro e uma das minhas certezas mais bonitas.",
    label: "meu mozão"
  },
  {
    number: 13,
    title: "Capítulo 13 · Amor em modo boss fight",
    caption: "A vida pode vir com fase difícil, mas com você eu tenho coragem, dano crítico e coração cheio.",
    label: "boss fight"
  },
  {
    number: 14,
    title: "Capítulo 14 · Nossa abertura",
    caption: "Toda vez que vejo uma foto nossa, parece que começa uma música de abertura dentro de mim.",
    label: "opening"
  },
  {
    number: 15,
    title: "Capítulo 15 · Cena pós-créditos",
    caption: "Depois de cada dia ao seu lado, eu fico querendo uma continuação, mais uma cena, mais um nós.",
    label: "continuação"
  },
  {
    number: 16,
    title: "Capítulo 16 · O começo que eu lembro",
    caption: "Porque o dia 17.12.2018 não é detalhe: é a data que abriu a melhor rota da minha vida.",
    label: "primeiro sim"
  },
  {
    number: 17,
    title: "Capítulo 17 · Todas as versões de nós",
    caption: "Nós mudamos, crescemos, amadurecemos e ainda assim continuamos sendo nós dois.",
    label: "evolução"
  },
  {
    number: 18,
    title: "Capítulo 18 · Hoje eu te escolheria de novo",
    caption: "Neste Dia dos Namorados, minha resposta continua sendo a mesma: é você, Yago.",
    label: "eu escolheria"
  },
  {
    number: 19,
    title: "Capítulo 19 · Continua...",
    caption: "A última foto da página não encerra nada. Ela só promete que ainda vem muito amor pela frente.",
    label: "continua"
  }
];
