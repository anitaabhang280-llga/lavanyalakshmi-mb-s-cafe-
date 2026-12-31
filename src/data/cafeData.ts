export interface NavLinkItem {
  id: string;
  label: string;
  mobileLabel: string;
  href: string;
}

export interface MenuItem {
  id: string;
  marathiName: string;
  subtitle?: string;
  subtitleTone?: 'muted' | 'spicy';
  description: string;
  price: string;
  priceTone?: 'walnut' | 'orange';
}

export interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

export interface FavouriteItem {
  id: string;
  title: string;
  price: string;
  description: string;
  image: string;
  alt: string;
}

export interface AmbiencePhoto {
  id: string;
  image: string;
  alt: string;
  offsetClass?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  category: string;
  text: string;
}

export const CAFE_IMAGES = {
  paneerPizza: '/src/assets/images/food_paneer_pizza_1798718220195.jpg',
  coldCoffee: '/src/assets/images/food_cold_coffee_1798718219308.jpg',
  olivePizza: '/src/assets/images/food_veggie_pizza_1798718220001.jpg',
  ambienceArches: '/src/assets/images/ambience_arches_seating_1798718219913.jpg',
} as const;

export const CAFE_CONTACT = {
  phoneDisplay: '+91 99600 28152',
  phoneHref: 'tel:+919960028152',
  whatsappNumber: '919960028152',
  whatsappUrl: 'https://wa.me/919960028152',
  instagram: '@mbs.cafe.chakan',
  addressLine1: 'Aditya Vardhan, Manik Chowk',
  addressLine2: 'Chakan, Pune, Maharashtra',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'about', label: 'About', mobileLabel: "About MB's Cafe", href: '#about' },
  { id: 'menu', label: 'Menu', mobileLabel: 'Food & Drink Menu', href: '#menu' },
  { id: 'ambience', label: 'Ambience', mobileLabel: 'Café Ambience', href: '#ambience' },
  { id: 'celebrations', label: 'Celebrations', mobileLabel: 'Celebrations', href: '#celebrations' },
  { id: 'reviews', label: 'Reviews', mobileLabel: 'Customer Reviews', href: '#reviews' },
  { id: 'contact', label: 'Visit Us', mobileLabel: 'Contact & Location', href: '#contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: '8-Inch Pizzas',
    description: 'Loaded mozzarella & half-half combos',
  },
  {
    title: 'Thick Cold Coffee',
    description: 'Our signature Chakan favourite',
  },
  {
    title: 'Celebrations',
    description: 'Birthday arches & group dining',
    spanClass: 'col-span-2 sm:col-span-1',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'pizzas',
    label: 'Pizzas (8")',
    items: [
      {
        id: 'veggie-cheesy',
        marathiName: 'व्हेजी चीज़ी पिझ्झा',
        subtitle: '(Veggie Cheesy)',
        description: 'Full of mozzarella, liquid cheese & all veggies',
        price: '₹250',
      },
      {
        id: 'paneer-peri-peri',
        marathiName: 'पनीर पेरी पेरी पिझ्झा',
        subtitle: '(Spicy)',
        subtitleTone: 'spicy',
        description: 'Peri peri sauce, mozzarella, paneer, onion, capsicum, jalapeno',
        price: '₹230',
      },
      {
        id: 'paneer-tandoori',
        marathiName: 'पनीर तंदूरी पिझ्झा',
        subtitle: '(Smoky)',
        description: 'Tandoori sauce, mozzarella, paneer, onion, capsicum, olive',
        price: '₹230',
      },
      {
        id: 'paneer-makhani',
        marathiName: 'पनीर मखनी पिझ्झा',
        subtitle: '(Paneer Makhani)',
        description: 'Makhani sauce, mozzarella, paneer, onion, capsicum',
        price: '₹230',
      },
      {
        id: 'veggie-paradise',
        marathiName: 'व्हेजी पॅराडाइज पिझ्झा',
        subtitle: '(Veggie Paradise)',
        description: 'Plain sauce, mozzarella, tomato, onion, capsicum, corn, olive',
        price: '₹230',
      },
      {
        id: 'mexican-spicy',
        marathiName: 'मेक्सिकन स्पाइसी पिझ्झा',
        subtitle: '(Mexican Spicy)',
        description: 'Classic & peri peri sauce, mozzarella, jalapeno, onion, capsicum',
        price: '₹200',
      },
      {
        id: 'american-corn',
        marathiName: 'अमेरिकन कॉर्न पिझ्झा',
        subtitle: '(American Corn)',
        description: 'Plain sauce, mozzarella, American corn, olive',
        price: '₹190',
      },
      {
        id: 'farmhouse',
        marathiName: 'फार्महाउस पिझ्झा',
        subtitle: '(Farmhouse)',
        description: 'Plain sauce, mozzarella, tomato, onion, capsicum',
        price: '₹170',
      },
      {
        id: 'fresh-veggies',
        marathiName: 'फ्रेश वेजीज पिझ्झा',
        subtitle: '(Fresh Veggies)',
        description: 'Plain sauce, mozzarella, onion, capsicum',
        price: '₹150',
      },
      {
        id: 'plain-margherita',
        marathiName: 'प्लेन मार्गरीटा पिझ्झा',
        subtitle: '(Plain Margherita)',
        description: 'Plain sauce with mozzarella • Extra cheese +₹40',
        price: '₹130',
      },
    ],
  },
  {
    id: 'half',
    label: 'Half-Half & Pav Bhaji',
    items: [
      {
        id: 'half-paneer-paradise',
        marathiName: 'हाफ पनीर + हाफ पॅराडाइज पिझ्झा',
        description: 'Combo of paneer pizza and veggies paradise pizza (8 inch)',
        price: '₹220',
      },
      {
        id: 'half-paneer-corn',
        marathiName: 'हाफ पनीर + हाफ कॉर्न पिझ्झा',
        description: 'Combo of paneer pizza and American corn pizza (8 inch)',
        price: '₹210',
      },
      {
        id: 'half-paneer-margherita',
        marathiName: 'हाफ पनीर + हाफ मार्गरीटा पिझ्झा',
        description: 'Combo of paneer pizza and margherita pizza (8 inch)',
        price: '₹190',
      },
      {
        id: 'half-paradise-margherita',
        marathiName: 'हाफ पॅराडाइज + हाफ मार्गरीटा पिझ्झा',
        description: 'Combo of veggies paradise & margherita pizza (8 inch)',
        price: '₹180',
      },
      {
        id: 'half-corn-margherita',
        marathiName: 'हाफ कॉर्न + हाफ मार्गरीटा पिझ्झा',
        description: 'Combo of American corn & margherita pizza (8 inch)',
        price: '₹170',
      },
      {
        id: 'butter-pav-bhaji',
        marathiName: 'बटर पावभाजी',
        subtitle: '(Special Butter Pav Bhaji)',
        description: 'Rich butter-tossed bhaji served with toasted pav',
        price: '₹100',
      },
      {
        id: 'paneer-bhurji-pav-bhaji',
        marathiName: 'पनीर भुर्जी पावभाजी',
        subtitle: '(Paneer Bhurji Pav Bhaji)',
        description: 'Spiced paneer bhurji paired with special pav bhaji',
        price: '₹120',
      },
    ],
  },
  {
    id: 'burgers',
    label: 'Burgers & Sandwiches',
    items: [
      {
        id: 'double-patty-cheese',
        marathiName: 'डबल प्याटी चीज़ बर्गर',
        subtitle: '(Double Patty Cheese)',
        description: 'Double tikki and cheese salad',
        price: '₹140',
      },
      {
        id: 'paneer-classic',
        marathiName: 'पनीर क्लासिक बर्गर',
        subtitle: '(Paneer Classic)',
        description: 'Classic paneer with sauce and salad',
        price: '₹110',
      },
      {
        id: 'mac-spicy',
        marathiName: 'मॅक स्पाइसी बर्गर',
        subtitle: '(Mac Spicy)',
        description: 'Spicy patty and salad with spicy sauces',
        price: '₹110',
      },
      {
        id: 'corn-mix-veg-burger',
        marathiName: 'कॉर्न बर्गर / मिक्स वेज बर्गर',
        description: 'Corn with salad & sauces (₹100) • Regular Mix Veg (₹90)',
        price: '₹90–₹100',
      },
      {
        id: 'mix-veg-sandwich',
        marathiName: 'मिक्स वेज सॅण्डवीच',
        subtitle: '(3-Bread Grill)',
        description: 'Mix veg patty, veggies, chutney & mayo',
        price: '₹140',
      },
      {
        id: 'paneer-tandoori-sandwich',
        marathiName: 'पनीर तंदूरी ग्रील सॅण्डवीच',
        description: 'Tandoori sauce, paneer & veggies',
        price: '₹100',
      },
      {
        id: 'club-sandwich',
        marathiName: 'क्लब / स्पाइसी क्लब ग्रील सॅण्डवीच',
        description: 'Classic Club (₹90) • Spicy Club with spicy chutney & mayo (₹100)',
        price: '₹90–₹100',
      },
      {
        id: 'chocolate-sandwich',
        marathiName: 'चॉकलेट ग्रील सॅण्डवीच',
        description: 'Both layers full of rich chocolate • Corn Sandwich ₹90',
        price: '₹110',
      },
    ],
  },
  {
    id: 'fries',
    label: 'Fries & Momos',
    items: [
      {
        id: 'fries-bowl',
        marathiName: 'फ्राइज बाऊल',
        subtitle: '(Loaded Fries Bowl)',
        description: 'Crispy golden fries bowl • Add cheese +₹35',
        price: '₹140',
      },
      {
        id: 'periperi-chaat-fries',
        marathiName: 'पेरीपेरी / चाट फ्रेंच फ्राइज',
        description: 'Peri Peri or tangy Chaat masala • Salted Fries ₹90',
        price: '₹100',
      },
      {
        id: 'paneer-kurkure-momo',
        marathiName: 'पनीर कुरकुरे मोमो',
        subtitle: '(Crispy Fry)',
        description: 'Crunchy spiced paneer momos with red & mayo dips',
        price: '₹130',
      },
      {
        id: 'veg-kurkure-momo',
        marathiName: 'व्हेज कुरकुरे मोमो',
        subtitle: '(Crispy Fry)',
        description: 'Golden crispy veg momos • Regular Paneer ₹120 / Veg ₹100',
        price: '₹110',
      },
    ],
  },
  {
    id: 'drinks',
    label: 'Coffee & Mocktails',
    items: [
      {
        id: 'thick-cold-coffee',
        marathiName: 'थिक कोल्ड कॉफी',
        subtitle: '(Speciality)',
        subtitleTone: 'spicy',
        description: 'Our signature thick cold coffee • Crush / Ice Cream ₹80',
        price: '₹60',
      },
      {
        id: 'kitkat-cold-coffee',
        marathiName: 'कीटकॅट कोल्ड कॉफी',
        subtitle: '(KitKat Cold Coffee)',
        description: 'Blended with KitKat crunch and chocolate drizzle',
        price: '₹100',
      },
      {
        id: 'hot-coffee',
        marathiName: 'क्लासिक / स्ट्राँग हॉट कॉफी',
        description: 'Classic or Strong Hot Coffee (₹30) • Black ₹20 • Green Tea ₹35',
        price: '₹20–₹35',
      },
      {
        id: 'mocktails',
        marathiName: 'मॉकटेल',
        subtitle: '(Refreshing Mocktails)',
        description: 'Blue Curacao, Mojito, Green Apple, Watermelon Coolers, Spicy Peru',
        price: '₹90',
      },
    ],
  },
  {
    id: 'combos',
    label: 'Shakes, Mastani & Combos',
    items: [
      {
        id: 'milkshakes',
        marathiName: 'मिल्कशेक',
        subtitle: '(Thick Milkshakes)',
        description: 'Mango, Butterscotch, Chocolate, Vanilla, Strawberry (₹90) • Oreo ₹100',
        price: '₹90–₹100',
      },
      {
        id: 'mastani',
        marathiName: 'मस्तानी',
        subtitle: '(Pune Special Mastani)',
        description: 'Mango, Butterscotch, Chocolate, Vanilla, Strawberry, Pista',
        price: '₹120',
      },
      {
        id: 'combo-1',
        marathiName: 'कॉम्बो १: चीझ पिझ्झा + स्पायसी फ्राइज + २ कोल्ड कॉफी',
        description: 'Special Combo Offer (was ₹470)',
        price: '₹419',
        priceTone: 'orange',
      },
      {
        id: 'combo-2',
        marathiName: 'कॉम्बो २: फार्महाउस पिझ्झा + क्रिस्पी बर्गर + चाट फ्राइज',
        description: 'Special Combo Offer (was ₹360) • Combo 3 ₹349 • Combo 4 ₹369',
        price: '₹309',
        priceTone: 'orange',
      },
    ],
  },
];

