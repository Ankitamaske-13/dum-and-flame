export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAVIGATION_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'signature-dishes', label: 'Signature Dishes', href: '#signature-dishes' },
  { id: 'our-craft', label: 'Our Craft', href: '#our-craft' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'experience', label: 'Experience', href: '#experience' },
];
