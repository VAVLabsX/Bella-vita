import heroImg from '../assets/images/bella_vita_hero_dining_1797066310015.jpg';
import interiorImg from '../assets/images/bella_vita_interior_1797066310755.jpg';
import margheritaImg from '../assets/images/bella_vita_margherita_pizza_1797066310849.jpg';
import trufflePastaImg from '../assets/images/bella_vita_truffle_pasta_1797066310629.jpg';
import lasagnaImg from '../assets/images/bella_vita_classic_lasagna_1797066312173.jpg';
import tiramisuImg from '../assets/images/bella_vita_tiramisu_espresso_1797066311552.jpg';

export const IMAGES = {
  hero: heroImg,
  interior: interiorImg,
  margherita: margheritaImg,
  trufflePasta: trufflePastaImg,
  lasagna: lasagnaImg,
  tiramisu: tiramisuImg,
} as const;

export interface SignatureDish {
  id: string;
  name: string;
  italianSubtitle: string;
  description: string;
  price: number;
  originNote: string;
  image?: string;
  imageAlt?: string;
  emblemType?: 'alfredo' | 'quattro-formaggi';
}

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'margherita-pizza',
    name: 'Margherita Pizza',
    italianSubtitle: 'Pizza Margherita Verace',
    description:
      '72-hour naturally leavened dough blistered in our oak-fired oven with crushed San Marzano DOP tomatoes, fior di latte mozzarella, sweet basil, and cold-pressed Tuscan olive oil.',
    price: 21,
    originNote: 'Wood-Fired · Campania',
    image: IMAGES.margherita,
    imageAlt:
      'Artisan wood-fired Margherita pizza with blistered crust, buffalo mozzarella, San Marzano tomato sauce, and fresh basil',
  },
  {
    id: 'creamy-alfredo-pasta',
    name: 'Creamy Alfredo Pasta',
    italianSubtitle: 'Fettuccine all’Alfredo Classico',
    description:
      'Silky hand-cut egg fettuccine emulsified tableside with cultured Alpine sweet butter, 24-month aged Parmigiano-Reggiano, freshly cracked Tellicherry pepper, and toasted nutmeg.',
    price: 24,
    originNote: 'Handmade Pasta · Roma',
    emblemType: 'alfredo',
  },
  {
    id: 'truffle-mushroom-pasta',
    name: 'Truffle Mushroom Pasta',
    italianSubtitle: 'Tagliatelle al Tartufo e Porcini',
    description:
      'Delicate bronze-extruded ribbon pasta tossed with roasted wild Umbrian porcini, shallots, aged Pecorino, and generous ribbons of shaved black winter truffle.',
    price: 32,
    originNote: 'Chef Signature · Umbria',
    image: IMAGES.trufflePasta,
    imageAlt:
      'Handmade Italian truffle mushroom tagliatelle pasta in a cream ceramic bowl topped with shaved black truffle and wild porcini',
  },
  {
    id: 'four-cheese-pizza',
    name: 'Four Cheese Pizza',
    italianSubtitle: 'Pizza ai Quattro Formaggi',
    description:
      'Crisp sourdough crust layered without tomato sauce using velvety Gorgonzola Dolce, creamy Fontina Val d’Aosta, fior di latte mozzarella, aged Parmigiano, and fresh thyme.',
    price: 24,
    originNote: 'Bianca Style · Northern Italy',
    emblemType: 'quattro-formaggi',
  },
  {
    id: 'classic-lasagna',
    name: 'Classic Lasagna',
    italianSubtitle: 'Lasagna alla Bolognese al Forno',
    description:
      'Seven delicate sheets of spinach-and-egg pasta layered with slow-simmered veal and beef ragù, velvety nutmeg béchamel, and a caramelized Parmigiano crust.',
    price: 27,
    originNote: 'Oven-Baked · Emilia-Romagna',
    image: IMAGES.lasagna,
    imageAlt:
      'Traditional baked Italian lasagna al forno with golden browned parmigiano crust and fresh basil in an oval stoneware dish',
  },
  {
    id: 'italian-tiramisu',
    name: 'Italian Tiramisu',
    italianSubtitle: 'Tiramisù della Casa',
    description:
      'House-baked savoiardi biscuits steeped in single-origin Roman espresso and aged Marsala, layered with whipped mascarpone zabaglione and bitter Valrhona cocoa.',
    price: 15,
    originNote: 'Dolce · Veneto',
    image: IMAGES.tiramisu,
    imageAlt:
      'Classic Italian tiramisu dusted with cocoa powder served beside a ceramic cup of rich espresso on marble',
  },
];

