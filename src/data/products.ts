export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  description: string;
  features: string[];
  usage: string;
  ingredients: string;
}

export const products: Product[] = [
  {
    id: 'nourishing-body-oil',
    name: 'Nourishing Body Oil',
    category: 'Body Care',
    price: '$48',
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=1953&auto=format&fit=crop',
    description: 'A luxurious, fast-absorbing body oil that provides deep hydration and a silken finish to the skin. Infused with a blend of precious botanical oils, it restores the skin\'s natural moisture barrier while leaving a subtle, calming fragrance.',
    features: [
      'Deeply hydrates without a greasy residue',
      'Rich in Essential Fatty Acids and Vitamin E',
      'Restores skin elasticity and firmness',
      'Subtle botanical scent from pure essential oils',
      'Vegan and cruelty-free'
    ],
    usage: 'Massage into slightly damp skin after bathing or showering for optimal absorption. Focus on dry areas like elbows, knees, and heels.',
    ingredients: 'Vitis Vinifera (Grape) Seed Oil, Corylus Avellana (Hazelnut) Seed Oil, Citrus Aurantium Dulcis (Orange) Peel Oil, Lavandula Angustifolia (Lavender) Oil, Tocopherol (Vitamin E).'
  },
  {
    id: 'rosewater-mist',
    name: 'Rosewater Mist',
    category: 'Face Care',
    price: '$32',
    image: 'https://images.unsplash.com/photo-1615397323754-6c1981273516?q=80&w=1974&auto=format&fit=crop',
    description: 'A refreshing and hydrating facial mist crafted from pure Damask Rose petals. This antioxidant-rich toner balances pH levels, tightens pores, and provides an instant burst of hydration throughout the day.',
    features: [
      'Balances skin pH after cleansing',
      'Calms redness and irritation',
      'Soothes and refreshes tired skin',
      'Antioxidant-rich formula',
      'Suitable for all skin types'
    ],
    usage: 'Mist over face and neck after cleansing or anytime throughout the day for a refreshing boost. Can be used over makeup to set or refresh.',
    ingredients: 'Rosa Damascena Flower Water, Pentylene Glycol, Citric Acid, Sodium Benzoate, Potassium Sorbate.'
  },
  {
    id: 'purifying-clay-mask',
    name: 'Purifying Clay Mask',
    category: 'Face Care',
    price: '$55',
    image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=1964&auto=format&fit=crop',
    description: 'A deep-cleansing treatment that draws out impurities and excess oil while nourishing the skin with mineral-rich clays and soothing botanicals. Leaves the complexion refined, clear, and balanced.',
    features: [
      'Draws out toxins and impurities',
      'Absorbs excess sebum and oil',
      'Refines pore appearance',
      'Does not over-dry the skin',
      'Rich in minerals'
    ],
    usage: 'Apply an even layer to clean, dry skin. Leave on for 10-15 minutes until dry. Rinse thoroughly with warm water. Use 1-2 times weekly.',
    ingredients: 'Kaolin (White Clay), Illite (Green Clay), Aloe Barbadensis Leaf Juice, Hamamelis Virginiana (Witch Hazel) Water, Camellia Sinensis (Green Tea) Leaf Extract.'
  },
  {
    id: 'calming-bath-salts',
    name: 'Calming Bath Salts',
    category: 'Bath',
    price: '$28',
    image: 'https://images.unsplash.com/photo-1614859324967-bdfce2611e40?q=80&w=1974&auto=format&fit=crop',
    description: 'A tranquil blend of mineral-rich Dead Sea salts and calming essential oils. Designed to melt away the stresses of the day, soothe tired muscles, and prepare the body for a restful night\'s sleep.',
    features: [
      'Relaxes tired muscles and joints',
      'Promotes a sense of deep calm',
      'Rich in Magnesium and Bromide',
      'Softens and smooths the skin',
      'Natural aromatherapy benefits'
    ],
    usage: 'Dissolve a handful of salts into a warm bath. Soak for at least 20 minutes to allow the minerals to be absorbed and the oils to work their magic.',
    ingredients: 'Maris Sal (Dead Sea Salt), Magnesium Sulfate (Epsom Salt), Lavandula Angustifolia (Lavender) Flower, Anthemis Nobilis (Chamomile) Oil, Salvia Sclarea (Clary Sage) Oil.'
  },
  {
    id: 'hydrating-serum',
    name: 'Hydrating Serum',
    category: 'Face Care',
    price: '$85',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1974&auto=format&fit=crop',
    description: 'A concentrated moisture boost featuring multiple weights of Hyaluronic Acid. This serum penetrates deeply to plump the skin, reduce the appearance of fine lines, and provide long-lasting hydration.',
    features: [
      'Multi-weight Hyaluronic Acid',
      'Plumps and firms skin texture',
      'Intense, long-lasting hydration',
      'Oil-free and non-comedogenic',
      'Enhances moisture retention'
    ],
    usage: 'Apply 2-3 drops to clean, damp skin morning and night. Follow with your preferred moisturizer to lock in hydration.',
    ingredients: 'Water (Aqua), Sodium Hyaluronate, Panthenol (Vitamin B5), Phenoxyethanol, Ethylhexylglycerin.'
  },
  {
    id: 'exfoliating-scrub',
    name: 'Exfoliating Scrub',
    category: 'Body Care',
    price: '$42',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1974&auto=format&fit=crop',
    description: 'A revitalizing body scrub that uses fine sugar crystals and crushed walnut shells to gently polish away dry, dull skin. Nourishing oils leave the body feeling incredibly soft and glowing.',
    features: [
      'Gentle yet effective exfoliation',
      'Removes dead skin cells',
      'Stimulates surface circulation',
      'Leaves skin soft and radiant',
      'Natural biodegradable particles'
    ],
    usage: 'Massage onto wet skin in circular motions, focusing on rough areas. Rinse with warm water. Use 2-3 times per week.',
    ingredients: 'Sucrose (Sugar), Juglans Regia (Walnut) Shell Powder, Prunus Amygdalus Dulcis (Sweet Almond) Oil, Butyrospermum Parkii (Shea Butter), Mentha Piperita (Peppermint) Oil.'
  },
  {
    id: 'lavender-essential-oil',
    name: 'Lavender Essential Oil',
    category: 'Aromatherapy',
    price: '$24',
    image: 'https://images.unsplash.com/photo-1608528577891-eb055944f2e7?q=80&w=1974&auto=format&fit=crop',
    description: 'Pure, therapeutic-grade Lavender essential oil sourced from the high altitudes of Provence. Known for its versatile healing properties and its ability to promote relaxation and mental clarity.',
    features: [
      '100% Pure Essential Oil',
      'Promotes relaxation and sleep',
      'Calms state of mind',
      'Therapeutic-grade quality',
      'Versatile home and body use'
    ],
    usage: 'Add a few drops to a diffuser, bath water, or mix with a carrier oil for a calming massage. Can also be applied to pillowcases before sleep.',
    ingredients: '100% Lavandula Angustifolia (Lavender) Flower Oil.'
  },
  {
    id: 'silk-sleep-mask',
    name: 'Silk Sleep Mask',
    category: 'Accessories',
    price: '$35',
    image: 'https://images.unsplash.com/photo-1584942368913-b98b22a56246?q=80&w=1974&auto=format&fit=crop',
    description: 'Crafted from the highest quality 22-pomme mulberry silk, this sleep mask blocks out light while protecting the delicate skin around your eyes and preventing hair breakage.',
    features: [
      '100% Mulberry Silk (22-momme)',
      'Total light blockage',
      'Protects delicate eye area',
      'Breathable and hypoallergenic',
      'Adjustable elastic strap'
    ],
    usage: 'Wear during sleep or travel to block out light and promote deeper rest. Hand wash in cold water with delicate detergent and air dry.',
    ingredients: 'Inner and Outer: 100% Grade 6A Mulberry Silk. Padding: 100% Silk Floss.'
  }
];
