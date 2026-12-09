export interface ColorOption {
  name: string
  hex: string
}

export interface Product {
  id: string
  name: string
  price: number
  category: string
  image: string
  colors: ColorOption[]
  rating: number
  reviews: number
  description: string
}

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=75`

const fabric: ColorOption[] = [
  { name: 'Sand', hex: '#D8CBB8' },
  { name: 'Stone', hex: '#B8B2AA' },
  { name: 'Mist', hex: '#8FA3B8' },
]

export const products: Product[] = [
  {
    id: 'cloud-sofa',
    name: 'Modern Living Cloud Sofa',
    price: 89999,
    category: 'Living Room',
    image: u('photo-1555041469-a586c61ea9bc'),
    colors: [{ name: 'Sand', hex: '#D8CBB8' }, { name: 'Sage', hex: '#9CAF9A' }, { name: 'Stone', hex: '#B8B2AA' }],
    rating: 4.8,
    reviews: 124,
    description: 'A deep, soft three-seater with plush cushions and slim gold legs.',
  },
  {
    id: 'nordic-chair',
    name: 'Modern Living Nordic Chair',
    price: 24999,
    category: 'Living Room',
    image: u('photo-1503602642458-232111445657'),
    colors: [{ name: 'Oak', hex: '#C9A878' }, { name: 'Whitewash', hex: '#EFE9DF' }, { name: 'Sage', hex: '#9CAF9A' }],
    rating: 4.6,
    reviews: 86,
    description: 'A light, upright chair with a solid oak frame and a gently angled back.',
  },
  {
    id: 'aura-coffee-table',
    name: 'Modern Living Aura Coffee Table',
    price: 19999,
    category: 'Living Room',
    image: u('photo-1533090481720-856c6e3c1fdc'),
    colors: [{ name: 'Oak', hex: '#C9A878' }, { name: 'Walnut', hex: '#8A6445' }, { name: 'Birch', hex: '#E3D3B5' }],
    rating: 4.7,
    reviews: 64,
    description: 'A round two-level table with a slim top and a generous lower shelf.',
  },
  {
    id: 'comfort-bed',
    name: 'Modern Living Comfort Bed',
    price: 74999,
    category: 'Bedroom',
    image: u('photo-1505693416388-ac5ce068fe85'),
    colors: [{ name: 'Sand', hex: '#D8CBB8' }, { name: 'Stone', hex: '#B8B2AA' }, { name: 'Mist', hex: '#8FA3B8' }],
    rating: 4.9,
    reviews: 142,
    description: 'An upholstered bed with a tall headboard, built for deep, quiet sleep.',
  },
  {
    id: 'haven-platform-bed',
    name: 'Modern Living Haven Platform Bed',
    price: 54999,
    category: 'Bedroom',
    image: u('photo-1540518614846-7eded433c457'),
    colors: [{ name: 'Sand', hex: '#D8CBB8' }, { name: 'Sage', hex: '#9CAF9A' }, { name: 'Stone', hex: '#B8B2AA' }],
    rating: 4.6,
    reviews: 77,
    description: 'A low platform bed with a slatted headboard and clean, calm lines.',
  },
  {
    id: 'regal-canopy-bed',
    name: 'Modern Living Regal Canopy Bed',
    price: 98999,
    category: 'Bedroom',
    image: u('photo-1522771739844-6a9f6d5f14af'),
    colors: fabric,
    rating: 4.8,
    reviews: 53,
    description: 'A four-poster bed with slim gold posts and a padded headboard.',
  },
  {
    id: 'elite-dining-table',
    name: 'Modern Living Elite Dining Table',
    price: 59999,
    category: 'Dining Room',
    image: u('photo-1617806118233-18e1de247200'),
    colors: [{ name: 'Walnut', hex: '#8A6445' }, { name: 'Oak', hex: '#C9A878' }, { name: 'Whitewash', hex: '#EFE9DF' }],
    rating: 4.7,
    reviews: 71,
    description: 'A solid wood dining table that seats six, with clean lines and a satin finish.',
  },
  {
    id: 'orbit-round-dining-table',
    name: 'Modern Living Orbit Round Dining Table',
    price: 44999,
    category: 'Dining Room',
    image: '/images/orbit-round-dining-table.jpg',
    colors: [{ name: 'Oak', hex: '#C9A878' }, { name: 'Walnut', hex: '#8A6445' }, { name: 'Whitewash', hex: '#EFE9DF' }],
    rating: 4.5,
    reviews: 49,
    description: 'A round pedestal table for four, made for easy conversation.',
  },
  {
    id: 'harvest-bench-table',
    name: 'Modern Living Harvest Bench Table',
    price: 69999,
    category: 'Dining Room',
    image: u('photo-1604578762246-41134e37f9cc'),
    colors: [{ name: 'Walnut', hex: '#8A6445' }, { name: 'Birch', hex: '#E3D3B5' }, { name: 'Oak', hex: '#C9A878' }],
    rating: 4.6,
    reviews: 38,
    description: 'A long family table with trestle legs, a bench and three chairs.',
  },
  {
    id: 'lounge-chair',
    name: 'Modern Living Lounge Chair',
    price: 32999,
    category: 'Living Room',
    image: u('photo-1567538096630-e0c55bd6374c'),
    colors: [{ name: 'Clay', hex: '#C98F7A' }, { name: 'Sand', hex: '#D8CBB8' }, { name: 'Sage', hex: '#9CAF9A' }],
    rating: 4.5,
    reviews: 58,
    description: 'A relaxed lounge chair with a reclined back and soft, wide arms.',
  },
]

export const getProduct = (id: string): Product | undefined => products.find((p) => p.id === id)

export const formatPrice = (n: number): string => '\u20B9' + n.toLocaleString('en-IN')

// Bright colour options added to every product
const brightColors: ColorOption[] = [
  { name: 'Coral', hex: '#E8745C' },
  { name: 'Teal', hex: '#2A9D8F' },
  { name: 'Mustard', hex: '#E9B44C' },
  { name: 'Rose', hex: '#D9708A' },
]
products.forEach((p) => {
  for (const c of brightColors) {
    if (!p.colors.some((x) => x.name === c.name)) p.colors.push(c)
  }
})

// More products so Office Furniture, Lighting and Home Decor are not empty
const extraBright: ColorOption[] = [
  { name: 'Coral', hex: '#E8745C' },
  { name: 'Teal', hex: '#2A9D8F' },
  { name: 'Mustard', hex: '#E9B44C' },
  { name: 'Rose', hex: '#D9708A' },
]
const woodTones: ColorOption[] = [
  { name: 'Oak', hex: '#C9A878' },
  { name: 'Walnut', hex: '#8A6445' },
  { name: 'Whitewash', hex: '#EFE9DF' },
]
const softTones: ColorOption[] = [
  { name: 'Sand', hex: '#D8CBB8' },
  { name: 'Stone', hex: '#B8B2AA' },
  { name: 'Mist', hex: '#8FA3B8' },
]
const lampTones: ColorOption[] = [
  { name: 'Ivory', hex: '#F1E6D0' },
  { name: 'Sand', hex: '#D8CBB8' },
  { name: 'Sage', hex: '#9CAF9A' },
]

products.push(
  {
    id: 'oakline-work-desk',
    name: 'Modern Living Oakline Work Desk',
    price: 34999,
    category: 'Office Furniture',
    image: u('photo-1524758631624-e2822e304c36'),
    colors: [...woodTones, ...extraBright],
    rating: 4.7,
    reviews: 61,
    description: 'A spacious work desk with a built-in drawer unit, made for calm, focused days.',
  },
  {
    id: 'ergo-office-chair',
    name: 'Modern Living Ergo Office Chair',
    price: 18999,
    category: 'Office Furniture',
    image: u('photo-1524758631624-e2822e304c36'),
    colors: [...softTones, ...extraBright],
    rating: 4.6,
    reviews: 83,
    description: 'A supportive swivel chair with a padded seat and back, and slim arms.',
  },
  {
    id: 'aurelia-floor-lamp',
    name: 'Modern Living Aurelia Floor Lamp',
    price: 12999,
    category: 'Lighting',
    image: u('photo-1513506003901-1e6a229e2d15'),
    colors: [...lampTones, ...extraBright],
    rating: 4.8,
    reviews: 47,
    description: 'A tall floor lamp with a brushed gold pole and a soft, warm shade.',
  },
  {
    id: 'luna-table-lamp',
    name: 'Modern Living Luna Table Lamp',
    price: 6999,
    category: 'Lighting',
    image: u('photo-1513506003901-1e6a229e2d15'),
    colors: [...lampTones, ...extraBright],
    rating: 4.5,
    reviews: 39,
    description: 'A ceramic-style table lamp that adds a warm glow to any side table.',
  },
  {
    id: 'serene-vase-set',
    name: 'Modern Living Serene Vase Set',
    price: 4999,
    category: 'Home Decor',
    image: u('photo-1513519245088-0e12902e5a38'),
    colors: [...lampTones, ...extraBright],
    rating: 4.7,
    reviews: 52,
    description: 'Three sculpted vases on a wooden tray, ready for flowers or branches.',
  },
  {
    id: 'woven-area-rug',
    name: 'Modern Living Woven Area Rug',
    price: 22999,
    category: 'Home Decor',
    image: u('photo-1513519245088-0e12902e5a38'),
    colors: [...softTones, ...extraBright],
    rating: 4.6,
    reviews: 44,
    description: 'A soft woven rug with a quiet border pattern that anchors a room.',
  },
)

// More products so every category has six
const brightSet: ColorOption[] = [
  { name: 'Coral', hex: '#E8745C' },
  { name: 'Teal', hex: '#2A9D8F' },
  { name: 'Mustard', hex: '#E9B44C' },
  { name: 'Rose', hex: '#D9708A' },
]
const woodSet: ColorOption[] = [
  { name: 'Oak', hex: '#C9A878' },
  { name: 'Walnut', hex: '#8A6445' },
  { name: 'Whitewash', hex: '#EFE9DF' },
]
const softSet: ColorOption[] = [
  { name: 'Sand', hex: '#D8CBB8' },
  { name: 'Stone', hex: '#B8B2AA' },
  { name: 'Mist', hex: '#8FA3B8' },
]
const lampSet: ColorOption[] = [
  { name: 'Ivory', hex: '#F1E6D0' },
  { name: 'Sand', hex: '#D8CBB8' },
  { name: 'Sage', hex: '#9CAF9A' },
]

const add = (
  id: string,
  name: string,
  price: number,
  category: string,
  image: string,
  colors: ColorOption[],
  rating: number,
  reviews: number,
  description: string,
) => {
  products.push({ id, name: 'Modern Living ' + name, price, category, image, colors: [...colors, ...brightSet], rating, reviews, description })
}

const living = u('photo-1555041469-a586c61ea9bc')
const table = u('photo-1533090481720-856c6e3c1fdc')
const bed1 = u('photo-1505693416388-ac5ce068fe85')
const bed2 = u('photo-1540518614846-7eded433c457')
const bed3 = u('photo-1522771739844-6a9f6d5f14af')
const dine1 = u('photo-1617806118233-18e1de247200')
const dine2 = u('photo-1604578762246-41134e37f9cc')
const office = u('photo-1524758631624-e2822e304c36')
const light = u('photo-1513506003901-1e6a229e2d15')
const decor = u('photo-1513519245088-0e12902e5a38')

// Living Room
add('haven-loveseat', 'Haven Loveseat', 54999, 'Living Room', living, softSet, 4.6, 58, 'A compact two-seater with deep cushions, made for smaller rooms.')
add('cove-side-table', 'Cove Side Table', 9999, 'Living Room', table, woodSet, 4.5, 41, 'A round side table with a lower shelf, perfect next to a sofa or chair.')
// Bedroom
add('serene-queen-bed', 'Serene Queen Bed', 64999, 'Bedroom', bed1, softSet, 4.8, 96, 'A queen bed with a soft padded headboard and a calm, simple frame.')
add('drift-low-bed', 'Drift Low Bed', 46999, 'Bedroom', bed2, softSet, 4.5, 52, 'A low platform bed with a slatted headboard for a relaxed, modern look.')
add('majestic-king-bed', 'Majestic King Bed', 112999, 'Bedroom', bed3, softSet, 4.9, 37, 'A king-size canopy bed with slim gold posts and generous proportions.')
// Dining Room
add('classic-six-seater', 'Classic Six Seater Dining Set', 79999, 'Dining Room', dine1, woodSet, 4.7, 63, 'A solid wood dining table with matching chairs for the whole family.')
add('bistro-round-table', 'Bistro Round Table', 29999, 'Dining Room', dine2, woodSet, 4.4, 35, 'A compact round table with a pedestal base for small dining corners.')
add('farmhouse-family-table', 'Farmhouse Family Table', 84999, 'Dining Room', dine1, woodSet, 4.8, 44, 'A long family table with a bench and chairs, built for big meals.')
// Office Furniture
add('studio-compact-desk', 'Studio Compact Desk', 22999, 'Office Furniture', office, woodSet, 4.5, 72, 'A slim desk with a drawer unit for small rooms and home offices.')
add('executive-desk', 'Executive Desk', 58999, 'Office Furniture', office, woodSet, 4.8, 33, 'A wide desk with generous drawers and a refined, calm finish.')
add('mesh-task-chair', 'Task Chair', 14999, 'Office Furniture', office, softSet, 4.4, 90, 'A light, supportive swivel chair for everyday work.')
add('boardroom-executive-chair', 'Executive Chair', 26999, 'Office Furniture', office, softSet, 4.7, 46, 'A larger swivel chair with a tall padded back and a smooth-rolling base.')
// Lighting
add('arc-floor-lamp', 'Arc Floor Lamp', 15999, 'Lighting', light, lampSet, 4.6, 48, 'A tall floor lamp with a brushed gold pole and a warm shade.')
add('halo-table-lamp', 'Halo Table Lamp', 5499, 'Lighting', light, lampSet, 4.5, 55, 'A small table lamp that adds a soft glow to shelves and desks.')
add('bedside-lamp', 'Bedside Lamp', 4499, 'Lighting', light, lampSet, 4.4, 67, 'A gentle bedside lamp with a fabric-style shade for quiet evenings.')
add('reading-floor-lamp', 'Reading Lamp', 9999, 'Lighting', light, lampSet, 4.6, 40, 'A slim floor lamp that sits beside a chair, made for reading.')
// Home Decor
add('terra-vase-set', 'Terra Vase Set', 3999, 'Home Decor', decor, lampSet, 4.5, 59, 'Three sculpted vases in warm, earthy tones.')
add('cloud-shag-rug', 'Cloud Shag Rug', 27999, 'Home Decor', decor, softSet, 4.7, 36, 'A thick, soft rug that makes a living room feel warmer.')
add('accent-vase-trio', 'Accent Vase Trio', 5999, 'Home Decor', decor, lampSet, 4.6, 43, 'A trio of vases on a wooden tray, ready for flowers or branches.')
add('runner-rug', 'Runner Rug', 14999, 'Home Decor', decor, softSet, 4.4, 31, 'A long woven runner for hallways and kitchens.')

// Product photos saved in public/images. To add another photo, add one line here.
const photos: Record<string, string> = {
  'nordic-chair': '/images/nordic-chair.jpg.webp',
  'haven-loveseat': '/images/haven-loveseat.png.webp',
  'cove-side-table': '/images/cove-side-table.png.webp',
  // Bedroom
  'drift-low-bed': '/images/drift-low-bed-olive.png.webp',
  'majestic-king-bed': '/images/majestic-king-bed.png.webp',
  'serene-queen-bed': '/images/serene-queen-bed.png.webp',
  //Dining Room
  'classic-six-seater': '/images/classic-six-seater.png.webp',
  'farmhouse-family-table': '/images/farmhouse-family-table.png.webp',
  'bistro-round-table': '/images/bistro-round-table.png.webp',
  // office Furniture
  'mesh-task-chair': '/images/mesh-task-chair.png.webp',
  'ergo-office-chair': '/images/ergo-office-chair.png.webp',
  'studio-compact-desk': '/images/studio-compact-desk.png.webp',
  'oakline-work-desk': '/images/oakline-work-desk.png.webp',
  'boardroom-executive-chair': '/images/executive-chair.png.webp',
  'executive-desk': '/images/executive-desk.png.webp',
  //Lighting
  'luna-table-lamp': '/images/luna-table-lamp.png.webp.png',
  'reading-floor-lamp': '/images/reading-lamp.png.webp',
  'aurelia-floor-lamp': '/images/aurelia-floor-lamp.png.webp',
  'arc-floor-lamp': '/images/arc-floor-lamp.png.webp',
  'halo-table-lamp': '/images/halo-table-lamp.png.webp',
  'bedside-lamp': '/images/bedside-lamp.png.webp',

  // Home Decor
  'terra-vase-set': '/images/Modern-Living-Terra-Vase-Set.png.png',
  'accent-vase-trio': '/images/Modern-Living-Accent-Vase-Trio-Premium.png.png',
  'cloud-shag-rug': '/images/Modern-Living-Cloud-Shag-Rug-Premium.png.png',
  'runner-rug': '/images/Modern-Living-Runner-Rug-Premium.png.png',
  'serene-vase-set': '/images/Modern-Living-Serene-Vase-Set.png.png',
  'woven-area-rug': '/images/Modern-Living-Woven-Area-Rug.png.png',

  
}
products.forEach((p) => {
  if (photos[p.id]) p.image = photos[p.id]
})