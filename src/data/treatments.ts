export interface Treatment {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  duration: string;
  price: string;
  image: string;
  category: string;
}

export const treatments: Treatment[] = [
  {
    id: 'holistic-massage',
    title: 'Holistic Massage',
    shortDesc: 'A deeply restorative full-body massage using warm botanical oils to release tension and promote circulation.',
    fullDesc: 'Our Signature Holistic Massage is a comprehensive therapeutic experience designed to harmonize the body and mind. Using a blend of traditional techniques and modern anatomical understanding, our therapists work with warm, organic botanical oils to soothe sore muscles, improve lymphatic drainage, and induce a state of profound relaxation. Each session is tailored to your specific areas of tension and personal scent preferences.',
    benefits: [
      'Reduces muscle tension and soreness',
      'Improves circulation and oxygen flow',
      'Enhances lymphatic drainage and detoxification',
      'Lowers cortisol levels and reduces stress',
      'Promotes better sleep quality'
    ],
    duration: '60 / 90 Minutes',
    price: '$120 / $165',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=1974&auto=format&fit=crop',
    category: 'Massage'
  },
  {
    id: 'radiance-facial',
    title: 'Radiance Facial',
    shortDesc: 'A bespoke facial treatment utilizing potent antioxidants and gentle exfoliation to reveal your natural glow.',
    fullDesc: 'Reclaim your luminosity with our signature Radiance Facial. This treatment begins with a double cleanse and professional skin analysis, followed by a customized exfoliation to remove dulling surface cells. We then infuse the skin with pharmaceutical-grade antioxidants and vitamins using advanced massage techniques. The experience is completed with a relaxing scalp and shoulder massage while a brightening mask specialized for your skin type works its magic.',
    benefits: [
      'Instantly brightens and clarifies skin tone',
      'Reduces the appearance of fine lines and wrinkles',
      'Deeply hydrates and nourishes the skin barrier',
      'Stimulates collagen production',
      'Includes a relaxing neck and shoulder massage'
    ],
    duration: '60 Minutes',
    price: '$145',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop',
    category: 'Skincare'
  },
  {
    id: 'mineral-body-wrap',
    title: 'Mineral Body Wrap',
    shortDesc: 'A detoxifying cocoon of mineral-rich clay and essential oils to purify and nourish the skin.',
    fullDesc: 'Experience the ultimate detoxification with our Mineral Body Wrap. Your journey begins with a gentle full-body exfoliation to prepare the skin. We then apply a nutrient-rich warm clay mask infused with magnesium, zinc, and essential minerals. You are enveloped in a warm cocoon to encourage the absorption of minerals and the release of toxins. While the minerals work, enjoy a soothing facial pressure point massage and foot reflexology.',
    benefits: [
      'Draws out impurities and toxins from the skin',
      'Restores essential minerals to the body',
      'Leaves skin feeling incredibly soft and smooth',
      'Removes dead skin cells and improves texture',
      'Provides a deep sense of calm and well-being'
    ],
    duration: '75 Minutes',
    price: '$180',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop',
    category: 'Body'
  }
];