export const POPULAR_FAVOURITES: FavouriteItem[] = [
  {
    id: 'fav-paneer-pizza',
    title: 'Paneer Peri Peri Pizza',
    price: '₹230',
    description:
      'Served hot on walnut paddles with spiced paneer cubes, jalapenos, and bubbling mozzarella.',
    image: CAFE_IMAGES.paneerPizza,
    alt: 'Freshly baked Paneer and Jalapeno Pizzas on wooden paddles',
  },
  {
    id: 'fav-cold-coffee',
    title: 'Signature Cold Coffee',
    price: '₹60–₹100',
    description:
      'Velvety thick cold coffee topped with chocolate drizzle—available in Thick, Crush, Ice Cream & KitKat.',
    image: CAFE_IMAGES.coldCoffee,
    alt: "Two tall glasses of whipped cream Cold Coffee on MB's Cafe menu",
  },
  {
    id: 'fav-olive-pizza',
    title: 'Veggie Cheesy & Paradise',
    price: '₹230–₹250',
    description:
      'Generous mozzarella & liquid cheese with black olives, golden sweet corn, and crisp capsicum.',
    image: CAFE_IMAGES.olivePizza,
    alt: 'Veggie Paradise Pizza with olives, sweet corn, and melted cheese',
  },
];

export const AMBIENCE_FEATURES = [
  { label: 'Backlit Wall Arches', accent: false },
  { label: 'Turquoise Banquettes', accent: true },
  { label: 'Pendant Lighting', accent: false },
];

export const AMBIENCE_PHOTOS: AmbiencePhoto[] = [
  {
    id: 'ambience-arches',
    image: CAFE_IMAGES.ambienceArches,
    alt: "MB's Cafe interior with warm backlit arch, teal banquettes, and patterned tables",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-dhanshree',
    author: 'Dhanshree B.',
    category: 'Ambience • Google Maps',
    text: "Shared photos of the warm arched interior, turquoise seating, and cosy window-side tables at MB's Cafe Chakan.",
  },
  {
    id: 'rev-shravani',
    author: 'Shravani Salunke',
    category: 'Cold Coffee • Google Maps',
    text: 'Featured our whipped-cream and chocolate-drizzled Cold Coffee glasses served right at the table.',
  },
  {
    id: 'rev-ankita',
    author: 'Ankita Lokhande',
    category: 'Group Dining • Google Maps',
    text: 'Group feast moment with crispy momos, peri peri fries, grilled club sandwiches, and freshly baked pizza.',
  },
];

export const TIME_SLOTS = [
  '12:00 PM',
  '02:00 PM',
  '04:30 PM',
  '06:30 PM',
  '08:00 PM',
  '09:30 PM',
];
