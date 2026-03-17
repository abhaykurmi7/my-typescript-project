/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChefHat, 
  Utensils, 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Twitter,
  Menu as MenuIcon,
  X,
  ChevronRight,
  Star
} from 'lucide-react';

// --- Types ---
interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: 'Appetizers' | 'Main Course' | 'Desserts' | 'Wines';
  image: string;
  isChefChoice?: boolean;
  dietary?: string[];
  preparation?: string;
  pairing?: string;
}

interface GalleryImage {
  id: number;
  url: string;
  category: 'Interior' | 'Food' | 'Events';
  title: string;
}

// --- Constants ---
const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Truffle Infused Risotto",
    description: "Arborio rice, wild mushrooms, 24-month aged parmesan, fresh black truffle shavings.",
    price: "$38",
    category: "Main Course",
    image: "https://picsum.photos/seed/risotto/800/600",
    isChefChoice: true,
    dietary: ['GF', 'V'],
    preparation: "Slow-cooked Arborio rice in a rich vegetable consommé, finished with cold-pressed truffle oil and hand-shaved Perigord truffles.",
    pairing: "Chardonnay or a light-bodied Pinot Noir."
  },
  {
    id: 2,
    name: "Wagyu Beef Carpaccio",
    description: "Thinly sliced A5 Wagyu, caper berries, lemon zest, extra virgin olive oil, micro-greens.",
    price: "$28",
    category: "Appetizers",
    image: "https://picsum.photos/seed/carpaccio/800/600",
    dietary: ['GF'],
    preparation: "A5 Grade Wagyu beef chilled and sliced to 1mm precision, served with house-cured caper berries and cold-pressed Sicilian olive oil.",
    pairing: "A crisp Rosé or a dry Prosecco."
  },
  {
    id: 3,
    name: "Pan-Seared Scallops",
    description: "Hokkaido scallops, cauliflower purée, crispy pancetta, herb oil.",
    price: "$32",
    category: "Appetizers",
    image: "https://picsum.photos/seed/scallops/800/600",
    isChefChoice: true,
    preparation: "U-10 Hokkaido scallops seared in clarified butter until golden brown, served over a velvet-smooth cauliflower silk.",
    pairing: "Sauvignon Blanc or Chablis."
  },
  {
    id: 4,
    name: "Roasted Lamb Rack",
    description: "Herb-crusted lamb, fondant potatoes, glazed carrots, red wine jus.",
    price: "$45",
    category: "Main Course",
    image: "https://picsum.photos/seed/lamb/800/600",
    preparation: "New Zealand lamb rack sous-vide for 4 hours, then finished with a Dijon and herb crust in a high-heat stone oven.",
    pairing: "Cabernet Sauvignon or Syrah."
  },
  {
    id: 5,
    name: "Valrhona Chocolate Fondant",
    description: "Warm chocolate cake, liquid gold center, Madagascar vanilla bean gelato.",
    price: "$16",
    category: "Desserts",
    image: "https://picsum.photos/seed/chocolate/800/600",
    dietary: ['V'],
    preparation: "Baked to order using 70% Valrhona dark chocolate, ensuring a perfectly molten center every time.",
    pairing: "Vintage Port or a rich Espresso."
  },
  {
    id: 6,
    name: "Château Margaux 2015",
    description: "A prestigious Bordeaux with notes of blackcurrant, violets, and cedar.",
    price: "$120/glass",
    category: "Wines",
    image: "https://picsum.photos/seed/wine/800/600",
    preparation: "Decanted for 45 minutes prior to service to allow the complex bouquet of dark fruits and floral notes to fully open.",
    pairing: "Red meats, aged cheeses, or dark chocolate."
  },
  {
    id: 7,
    name: "Lobster Bisque",
    description: "Creamy Atlantic lobster soup, cognac, tarragon cream, lobster chunks.",
    price: "$24",
    category: "Appetizers",
    image: "https://picsum.photos/seed/lobster/800/600",
    preparation: "Traditional French bisque made from roasted lobster shells, simmered for 12 hours and finished with a touch of XO Cognac.",
    pairing: "Oaked Chardonnay."
  },
  {
    id: 8,
    name: "Wild Mushroom Gnocchi",
    description: "Handmade potato gnocchi, porcini cream, sage butter, toasted hazelnuts.",
    price: "$34",
    category: "Main Course",
    image: "https://picsum.photos/seed/gnocchi/800/600",
    dietary: ['V'],
    preparation: "Hand-rolled potato gnocchi tossed in a brown butter and sage emulsion with locally foraged wild mushrooms.",
    pairing: "Pinot Grigio or a light Nebbiolo."
  },
  {
    id: 9,
    name: "Duck à l'Orange",
    description: "Crispy skin duck breast, orange glaze, parsnip purée, grand marnier sauce.",
    price: "$42",
    category: "Main Course",
    image: "https://picsum.photos/seed/duck/800/600",
    isChefChoice: true,
    preparation: "Pan-roasted duck breast with a Grand Marnier reduction, served with a silky parsnip purée and orange segments.",
    pairing: "Pinot Noir or Merlot."
  },
  {
    id: 10,
    name: "Lemon Meringue Tart",
    description: "Zesty lemon curd, torched Swiss meringue, shortcrust pastry.",
    price: "$14",
    category: "Desserts",
    image: "https://picsum.photos/seed/lemon/800/600",
    dietary: ['V'],
    preparation: "Buttery shortcrust pastry filled with fresh lemon curd and topped with a light, airy Swiss meringue.",
    pairing: "Sauternes or a late-harvest Riesling."
  },
  {
    id: 11,
    name: "Dom Pérignon 2012",
    description: "Iconic vintage champagne with complex notes of brioche and citrus.",
    price: "$150/glass",
    category: "Wines",
    image: "https://picsum.photos/seed/champagne/800/600",
    preparation: "Served at a precise 8°C in a tulip flute to preserve the delicate effervescence and complex aromatics.",
    pairing: "Oysters, caviar, or light seafood appetizers."
  },
  {
    id: 12,
    name: "Burrata & Heirloom Tomato",
    description: "Creamy burrata, aged balsamic, basil oil, sourdough crisps.",
    price: "$22",
    category: "Appetizers",
    image: "https://picsum.photos/seed/burrata/800/600",
    dietary: ['V'],
    preparation: "Fresh Puglian burrata served with a selection of heirloom tomatoes, finished with 25-year aged balsamic vinegar.",
    pairing: "Vermentino or a dry Rosé."
  },
  {
    id: 13,
    name: "Cloudy Bay Sauvignon Blanc",
    description: "Vibrant Marlborough white with notes of passionfruit and lime.",
    price: "$18/glass",
    category: "Wines",
    image: "https://picsum.photos/seed/white-wine/800/600",
    preparation: "Sourced from the heart of the Wairau Valley, fermented in stainless steel to preserve its signature crisp acidity.",
    pairing: "Fresh seafood, goat cheese, or green salads."
  },
  {
    id: 14,
    name: "Penfolds Grange 2010",
    description: "A legendary Australian Shiraz, powerful and richly textured.",
    price: "$180/glass",
    category: "Wines",
    image: "https://picsum.photos/seed/shiraz/800/600",
    preparation: "A multi-regional blend matured for 18 months in 100% new American oak hogsheads.",
    pairing: "Grilled ribeye steak or slow-roasted venison."
  },
  {
    id: 15,
    name: "Whispering Angel Rosé",
    description: "The quintessential Provence rosé, crisp and elegantly dry.",
    price: "$16/glass",
    category: "Wines",
    image: "https://picsum.photos/seed/rose/800/600",
    preparation: "A blend of Grenache, Cinsault, and Rolle, harvested at night to maintain maximum freshness and delicate color.",
    pairing: "Mediterranean appetizers, grilled fish, or summer salads."
  },
  {
    id: 16,
    name: "Sassicaia 2018",
    description: "A Super Tuscan masterpiece with refined tannins and dark fruit.",
    price: "$140/glass",
    category: "Wines",
    image: "https://picsum.photos/seed/tuscan/800/600",
    preparation: "The original Super Tuscan, a blend of Cabernet Sauvignon and Cabernet Franc, aged for 24 months in French oak.",
    pairing: "Wild boar ragu or aged Pecorino cheese."
  }
];

