export const CAFE_INFO = {
  name: 'Brew & Bite',
  tagline: 'Specialty Coffee, Artisan Kitchen & Late-Night Vibes',
  address: '42-B, MM Alam Road, Gulberg III, Lahore, Pakistan',
  phone: '+92 300 4567890',
  whatsappNumber: '923004567890',
  email: 'hello@brewandbite.pk',
  instagram: '@brewandbite.lhr',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.296682658686!2d74.34873937544714!3d31.51600987421593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904f8786d5751%3A0x606e9d59c97b3c9!2sM.M.%20Alam%20Rd%2C%20Gulberg%20III%2C%20Lahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s',
};

// Hours in 24h [openHour, openMinute, closeHour, closeMinute]
// Note: closeHour >= 24 means after midnight (e.g. 24.5 => 12:30 AM next day)
export const OPENING_HOURS = [
  { day: 'Monday', short: 'Mon', open: '8:00 AM', close: '11:30 PM', openMins: 8 * 60, closeMins: 23 * 60 + 30 },
  { day: 'Tuesday', short: 'Tue', open: '8:00 AM', close: '11:30 PM', openMins: 8 * 60, closeMins: 23 * 60 + 30 },
  { day: 'Wednesday', short: 'Wed', open: '8:00 AM', close: '11:30 PM', openMins: 8 * 60, closeMins: 23 * 60 + 30 },
  { day: 'Thursday', short: 'Thu', open: '8:00 AM', close: '11:30 PM', openMins: 8 * 60, closeMins: 23 * 60 + 30 },
  { day: 'Friday', short: 'Fri', open: '8:00 AM', close: '12:30 AM', openMins: 8 * 60, closeMins: 24 * 60 + 30 },
  { day: 'Saturday', short: 'Sat', open: '8:00 AM', close: '12:30 AM', openMins: 8 * 60, closeMins: 24 * 60 + 30 },
  { day: 'Sunday', short: 'Sun', open: '9:00 AM', close: '12:00 AM', openMins: 9 * 60, closeMins: 24 * 60 },
];

export function getOpenStatus(now = new Date()) {
  // JS getDay(): 0 = Sun, 1 = Mon ... 6 = Sat
  const jsDay = now.getDay();
  const idx = jsDay === 0 ? 6 : jsDay - 1;
  const todaySchedule = OPENING_HOURS[idx];
  const currentMins = now.getHours() * 60 + now.getMinutes();

  // Also check if we are past midnight within yesterday's late-night window
  const prevIdx = idx === 0 ? 6 : idx - 1;
  const prevSchedule = OPENING_HOURS[prevIdx];
  const pastMidnightOpen =
    prevSchedule.closeMins > 24 * 60 && currentMins < prevSchedule.closeMins - 24 * 60;

  const isOpen =
    pastMidnightOpen ||
    (currentMins >= todaySchedule.openMins && currentMins < todaySchedule.closeMins);

  return {
    isOpen,
    todaySchedule,
  };
}

export const MENU_CATEGORIES = ['All', 'Breakfast', 'Burgers', 'Pasta', 'Drinks', 'Desserts'];

