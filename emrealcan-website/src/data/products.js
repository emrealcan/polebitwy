import tshirtImage from '../assets/tshirt_emre_alcan.png'
import hoodieImage from '../assets/hoodie_emre_alcan.png'
import capImage from '../assets/cap_emre_alcan.png'

export const products = [
  {
    id: 1,
    name: 'Classic T-Shirt',
    price: 29.99,
    image: tshirtImage,
    description: 'Premium quality cotton t-shirt with the iconic Emre Alcan logo in gold. Comfortable fit and sustainable materials.',
    category: 'clothing',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black'],
    inStock: true,
    featured: true
  },
  {
    id: 2,
    name: 'Premium Hoodie',
    price: 59.99,
    image: hoodieImage,
    description: 'Luxury hoodie with embroidered Emre Alcan logo. Perfect for casual wear and representing the movement.',
    category: 'clothing',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black'],
    inStock: true,
    featured: true
  },
  {
    id: 3,
    name: 'Signature Cap',
    price: 24.99,
    image: capImage,
    description: 'Stylish baseball cap with the Emre Alcan logo. Adjustable fit and premium materials.',
    category: 'accessories',
    sizes: ['One Size'],
    colors: ['Black'],
    inStock: true,
    featured: true
  }
]

export const courses = [
  {
    id: 101,
    name: 'Music Production Mastery',
    price: 297,
    description: 'Complete course covering advanced music production techniques, mixing, mastering, and creative workflow.',
    modules: 12,
    duration: '8 hours',
    rating: 5,
    reviews: 127,
    category: 'music',
    featured: true,
    whatYouLearn: [
      'Advanced music production techniques',
      'Professional mixing and mastering',
      'Creative workflow optimization',
      'Industry insights and networking'
    ]
  },
  {
    id: 102,
    name: 'Leadership Excellence',
    price: 197,
    description: 'Transform your leadership skills and learn to inspire positive change in yourself and others.',
    modules: 8,
    duration: '6 hours',
    rating: 5,
    reviews: 89,
    category: 'leadership',
    featured: true,
    whatYouLearn: [
      'Conscious leadership principles',
      'Effective communication strategies',
      'Team building and motivation',
      'Personal transformation techniques'
    ]
  }
]