export type MenuCategory =
  | 'Antipasti'
  | 'Pizza'
  | 'Pasta'
  | 'Main Course'
  | 'Desserts'
  | 'Beverages';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Antipasti',
  'Pizza',
  'Pasta',
  'Main Course',
  'Desserts',
  'Beverages',
];

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  price: number;
  note?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  // Antipasti
  {
    id: 'ant-1',
    category: 'Antipasti',
    name: 'Burrata Pugliese & Heirloom Figs',
    description:
      'Hand-pulled Pugliese burrata served with roasted black mission figs, aged Modena balsamic reduction, toasted pistachios, and grilled sourdough.',
    price: 19,
    note: 'Vegetarian · Seasonal',
  },
  {
    id: 'ant-2',
    category: 'Antipasti',
    name: 'Carpaccio di Manzo Cipriani',
    description:
      'Paper-thin prime beef tenderloin dressed with wild baby arugula, shaved 36-month Parmigiano, pickled caper berries, and lemon-olive emulsion.',
    price: 22,
    note: 'Gluten-Free',
  },
  {
    id: 'ant-3',
    category: 'Antipasti',
    name: 'Arancini al Tartufo Bianco',
    description:
      'Crisp saffron Arborio risotto croquettes filled with smoked scamorza and served over roasted garlic aioli.',
    price: 17,
    note: 'Vegetarian',
  },
  {
    id: 'ant-4',
    category: 'Antipasti',
    name: 'Bruschetta al Pomodoro e Basilico',
    description:
      'Char-grilled country rustic bread rubbed with roasted garlic, topped with marinated datterini tomatoes, oregano, and sea salt flakes.',
    price: 14,
    note: 'Vegan',
  },

  // Pizza
  {
    id: 'piz-1',
    category: 'Pizza',
    name: 'Margherita Verace DOP',
    description:
      'San Marzano tomato passata, fresh buffalo mozzarella, sweet basil leaves, and first-press Tuscan extra virgin olive oil.',
    price: 21,
    note: 'Vegetarian · Wood-Fired',
  },
  {
    id: 'piz-2',
    category: 'Pizza',
    name: 'Quattro Formaggi Bianca',
    description:
      'Gorgonzola Dolce, Fontina Val d’Aosta, fior di latte, aged Parmigiano-Reggiano, cracked black pepper, and fresh garden thyme.',
    price: 24,
    note: 'Vegetarian · Wood-Fired',
  },
  {
    id: 'piz-3',
    category: 'Pizza',
    name: 'Prosciutto di Parma & Rucola',
    description:
      'San Marzano base topped post-oven with 24-month cured Parma prosciutto, peppery wild arugula, and shaved Parmigiano.',
    price: 26,
    note: 'Wood-Fired',
  },
  {
    id: 'piz-4',
    category: 'Pizza',
    name: 'Diavola Calabrese',
    description:
      'Spicy Calabrian soppressata, crushed red chili honey, fior di latte mozzarella, caramelized red onions, and oregano.',
    price: 25,
    note: 'Spicy · Wood-Fired',
  },

  // Pasta
  {
    id: 'pas-1',
    category: 'Pasta',
    name: 'Tagliatelle al Tartufo Nero',
    description:
      'House-rolled egg tagliatelle folded with wild porcini mushrooms, cultured butter, Pecorino Romano, and fresh shaved Umbrian black truffle.',
    price: 32,
    note: 'Chef Signature · Vegetarian',
  },
  {
    id: 'pas-2',
    category: 'Pasta',
    name: 'Fettuccine all’Alfredo Classico',
    description:
      'Fresh ribbon pasta glazed in a velvety emulsion of Normandy sweet butter and 24-month Parmigiano-Reggiano.',
    price: 24,
    note: 'Housemade · Vegetarian',
  },
  {
    id: 'pas-3',
    category: 'Pasta',
    name: 'Lasagna alla Bolognese al Forno',
    description:
      'Traditional baked pasta layers with six-hour braised beef and veal ragù, creamy béchamel, and golden Parmigiano crust.',
    price: 27,
    note: 'Housemade',
  },
  {
    id: 'pas-4',
    category: 'Pasta',
    name: 'Cacio e Pepe Tonnarelli',
    description:
      'Thick hand-cut Roman tonnarelli pasta finished with aged Pecorino Romano DOP and toasted Tellicherry black peppercorns.',
    price: 23,
    note: 'Housemade · Vegetarian',
  },

  // Main Course
  {
    id: 'main-1',
    category: 'Main Course',
    name: 'Branzino al Forno con Olive',
    description:
      'Whole roasted Mediterranean sea bass fillet with Taggiasca olives, capers, roasted fennel, cherry tomatoes, and white wine jus.',
    price: 38,
    note: 'Gluten-Free · Coastal',
  },
  {
    id: 'main-2',
    category: 'Main Course',
    name: 'Ossobuco alla Milanese',
    description:
      'Slow-braised veal shank in Barolo reduction and aromatic soffritto, accompanied by creamy saffron risotto and gremolata.',
    price: 44,
    note: 'House Specialty',
  },
  {
    id: 'main-3',
    category: 'Main Course',
    name: 'Pollo alla Cacciatora',
    description:
      'Pasture-raised heritage chicken braised with rosemary, garlic, San Marzano tomatoes, wild mushrooms, and grilled polenta.',
    price: 31,
    note: 'Gluten-Free',
  },
  {
    id: 'main-4',
    category: 'Main Course',
    name: 'Filetto al Pepe Verde & Barolo',
    description:
      'Pan-seared prime beef tenderloin finished with green peppercorn Barolo glaze, charred broccolini, and rosemary fondant potato.',
    price: 46,
    note: 'Continental Classic',
  },

  // Desserts
  {
    id: 'des-1',
    category: 'Desserts',
    name: 'Tiramisù della Casa',
    description:
      'Espresso-soaked savoiardi, whipped mascarpone cream, Marsala essence, and dark Valrhona cocoa dusting.',
    price: 15,
    note: 'House Classic',
  },
  {
    id: 'des-2',
    category: 'Desserts',
    name: 'Panna Cotta alla Vaniglia & Frutti di Bosco',
    description:
      'Silky Piedmontese cream custard infused with Madagascar vanilla bean and topped with warm wild berry compote.',
    price: 14,
    note: 'Gluten-Free',
  },
  {
    id: 'des-3',
    category: 'Desserts',
    name: 'Cannoli Siciliani Croccanti',
    description:
      'Crisp pastry shells piped to order with sweet sheep’s milk ricotta, candied orange peel, and Bronte pistachio crumble.',
    price: 15,
    note: 'Vegetarian',
  },
  {
    id: 'des-4',
    category: 'Desserts',
    name: 'Torta al Cioccolato Fondente',
    description:
      'Flourless dark 72% Italian chocolate torte served warm with espresso gelato and Maldon sea salt.',
    price: 16,
    note: 'Gluten-Free',
  },

  // Beverages
  {
    id: 'bev-1',
    category: 'Beverages',
    name: 'Negroni Sbagliato Classico',
    description:
      'Campari, Carpano Antica sweet vermouth, Prosecco Superiore DOCG, and expressed blood orange peel.',
    price: 16,
    note: 'Aperitivo',
  },
  {
    id: 'bev-2',
    category: 'Beverages',
    name: 'Chianti Classico Riserva (Glass)',
    description:
      'Structured Tuscan Sangiovese with notes of dark cherry, dried violet, cedar, and warm spice.',
    price: 18,
    note: 'Tuscany · Sommelier Pick',
  },
  {
    id: 'bev-3',
    category: 'Beverages',
    name: 'Limonata Amalfitana Frizzante',
    description:
      'Sparkling house-pressed Amalfi-style lemon juice with fresh rosemary syrup and Sicilian sea salt.',
    price: 9,
    note: 'Zero-Proof',
  },
  {
    id: 'bev-4',
    category: 'Beverages',
    name: 'Espresso Doppio or Cappuccino',
    description:
      'Single-origin Italian dark roast pulled at 9 bars for rich hazelnut crema, served plain or with velvety microfoam.',
    price: 7,
    note: 'Torrefazione',
  },
];

