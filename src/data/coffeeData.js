export const categories = ['All Coffee', 'Machiato', 'Latte', 'Americano']

export const coffeeItems = [
  {
    id: 'caffe-mocha',
    name: 'Caffe Mocha',
    subtitle: 'Deep Foam',
    type: 'Ice/Hot',
    category: 'All Coffee',
    tags: ['Machiato'],
    rating: 4.8,
    reviews: 230,
    price: 4.53,
    description:
      'A cappuccino is an approximately 150 ml beverage, with 25 ml of espresso coffee and 85ml of fresh milk the foam creates a delicate, velvety finish.',
    image: '/images/mocha-detail.png',
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    subtitle: 'Espresso',
    type: 'Hot',
    category: 'All Coffee',
    tags: ['Latte'],
    rating: 4.8,
    reviews: 180,
    price: 3.53,
    description:
      'Smooth espresso and microfoam milk come together in a balanced cup with a glossy finish and rich aroma.',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'caramel-macchiato',
    name: 'Caramel Macchiato',
    subtitle: 'Sweet Foam',
    type: 'Ice',
    category: 'All Coffee',
    tags: ['Machiato'],
    rating: 4.7,
    reviews: 142,
    price: 5.12,
    description:
      'Freshly pulled espresso layered with silky milk and caramel sweetness for a luxurious cafe classic.',
    image:
      'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'americano',
    name: 'Americano',
    subtitle: 'Bold Taste',
    type: 'Hot',
    category: 'All Coffee',
    tags: ['Americano'],
    rating: 4.6,
    reviews: 94,
    price: 3.12,
    description:
      'A clean and bold coffee crafted with rich espresso softened by hot water for a lighter body.',
    image:
      'https://images.unsplash.com/photo-1459755486867-b55449bb39ff?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'iced-macchiato',
    name: 'Iced Macchiato',
    subtitle: 'Swirl Foam',
    type: 'Ice',
    category: 'All Coffee',
    tags: ['Machiato'],
    rating: 4.9,
    reviews: 312,
    price: 5.53,
    description:
      'A refreshing iced espresso layered with velvety milk swirls and a touch of sweetness for the perfect summer chill.',
    image: '/images/iced-macchiato.png',
  },
  {
    id: 'hazelnut-latte',
    name: 'Hazelnut Latte',
    subtitle: 'Nutty Art',
    type: 'Hot',
    category: 'All Coffee',
    tags: ['Latte'],
    rating: 4.8,
    reviews: 215,
    price: 4.85,
    description:
      'Rich espresso blended with steamed milk and toasted hazelnut syrup, topped with exquisite latte art.',
    image: '/images/hazelnut-latte.png',
  },
  {
    id: 'vanilla-latte',
    name: 'Vanilla Latte',
    subtitle: 'Creamy Bean',
    type: 'Hot',
    category: 'All Coffee',
    tags: ['Latte'],
    rating: 4.7,
    reviews: 188,
    price: 4.75,
    description:
      'Smooth and creamy latte infused with aromatic Madagascar vanilla, finished with a delicate microfoam.',
    image: '/images/vanilla-latte.png',
  },
  {
    id: 'espresso',
    name: 'Espresso',
    subtitle: 'Rich Crema',
    type: 'Hot',
    category: 'All Coffee',
    tags: ['Americano'],
    rating: 4.9,
    reviews: 420,
    price: 2.53,
    description:
      'A concentrated double shot of pure espresso with a thick, golden crema and intense coffee flavor.',
    image: '/images/espresso.png',
  },
  {
    id: 'mocha-frappe',
    name: 'Mocha Frappe',
    subtitle: 'Blended Ice',
    type: 'Ice',
    category: 'All Coffee',
    tags: ['Latte'],
    rating: 4.8,
    reviews: 156,
    price: 5.85,
    description:
      'A rich and creamy blend of coffee, chocolate, and milk, topped with whipped cream and chocolate drizzle.',
    image:
      'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'caramel-latte',
    name: 'Caramel Latte',
    subtitle: 'Golden Drizzle',
    type: 'Ice/Hot',
    category: 'All Coffee',
    tags: ['Latte'],
    rating: 4.7,
    reviews: 204,
    price: 4.95,
    description:
      'Our signature latte with a swirl of buttery caramel and a sprinkle of sea salt for a perfect sweet-salty balance.',
    image:
      'https://images.unsplash.com/photo-1599398054066-846f28917f38?q=80&w=1000&auto=format&fit=crop',
  },
]

export const promoCard = {
  tag: 'Promo',
  title: 'Buy one get\none FREE',
  image: '/images/promo-banner.png',
}

export const deliveryAddress = {
  title: 'Jl. Kpg Sutoyo',
  subtitle: 'Kpg. Sutoyo No. 620, Bilzen, Tanjungbalai.',
}

export const pickupAddress = {
  title: 'Coffee Shop Central',
  subtitle: 'Jl. Sudirman No. 12, Jakarta.',
}

export const paymentSummary = {
  price: 4.53,
  deliveryFee: 2.0,
  discountedDeliveryFee: 1.0,
  total: 5.53,
}

export const paymentMethod = {
  label: 'Cash/Wallet',
  total: 5.53,
}

export const deliveryInfo = {
  eta: '10 minutes left',
  destination: 'Delivery to Jl. Kpg Sutoyo',
  title: 'Delivered your order',
  message: 'We will deliver your goods to you in the shortest possible time.',
  courier: {
    name: 'Brooklyn Simmons',
    role: 'Personal Courier',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
  },
}

export const bottomNavItems = [
  { key: 'home', label: 'Home' },
  { key: 'favorite', label: 'Favorite' },
  { key: 'bag', label: 'Bag' },
  { key: 'notifications', label: 'Notifications' },
]

export const detailHighlights = ['Deliver', 'Coffee', 'Chocolate']

export function getCoffeeById(coffeeId) {
  return coffeeItems.find((item) => item.id === coffeeId) ?? coffeeItems[0]
}

export function filterCoffee(activeCategory, searchQuery = '') {
  let filtered = coffeeItems

  if (activeCategory !== 'All Coffee') {
    filtered = filtered.filter(
      (item) => item.category === activeCategory || item.tags.includes(activeCategory),
    )
  }

  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase()
    filtered = filtered.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query)),
    )
  }

  return filtered
}
