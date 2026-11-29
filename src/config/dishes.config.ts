export type DietaryType = 'veg' | 'non-veg';
export type SpiceLevel = 1 | 2 | 3 | 4 | 5;

export interface SignatureDish {
  id: string;
  number: string;
  category: string;
  title: string;
  dishName: string;
  typography: string;
  price: number;
  dietary: DietaryType;
  spiceLevel: SpiceLevel;
  description: string;
  story: string;
  accentColor: string;
  effectType: 'steam' | 'gravy' | 'embers' | 'chutney' | 'smoke' | 'butter' | 'flour' | 'splash';
  transitionLabel: string;
  ingredients: string[];
  portion: string;
  allergensNote: string;
  image: string;
}

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'chicken-dum-biryani',
    number: '01',
    category: 'Royal Dum Handi',
    title: 'The Royal Dum',
    dishName: 'Chicken Dum Biryani',
    typography: 'BIRYANI',
    price: 349,
    dietary: 'non-veg',
    spiceLevel: 3,
    description:
      'Aged long-grain basmati rice, saffron threads, caramelized onions, and tender marinated chicken slow-steamed in a dough-sealed antique brass handi.',
    story:
      'Sealed with hand-kneaded wheat dough and rested over dying charcoal embers so every grain absorbs bone-in marrow, kewra, and Kashmir saffron.',
    accentColor: '#D4A64A',
    effectType: 'steam',
    transitionLabel: 'Saffron rice & steam',
    ingredients: ['Aged Basmati Rice', 'Kashmir Saffron', 'Free-Range Chicken', 'Birista Onions', 'Fresh Mint', 'Whole Garam Masala'],
    portion: 'Serves 1–2 (650g Handi)',
    allergensNote: 'Sample data: Contains dairy (ghee), gluten (dough seal trace). Confirm with kitchen before ordering.',
    image: '/assets/images/biryani-open.jpg',
  },
  {
    id: 'butter-chicken',
    number: '02',
    category: 'Heritage Curry',
    title: 'A Rich Embrace',
    dishName: 'Butter Chicken',
    typography: 'MAKHANI',
    price: 329,
    dietary: 'non-veg',
    spiceLevel: 2,
    description:
      'Charcoal-kissed tandoori chicken simmered in a velvety heirloom tomato reduction, finished with hand-churned white butter, cream, and crushed kasuri methi.',
    story:
      'Slow-simmered for four hours until vine tomatoes surrender their acidity to cultured butter and smoky tandoor drippings.',
    accentColor: '#F39432',
    effectType: 'gravy',
    transitionLabel: 'Golden-orange gravy splash',
    ingredients: ['Tandoori Chicken Tikka', 'Heirloom Tomatoes', 'Cultured Butter', 'Fresh Cream', 'Kasuri Methi', 'Kashmiri Chilli'],
    portion: '380g Copper Karahi',
    allergensNote: 'Sample data: Contains dairy, tree nuts (cashew base). Confirm with kitchen before ordering.',
    image: '/assets/images/butter-chicken.jpg',
  },
  {
    id: 'tandoori-chicken',
    number: '03',
    category: 'Clay Oven Fire',
    title: 'Born in Fire',
    dishName: 'Tandoori Chicken',
    typography: 'TANDOORI',
    price: 389,
    dietary: 'non-veg',
    spiceLevel: 4,
    description:
      '24-hour hung-curd and Kashmiri chilli marinated chicken roasted over glowing tamarind charcoal until blistered, smoky, and juicy.',
    story:
      'Suspended inside a 480°C clay tandoor where radiant heat seals natural juices beneath crisp charred edges.',
    accentColor: '#C84B2A',
    effectType: 'embers',
    transitionLabel: 'Glowing charcoal sparks',
    ingredients: ['Whole-Leg Chicken', 'Hung Curd', 'Kashmiri Red Chilli', 'Mustard Oil', 'Charred Lemon', 'Chaat Masala'],
    portion: 'Half / 4 Bone-In Cuts',
    allergensNote: 'Sample data: Contains dairy (yogurt marinade), mustard. Confirm with kitchen before ordering.',
    image: '/assets/images/tandoori-chicken.jpg',
  },
  {
    id: 'seekh-kebab',
    number: '04',
    category: 'Charcoal Skewer',
    title: 'Crafted Over Charcoal',
    dishName: 'Seekh Kebab',
    typography: 'SEEKH',
    price: 299,
    dietary: 'non-veg',
    spiceLevel: 4,
    description:
      'Hand-minced spiced meat pressed onto forged iron skewers, flame-seared over live embers, and served with vibrant mint chutney and pickled shallots.',
    story:
      'Coarsely hand-chopped with roasted cumin, fresh coriander stems, and crushed black pepper for an unmistakable open-flame snap.',
    accentColor: '#6E9B5B',
    effectType: 'chutney',
    transitionLabel: 'Mint herbs & skewers',
    ingredients: ['Hand-Minced Lamb', 'Fresh Coriander', 'Mint Chutney', 'Crushed Black Pepper', 'Ginger', 'Red Onion Rings'],
    portion: '2 Full Skewers (240g)',
    allergensNote: 'Sample data: Dairy-free preparation; served alongside mint-yogurt dip. Confirm with kitchen.',
    image: '/assets/images/seekh-kebab.jpg',
  },
  {
    id: 'paneer-tikka',
    number: '05',
    category: 'Vegetarian Tandoor',
    title: 'Golden Perfection',
    dishName: 'Paneer Tikka',
    typography: 'TIKKA',
    price: 279,
    dietary: 'veg',
    spiceLevel: 3,
    description:
      'Artisanal malai paneer cubes marinated in turmeric, ajwain, and roasted gram flour, char-grilled with crisp bell peppers and red onions.',
    story:
      'Pressed fresh each morning so the interior stays cloud-soft while the spiced exterior blisters over white-hot charcoal.',
    accentColor: '#E8A838',
    effectType: 'smoke',
    transitionLabel: 'Golden marinade sweep',
    ingredients: ['House-Pressed Paneer', 'Yellow & Green Bell Peppers', 'Ajwain', 'Roasted Besan', 'Turmeric', 'Coriander'],
    portion: '6 Skewered Cubes (280g)',
    allergensNote: 'Sample data: Contains dairy (paneer, curd). Confirm with kitchen before ordering.',
    image: '/assets/images/paneer-tikka.jpg',
  },
  {
    id: 'dal-makhani',
    number: '06',
    category: 'Overnight Ember',
    title: 'Patience on a Plate',
    dishName: 'Dal Makhani',
    typography: 'DAL',
    price: 249,
    dietary: 'veg',
    spiceLevel: 2,
    description:
      'Whole black urad lentils simmered overnight on dying tandoor embers with ginger, garlic, white butter, and a silk swirl of cream.',
    story:
      'Twenty-four hours of patient reduction transforms humble black lentils into glossy, smoky luxury.',
    accentColor: '#B87333',
    effectType: 'butter',
    transitionLabel: 'Cream spiral & butter',
    ingredients: ['Whole Black Urad Dal', 'Cultured Butter', 'Fresh Cream', 'Ginger Juliennes', 'Garlic', 'Whole Red Chilli'],
    portion: '360g Hammered Bowl',
    allergensNote: 'Sample data: Contains dairy (butter, cream). Confirm with kitchen before ordering.',
    image: '/assets/images/dal-makhani.jpg',
  },
  {
    id: 'garlic-butter-naan',
    number: '07',
    category: 'Tandoor Breads',
    title: 'Fresh from the Tandoor',
    dishName: 'Garlic Butter Naan',
    typography: 'NAAN',
    price: 79,
    dietary: 'veg',
    spiceLevel: 1,
    description:
      'Naturally fermented leavened flatbread slapped onto clay tandoor walls, blistered crisp, and brushed with roasted garlic butter and coriander.',
    story:
      'Pulled straight from glowing clay and glazed in clarified butter while the air pockets still crackle.',
    accentColor: '#E5B95C',
    effectType: 'flour',
    transitionLabel: 'Spices & craft',
    ingredients: ['Stone-Milled Flour', 'Cultured Yogurt', 'Roasted Garlic', 'Desi Ghee', 'Fresh Coriander', 'Sea Salt'],
    portion: '2 Hand-Stretched Pieces',
    allergensNote: 'Sample data: Contains gluten (wheat), dairy (butter/ghee). Confirm with kitchen.',
    image: '/assets/images/garlic-naan.jpg',
  },
];
