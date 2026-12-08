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