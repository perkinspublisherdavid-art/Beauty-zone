/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Treatment, Practitioner, Testimonial, BlogArticle, QuizQuestion } from './types';

export const TREATMENTS: Treatment[] = [
  {
    id: 'btl-exilis',
    name: 'BTL Exilis Ultra 360',
    category: 'medical',
    target: 'body',
    shortDescription: 'Synergistic radiofrequency and ultrasound therapy for deep tissue skin tightening and body contouring.',
    longDescription: 'BTL Exilis Ultra 360 is an award-winning, FDA-cleared non-invasive system that combines monopolar radiofrequency energy with high-frequency ultrasound. This dual energy targets fat deposits and heats the deep dermis to stimulate collagen production. It is highly effective for tightening loose skin, smoothing cellulite, and reducing stubborn fat on the abdomen, face, arms, and thighs.',
    duration: '45 mins',
    downtime: 'None (social ready)',
    painLevel: 'Very Mild',
    benefits: [
      'Tightens loose crepey skin on face and neck',
      'Smoothes skin texture and appearances of cellulite',
      'Requires no anesthesia or recovery period',
      'Stimulates long-term natural collagen production'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'mesotherapy',
    name: 'Intensive Mesotherapy',
    category: 'beauty',
    target: 'face',
    shortDescription: 'Direct micro-infusion of premium hyaluronic acid, vitamins, and amino acids for intensive skin vitality.',
    longDescription: 'Mesotherapy is an elegant medical treatment that delivers a meticulously customized cocktail of high-grade hyaluronic acid, co-enzymes, antioxidants, and trace elements directly into the mesoderm (the middle layer of the skin). This intensive hydration floods the skin from within, promoting rapid cell turnover, brightening hyperpigmention, and creating an incomparable, healthy-looking dewiness.',
    duration: '60 mins',
    downtime: '12-24 hours (subtle redness)',
    painLevel: 'Mild',
    benefits: [
      'Drenches fatigued, dehydrated skin with instant hydration',
      'Improves minor acne scarring and fine superficial lines',
      'Evens skin tone and restores youthful Beauty Zone radiance',
      'Stimulates fibroblasts to output new structural elastin'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'coolsculpting',
    name: 'CoolSculpting Elite',
    category: 'medical',
    target: 'body',
    shortDescription: 'Advanced cryolipolysis to precisely freeze and eliminate targeted stubborn fat deposits.',
    longDescription: 'CoolSculpting Elite is the premier non-surgical cryolipolysis system designed to freeze stubborn pockets of unwanted fat that resist diet and exercise. Utilizing controlled cooling elements, the system targets fat cells, causing them to crystalize and undergo natural apoptosis (cell death). Over the following 6 to 12 weeks, your lymphatic system naturally processes and eliminates these cells forever, reshaping your silhouette.',
    duration: '60 mins',
    downtime: 'None (some mild swelling)',
    painLevel: 'Mild',
    benefits: [
      'Reduces targeted local fat by up to 20-25% in treated areas',
      'No surgical incisions, needles, or post-care restrictions',
      'Perfect for flank, abdomen, submental (double chin), and bra-fat',
      'Permanent fat cell elimination with consistent lifestyle upkeep'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'five-elements',
    name: 'Five Elements Acupuncture',
    category: 'alternative',
    target: 'mind',
    shortDescription: 'Traditional diagnostic acupuncture addressing the emotional and physical root causes of imbalance.',
    longDescription: 'Rooted in ancient Eastern medical philosophy, Five Elements Acupuncture looks beyond surface symptoms to identify the core energetic of your nature—Wood, Fire, Earth, Metal, or Water. Led by world-class integrative medicine practitioners, this treatment balances the flow of Qi (energy) through ultra-fine needles, releasing somatic tension, relieving insomnia, lowering cortisol levels, and restoring vital balance to the nervous system.',
    duration: '75 mins',
    downtime: 'None',
    painLevel: 'None',
    benefits: [
      'Regulates nervous system responding for deep anxiety relief',
      'Alleviates chronic systemic tension and muscle tightness',
      'Improves sleep efficiency, cognitive focus, and digestive ease',
      'Offers deeply therapeutic, quiet time to heal inside and out'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'hydrafacial',
    name: 'Hydrafacial Platinum',
    category: 'beauty',
    target: 'face',
    shortDescription: 'Multi-stage medical vacuum-infusion facial targeting blackheads, pore congestion, and dryness.',
    longDescription: 'More than a facial, Hydrafacial Platinum combines a unique 6-step vortex technology to detoxify, cleanse, extract, and deeply hydrate your skin. Initiated with active lymphatic drainage, the treatment proceeds with gentle glycolic exfoliation, painless spiral-vacuum extractions, and concludes with dense peptide, antioxidant, and hyaluronic infusions under therapeutic Red and Blue LED lights for ultimate glowing health.',
    duration: '60 mins',
    downtime: 'None',
    painLevel: 'None',
    benefits: [
      'Instantly removes stubborn blackheads and refines enlarged pores',
      'Plumps skin immediately with specialized moisture serums',
      'Calms active hormonal breakouts with high-grade LED blue light',
      'Delivers an instant red-carpet glow with zero downtime'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'nose-augmentation',
    name: 'Non-Surgical Rhinoplasty',
    category: 'medical',
    target: 'face',
    shortDescription: 'High-precision liquid nose sculpting using premium hyaluronic acid dermal fillers.',
    longDescription: 'Performed by senior aesthetic clinical specialists, this treatment offers an elegant alternative to surgical rhinoplasty. Using small, precise deposits of dense hyaluronic dermal filler, we can correct bumps on the nasal bridge, raise drooping nasal tips, and restore visual symmetry to the face. The results are visible immediately, lasting between 12 and 18 months, with negligible disruption.',
    duration: '30 mins',
    downtime: 'Minimal (24 hrs mild swelling)',
    painLevel: 'Mild',
    benefits: [
      'Visual corrections of dorsal humps and drooping tips',
      'Immediate outcomes without general anesthesia or scar tissue',
      'Non-permanent, enabling adaptations as facial structures evolve',
      'Sculpted with medical precision to fit your unique visual profile'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1614850523011-8f49fc9af671?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'prp-therapy',
    name: 'Platelet-Rich Plasma (PRP)',
    category: 'medical',
    target: 'face',
    shortDescription: 'Autologous platelet injection utilizing your own biological growth factors to supercharge cell renewal.',
    longDescription: 'Often referred to as the cellular fountain of youth, PRP therapy at Beauty Zone harvests the natural healing power of your own blood platelets. A small volume of blood is drawn and spun in a sterile centrifuge to isolate highly concentrated, nourishing platelets. These are re-infused into facial skin or the scalp, trigger-releasing a cascade of growth factors that stimulate rapid tissue repair, collagen creation, and hair follicle revitalisation.',
    duration: '60 mins',
    downtime: '24-48 hours (mild micro-swelling)',
    painLevel: 'Moderate',
    benefits: [
      'Dramatically improves deep dark circles under the eyes',
      'Naturally restarts hair density growth on the crown/scalp',
      'Uses your own bio-compatible cells, eliminating allergic risks',
      'Softens deep-set nasolabial folds and textural scars'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'profhilo',
    name: 'Profhilo Hydralift',
    category: 'beauty',
    target: 'face',
    shortDescription: 'Next-generation bioremodelling skin booster offering maximum hydration and skin elasticity.',
    longDescription: 'Profhilo is a revolutionary hyaluronic acid gel designed specifically to counteract skin laxity rather than add structural volume like dermal fillers. By slow-releasing ultra-pure hyaluronic acid across 10 strategic bio-aesthetic injection points, it triggers the skin to rebuild four types of collagen and elastin organically, flooding cell junctions with nourishment, giving a stunning lifting effect and overall plumpness.',
    duration: '40 mins',
    downtime: '12 hours (small bubble marks)',
    painLevel: 'Mild',
    benefits: [
      'Provides exceptional skin remodeling and overall cellular lift',
      'Increases hydration levels by more than 300% in weeks',
      'Restores skin firmness on delicate areas like face, neck, or hands',
      'Requires only two sessions, four weeks apart, for up to 6 months of glow'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'massage-therapy',
    name: 'Lymphatic Detox & Tension Release',
    category: 'alternative',
    target: 'body',
    shortDescription: 'Detoxifying manual lymphatic drainage paired with deep muscle structural release.',
    longDescription: 'The human lymphatic system lies directly beneath the skin and has no physical pump. Our specialized holistic therapists offer a customized body massage pairing gentle, rhythmic lymphatic manual pumping with focused, warm myofascial trigger therapies. This accelerates metabolic waste drainage, reduces water weight/abdominal bloating, relieves deep chronic lumbar tension, and leaves the system feeling light and completely centered.',
    duration: '75 mins',
    downtime: 'None (highly relaxing)',
    painLevel: 'None',
    benefits: [
      'Encourages the excretion of water retention and lactic acids',
      'Reduces muscle soreness and relieves neck and shoulder knots',
      'Leaves the skin and body tissues feeling light, lean, and clean',
      'Induces profound, restorative parasympathetic relaxation'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600'
  }
];

export const PRACTITIONERS: Practitioner[] = [
  {
    id: 'dr-elena',
    name: 'Dr. Elena Rostova',
    title: 'Medical Director',
    specialty: 'Aesthetics & Anti-Ageing Medicine',
    bio: 'Dr. Elena is an internationally trained physician with over 14 years of aesthetic experience. Specializing in advanced facial bioremodelling, non-surgical rhinoplasty, and micro-injection techniques, she is renowned for her masterfully delicate touch and commitment to preserving absolute natural expressions.',
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    rating: 4.9
  },
  {
    id: 'dr-marcus',
    name: 'Dr. Marcus Vance',
    title: 'Senior Clinical Dermatologist',
    specialty: 'Laser & Facial Biologics',
    bio: 'Having pursued clinical dermatological research in London and Heidelberg, Dr. Marcus leads the clinical technology wing at Beauty Zone. His expertise lies in pairing non-ionizing light lasers with autologous platelet treatments (PRP) alongside BTL Exilis thermocuring for deep tissue remodelling and scar correction.',
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    rating: 4.8
  },
  {
    id: 'fiona-gallagher',
    name: 'Fiona G. Harrison',
    title: 'Holistic Therapist & Master Acupuncturist',
    specialty: 'Integrative Eastern Medicine & Somatics',
    bio: 'Fiona brings over a decade of dedication to acupuncture and structural myofascial alignment. Having studied under Five Elements masters in China, she is passionate about somatic release—integrating bodily physical treatments with quiet mental alignment to alleviate systemic stress and burnout.',
    avatarUrl: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=400',
    rating: 5.0
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Charlotte Sterling',
    rating: 5,
    treatment: 'BTL Exilis & Hydrafacial Platinum',
    date: 'April 2026',
    text: 'Visiting Beauty Zone in London is an absolute dream. The level of care is unmatched. I did a combined course of BTL Exilis with Hydrafacial under Dr. Elena, and the results are amazing. My colleagues literally commented on how lifted and glowing my skin looks without any makeup!'
  },
  {
    id: 't2',
    author: 'Arthur Pendelton',
    rating: 5,
    treatment: 'Five Elements Acupuncture',
    date: 'May 2026',
    text: 'I was experiencing acute anxiety, persistent insomnia, and severe shoulder tension. Fiona Harrison was incredible. She immediately identified a structural water/earth element depletion. Within 3 sessions, my sleep rebounded, my shoulder feels free, and I feel significantly more grounded than ever before.'
  },
  {
    id: 't3',
    author: 'Lady Beatrice Thorne',
    rating: 5,
    treatment: 'Profhilo Hydralift',
    date: 'March 2026',
    text: 'Profhilo at Beauty Zone has changed the way I look at anti-aging. It does not feel heavy or "fake" like traditional volumising fillers. It simply floods your skin with moisture. The whole clinic is beautifully styled—crisp, pristine, and unbelievably welcoming.'
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'b1',
    title: 'The Science of Collagen: How Monopolar Radiofrequency Rewrites Skin Density',
    category: 'Science of Beauty',
    date: 'May 12, 2026',
    readTime: '6 min read',
    summary: 'Explore how devices like BTL Exilis stimulate collagen cells at a precise 42-44°C range to safely rebuild facial structures from the inside out.',
    content: 'Our skin relies on an intricate, underlying scaffolding made of collagen and elastin fibers. As we age, fibroblast cells naturally slow production, leading to sagging contours. Clinical research shows that deep heating the dermis to a target temperature range of 42°C to 44°C triggers a biological heat-shock response. This instantly contracts loose, aging helical collagen strands while signaling local stem cells to lay down dense, replacement collagen over the following 60-90 days. Under physical ultrasound waves, energy penetrates uniformly, guaranteeing excellent results without surface burns or downtime.',
    imageUrl: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'b2',
    title: 'Reclaiming Somatic Balance: Acupuncture for Professional Burnout & Vagus Nerve Regulation',
    category: 'Alternative Therapies',
    date: 'April 28, 2026',
    readTime: '8 min read',
    summary: 'Why highly acupuncture stimulates the auricular vagus branch to quieten high cortisol levels and regulate overactive stress feedback loops.',
    content: 'In highly demanding urban professional lives, our brains are frequently locked in a chronic sympathetic ("fight-or-flight") response pattern. This elevated level of cortisol impairs cellular repair, sleep cycles, and gut health. Five Elements acupuncture utilizes microscopic sterile needles to interface directly with key bio-active clusters. Microcurrent and mechanical impulses stimulate local nerve fibers, triggering the release of natural pain-relieving endorphins and signaling the master vagus nerve to initiate parasympathetic recovery. This lowers your heart rate, normalizes digestive flow, and offers a beautiful, profound sensation of physical space and safety.',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'b3',
    title: 'Winter Rehydration Protocol: The Synergistic Power of Hydrafacial & Profhilo Bioremodelling',
    category: 'Clinical Hydration',
    date: 'March 15, 2026',
    readTime: '5 min read',
    summary: 'How vacuum extractions combined with direct deep-tissue injectable hyaluronic boosters produce glowing skin during dry, cold winter months.',
    content: 'When external temperatures drop, low air humidity combined with heated indoor draft lines rapidly dehydrates the outer epidermis, causing skin flaking and fine expression lines. Topical creams and lotions are frequently blocked by accumulated dead skin build-up. An optimal winter protocols acts in two distinct phases: First, clinical Hydrafacial Platinum vacuum-exfoliates surface cell barriers, clearing pores and feeding the skin with topical vitamins. Second, Profhilo enters deep dermal layers to distribute pure, un-crosslinked hyaluronic acid. This combination creates a powerful internal hydration matrix that retains critical moisture levels throughout dry winter weather.',
    imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    text: 'What is your primary wellness or physiological focus area?',
    type: 'single',
    options: [
      {
        value: 'skin-aging',
        label: 'Tackling skin sagging, volume loss, or facial expression lines',
        categoryWeight: { medical: 3, beauty: 1 },
        treatmentWeight: { 'btl-exilis': 2, 'profhilo': 2, 'nose-augmentation': 1 }
      },
      {
        value: 'skin-health',
        label: 'Pore congestion, dull complexion, uneven pigmentation, or acne scar reduction',
        categoryWeight: { beauty: 3, medical: 1 },
        treatmentWeight: { 'hydrafacial': 3, 'mesotherapy': 2, 'prp-therapy': 1 }
      },
      {
        value: 'body-shaping',
        label: 'Reducing localized fat deposits, targeting abdominal areas, or contouring curves',
        categoryWeight: { medical: 3 },
        treatmentWeight: { 'coolsculpting': 3, 'btl-exilis': 2 }
      },
      {
        value: 'stress-relief',
        label: 'Lowering high anxiety, relieving persistent insomnia, headaches, or muscle back pain',
        categoryWeight: { alternative: 3 },
        treatmentWeight: { 'five-elements': 3, 'massage-therapy': 2 }
      }
    ]
  },
  {
    id: 'q2',
    text: 'What are you hoping to experience regarding recovery and social downtime?',
    type: 'single',
    options: [
      {
        value: 'no-downtime',
        label: 'Zero downtime: I want to be red-carpet or meeting ready immediately',
        treatmentWeight: { 'hydrafacial': 3, 'btl-exilis': 2, 'five-elements': 2, 'massage-therapy': 2 }
      },
      {
        value: 'minimal-downtime',
        label: 'Minimal downtime: I can tolerate mild pinpoint marks or slight flush for 24-48 hours',
        treatmentWeight: { 'profhilo': 3, 'mesotherapy': 2, 'prp-therapy': 2, 'nose-augmentation': 1 }
      }
    ]
  },
  {
    id: 'q3',
    text: 'How would you describe your current lifestyle rhythm?',
    type: 'single',
    options: [
      {
        value: 'hectic',
        label: 'High stress, long screentime hours, poor sleep, frequently fatigued',
        categoryWeight: { alternative: 2, beauty: 2 },
        treatmentWeight: { 'five-elements': 3, 'massage-therapy': 2, 'hydrafacial': 1 }
      },
      {
        value: 'active',
        label: 'Balanced but physically active, focusing on longevity, preventative skin & body care',
        categoryWeight: { medical: 2, beauty: 2 },
        treatmentWeight: { 'btl-exilis': 2, 'profhilo': 2, 'coolsculpting': 1 }
      }
    ]
  }
];