export interface ExperiencePillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    index: '01',
    title: 'Fresh Ingredients',
    subtitle: 'Farm-to-Table Provenance',
    description:
      'From DOP San Marzano tomatoes and cold-pressed Tuscan olive oil to peak-season produce sourced daily from local organic growers, every plate starts with uncompromising purity.',
  },
  {
    index: '02',
    title: 'Handmade with Love',
    subtitle: 'Daily Artisanal Craft',
    description:
      'Every morning before dawn, our sfogline hand-roll golden egg pasta ribbons while our pizzaioli shape 72-hour naturally fermented dough for blistered wood-fired perfection.',
  },
  {
    index: '03',
    title: 'Authentic Italian Recipes',
    subtitle: 'Generations of Tradition',
    description:
      'Guided by heirloom family notebooks from Emilia-Romagna, Umbria, and Campania, our kitchen honours slow braises, balanced acidity, and unhurried European hospitality.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  aspectClass: string;
  objectPosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Candlelit Terrace Dining',
    category: 'Italian Food Photography',
    caption:
      'Evening service overlooking stone arches with handmade pasta, wood-fired pizza, and Tuscan red wine.',
    image: IMAGES.hero,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-2',
    title: 'The Main Dining Room',
    category: 'Restaurant Interior',
    caption:
      'Limewashed ivory plaster, olive-wood tables, and deep burgundy velvet banquettes bathed in afternoon light.',
    image: IMAGES.interior,
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-3',
    title: 'Wood-Fired Pizza Preparation',
    category: 'Pizza Preparation',
    caption:
      '72-hour sourdough blistered in our oak-burning hearth, finished with fior di latte and garden basil.',
    image: IMAGES.margherita,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-4',
    title: 'Hand-Cut Truffle Tagliatelle',
    category: 'Pasta Making',
    caption:
      'Fresh bronze-cut egg pasta twirled with roasted porcini mushrooms and shaved black Umbrian truffle.',
    image: IMAGES.trufflePasta,
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-5',
    title: 'Lasagna al Forno',
    category: 'Italian Food Photography',
    caption:
      'Seven delicate pasta layers baked until golden and bubbling with slow-simmered ragù and Parmigiano.',
    image: IMAGES.lasagna,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-6',
    title: 'House Tiramisu & Espresso',
    category: 'Desserts and Coffee',
    caption:
      'Whipped mascarpone cream dusted with dark cocoa alongside a freshly pulled Italian espresso.',
    image: IMAGES.tiramisu,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
];

