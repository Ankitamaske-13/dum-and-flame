import { DietaryType, SpiceLevel } from './dishes.config';

export type MenuCategory =
  | 'All'
  | 'Starters'
  | 'Biryani'
  | 'Main Course'
  | 'Tandoor'
  | 'Breads'
  | 'Beverages'
  | 'Desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  dietary: DietaryType;
  price: number;
  shortDescription: string;
  ingredients: string[];
  allergens: string;
  spiceLevel: SpiceLevel;
  portion: string;
  chefRecommended?: boolean;
  image: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Starters',
  'Biryani',
  'Main Course',
  'Tandoor',
  'Breads',
  'Beverages',
  'Desserts',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm-biryani-chicken',
    name: 'Chicken Dum Biryani',
    category: 'Biryani',
    dietary: 'non-veg',
    price: 349,
    shortDescription: 'Aged basmati, saffron, caramelized onions & bone-in chicken slow-steamed under a dough seal.',
    ingredients: ['Aged Basmati Rice', 'Kashmir Saffron', 'Chicken', 'Birista', 'Mint', 'Ghee'],
    allergens: 'Sample data: Dairy (ghee), trace gluten (seal). Confirm with server.',
    spiceLevel: 3,
    portion: '650g Brass Handi',
    chefRecommended: true,
    image: '/assets/images/biryani-open.jpg',
  },
  {
    id: 'm-biryani-subz',
    name: 'Subz Zafrani Dum Biryani',
    category: 'Biryani',
    dietary: 'veg',
    price: 289,
    shortDescription: 'Seasonal root vegetables, paneer & rose-water saffron basmati sealed in a clay handi.',
    ingredients: ['Basmati Rice', 'Seasonal Vegetables', 'Paneer', 'Saffron', 'Rose Water', 'Cashews'],
    allergens: 'Sample data: Dairy, tree nuts (cashew). Confirm with server.',
    spiceLevel: 2,
    portion: '600g Handi',
    image: '/assets/images/spices-table.jpg',
  },
  {
    id: 'm-butter-chicken',
    name: 'Old Delhi Butter Chicken',
    category: 'Main Course',
    dietary: 'non-veg',
    price: 329,
    shortDescription: 'Charred tandoori chicken simmered in silky heirloom tomato gravy, white butter & kasuri methi.',
    ingredients: ['Tandoori Chicken', 'Heirloom Tomato', 'White Butter', 'Cream', 'Kasuri Methi'],
    allergens: 'Sample data: Dairy, tree nuts (cashew). Confirm with server.',
    spiceLevel: 2,
    portion: '380g Copper Karahi',
    chefRecommended: true,
    image: '/assets/images/butter-chicken.jpg',
  },
  {
    id: 'm-dal-makhani',
    name: '24-Hour Dal Makhani',
    category: 'Main Course',
    dietary: 'veg',
    price: 249,
    shortDescription: 'Whole black urad lentils slow-cooked overnight on embers with cultured butter & cream.',
    ingredients: ['Black Urad Dal', 'Cultured Butter', 'Cream', 'Ginger', 'Kashmiri Chilli'],
    allergens: 'Sample data: Dairy. Confirm with server.',
    spiceLevel: 2,
    portion: '360g Bowl',
    chefRecommended: true,
    image: '/assets/images/dal-makhani.jpg',
  },
  {
    id: 'm-tandoori-chicken',
    name: 'Tandoori Chicken (Half)',
    category: 'Tandoor',
    dietary: 'non-veg',
    price: 389,
    shortDescription: '24-hour hung-curd & Kashmiri chilli marinated chicken roasted over tamarind charcoal.',
    ingredients: ['Chicken', 'Hung Curd', 'Kashmiri Chilli', 'Mustard Oil', 'Charred Lemon'],
    allergens: 'Sample data: Dairy, mustard. Confirm with server.',
    spiceLevel: 4,
    portion: '4 Bone-In Pieces',
    chefRecommended: true,
    image: '/assets/images/tandoori-chicken.jpg',
  },
  {
    id: 'm-seekh-kebab',
    name: 'Charcoal Lamb Seekh Kebab',
    category: 'Starters',
    dietary: 'non-veg',
    price: 299,
    shortDescription: 'Hand-minced spiced lamb pressed on iron skewers, seared over live embers with mint chutney.',
    ingredients: ['Hand-Minced Lamb', 'Coriander', 'Roasted Cumin', 'Black Pepper', 'Mint Chutney'],
    allergens: 'Sample data: Served with dairy-based chutney on the side. Confirm with server.',
    spiceLevel: 4,
    portion: '2 Skewers (240g)',
    image: '/assets/images/seekh-kebab.jpg',
  },
  {
    id: 'm-paneer-tikka',
    name: 'Ajwaini Paneer Tikka',
    category: 'Starters',
    dietary: 'veg',
    price: 279,
    shortDescription: 'House-pressed paneer cubes charred with bell peppers, red onions & golden turmeric marinade.',
    ingredients: ['House Paneer', 'Bell Peppers', 'Red Onion', 'Ajwain', 'Turmeric', 'Curd'],
    allergens: 'Sample data: Dairy. Confirm with server.',
    spiceLevel: 3,
    portion: '6 Pieces (280g)',
    chefRecommended: true,
    image: '/assets/images/paneer-tikka.jpg',
  },
  {
    id: 'm-tandoor-prawns',
    name: 'Smoked Garlic Tandoori Prawns',
    category: 'Tandoor',
    dietary: 'non-veg',
    price: 449,
    shortDescription: 'Jumbo tiger prawns glazed with roasted garlic, yellow chilli & clarified butter.',
    ingredients: ['Tiger Prawns', 'Roasted Garlic', 'Yellow Chilli', 'Desi Ghee', 'Lime'],
    allergens: 'Sample data: Shellfish, dairy. Confirm with server.',
    spiceLevel: 3,
    portion: '5 Pieces',
    image: '/assets/images/tandoori-chicken.jpg',
  },
  {
    id: 'm-garlic-naan',
    name: 'Garlic Butter Naan',
    category: 'Breads',
    dietary: 'veg',
    price: 79,
    shortDescription: 'Clay-oven blistered flatbread brushed with melted butter, roasted garlic & coriander.',
    ingredients: ['Stone-Milled Flour', 'Roasted Garlic', 'Melted Butter', 'Coriander'],
    allergens: 'Sample data: Gluten (wheat), dairy. Confirm with server.',
    spiceLevel: 1,
    portion: '2 Pieces',
    image: '/assets/images/garlic-naan.jpg',
  },
  {
    id: 'm-laccha-paratha',
    name: 'Flaky Desi Ghee Laccha Paratha',
    category: 'Breads',
    dietary: 'veg',
    price: 89,
    shortDescription: 'Multi-layered whole-wheat spiral bread crisp-baked in the tandoor with pure cow ghee.',
    ingredients: ['Whole Wheat', 'Desi Ghee', 'Sea Salt'],
    allergens: 'Sample data: Gluten (wheat), dairy. Confirm with server.',
    spiceLevel: 1,
    portion: '1 Large Layered Bread',
    image: '/assets/images/ghee-pour.jpg',
  },
  {
    id: 'm-masala-chaas',
    name: 'Roasted Cumin & Mint Chaas',
    category: 'Beverages',
    dietary: 'veg',
    price: 99,
    shortDescription: 'Chilled spiced buttermilk tempered with crushed jeera, green chilli & fresh pudina.',
    ingredients: ['Buttermilk', 'Roasted Cumin', 'Mint', 'Black Salt'],
    allergens: 'Sample data: Dairy. Confirm with server.',
    spiceLevel: 1,
    portion: '300ml Brass Tumbler',
    image: '/assets/images/spices-table.jpg',
  },
  {
    id: 'm-shahi-tukda',
    name: 'Saffron Shahi Tukda',
    category: 'Desserts',
    dietary: 'veg',
    price: 199,
    shortDescription: 'Ghee-toasted brioche steeped in saffron rabri, rose petals & toasted pistachios.',
    ingredients: ['Brioche', 'Desi Ghee', 'Reduced Milk Rabri', 'Saffron', 'Pistachio'],
    allergens: 'Sample data: Gluten, dairy, tree nuts. Confirm with server.',
    spiceLevel: 1,
    portion: '220g Dessert Plate',
    chefRecommended: true,
    image: '/assets/images/ghee-pour.jpg',
  },
];