export const MENU_ITEMS = [
  // Breakfast
  {
    id: 'bk-1',
    name: 'Lahori Shakshuka Skillet',
    category: 'Breakfast',
    price: 1350,
    description: 'Two poached eggs simmered in roasted tomato, green chili, and cumin sauce with warm sourdough.',
    image: 'https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: true,
    featured: true,
  },
  {
    id: 'bk-2',
    name: 'Truffle Avocado Tartine',
    category: 'Breakfast',
    price: 1450,
    description: 'Smashed Hass avocado, soft scrambled eggs, feta crumble, and microgreens on country loaf.',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: false,
    featured: false,
  },
  {
    id: 'bk-3',
    name: 'Brioche French Toast',
    category: 'Breakfast',
    price: 1250,
    description: 'Thick-cut caramelized brioche with mascarpone whip, roasted pistachios, and maple drizzle.',
    image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: false,
    featured: false,
  },

  // Burgers
  {
    id: 'bg-1',
    name: 'Smoked Brisket Smash Burger',
    category: 'Burgers',
    price: 1750,
    description: 'Double prime beef smash patties, aged cheddar, caramelized onions, and house smoky aioli.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isSpicy: false,
    featured: true,
  },
  {
    id: 'bg-2',
    name: 'Nashville Crispy Chicken',
    category: 'Burgers',
    price: 1550,
    description: 'Buttermilk fried chicken thigh glazed in chili honey oil with crunchy slaw on toasted brioche.',
    image: 'https://images.unsplash.com/photo-1615557960916-5f4791effe9d?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isSpicy: true,
    featured: true,
  },
  {
    id: 'bg-3',
    name: 'Portobello & Halloumi Burger',
    category: 'Burgers',
    price: 1400,
    description: 'Chargrilled portobello mushroom, seared halloumi, roasted garlic pesto, and rocket leaves.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: false,
    featured: false,
  },

  // Pasta
  {
    id: 'ps-1',
    name: 'Spicy Arrabbiata Rigatoni',
    category: 'Pasta',
    price: 1650,
    description: 'Al dente rigatoni tossed in San Marzano tomato sauce, Calabrian chilies, garlic, and basil.',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: true,
    featured: true,
  },
  {
    id: 'ps-2',
    name: 'Wild Mushroom Alfredo',
    category: 'Pasta',
    price: 1850,
    description: 'Fettuccine in velvety parmesan cream with sautéed shiitake, thyme, and black pepper.',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: false,
    featured: false,
  },
  {
    id: 'ps-3',
    name: 'Charred Chicken Pesto Penne',
    category: 'Pasta',
    price: 1900,
    description: 'Herb-marinated grilled chicken, house basil pine-nut pesto, cherry tomatoes, and grana padano.',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isSpicy: false,
    featured: false,
  },

  // Drinks
  {
    id: 'dr-1',
    name: 'Spanish Iced Cortado',
    category: 'Drinks',
    price: 750,
    description: 'Double-shot single-origin espresso over condensed milk and velvety textured cold milk.',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: false,
    featured: true,
  },
  {
    id: 'dr-2',
    name: 'Cardamom Rose Cold Brew',
    category: 'Drinks',
    price: 820,
    description: '18-hour cold brew infused with crushed green cardamom, Damascus rosewater, and oat cream.',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: false,
    featured: false,
  },
  {
    id: 'dr-3',
    name: 'Mint Peach Iced Fizz',
    category: 'Drinks',
    price: 680,
    description: 'Fresh muddled garden mint, white peach purée, lime zest, and sparkling soda.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: false,
    featured: false,
  },

  // Desserts
  {
    id: 'ds-1',
    name: 'Burnt Basque Cheesecake',
    category: 'Desserts',
    price: 1150,
    description: 'Caramelized crust with a molten, creamy vanilla-bean center, served with warm dark chocolate.',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: false,
    featured: true,
  },
  {
    id: 'ds-2',
    name: 'Espresso Tiramisu',
    category: 'Desserts',
    price: 1050,
    description: 'Ladyfingers soaked in house espresso layered with mascarpone zabaglione and cocoa dust.',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: false,
    featured: false,
  },
  {
    id: 'ds-3',
    name: 'Warm Belgian Chocolate Cookie',
    category: 'Desserts',
    price: 890,
    description: 'Skillet-baked dark chocolate chunk cookie topped with vanilla bean gelato and sea salt.',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: false,
    featured: false,
  },
];

export const CAFE_REVIEWS = [
  {
    id: 'r1',
    author: 'Ayesha Malik',
    role: 'Gulberg, Lahore',
    rating: 5,
    quote:
      'Hands down the best Spanish Iced Cortado on MM Alam Road. The Basque cheesecake and courtyard lighting make it my favorite evening spot.',
  },
  {
    id: 'r2',
    author: 'Hamza Tariq',
    role: 'DHA Phase 5',
    rating: 5,
    quote:
      'Their Smoked Brisket Smash Burger is unreal, and ordering takeaway via WhatsApp for pickup was super smooth.',
  },
  {
    id: 'r3',
    author: 'Zara Sheikh',
    role: 'Model Town',
    rating: 5,
    quote:
      'Came for Sunday brunch—the Lahori Shakshuka has just the right kick and the sourdough is baked fresh. Warm, attentive staff too.',
  },
];
