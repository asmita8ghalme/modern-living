export interface Category {
  slug: string
  title: string
  blurb: string
  image: string
}

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=75`

export const categories: Category[] = [
  { slug: 'living-room', title: 'Living Room', blurb: 'Sofas, armchairs and tables', image: u('photo-1555041469-a586c61ea9bc') },
  { slug: 'bedroom', title: 'Bedroom', blurb: 'Beds, nightstands and wardrobes', image: u('photo-1505693416388-ac5ce068fe85') },
  { slug: 'dining-room', title: 'Dining Room', blurb: 'Dining tables and chairs', image: u('photo-1617806118233-18e1de247200') },
  { slug: 'office', title: 'Office Furniture', blurb: 'Desks and work chairs', image: u('photo-1524758631624-e2822e304c36') },
  { slug: 'lighting', title: 'Lighting', blurb: 'Floor, table and pendant lamps', image: u('photo-1513506003901-1e6a229e2d15') },
  { slug: 'decor', title: 'Home Decor', blurb: 'Rugs, art and accents', image: u('photo-1513519245088-0e12902e5a38') },
]

export const heroImage =
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=75'