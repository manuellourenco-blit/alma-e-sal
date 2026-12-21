import type { MenuItem, SiteSettings } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_almasal_dining_1797864257204.jpg';

export const GALLERY_PHOTOS = [
  {
    id: 'dining-room',
    src: '/src/assets/images/hero_almasal_dining_1797864257204.jpg',
    caption: {
      pt: 'A nossa sala em pedra e madeira em São Pedro de Sintra',
      en: 'Our stone-and-timber dining room in São Pedro de Sintra',
      es: 'Nuestro salón de piedra y madera en São Pedro de Sintra',
      fr: 'Notre salle en pierre et bois à São Pedro de Sintra',
      'zh-CN': '辛特拉圣佩德罗的石墙原木用餐空间',
    },
  },
  {
    id: 'bacalhau',
    src: '/src/assets/images/dish_bacalhau_natas_1797864257830.jpg',
    caption: {
      pt: 'Bacalhau com natas e espinafres gratinado em grés',
      en: 'Codfish gratin with cream and spinach in stoneware',
      es: 'Bacalao con nata y espinacas gratinado en gres',
      fr: 'Morue à la crème et aux épinards gratinée',
      'zh-CN': '石锅焗奶油菠菜鳕鱼',
    },
  },
  {
    id: 'camarao',
    src: '/src/assets/images/dish_camarao_alho_1797864258073.jpg',
    caption: {
      pt: 'Camarão ao alho e malagueta com pão de fermentação lenta',
      en: 'Garlic and chili prawns with sourdough bread',
      es: 'Gambas al ajillo y guindilla con pan artesanal',
      fr: 'Crevettes à l’ail et piment avec pain au levain',
      'zh-CN': '蒜香微辣橄榄油大虾配酸种面包',
    },
  },
  {
    id: 'pato',
    src: '/src/assets/images/dish_pato_forno_1797864258721.jpg',
    caption: {
      pt: 'Pato no forno com arroz do mesmo e tomilho fresco',
      en: 'Oven-roasted duck with aromatic duck rice and fresh thyme',
      es: 'Pato al horno con arroz de pato y tomillo fresco',
      fr: 'Canard rôti au four et son riz parfumé au thym',
      'zh-CN': '香烤鸭肉配秘制鸭肉饭佐鲜百里香',
    },
  },
  {
    id: 'carpaccio',
    src: '/src/assets/images/dish_carpaccio_novilho_1797864259139.jpg',
    caption: {
      pt: 'Carpaccio de novilho com cogumelos porcini',
      en: 'Beef carpaccio with shaved porcini mushrooms',
      es: 'Carpaccio de ternera con setas porcini',
      fr: 'Carpaccio de bœuf aux cèpes',
      'zh-CN': '生牛肉薄片配牛肝菌与陈年羊奶酪',
    },
  },
  {
    id: 'crumble',
    src: '/src/assets/images/dish_crumble_sobremesa_1797864259269.jpg',
    caption: {
      pt: 'Crumble quente de fruta com gelado de baunilha e canela',
      en: 'Warm fruit crumble with vanilla ice cream and cinnamon',
      es: 'Crumble templado de fruta con helado de vainilla y canela',
      fr: 'Crumble tiède aux fruits, glace vanille et cannelle',
      'zh-CN': '温热水果酥配香草冰淇淋与肉桂',
    },
  },
];

export const OFFICIAL_LOGO_URL =
  '/assets/aistudio/671861101_18104542414813974_501685045493735957_n_44c222c4.jpg';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: 'Alma & Sal',
  logoUrl: OFFICIAL_LOGO_URL,
  instagramUrl: 'https://www.instagram.com/restaurantealmasal/',
  phone: '+351 927 294 724',
  whatsapp: '351927294724',
  email: 'reservas.almasal@gmail.com',
  address: 'Largo 1º de Dezembro, 26, São Pedro de Sintra, Sintra',
  defaultLanguage: 'pt',
  enabledLanguages: ['pt', 'en', 'es', 'fr', 'zh-CN'],
};