export interface SampleReview {
  id: string;
  guestName: string;
  occasion: string;
  rating: number;
  quote: string;
  dishMentioned: string;
}

export const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: 'rev-1',
    guestName: 'Elena Rostova',
    occasion: 'Anniversary Dinner · Sample Review',
    rating: 5,
    quote:
      'The tagliatelle al tartufo felt effortlessly transported from a quiet courtyard in Umbria. Warm candlelight, unhurried pacing, and an extraordinarily thoughtful Chianti pairing.',
    dishMentioned: 'Truffle Mushroom Pasta',
  },
  {
    id: 'rev-2',
    guestName: 'Marco Bellini',
    occasion: 'Weekend Lunch · Sample Review',
    rating: 5,
    quote:
      'Rarely do you find Neapolitan sourdough with this delicate char and lightness outside Naples. Paired with the burrata and figs, every bite tasted deeply authentic.',
    dishMentioned: 'Margherita Pizza',
  },
  {
    id: 'rev-3',
    guestName: 'Claire Vance',
    occasion: 'Private Celebration · Sample Review',
    rating: 5,
    quote:
      'From the velvet banquettes to the final spoonful of espresso-laced tiramisu, Bella Vita balances timeless European sophistication with genuine warmth.',
    dishMentioned: 'Italian Tiramisu',
  },
];

export const RESTAURANT_INFO = {
  brand: 'BELLA VITA',
  tagline: 'A Taste of Italy, A Touch of Elegance.',
  addressLine1: '214 Via Emilia Lane, Suite 4B',
  addressLine2: 'SoHo Historic District · Demo Address',
  phone: '+1 (555) 234-8910',
  email: 'reservations@bellavita-demo.example',
  hours: [
    { days: 'Tue – Thu', time: '17:00 – 22:30' },
    { days: 'Fri – Sat', time: '12:00 – 23:30' },
    { days: 'Sunday', time: '12:00 – 21:30' },
    { days: 'Monday', time: 'Closed' },
  ],
  agency: 'VAVLABSX',
} as const;
