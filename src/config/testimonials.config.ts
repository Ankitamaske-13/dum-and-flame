export interface TestimonialItem {
  id: string;
  customerName: string;
  contextLabel: string;
  rating: number;
  quote: string;
  dishOrdered: string;
  isPlaceholder: boolean;
}

/**
 * Sample placeholder testimonials for layout & typography demonstration.
 * Replace with verified guest reviews supplied by DUM & FLAME before production launch.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    customerName: 'Aarav Mehta [Sample Review]',
    contextLabel: 'Placeholder Guest Review — Replace Before Launch',
    rating: 5,
    quote:
      'When the dough seal on the brass handi was cracked open at our table, the saffron aroma stopped the whole conversation. Easily the most memorable biryani experience in the city.',
    dishOrdered: 'Chicken Dum Biryani & Garlic Butter Naan',
    isPlaceholder: true,
  },
  {
    id: 't2',
    customerName: 'Nandini Kulkarni [Sample Review]',
    contextLabel: 'Placeholder Guest Review — Replace Before Launch',
    rating: 5,
    quote:
      'The 24-hour Dal Makhani has a smoky depth you only get from real embers. Warm lighting, unhurried service, and flavours that stay with you long after dessert.',
    dishOrdered: '24-Hour Dal Makhani & Paneer Tikka',
    isPlaceholder: true,
  },
  {
    id: 't3',
    customerName: 'Rohan & Priya Kapoor [Sample Review]',
    contextLabel: 'Placeholder Guest Review — Replace Before Launch',
    rating: 5,
    quote:
      'We celebrated our anniversary here. From the blistered Seekh Kebabs to the silky Butter Chicken, every course felt thoughtfully paced and deeply comforting.',
    dishOrdered: 'Seekh Kebab & Butter Chicken',
    isPlaceholder: true,
  },
];
