import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Instagram, Youtube, Music, ShoppingBag, User, Mail, Play, ChevronDown } from 'lucide-react'
import ShoppingCart from './components/ShoppingCart.jsx'
import { useCart } from './hooks/useCart.js'
import { products, courses } from './data/products.js'
import './App.css'

// Import assets
import heroImage from './assets/hero_emre_alcan.png'
import logoImage from './assets/logo_emre_alcan.png'
import musicBgImage from './assets/music_section_bg.png'

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { cartItems, addToCart, removeFromCart, updateQuantity, getCartItemsCount } = useCart()

  const handleAddToCart = (product) => {
    addToCart(product)
    // Optional: Show a brief notification
  }

  return (
    <div className="min-h-screen bg-dark-primary text-white">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-dark-primary/90 backdrop-blur-sm border-b border-white/10">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src={logoImage} alt="Emre Alcan" className="h-8 w-auto" />
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="hover:text-gold transition-colors">HOME</a>
            <a href="#music" className="hover:text-gold transition-colors">MUSIC</a>
            <a href="#shop" className="hover:text-gold transition-colors">SHOP</a>
            <a href="#courses" className="hover:text-gold transition-colors">COURSES</a>
            <a href="#about" className="hover:text-gold transition-colors">ABOUT</a>
            <a href="#contact" className="hover:text-gold transition-colors">CONTACT</a>
          </div>

          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-gold transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="hover:text-gold transition-colors">
              <Youtube size={20} />
            </a>
            <a href="#" className="hover:text-gold transition-colors">
              <Music size={20} />
            </a>
            <div className="relative">
              <ShoppingBag 
                size={20} 
                className="hover:text-gold transition-colors cursor-pointer" 
                onClick={() => setIsCartOpen(true)}
              />
              {getCartItemsCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {getCartItemsCount()}
                </span>
              )}
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="relative z-10 text-center animate-fade-in-up">
          <h1 className="text-6xl md:text-8xl font-bold mb-4 tracking-wider">
            EMRE ALCAN
          </h1>
          <h2 className="text-2xl md:text-4xl text-gold mb-6 font-light">
            LEADER OF CHANGE
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto px-6">
            Transform the world through music and conscious leadership
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center px-6">
            <Button className="bg-gold hover:bg-gold/80 text-black font-semibold px-8 py-3">
              DISCOVER MY MUSIC
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black px-8 py-3">
              START YOUR JOURNEY
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-gold" />
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-dark-secondary">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <img 
                src={heroImage} 
                alt="Emre Alcan" 
                className="rounded-lg w-full h-96 object-cover object-center"
              />
            </div>
            <div className="animate-fade-in-up">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                WHO IS <span className="text-gold">EMRE ALCAN</span>
              </h2>
              <h3 className="text-xl text-gold mb-4">
                Musician, Artist, Leader of Change
              </h3>
              <p className="text-lg mb-6 leading-relaxed">
                Emre Alcan is a visionary musician and conscious leader dedicated to transforming 
                the world through the power of music and authentic leadership. With a mission to 
                inspire positive change, he combines artistic expression with transformational 
                teachings to help others unlock their full potential.
              </p>
              <Button className="bg-gold hover:bg-gold/80 text-black font-semibold">
                LEARN MORE ABOUT ME
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-dark-primary">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in">
              <div className="text-4xl md:text-5xl font-bold text-gold mb-2">1M+</div>
              <div className="text-sm md:text-base text-gray-300">Streams</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl md:text-5xl font-bold text-gold mb-2">50+</div>
              <div className="text-sm md:text-base text-gray-300">Concerts</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl md:text-5xl font-bold text-gold mb-2">10+</div>
              <div className="text-sm md:text-base text-gray-300">Courses</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl md:text-5xl font-bold text-gold mb-2">100K+</div>
              <div className="text-sm md:text-base text-gray-300">Community</div>
            </div>
          </div>
        </div>
      </section>

      {/* Music Preview */}
      <section id="music" className="py-20 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${musicBgImage})` }}
        ></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              LATEST <span className="text-gold">MUSIC</span>
            </h2>
            <p className="text-lg text-gray-300">
              Discover the sound of change
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="group cursor-pointer animate-fade-in">
                <div className="relative bg-dark-secondary rounded-lg p-6 hover:bg-dark-secondary/80 transition-all">
                  <div className="w-full h-48 bg-gradient-to-br from-gold/20 to-electric-blue/20 rounded-lg mb-4 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Play size={48} className="text-gold" />
                  </div>
                  <h3 className="font-semibold mb-2">Song Title {item}</h3>
                  <p className="text-sm text-gray-400">Album Name</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button className="bg-gold hover:bg-gold/80 text-black font-semibold px-8">
              EXPLORE ALL MUSIC
            </Button>
          </div>
        </div>
      </section>

      {/* Shop Preview */}
      <section id="shop" className="py-20 bg-dark-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gold">EMRE ALCAN</span> CLOTHING
            </h2>
            <p className="text-lg text-gray-300">
              Wear the change you want to see
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {products.map((product) => (
              <div key={product.id} className="group cursor-pointer animate-fade-in">
                <div className="bg-white rounded-lg p-8 mb-4 group-hover:scale-105 transition-transform">
                  <img src={product.image} alt={product.name} className="w-full h-64 object-contain" />
                </div>
                <h3 className="font-semibold mb-2">{product.name}</h3>
                <p className="text-gold font-bold text-lg">${product.price}</p>
                <Button 
                  className="w-full mt-4 bg-gold hover:bg-gold/80 text-black"
                  onClick={() => handleAddToCart(product)}
                >
                  ADD TO CART
                </Button>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button className="bg-gold hover:bg-gold/80 text-black font-semibold px-8">
              SHOP COLLECTION
            </Button>
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section id="courses" className="py-20 bg-dark-primary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              TRANSFORM YOUR <span className="text-gold">POTENTIAL</span>
            </h2>
            <p className="text-lg text-gray-300">
              Learn from a leader of change
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {courses.map((course, index) => (
              <div key={course.id} className="bg-dark-secondary rounded-lg p-8 animate-fade-in">
                <div className="w-full h-48 bg-gradient-to-br from-gold/20 to-electric-blue/20 rounded-lg mb-6 flex items-center justify-center">
                  {index === 0 ? <Play size={48} className="text-gold" /> : <User size={48} className="text-gold" />}
                </div>
                <h3 className="text-2xl font-bold mb-4">{course.name}</h3>
                <p className="text-gray-300 mb-4">{course.modules} modules • {course.duration}</p>
                <div className="flex items-center mb-4">
                  <span className="text-gold">{'⭐'.repeat(course.rating)}</span>
                  <span className="text-sm text-gray-400 ml-2">({course.reviews} reviews)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gold">${course.price}</span>
                  <Button className="bg-gold hover:bg-gold/80 text-black">
                    ENROLL NOW
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button className="bg-gold hover:bg-gold/80 text-black font-semibold px-8">
              VIEW ALL COURSES
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter & Footer */}
      <footer className="py-16 bg-dark-secondary border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              JOIN THE <span className="text-gold">MOVEMENT</span>
            </h2>
            <p className="text-gray-300 mb-8">
              Stay updated with the latest music, courses, and inspiration
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-3 rounded-lg bg-dark-primary border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-gold"
              />
              <Button className="bg-gold hover:bg-gold/80 text-black font-semibold px-8">
                SUBSCRIBE
              </Button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
            <div className="flex items-center space-x-6 mb-4 md:mb-0">
              <a href="#" className="hover:text-gold transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="hover:text-gold transition-colors">
                <Youtube size={24} />
              </a>
              <a href="#" className="hover:text-gold transition-colors">
                <Music size={24} />
              </a>
              <a href="#" className="hover:text-gold transition-colors">
                <Mail size={24} />
              </a>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-gray-400 text-sm">
                © 2025 Emre Alcan. All rights reserved.
              </p>
              <div className="flex space-x-4 mt-2 justify-center md:justify-end">
                <a href="#" className="text-gray-400 hover:text-gold text-sm">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-gold text-sm">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Shopping Cart */}
      <ShoppingCart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
      />
    </div>
  )
}

export default App