// Verified real Alma & Sal menu items & prices (EUR)
export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'couvert',
    category: 'starters',
    priceEur: 6.0,
    featured: false,
    available: true,
    vegetarian: true,
    order: 1,
    name: {
      pt: 'Couvert',
      en: 'Artisanal Couvert',
      es: 'Couvert Artesanal',
      fr: 'Couvert Artisanal',
      'zh-CN': '餐前精选面包小食 (Couvert)',
    },
    description: {
      pt: 'Pão regional, azeitonas, manteiga de ervas e queijo de cabra com azeite.',
      en: 'Regional bread, olives, herb butter, and goat cheese with olive oil.',
      es: 'Pan regional, aceitunas, mantequilla de hierbas y queso de cabra con aceite.',
      fr: 'Pain régional, olives, beurre aux herbes et fromage de chèvre à l’huile d’olive.',
      'zh-CN': '乡土面包、腌橄榄、香草黄油与橄榄油佐山羊奶酪。',
    },
  },
  {
    id: 'camarao-alho',
    category: 'starters',
    priceEur: 9.5,
    imageUrl: '/src/assets/images/dish_camarao_alho_1797864258073.jpg',
    featured: true,
    available: true,
    order: 2,
    name: {
      pt: 'Camarão ao alho e malagueta',
      en: 'Garlic & chili prawns',
      es: 'Gambas al ajillo y guindilla',
      fr: 'Crevettes à l’ail et piment',
      'zh-CN': '蒜香微辣大虾',
    },
    description: {
      pt: 'Camarão salteado em azeite virgem extra, alho laminado, malagueta e coentros frescos.',
      en: 'Prawns sautéed in extra-virgin olive oil with sliced garlic, mild chili, and fresh coriander.',
      es: 'Gambas salteadas en aceite de oliva virgen extra con ajo laminado, guindilla y cilantro.',
      fr: 'Crevettes sautées à l’huile d’olive vierge extra, ail émincé, piment doux et coriandre fraîche.',
      'zh-CN': '特级初榨橄榄油爆炒鲜虾，佐以蒜片、红椒碎与新鲜香菜。',
    },
  },
  {
    id: 'bruschetta-burrata',
    category: 'starters',
    priceEur: 10.5,
    featured: false,
    available: true,
    vegetarian: true,
    order: 3,
    name: {
      pt: 'Bruschetta de burrata e saladinha',
      en: 'Burrata bruschetta with fresh salad',
      es: 'Bruschetta de burrata con ensalada fresca',
      fr: 'Bruschetta de burrata et jeune salade',
      'zh-CN': '布拉塔奶酪意式烤面包配鲜蔬沙拉',
    },
    description: {
      pt: 'Pão tostado com burrata cremosa e pequena salada de ervas frescas.',
      en: 'Toasted country bread topped with creamy burrata and a crisp herb salad.',
      es: 'Pan tostado con burrata cremosa y una pequeña ensalada de hierbas frescas.',
      fr: 'Pain grillé garni de burrata crémeuse et d’une salade croquante aux herbes.',
      'zh-CN': '烤乡村面包佐丝滑布拉塔奶酪与清爽香草叶沙拉。',
    },
  },
  {
    id: 'carpaccio-novilho',
    category: 'starters',
    priceEur: 15.0,
    imageUrl: '/src/assets/images/dish_carpaccio_novilho_1797864259139.jpg',
    featured: true,
    available: true,
    order: 4,
    name: {
      pt: 'Carpaccio de novilho com porcini',
      en: 'Beef carpaccio with porcini',
      es: 'Carpaccio de ternera con porcini',
      fr: 'Carpaccio de bœuf aux cèpes',
      'zh-CN': '生牛肉薄片配牛肝菌',
    },
    description: {
      pt: 'Finas lâminas de novilho com cogumelos porcini, queijo curado e fio de azeite.',
      en: 'Thinly sliced tender beef with porcini mushrooms, aged cheese shavings, and olive oil.',
      es: 'Finas láminas de ternera con setas porcini, queso curado y un hilo de aceite.',
      fr: 'Fines tranches de bœuf avec cèpes, copeaux de fromage affiné et filet d’huile d’olive.',
      'zh-CN': '薄切嫩牛肉配牛肝菌切片、陈年奶酪碎与初榨橄榄油。',
    },
  },
  {
    id: 'bacalhau-natas',
    category: 'fish',
    priceEur: 15.0,
    imageUrl: '/src/assets/images/dish_bacalhau_natas_1797864257830.jpg',
    featured: true,
    available: true,
    order: 5,
    name: {
      pt: 'Bacalhau com natas e espinafres',
      en: 'Codfish gratin with cream & spinach',
      es: 'Bacalao con nata y espinacas',
      fr: 'Morue à la crème et épinards',
      'zh-CN': '奶油菠菜焗鳕鱼',
    },
    description: {
      pt: 'Lascas de bacalhau em creme suave com espinafres frescos, gratinado no forno.',
      en: 'Flaky Portuguese cod baked in a silky cream sauce with fresh wilted spinach.',
      es: 'Lascas de bacalao en crema suave con espinacas frescas, gratinado al horno.',
      fr: 'Émietté de morue en sauce crémeuse aux épinards frais, gratiné au four.',
      'zh-CN': '葡萄牙传统鳕鱼丝融入丝滑奶油与鲜嫩菠菜，入炉焗至金黄。',
    },
  },
  {
    id: 'dourada-papelote',
    category: 'fish',
    priceEur: 16.0,
    featured: false,
    available: true,
    order: 6,
    name: {
      pt: 'Dourada com legumes no papelote',
      en: 'Sea bream en papillote with vegetables',
      es: 'Dorada con verduras en papillote',
      fr: 'Dorade en papillote aux légumes',
      'zh-CN': '纸包时蔬烤金头鲷',
    },
    description: {
      pt: 'Lombos de dourada cozinhados no vapor com legumes da época; acompanha com arroz.',
      en: 'Gentle steamed sea bream fillet with seasonal vegetables, served with rice.',
      es: 'Dorada cocinada al vapor con verduras de temporada, acompañada de arroz.',
      fr: 'Dorade cuite en papillote avec légumes de saison, servie avec du riz.',
      'zh-CN': '纸包锁鲜清烤金头鲷与时令蔬菜，配香米饭。',
    },
  },
  {
    id: 'strogonoff-mar',
    category: 'fish',
    priceEur: 17.0,
    featured: false,
    available: true,
    order: 7,
    name: {
      pt: 'Strogonoff do mar com arroz',
      en: 'Seafood stroganoff with rice',
      es: 'Strogonoff del mar con arroz',
      fr: 'Stroganoff de la mer au riz',
      'zh-CN': '海鲜奶油烩配米饭',
    },
    description: {
      pt: 'Seleção cremosa de frutos do mar aromática, servida com arroz solto.',
      en: 'Aromatic creamy seafood medley served alongside fluffy steamed rice.',
      es: 'Cremosa selección aromática de mariscos servida con arroz.',
      fr: 'Mélange crémeux et parfumé de fruits de mer servi avec du riz.',
      'zh-CN': '浓郁奶香海鲜杂烩，搭配松软蒸米饭。',
    },
  },
  {
    id: 'hamburguer-casa',
    category: 'meat',
    priceEur: 16.0,
    featured: false,
    available: true,
    order: 8,
    name: {
      pt: 'Hambúrguer da casa com ovo e bacon',
      en: 'House burger with egg & bacon',
      es: 'Hamburguesa de la casa con huevo y beicon',
      fr: 'Burger maison à l’œuf et bacon',
      'zh-CN': '招牌煎蛋培根牛肉汉堡',
    },
    description: {
      pt: 'Hambúrguer artesanal da casa servido com ovo estrelado e bacon crocante.',
      en: 'House-crafted beef patty topped with a fried egg and crisp bacon.',
      es: 'Hamburguesa artesanal servida con huevo frito y beicon crujiente.',
      fr: 'Steak haché maison garni d’un œuf au plat et de bacon croustillant.',
      'zh-CN': '手作厚实牛肉饼搭配流心煎蛋与香脆培根。',
    },
  },
  {
    id: 'bife-portuguesa',
    category: 'meat',
    priceEur: 17.0,
    featured: false,
    available: true,
    order: 9,
    name: {
      pt: 'Bife à Portuguesa',
      en: 'Portuguese-style steak',
      es: 'Filete a la Portuguesa',
      fr: 'Steak à la Portugaise',
      'zh-CN': '葡式经典牛排',
    },
    description: {
      pt: 'Bife tenro no molho tradicional da casa, acompanhado com arroz e batata no forno.',
      en: 'Tender steak in classic house garlic sauce, served with rice and oven-roasted potatoes.',
      es: 'Filete tierno en salsa tradicional, acompañado de arroz y patata al horno.',
      fr: 'Steak tendre en sauce traditionnelle, servi avec riz et pommes de terre rôties.',
      'zh-CN': '嫩滑牛排淋以传统葡式蒜香酱汁，配烤土豆与米饭。',
    },
  },
  {
    id: 'pato-forno',
    category: 'meat',
    priceEur: 17.5,
    imageUrl: '/src/assets/images/dish_pato_forno_1797864258721.jpg',
    featured: true,
    available: true,
    order: 10,
    name: {
      pt: 'Pato no forno com arroz do mesmo',
      en: 'Oven-roasted duck rice',
      es: 'Pato al horno con arroz de pato',
      fr: 'Canard rôti au four et son riz',
      'zh-CN': '葡式香烤鸭肉饭',
    },
    description: {
      pt: 'Pato assado lentamente de pele dourada servido sobre arroz aromático no forno.',
      en: 'Slow-roasted crisp duck served over richly flavored baked duck rice.',
      es: 'Pato asado lentamente con piel dorada sobre arroz aromático al horno.',
      fr: 'Canard rôti lentement à la peau dorée sur un riz parfumé cuit au four.',
      'zh-CN': '慢火烤至皮脆肉嫩的鸭肉，铺于吸饱高汤香气的焗饭之上。',
    },
  },
  {
    id: 'ossobuco',
    category: 'meat',
    priceEur: 18.5,
    featured: false,
    available: true,
    order: 11,
    name: {
      pt: 'Ossobuco com puré de batata e espinafres',
      en: 'Braised ossobuco with mash & spinach',
      es: 'Ossobuco con puré de patata y espinacas',
      fr: 'Osso buco braisé, purée et épinards',
      'zh-CN': '慢炖牛膝骨配土豆泥与菠菜',
    },
    description: {
      pt: 'Cozinhado lentamente até desfiar, servido com puré cremoso e espinafres salteados.',
      en: 'Slow-braised until fork-tender, served with velvety mashed potatoes and sautéed spinach.',
      es: 'Cocinado a fuego lento, servido con puré cremoso y espinacas salteadas.',
      fr: 'Mijoté longuement, accompagné de purée veloutée et d’épinards sautés.',
      'zh-CN': '低温慢炖至软烂脱骨，搭配绵密土豆泥与清炒菠菜。',
    },
  },
  {
    id: 'caril-grao',
    category: 'vegetarian',
    priceEur: 14.5,
    featured: false,
    available: true,
    vegetarian: true,
    order: 12,
    name: {
      pt: 'Caril de grão e vegetais com arroz',
      en: 'Chickpea & vegetable curry with rice',
      es: 'Curry de garbanzos y verduras con arroz',
      fr: 'Curry de pois chiches et légumes au riz',
      'zh-CN': '鹰嘴豆时蔬咖喱配米饭',
    },
    description: {
      pt: 'Estufado aromático de grão-de-bico e legumes frescos, servido com arroz.',
      en: 'Fragrant spiced chickpea and seasonal vegetable curry paired with steamed rice.',
      es: 'Guiso aromático de garbanzos y verduras de temporada servido con arroz.',
      fr: 'Curry parfumé aux pois chiches et légumes frais accompagné de riz.',
      'zh-CN': '香料炖煮鹰嘴豆与时令鲜蔬，搭配松软米饭。',
    },
  },
  {
    id: 'tarte-batata',
    category: 'vegetarian',
    priceEur: 16.0,
    featured: false,
    available: true,
    vegetarian: true,
    order: 13,
    name: {
      pt: 'Tarte de batata gratinada com cogumelos',
      en: 'Gratinated potato & mushroom tart',
      es: 'Tarta de patata gratinada con setas',
      fr: 'Tarte de pommes de terre gratinée aux champignons',
      'zh-CN': '蘑菇时蔬焗土豆派',
    },
    description: {
      pt: 'Batata gratinada no forno com cogumelos salteados e legumes da época.',
      en: 'Golden oven-baked potato tart layered with sautéed mushrooms and garden vegetables.',
      es: 'Patata gratinada al horno con setas salteadas y verduras de temporada.',
      fr: 'Pommes de terre gratinées au four avec champignons sautés et légumes.',
      'zh-CN': '层层烤制的金黄土豆派，内馅为香炒蘑菇与时令蔬菜。',
    },
  },
  {
    id: 'crumble-fruta',
    category: 'desserts',
    priceEur: 6.0,
    imageUrl: '/src/assets/images/dish_crumble_sobremesa_1797864259269.jpg',
    featured: true,
    available: true,
    vegetarian: true,
    order: 14,
    name: {
      pt: 'Crumble de fruta com gelado e canela',
      en: 'Warm fruit crumble with ice cream & cinnamon',
      es: 'Crumble de fruta con helado y canela',
      fr: 'Crumble aux fruits, glace et cannelle',
      'zh-CN': '温热水果酥配冰淇淋与肉桂',
    },
    description: {
      pt: 'Sobremesa caseira quente e crocante com bola de gelado e toque de canela.',
      en: 'Warm homemade spiced fruit crumble topped with artisanal ice cream and cinnamon.',
      es: 'Postre casero templado y crujiente con helado y un toque de canela.',
      fr: 'Dessert maison tiède et croustillant servi avec une boule de glace et de la cannelle.',
      'zh-CN': '现烤温热酥脆水果派，配手工冰淇淋与肉桂粉。',
    },
  },
  {
    id: 'selecao-vinhos',
    category: 'drinks',
    priceEur: 5.0,
    featured: false,
    available: true,
    vegetarian: true,
    order: 15,
    name: {
      pt: 'Vinhos portugueses (copo)',
      en: 'Portuguese wines (by the glass)',
      es: 'Vinos portugueses (copa)',
      fr: 'Vins portugais (au verre)',
      'zh-CN': '葡萄牙精选葡萄酒（单杯）',
    },
    description: {
      pt: 'Brancos, tintos e rosés selecionados para harmonizar com a carta do dia. Consulte a equipa.',
      en: 'Selected white, red, and rosé Portuguese wines chosen to pair with the menu. Ask our team for today’s list.',
      es: 'Blancos, tintos y rosados portugueses seleccionados para maridar con la carta.',
      fr: 'Blancs, rouges et rosés portugais sélectionnés pour accompagner la carte du jour.',
      'zh-CN': '严选葡萄牙白、红及桃红葡萄酒，佐餐佳选，详询侍酒团队。',
    },
  },
];