const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1, url: "https://images.unsplash.com/photo-1550966842-2849a220276c?auto=format&fit=crop&q=80&w=2070", category: 'Interior', title: 'Main Dining Hall' },
  { id: 2, url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=2070", category: 'Food', title: 'Signature Plating' },
  { id: 3, url: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?auto=format&fit=crop&q=80&w=2071", category: 'Events', title: 'Private Soirée' },
  { id: 4, url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=2070", category: 'Food', title: 'Artisan Ingredients' },
  { id: 5, url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2070", category: 'Interior', title: 'The Lounge' },
  { id: 6, url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1974", category: 'Events', title: 'Chef\'s Table' },
  { id: 7, url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1974", category: 'Food', title: 'Dessert Art' },
  { id: 8, url: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2070", category: 'Interior', title: 'Wine Cellar' },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Team', href: '#team' },
    { name: 'Menu', href: '#menu' },
    { name: 'Wine', href: '#wine' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Events', href: '#events' },
    { name: 'Reservations', href: '#reservations' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const elem = document.getElementById(targetId);
    elem?.scrollIntoView({
      behavior: 'smooth'
    });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-nav py-4 shadow-sm text-[#1a1a1a]' : 'bg-transparent py-8 text-white'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a 
          href="#home" 
          onClick={(e) => scrollToSection(e, '#home')}
          className="text-2xl font-serif font-bold tracking-widest uppercase"
        >
          L'Essence
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-[10px] uppercase tracking-[0.2em] font-medium hover:text-amber-600 transition-colors"
            >
              {link.name}
            </a>
          ))}

          <a 
            href="#reservations" 
            onClick={(e) => scrollToSection(e, '#reservations')}
            className={`px-5 py-2 border text-[10px] uppercase tracking-widest transition-all ${isScrolled ? 'border-black hover:bg-black hover:text-white' : 'border-white hover:bg-white hover:text-black'}`}
          >
            Book
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-10 px-6 md:hidden flex flex-col space-y-6 text-center text-[#1a1a1a]"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-lg font-serif uppercase tracking-widest hover:text-amber-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const CulinaryTeam = () => {
  const team = [
    {
      name: "Jean-Luc Morel",
      role: "Executive Chef",
      bio: "With three Michelin stars and two decades at the helm of Paris's finest kitchens, Chef Morel brings a revolutionary vision to classical French techniques.",
      image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Sophie Laurent",
      role: "Head Sommelier",
      bio: "Sophie curates our 5,000-bottle cellar with a focus on rare biodynamic vintages and hidden gems from the Loire Valley.",
      image: "https://images.unsplash.com/photo-1595273670150-db0a3d39d444?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-bold mb-4 block">The Masters</span>
          <h2 className="text-5xl font-serif">Culinary Artistry</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          {team.map((member, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="aspect-[16/9] overflow-hidden rounded-2xl mb-8">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" referrerPolicy="no-referrer" />
              </div>
              <h3 className="text-2xl font-serif mb-2">{member.name}</h3>
              <p className="text-amber-600 text-[10px] uppercase tracking-widest font-bold mb-4">{member.role}</p>
              <p className="text-gray-500 leading-relaxed max-w-md italic">"{member.bio}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Sustainability = () => {
  return (
    <section className="py-24 bg-[#f5f2ed] border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1">
          <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-bold mb-4 block">Our Ethics</span>
          <h2 className="text-4xl font-serif mb-6">Respecting the Earth</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            At L'Essence, sustainability isn't a trend; it's our foundation. We partner exclusively with 14 local farms 
            within 50km of Paris, ensuring that every ingredient is harvested at its peak and delivered with minimal carbon impact.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-2xl font-serif mb-2">100%</h4>
              <p className="text-[10px] uppercase tracking-widest text-gray-400">Seasonal Sourcing</p>
            </div>
            <div>
              <h4 className="text-2xl font-serif mb-2">Zero</h4>
              <p className="text-[10px] uppercase tracking-widest text-gray-400">Single-use Plastic</p>
            </div>
          </div>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&q=80&w=600" alt="Farm" className="rounded-2xl aspect-square object-cover" referrerPolicy="no-referrer" />
          <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=600" alt="Vegetables" className="rounded-2xl aspect-square object-cover mt-8" referrerPolicy="no-referrer" />
        </div>
      </div>
    </section>
  );
};

const WineCellar = () => {
  return (
    <section id="wine" className="py-24 bg-[#151619] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-bold mb-4 block">The Collection</span>
            <h2 className="text-5xl font-serif mb-8">An Interactive <br /> Journey Through Terroir</h2>
            <p className="text-gray-400 leading-relaxed mb-12">
              Our cellar houses over 5,000 bottles, ranging from pre-war vintages to modern biodynamic pioneers. 
              Each bottle tells a story of the soil, the sun, and the hands that nurtured it.
            </p>
            <div className="space-y-8">
              <div className="border-l-2 border-amber-600 pl-6">
                <h4 className="text-xl font-serif mb-2">Vintage Spotlight</h4>
                <p className="text-sm text-gray-500 italic">Château Margaux 1996 - A masterpiece of structure and elegance.</p>
              </div>
              <button className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-amber-600 pb-2 hover:text-amber-600 transition-colors">
                View Full Wine List
              </button>
            </div>
          </motion.div>
          <div className="relative">
            <div className="aspect-[3/4] rounded-full overflow-hidden border-8 border-white/5">
              <img src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1000" alt="Wine Cellar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-600 rounded-full flex items-center justify-center text-center p-4 rotate-12">
              <p className="text-xs uppercase tracking-widest font-bold">5,000+ <br /> Rare Bottles</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      author: "The Michelin Guide",
      text: "A masterclass in restraint and flavor. L'Essence proves that French cuisine is still the world's most vibrant culinary language.",
      stars: 3
    },
    {
      author: "Gault & Millau",
      text: "Chef Morel's ability to elevate the humble root vegetable to a work of high art is nothing short of miraculous.",
      stars: 5
    },
    {
      author: "Le Monde",
      text: "The most significant opening in Paris this decade. An atmosphere of quiet luxury that lets the food speak for itself.",
      stars: 5
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          {reviews.map((review, idx) => (
            <div key={idx} className="text-center">
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(review.stars)].map((_, i) => <Star key={i} size={14} fill="#d97706" className="text-amber-600" />)}
              </div>
              <p className="text-xl font-serif italic mb-8 leading-relaxed">"{review.text}"</p>
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">— {review.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PrivateDining = () => {
  return (
    <section id="events" className="py-24 bg-[#f5f2ed]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-1 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1550966842-2849a220276c?auto=format&fit=crop&q=80&w=600" alt="Private Room" className="rounded-2xl aspect-[4/5] object-cover" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?auto=format&fit=crop&q=80&w=600" alt="Event" className="rounded-2xl aspect-[4/5] object-cover mt-12" referrerPolicy="no-referrer" />
            </div>
          </div>
          <div className="flex-1 order-1 lg:order-2">
            <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-bold mb-4 block">Private Soirées</span>
            <h2 className="text-5xl font-serif mb-8">Unforgettable <br /> Moments</h2>
            <p className="text-gray-600 leading-relaxed mb-10">
              From intimate family celebrations to high-profile corporate events, our dedicated events team ensures 
              every detail is executed with Parisian flair. Our private salon can accommodate up to 24 guests.
            </p>
            <ul className="space-y-4 mb-10">
              {['Bespoke Tasting Menus', 'Dedicated Sommelier Service', 'Floral & Decor Curation', 'AV Capabilities for Corporate'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-gray-500">
                  <div className="w-1 h-1 bg-amber-600 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="px-10 py-4 bg-black text-white text-[10px] uppercase tracking-widest font-bold hover:bg-amber-600 transition-all rounded-xl">
              Inquire Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const InstagramFeed = () => {
  const posts = [
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1550966842-2849a220276c?auto=format&fit=crop&q=80&w=400"
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-bold mb-4 block">Social</span>
            <h2 className="text-4xl font-serif">@lessence_paris</h2>
          </div>
          <a href="#" className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-black pb-2">Follow Us</a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {posts.map((post, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05 }}
              className="aspect-square rounded-xl overflow-hidden relative group"
            >
              <img src={post} alt="Instagram" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="text-white" size={24} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2070" 
          alt="Fine Dining Atmosphere" 
          className="w-full h-full object-cover brightness-[0.4]"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="text-white/70 text-xs uppercase tracking-[0.5em] mb-6 block">Est. 1994 • Paris</span>
          <h1 className="text-white text-6xl md:text-9xl font-serif mb-8 leading-tight">
            The Art of <br />
            <span className="italic">Fine Dining</span>
          </h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <button 
              onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-4 bg-white text-black text-xs uppercase tracking-widest font-semibold hover:bg-amber-600 hover:text-white transition-all"
            >
              Explore Menu
            </button>
            <button 
              onClick={() => document.getElementById('reservations')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-4 border border-white text-white text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-black transition-all"
            >
              Reservations
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-[1px] h-20 bg-white/20 mx-auto"></div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-rows-1 md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1974" 
              alt="Chef at work" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 bg-amber-600 p-8 rounded-2xl text-white hidden lg:block shadow-xl">
            <div className="flex items-center gap-4 mb-2">
              <Star fill="white" size={16} />
              <Star fill="white" size={16} />
              <Star fill="white" size={16} />
            </div>
            <p className="text-sm font-serif italic">Michelin Starred <br />Excellence</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-bold mb-4 block">Our Story</span>
          <h2 className="text-5xl md:text-6xl font-serif mb-8 leading-tight">
            A Culinary Journey <br /> of Senses
          </h2>
          <p className="text-gray-600 leading-relaxed mb-8 text-lg">
            At L'Essence, we believe that dining is more than just a meal—it's a performance. 
            Founded in the heart of Paris, our kitchen is a sanctuary where tradition meets 
            avant-garde techniques. Each ingredient is hand-selected from local organic 
            farms, ensuring that every bite tells a story of the land and the season.
          </p>
          <p className="text-gray-600 leading-relaxed mb-10 text-lg">
            Led by Executive Chef Julian Vasseur, our team pushes the boundaries of 
            gastronomy while respecting the foundations of French culinary heritage.
          </p>
          <div className="flex items-center gap-8">
            <div className="text-center">
              <p className="text-3xl font-serif">28</p>
              <p className="text-[10px] uppercase tracking-widest text-gray-400">Years of Legacy</p>
            </div>
            <div className="w-[1px] h-12 bg-gray-200"></div>
            <div className="text-center">
              <p className="text-3xl font-serif">3</p>
              <p className="text-[10px] uppercase tracking-widest text-gray-400">Michelin Stars</p>
            </div>
            <div className="w-[1px] h-12 bg-gray-200"></div>
            <div className="text-center">
              <p className="text-3xl font-serif">12</p>
              <p className="text-[10px] uppercase tracking-widest text-gray-400">Master Chefs</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const MenuModal = ({ item, onClose }: { item: MenuItem; onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="bg-white w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-3xl shadow-2xl flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all md:text-black md:bg-gray-100 md:hover:bg-black md:hover:text-white"
        >
          <X size={20} />
        </button>

        {/* Image Section */}
        <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
          <img 
            src={item.image} 
            alt={item.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Content Section */}
        <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto">
          <div className="mb-8">
            <span className="text-amber-600 text-[10px] uppercase tracking-[0.3em] font-bold mb-2 block">{item.category}</span>
            <div className="flex justify-between items-start">
              <h2 className="text-3xl md:text-4xl font-serif mb-2">{item.name}</h2>
              <span className="text-2xl font-serif text-amber-600 font-bold">{item.price}</span>
            </div>
            {item.dietary && (
              <div className="flex gap-2 mt-2">
                {item.dietary.map(d => (
                  <span key={d} className="text-[9px] border border-gray-200 text-gray-400 px-2 py-1 rounded uppercase tracking-widest">{d}</span>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-8">
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-3 text-gray-400">Description</h4>
              <p className="text-gray-600 leading-relaxed italic">{item.description}</p>
            </div>

            {item.preparation && (
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-3 text-gray-400">Preparation Notes</h4>
                <p className="text-gray-600 leading-relaxed">{item.preparation}</p>
              </div>
            )}

            {item.pairing && (
              <div className="bg-[#f5f2ed] p-6 rounded-2xl">
                <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-3 text-amber-800">Sommelier's Pairing</h4>
                <p className="text-amber-900 leading-relaxed italic">{item.pairing}</p>
              </div>
            )}
          </div>

          <div className="mt-12">
            <button 
              onClick={() => {
                onClose();
                document.getElementById('reservations')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full py-4 bg-black text-white text-xs uppercase tracking-[0.3em] font-bold hover:bg-amber-600 transition-all rounded-xl shadow-lg"
            >
              Reserve a Table to Taste
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState<'Appetizers' | 'Main Course' | 'Desserts' | 'Wines'>('Appetizers');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const categories: ('Appetizers' | 'Main Course' | 'Desserts' | 'Wines')[] = ['Appetizers', 'Main Course', 'Desserts', 'Wines'];

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-bold mb-4 block">Curated Selection</span>
          <h2 className="text-5xl md:text-6xl font-serif mb-8">The Seasonal Menu</h2>
          
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs uppercase tracking-[0.2em] font-semibold pb-2 transition-all border-b-2 ${activeCategory === cat ? 'border-amber-600 text-black' : 'border-transparent text-gray-400 hover:text-black'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 gap-x-16 gap-y-12"
        >
          <AnimatePresence mode="wait">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedItem(item)}
                className="flex gap-6 group cursor-pointer p-4 rounded-xl hover:bg-[#f5f2ed] transition-colors"
              >
                <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-full shadow-lg">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-baseline mb-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-serif font-medium">{item.name}</h3>
                      {item.isChefChoice && (
                        <span className="text-[8px] bg-amber-600 text-white px-2 py-0.5 rounded-full uppercase tracking-tighter font-bold">Chef's Choice</span>
                      )}
                    </div>
                    <div className="flex-grow border-b border-dotted border-gray-300 mx-4"></div>
                    <span className="font-serif text-amber-600 font-bold">{item.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed italic mb-2">{item.description}</p>
                  {item.dietary && (
                    <div className="flex gap-2">
                      {item.dietary.map(d => (
                        <span key={d} className="text-[9px] border border-gray-200 text-gray-400 px-1.5 py-0.5 rounded uppercase tracking-widest">{d}</span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="text-center mt-20">
          <button 
            onClick={() => {
              setActiveCategory('Wines');
              document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-12 py-4 bg-black text-white text-xs uppercase tracking-widest font-semibold hover:bg-amber-600 transition-all shadow-lg"
          >
            View Full Wine List
          </button>
        </div>
      </div>

      {/* Menu Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <MenuModal 
            item={selectedItem} 
            onClose={() => setSelectedItem(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
};

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Interior' | 'Food' | 'Events'>('All');
  const categories: ('All' | 'Interior' | 'Food' | 'Events')[] = ['All', 'Interior', 'Food', 'Events'];

  const filteredImages = activeCategory === 'All' 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-bold mb-4 block">Visual Experience</span>
        <h2 className="text-5xl md:text-6xl font-serif mb-8">Atmosphere</h2>
        
        <div className="flex flex-wrap justify-center gap-6 mt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[10px] uppercase tracking-[0.2em] font-bold px-4 py-2 rounded-full transition-all ${activeCategory === cat ? 'bg-black text-white' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredImages.map((img, index) => (
            <motion.div
              key={img.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer ${
                index % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover aspect-square md:aspect-auto group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-amber-600 text-[10px] uppercase tracking-[0.2em] font-bold mb-1">{img.category}</span>
                <h4 className="text-white font-serif text-xl">{img.title}</h4>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: '',
    dietaryRestrictions: ''
  });

  const [isChecking, setIsChecking] = useState(false);
  const [availability, setAvailability] = useState<'available' | 'full' | 'checking' | null>(null);

  // Mock real-time availability check
  useEffect(() => {
    if (formData.date && formData.time) {
      setIsChecking(true);
      setAvailability('checking');
      
      const timer = setTimeout(() => {
        // Simulate availability logic: 8 PM is always full for demo purposes
        const isFull = formData.time === "20:00";
        setAvailability(isFull ? 'full' : 'available');
        setIsChecking(false);
      }, 1500);

      return () => clearTimeout(timer);
    } else {
      setAvailability(null);
    }
  }, [formData.date, formData.time, formData.guests]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (availability === 'full') {
      alert('We apologize, but this time slot is fully booked. Please select another time.');
      return;
    }
    alert('Reservation request sent! Our concierge will contact you shortly.');
  };

  return (
    <section id="reservations" className="py-24 bg-[#1a1a1a] text-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <span className="text-amber-600 text-xs uppercase tracking-[0.3em] font-bold mb-4 block">Reservations</span>
          <h2 className="text-5xl md:text-6xl font-serif mb-8 leading-tight">Secure Your <br /> Table</h2>
          <p className="text-gray-400 mb-12 text-lg leading-relaxed">
            Due to our intimate setting and commitment to excellence, we recommend booking at least two weeks in advance. 
            For parties larger than 6, please contact our events team directly.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-amber-600" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">Location</p>
                <p className="font-serif text-lg">12 Avenue Montaigne, 75008 Paris</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center flex-shrink-0">
                <Phone size={20} className="text-amber-600" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">Contact</p>
                <p className="font-serif text-lg">+33 1 42 68 53 90</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center flex-shrink-0">
                <Clock size={20} className="text-amber-600" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">Hours</p>
                <p className="font-serif text-lg">Tue - Sat: 18:00 - 23:00</p>
              </div>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white p-10 rounded-2xl text-black shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Full Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full border-b border-gray-200 py-2 focus:border-amber-600 outline-none transition-colors"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full border-b border-gray-200 py-2 focus:border-amber-600 outline-none transition-colors"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Date</label>
                <input 
                  type="date" 
                  required
                  className="w-full border-b border-gray-200 py-2 focus:border-amber-600 outline-none transition-colors"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Time</label>
                <select 
                  required
                  className="w-full border-b border-gray-200 py-2 focus:border-amber-600 outline-none transition-colors bg-transparent"
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                >
                  <option value="">Select Time</option>
                  <option value="18:00">18:00</option>
                  <option value="18:30">18:30</option>
                  <option value="19:00">19:00</option>
                  <option value="19:30">19:30</option>
                  <option value="20:00">20:00</option>
                  <option value="20:30">20:30</option>
                  <option value="21:00">21:00</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Guests</label>
                <select 
                  className="w-full border-b border-gray-200 py-2 focus:border-amber-600 outline-none transition-colors bg-transparent"
                  value={formData.guests}
                  onChange={(e) => setFormData({...formData, guests: e.target.value})}
                >
                  {[1,2,3,4,5,6].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Availability Indicator */}
            <AnimatePresence>
              {availability && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 ${
                    availability === 'available' ? 'text-emerald-600' : 
                    availability === 'full' ? 'text-rose-600' : 'text-amber-600'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${
                    availability === 'available' ? 'bg-emerald-600' : 
                    availability === 'full' ? 'bg-rose-600' : 'bg-amber-600 animate-pulse'
                  }`} />
                  {availability === 'available' ? 'Table Available' : 
                   availability === 'full' ? 'Fully Booked' : 'Checking Availability...'}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Dietary Restrictions</label>
              <input 
                type="text" 
                className="w-full border-b border-gray-200 py-2 focus:border-amber-600 outline-none transition-colors"
                placeholder="Allergies, Vegan, Gluten-free..."
                value={formData.dietaryRestrictions}
                onChange={(e) => setFormData({...formData, dietaryRestrictions: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Special Requests</label>
              <textarea 
                rows={2}
                className="w-full border-b border-gray-200 py-2 focus:border-amber-600 outline-none transition-colors resize-none"
                placeholder="Anniversary, Window seat, etc."
                value={formData.specialRequests}
                onChange={(e) => setFormData({...formData, specialRequests: e.target.value})}
              />
            </div>

            <button 
              type="submit"
              disabled={isChecking || availability === 'full'}
              className={`w-full py-4 text-xs uppercase tracking-[0.3em] font-bold transition-all shadow-lg rounded-xl ${
                isChecking || availability === 'full' 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                : 'bg-black text-white hover:bg-amber-600'
              }`}
            >
              {isChecking ? 'Checking...' : availability === 'full' ? 'Fully Booked' : 'Confirm Reservation'}
            </button>
            <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest">
              By booking, you agree to our 24h cancellation policy.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <h2 className="text-3xl font-serif mb-6 uppercase tracking-widest">L'Essence</h2>
            <p className="text-gray-500 max-w-sm leading-relaxed mb-8">
              Redefining the boundaries of French gastronomy through innovation, 
              passion, and a deep respect for nature's finest ingredients.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-6 text-gray-400">Quick Links</h4>
            <ul className="space-y-4 text-sm uppercase tracking-widest">
              <li><a href="#home" className="hover:text-amber-600 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-amber-600 transition-colors">About Us</a></li>
              <li><a href="#menu" className="hover:text-amber-600 transition-colors">The Menu</a></li>
              <li><a href="#reservations" className="hover:text-amber-600 transition-colors">Reservations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-6 text-gray-400">Newsletter</h4>
            <p className="text-sm text-gray-500 mb-4">Join our circle for exclusive seasonal updates.</p>
            <div className="flex border-b border-gray-200 py-2">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="bg-transparent outline-none flex-grow text-sm"
              />
              <button className="text-amber-600"><ChevronRight size={20} /></button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] uppercase tracking-widest text-gray-400">
            © 2026 L'Essence Fine Dining. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-gray-400">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <CulinaryTeam />
      <Sustainability />
      <Menu />
      <WineCellar />
      <Gallery />
      <Testimonials />
      <PrivateDining />
      <Reservation />
      <InstagramFeed />
      <Footer />
    </div>
  );
}
