export interface CraftStage {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export const CRAFT_STAGES: CraftStage[] = [
  {
    id: 'source',
    number: '01',
    title: 'Source',
    subtitle: 'Single-Origin Harvest',
    description:
      'Every great dish begins with ingredients chosen with care — two-year aged basmati, Pampore saffron, and whole sun-dried spices.',
    image: '/assets/images/spices-table.jpg',
  },
  {
    id: 'prepare',
    number: '02',
    title: 'Prepare',
    subtitle: 'Stone-Crushed Aromatics',
    description:
      'Whole cardamom, star anise, and cloves are toasted dry and hand-crushed in stone mortars to release volatile essential oils.',
    image: '/assets/images/ghee-pour.jpg',
  },
  {
    id: 'layer',
    number: '03',
    title: 'Layer',
    subtitle: 'Architecture in Brass',
    description:
      'Par-cooked rice, saffron milk, crisp birista onions, mint, and marinated cuts are layered with precision inside heavy hammered brass.',
    image: '/assets/images/biryani-open.jpg',
  },
  {
    id: 'seal',
    number: '04',
    title: 'Seal',
    subtitle: 'The Traditional Dum',
    description:
      'A hand-rolled ring of wheat dough locks the brass lid tight, trapping steam and aroma to slow-cook over gentle charcoal embers.',
    image: '/assets/images/sealed-handi.jpg',
  },
  {
    id: 'reveal',
    number: '05',
    title: 'Reveal',
    subtitle: 'Table-Side Awakening',
    description:
      'The baked crust is broken open at your table, releasing an unmistakable cloud of saffron steam and spice.',
    image: '/assets/images/biryani-open.jpg',
  },
];