export const INITIAL_TRANSLATION_ENTRIES = [
  {
    id: 'home-hero-title',
    key: 'hero.title',
    namespace: 'home' as const,
    status: 'published' as const,
    values: {
      pt: 'Sabores portugueses numa cozinha mais contemporânea',
      en: 'Portuguese flavors in a more contemporary kitchen',
      es: 'Sabores portugueses en una cocina más contemporánea',
      fr: 'Saveurs portugaises dans une cuisine plus contemporaine',
      'zh-CN': '现代演绎的葡萄牙经典风味',
    },
  },
  {
    id: 'home-hero-subtitle',
    key: 'hero.subtitle',
    namespace: 'home' as const,
    status: 'published' as const,
    values: {
      pt: 'Cozinha honesta, produto português e hospitalidade calma no centro histórico de São Pedro de Sintra.',
      en: 'Honest cooking, Portuguese produce, and calm hospitality in the historic center of São Pedro de Sintra.',
      es: 'Cocina honesta, producto portugués y hospitalidad serena en el centro histórico de São Pedro de Sintra.',
      fr: 'Une cuisine sincère, des produits portugais et une hospitalité apaisée au cœur historique de São Pedro de Sintra.',
      'zh-CN': '诚挚手作、严选葡萄牙时令食材，在辛特拉圣佩德罗历史街区享受从容温暖的用餐时光。',
    },
  },
  {
    id: 'common-cta-reserve',
    key: 'actions.reserveTable',
    namespace: 'common' as const,
    status: 'published' as const,
    values: {
      pt: 'Reservar Mesa',
      en: 'Book a Table',
      es: 'Reservar Mesa',
      fr: 'Réserver une table',
      'zh-CN': '在线订座',
    },
  },
  {
    id: 'home-ig-follow',
    key: 'instagram.follow',
    namespace: 'home' as const,
    status: 'in_review' as const,
    values: {
      pt: 'Seguir @restaurantealmasal',
      en: 'Follow @restaurantealmasal',
      es: 'Seguir @restaurantealmasal',
      fr: 'Suivre @restaurantealmasal',
      'zh-CN': '关注 @restaurantealmasal',
    },
  },
];

export function isRestaurantOpenNow(): boolean {
  const now = new Date();
  const lisbonStr = now.toLocaleString('en-US', { timeZone: 'Europe/Lisbon' });
  const lisbon = new Date(lisbonStr);
  const day = lisbon.getDay(); // 0=Sun, 1=Mon...6=Sat
  const mins = lisbon.getHours() * 60 + lisbon.getMinutes();

  if (day === 0) return false;
  if (day >= 1 && day <= 3) {
    return mins >= 10 * 60 && mins < 16 * 60 + 30;
  }
  // Thu-Sat
  return (mins >= 10 * 60 && mins < 16 * 60) || (mins >= 19 * 60 && mins < 22 * 60);
}

export function getAvailableTimeSlots(dateStr: string): string[] {
  if (!dateStr) return [];
  const d = new Date(`${dateStr}T12:00:00`);
  const day = d.getDay();
  if (day === 0) return []; // Closed Sundays
  const lunch = ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30'];
  const dinner = ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30'];
  if (day >= 1 && day <= 3) return lunch;
  return [...lunch, ...dinner];
}

export function generateReferenceCode(prefix: string): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `${prefix}-${suffix}`;
}
