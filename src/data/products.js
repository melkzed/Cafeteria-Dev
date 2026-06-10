const productImages = {
  menu1: new URL('../../assets/images/menu-1.png', import.meta.url).href,
  menu2: new URL('../../assets/images/menu-2.png', import.meta.url).href,
  menu3: new URL('../../assets/images/menu-3.png', import.meta.url).href,
  menu4: new URL('../../assets/images/menu-4.png', import.meta.url).href,
  menu5: new URL('../../assets/images/menu-5.png', import.meta.url).href,
  menu6: new URL('../../assets/images/menu-6.png', import.meta.url).href
};

export const products = [
  {
    id: 1,
    name: 'Café Coado Especial',
    cat: 'quente',
    desc: 'Grão 100% arábica, preparo por gotejamento lento. Notas de caramelo e amêndoa.',
    price: 15.99,
    old: 20.99,
    badge: 'Popular',
    img: productImages.menu1
  },
  {
    id: 2,
    name: 'Espresso Duplo',
    cat: 'quente',
    desc: 'Shot duplo encorpado, extraído com pressão precisa. Crema dourada intensa.',
    price: 11.99,
    old: 15.99,
    badge: '',
    img: productImages.menu2
  },
  {
    id: 3,
    name: 'Cappuccino Artesanal',
    cat: 'quente',
    desc: 'Espresso com leite vaporizado em textura aveludada e uma pitada de canela.',
    price: 14.99,
    old: 18.99,
    badge: '',
    img: productImages.menu3
  },
  {
    id: 4,
    name: 'Cold Brew Premium',
    cat: 'gelado',
    desc: 'Extração a frio por 18h. Suave, baixa acidez, notas de chocolate amargo.',
    price: 18.99,
    old: 22.99,
    badge: 'Novo',
    img: productImages.menu4
  },
  {
    id: 5,
    name: 'Latte de Caramelo',
    cat: 'especial',
    desc: 'Espresso, leite vaporizado e calda artesanal de caramelo. Reconfortante.',
    price: 16.5,
    old: 21,
    badge: '',
    img: productImages.menu5
  },
  {
    id: 6,
    name: 'Affogato',
    cat: 'especial',
    desc: 'Bola de sorvete de creme afogada em espresso quente. Sobremesa e café.',
    price: 19.99,
    old: 25,
    badge: 'Chef',
    img: productImages.menu6
  },
  {
    id: 7,
    name: 'Croissant de Manteiga',
    cat: 'alimento',
    desc: 'Massa folhada com 27 camadas, assado na hora. Crocante por fora, macio por dentro.',
    price: 9.9,
    old: 13,
    badge: '',
    img: productImages.menu2
  },
  {
    id: 8,
    name: 'Bolo de Cenoura',
    cat: 'alimento',
    desc: 'Fatia generosa do bolo de cenoura clássico com cobertura de brigadeiro.',
    price: 8.5,
    old: 11,
    badge: '',
    img: productImages.menu4
  }
];
