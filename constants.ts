
import { Product } from './types';

export const ALL_PRODUCTS: Product[] = [
  // --- SKIN CARE & BEAUTY ---
  {
    id: 'silk-skin-serum',
    name: 'SilkSkin Serum',
    category: 'Skin Care',
    type: 'physical',
    price: 48.00,
    oldPrice: 60.00,
    rating: 4.8,
    reviewsCount: 245,
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'In Stock',
    sku: 'SK-SRM-001',
    tags: ['Beauty', 'Serum', 'Physical'],
    description: 'Une formule révolutionnaire enrichie en vitamine C stabilisée pour une peau éclatante et un teint unifié dès les premières applications.',
    additionalInfo: { weight: '0.3 kg', dimensions: '15 x 5 x 5 cm' },
    reviews: [
      { id: 'r1', user: 'Alice D.', rating: 5, comment: 'Ma peau n\'a jamais été aussi douce !', date: '2024-03-15' }
    ]
  },
  {
    id: 'bamboo-brush-set',
    name: 'Set de Pinceaux en Bambou',
    category: 'Accessories',
    type: 'physical',
    price: 35.00,
    oldPrice: 45.00,
    rating: 4.7,
    reviewsCount: 88,
    images: [
      'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'In Stock',
    sku: 'ACC-BRUSH-05',
    tags: ['Eco-friendly', 'Makeup', 'Bambou'],
    description: 'Pinceaux haut de gamme fabriqués à partir de fibres synthétiques ultra-douces et de manches en bambou durable.',
    additionalInfo: { weight: '0.45 kg', dimensions: '22 x 10 x 3 cm' },
    reviews: [
      { id: 'r5', user: 'Kevin S.', rating: 4, comment: 'Pinceaux très doux et résistants.', date: '2024-01-12' }
    ]
  },

  // --- DIGITAL GUIDES & EDUCATION ---
  {
    id: 'ebook-glow-guide',
    name: 'Ebook: Protocole Éclat 30 Jours',
    category: 'Digital Guides',
    type: 'digital',
    price: 19.99,
    oldPrice: 29.99,
    rating: 4.9,
    reviewsCount: 120,
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'Digital Download',
    sku: 'EB-GG-2024',
    tags: ['Ebook', 'Digital', 'Learning'],
    description: 'Devenez votre propre expert en cosmétique. Ce guide de 120 pages vous livre tous les secrets pour transformer votre routine beauté à la maison.',
    additionalInfo: { format: 'PDF, EPUB', pages: '120 pages', language: 'Français' },
    reviews: [
      { id: 'r3', user: 'Sophie T.', rating: 5, comment: 'Le guide le plus complet que j\'ai lu.', date: '2024-03-20' }
    ]
  },
  {
    id: 'digital-photography-masterclass',
    name: 'Masterclass: Photographie de Portrait',
    category: 'Education',
    type: 'digital',
    price: 49.99,
    oldPrice: 149.99,
    rating: 4.9,
    reviewsCount: 856,
    images: [
      'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'Digital Download',
    sku: 'DIGI-EDU-01',
    tags: ['Course', 'Photography', 'Art'],
    description: 'Apprenez à maîtriser la lumière et les poses pour des portraits époustouflants. 10 modules vidéo haute définition inclus.',
    additionalInfo: { format: 'Video Stream', pages: '10 Modules', language: 'Français' },
    reviews: [
      { id: 'r11', user: 'Camille L.', rating: 5, comment: 'Ma progression a été fulgurante.', date: '2024-03-28' }
    ]
  },

  // --- HOME & DECOR ---
  {
    id: 'minimalist-desk-lamp',
    name: 'Lampe de Bureau Minimaliste',
    category: 'Home Decor',
    type: 'physical',
    price: 75.00,
    oldPrice: 99.00,
    rating: 4.6,
    reviewsCount: 54,
    images: [
      'https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'In Stock',
    sku: 'HOME-LAMP-01',
    tags: ['Minimalism', 'Lighting'],
    description: 'Une lampe de bureau au design épuré avec variateur d\'intensité tactile.',
    additionalInfo: { weight: '1.2 kg', dimensions: '40 x 15 cm' },
    reviews: []
  },
  {
    id: 'ceramic-coffee-set',
    name: 'Service à Café en Céramique',
    category: 'Home Decor',
    type: 'physical',
    price: 42.00,
    oldPrice: 50.00,
    rating: 4.8,
    reviewsCount: 28,
    images: [
      'https://images.unsplash.com/photo-1544787210-2213d84ad960?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'In Stock',
    sku: 'HOME-COFF-SET',
    tags: ['Home', 'Kitchen'],
    description: 'Un service de 4 tasses artisanales avec un glaçage moucheté unique.',
    additionalInfo: { weight: '1.5 kg', dimensions: '4 Tasses' },
    reviews: []
  },

  // --- ELECTRONICS & GADGETS ---
  {
    id: 'premium-wireless-headphones',
    name: 'Casque Audio Sans Fil Premium',
    category: 'Electronics',
    type: 'physical',
    price: 199.00,
    oldPrice: 249.00,
    rating: 4.9,
    reviewsCount: 1540,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'In Stock',
    sku: 'ELEC-HEAD-09',
    tags: ['Audio', 'Tech'],
    description: 'Immersion sonore totale avec réduction de bruit active.',
    additionalInfo: { weight: '0.25 kg', dimensions: '20 x 18 cm' },
    reviews: []
  },
  {
    id: 'smart-fitness-watch',
    name: 'Montre Connectée Fitness Pro',
    category: 'Electronics',
    type: 'physical',
    price: 129.00,
    oldPrice: 159.00,
    rating: 4.6,
    reviewsCount: 620,
    images: [
      'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'In Stock',
    sku: 'ELEC-WATCH-X2',
    tags: ['Tech', 'Fitness'],
    description: 'Suivez votre rythme cardiaque et votre sommeil avec précision.',
    additionalInfo: { weight: '0.15 kg', dimensions: '4 x 4 cm' },
    reviews: []
  },

  // --- PETS (NEW NICHE) ---
  {
    id: 'auto-pet-feeder',
    name: 'Distributeur Automatique WiFi',
    category: 'Pets',
    type: 'physical',
    price: 115.00,
    oldPrice: 145.00,
    rating: 4.7,
    reviewsCount: 95,
    images: [
      'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'In Stock',
    sku: 'PET-FEED-01',
    tags: ['Pets', 'Tech', 'Home'],
    description: 'Programmez les repas de votre compagnon depuis votre smartphone.',
    additionalInfo: { weight: '2.5 kg', dimensions: '35 x 20 x 20 cm' },
    reviews: [
      { id: 'r20', user: 'Marc V.', rating: 5, comment: 'Indispensable pour mes déplacements.', date: '2024-03-10' }
    ]
  },
  {
    id: 'ebook-puppy-training',
    name: 'Ebook: Éducation Positive du Chiot',
    category: 'Pets',
    type: 'digital',
    price: 24.99,
    oldPrice: 34.99,
    rating: 4.9,
    reviewsCount: 215,
    images: [
      'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'Digital Download',
    sku: 'EB-PET-TRAIN',
    tags: ['Ebook', 'Pets', 'Education'],
    description: 'Toutes les clés pour une cohabitation harmonieuse dès le premier jour.',
    additionalInfo: { format: 'PDF', pages: '110 pages', language: 'Français' },
    reviews: []
  },

  // --- GARDEN (NEW NICHE) ---
  {
    id: 'indoor-led-garden',
    name: 'Potager d\'Intérieur LED',
    category: 'Garden',
    type: 'physical',
    price: 89.00,
    oldPrice: 120.00,
    rating: 4.6,
    reviewsCount: 67,
    images: [
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'In Stock',
    sku: 'GARD-LED-HP',
    tags: ['Garden', 'Home', 'Nature'],
    description: 'Cultivez vos herbes aromatiques toute l\'année, même sans balcon.',
    additionalInfo: { weight: '1.8 kg', dimensions: '30 x 10 x 40 cm' },
    reviews: []
  },
  {
    id: 'ebook-garden-pruning',
    name: 'Guide PDF: Taille des Fruitiers',
    category: 'Garden',
    type: 'digital',
    price: 12.50,
    oldPrice: 19.00,
    rating: 4.8,
    reviewsCount: 42,
    images: [
      'https://images.unsplash.com/photo-1416870262648-255fbd25b176?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'Digital Download',
    sku: 'EB-GARD-PRUN',
    tags: ['Digital', 'Garden', 'Skill'],
    description: 'Apprenez à tailler vos arbres pour maximiser votre récolte annuelle.',
    additionalInfo: { format: 'PDF', pages: '45 pages', language: 'Français' },
    reviews: []
  },

  // --- GAMING (NEW NICHE) ---
  {
    id: 'ultra-light-gaming-mouse',
    name: 'Souris Gaming Ultra-Légère',
    category: 'Gaming',
    type: 'physical',
    price: 69.00,
    oldPrice: 89.00,
    rating: 4.8,
    reviewsCount: 342,
    images: [
      'https://images.unsplash.com/photo-1527690789675-4ea7d8da4fe3?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'In Stock',
    sku: 'GAM-MOUSE-X',
    tags: ['Gaming', 'Tech', 'Pro'],
    description: 'Capteur 25K DPI, seulement 63 grammes. La précision ultime.',
    additionalInfo: { weight: '0.063 kg', dimensions: '12 x 6 cm' },
    reviews: []
  },
  {
    id: 'rpg-game-template',
    name: 'Template de Jeu RPG (Unity)',
    category: 'Gaming',
    type: 'digital',
    price: 149.00,
    oldPrice: 299.00,
    rating: 4.9,
    reviewsCount: 156,
    images: [
      'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'Digital Download',
    sku: 'EB-GAM-TEMP',
    tags: ['Digital', 'Dev', 'Asset'],
    description: 'Un moteur complet pour créer votre propre RPG en quelques semaines.',
    additionalInfo: { format: 'Unity Package', pages: 'Documentation incluse', language: 'Anglais' },
    reviews: []
  },

  // --- AUTO (NEW NICHE) ---
  {
    id: 'dashcam-4k-night',
    name: 'Dashcam 4K Vision Nocturne',
    category: 'Automotive',
    type: 'physical',
    price: 159.00,
    oldPrice: 199.00,
    rating: 4.5,
    reviewsCount: 128,
    images: [
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'In Stock',
    sku: 'AUTO-CAM-4K',
    tags: ['Auto', 'Safety', 'Gadget'],
    description: 'Enregistrez vos trajets en Ultra HD avec détection d\'impact.',
    additionalInfo: { weight: '0.3 kg', dimensions: '8 x 5 cm' },
    reviews: []
  },
  {
    id: 'ebook-auto-maintenance',
    name: 'Ebook: Entretien Mécanique',
    category: 'Automotive',
    type: 'digital',
    price: 22.00,
    oldPrice: 35.00,
    rating: 4.7,
    reviewsCount: 89,
    images: [
      'https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'Digital Download',
    sku: 'EB-AUTO-MEC',
    tags: ['Digital', 'Auto', 'Learning'],
    description: 'Économisez des milliers d\'euros en faisant votre propre entretien.',
    additionalInfo: { format: 'PDF', pages: '180 pages', language: 'Français' },
    reviews: []
  },

  // --- WELLNESS (NEW NICHE) ---
  {
    id: 'acupressure-mat-luxury',
    name: 'Tapis d\'Acupression de Luxe',
    category: 'Wellness',
    type: 'physical',
    price: 59.00,
    oldPrice: 75.00,
    rating: 4.8,
    reviewsCount: 412,
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'In Stock',
    sku: 'WELL-MAT-ACU',
    tags: ['Health', 'Relax', 'Yoga'],
    description: 'Soulagez vos douleurs dorsales et le stress en 15 minutes par jour.',
    additionalInfo: { weight: '0.8 kg', dimensions: '70 x 40 cm' },
    reviews: []
  },
  {
    id: 'audio-healing-frequencies',
    name: 'Pack Audio: Fréquences de Guérison',
    category: 'Wellness',
    type: 'digital',
    price: 29.99,
    oldPrice: 49.99,
    rating: 4.9,
    reviewsCount: 304,
    images: [
      'https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?auto=format&fit=crop&q=80&w=800'
    ],
    stockStatus: 'Digital Download',
    sku: 'EB-WELL-AUD',
    tags: ['Digital', 'Mindfulness', 'Audio'],
    description: 'Des ondes binaurales pour améliorer votre sommeil et votre focus.',
    additionalInfo: { format: 'MP3/WAV High Res', pages: '12 Tracks', language: 'Universel' },
    reviews: []
  },

  // --- OTHERS ---
  {
    id: 'scented-candle-lavender',
    name: 'Bougie Lavande & Miel',
    category: 'Home Decor',
    type: 'physical',
    price: 22.00,
    oldPrice: 28.00,
    rating: 4.5,
    reviewsCount: 34,
    images: ['https://images.unsplash.com/photo-1603007375232-4d73b0170fe4?auto=format&fit=crop&q=80&w=800'],
    stockStatus: 'In Stock',
    sku: 'HOME-CANDLE-LV',
    tags: ['Home'],
    description: 'Atmosphère apaisante à la cire de soja.',
    reviews: []
  },
  {
    id: 'organic-cotton-hoodie',
    name: 'Sweat Coton Bio',
    category: 'Apparel',
    type: 'physical',
    price: 55.00,
    oldPrice: 65.00,
    rating: 4.7,
    reviewsCount: 74,
    images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800'],
    stockStatus: 'In Stock',
    sku: 'APP-HOOD-BIO',
    tags: ['Sustainable'],
    description: 'Ultra-confortable et éthique.',
    reviews: []
  },
  {
    id: 'leather-journal-notebook',
    name: 'Carnet de Notes en Cuir',
    category: 'Stationery',
    type: 'physical',
    price: 29.00,
    oldPrice: 35.00,
    rating: 4.7,
    reviewsCount: 42,
    images: ['https://images.unsplash.com/photo-1517842645537-4d2482392757?auto=format&fit=crop&q=80&w=800'],
    stockStatus: 'In Stock',
    sku: 'STAT-NOTE-LT',
    tags: ['Journal'],
    description: 'Cuir véritable et papier recyclé.',
    reviews: []
  },
  {
    id: 'urban-backpack-pro',
    name: 'Sac à Dos Urbain Pro',
    category: 'Fashion',
    type: 'physical',
    price: 89.00,
    oldPrice: 110.00,
    rating: 4.8,
    reviewsCount: 126,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb94c6a62?auto=format&fit=crop&q=80&w=800'],
    stockStatus: 'In Stock',
    sku: 'FASH-BAG-02',
    tags: ['Travel'],
    description: 'Imperméable et moderne.',
    reviews: []
  },
  {
    id: 'solar-power-bank',
    name: 'Batterie Solaire Portable',
    category: 'Gadgets',
    type: 'physical',
    price: 45.00,
    oldPrice: 55.00,
    rating: 4.4,
    reviewsCount: 92,
    images: ['https://images.unsplash.com/photo-1617469767053-d3b508a0d822?auto=format&fit=crop&q=80&w=800'],
    stockStatus: 'In Stock',
    sku: 'GADG-SOL-PB',
    tags: ['Outdoor'],
    description: 'Énergie solaire n\'importe où.',
    reviews: []
  },
  {
    id: 'ebook-healthy-recipes',
    name: '50 Recettes Healthy',
    category: 'Cooking',
    type: 'digital',
    price: 14.99,
    oldPrice: 24.99,
    rating: 4.8,
    reviewsCount: 312,
    images: ['https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800'],
    stockStatus: 'Digital Download',
    sku: 'EB-REC-50',
    tags: ['Ebook'],
    description: 'Cuisinez sainement en moins de 20 minutes.',
    reviews: []
  },
  {
    id: 'ebook-crypto-investing',
    name: 'Guide Crypto Investing',
    category: 'Finance',
    type: 'digital',
    price: 24.99,
    oldPrice: 39.99,
    rating: 4.6,
    reviewsCount: 450,
    images: ['https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&q=80&w=800'],
    stockStatus: 'Digital Download',
    sku: 'EB-FIN-CRY',
    tags: ['Finance'],
    description: 'Bases de la blockchain.',
    reviews: []
  }
];
