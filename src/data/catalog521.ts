import type { DepartmentSlug, ProductReview, SeedProduct, SizePreset } from './slots';

const CATALOG_REVIEWS: ProductReview[] = [
  {
    author: 'Claire D.',
    date: 'November 2026',
    rating: 5,
    title: 'Impeccable drape and understated monogram',
    body: 'The champagne-gold MS detail feels refined rather than loud, and the weight of the fabric rivals heritage Parisian houses.',
  },
  {
    author: 'Marcus H.',
    date: 'October 2026',
    rating: 5,
    title: 'Arrived in the navy signature box',
    body: 'True to size with exquisite finishing along the seams and brushed brass hardware. Worth every dollar.',
  },
];

type CompactTuple = readonly [
  id: string,
  slotNumber: number,
  title: string,
  collection: string,
  price: number,
  originalPrice: number,
  department: DepartmentSlug,
  subcategory: string,
  sizePreset: SizePreset,
  colorVariants: readonly (readonly [swatchKey: string, image: string])[],
  materialCert: string,
  styleTag: string,
  badge: '' | 'NEW ARRIVAL' | 'TRENDING' | 'SEASONAL EDIT',
];

const RAW_521_TUPLES: readonly CompactTuple[] = [
  [
    "women-slot-01",
    1,
    "Cable-Knit Wool-Cashmere V-Neck Sweater",
    "Solène Atelier",
    228,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "ivory",
        "/images/studio/01_women_sweater.jpg"
      ],
      [
        "navy",
        "/images/studio/01_women_sweater__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/01_women_sweater__camel.jpg"
      ],
      [
        "burgundy",
        "/images/studio/01_women_sweater__burgundy.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "women-slot-02",
    2,
    "Heritage Double-Breasted Gabardine Trench Coat",
    "Solène Atelier",
    895,
    0,
    "women",
    "jackets",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "camel",
        "/images/studio/02_outerwear_trench.jpg"
      ],
      [
        "navy",
        "/images/studio/02_outerwear_trench__navy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/02_outerwear_trench__obsidian.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-03",
    3,
    "Belted Pleated Silk-Wool Midi Dress",
    "Solène Collection",
    598,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "navy",
        "/images/studio/12_women_dress.jpg"
      ],
      [
        "burgundy",
        "/images/studio/12_women_dress__burgundy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/12_women_dress__obsidian.jpg"
      ],
      [
        "olive",
        "/images/studio/12_women_dress__olive.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    "TRENDING"
  ],
  [
    "women-slot-04",
    4,
    "Midnight Cable-Knit Cashmere V-Neck Sweater",
    "Solène Atelier",
    248,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "navy",
        "/images/studio/01_women_sweater__navy.jpg"
      ],
      [
        "ivory",
        "/images/studio/01_women_sweater.jpg"
      ],
      [
        "camel",
        "/images/studio/01_women_sweater__camel.jpg"
      ],
      [
        "burgundy",
        "/images/studio/01_women_sweater__burgundy.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-05",
    5,
    "Oatmeal Herringbone Wool Tailored Blazer",
    "Solène Atelier",
    695,
    0,
    "women",
    "blazers",
    "apparel",
    [
      [
        "taupe",
        "/images/studio/13_women_blazer.jpg"
      ],
      [
        "navy",
        "/images/studio/13_women_blazer__navy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/13_women_blazer__obsidian.jpg"
      ],
      [
        "camel",
        "/images/studio/13_women_blazer__camel.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "women-slot-06",
    6,
    "Solène Turn-Lock Grained Calfskin Handbag",
    "Solène Collection",
    1150,
    0,
    "women",
    "bags",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "obsidian",
        "/images/studio/05_leather_handbag__obsidian.jpg"
      ],
      [
        "navy",
        "/images/studio/05_leather_handbag__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/05_leather_handbag__burgundy.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "women-slot-07",
    7,
    "Warm Camel Heritage Cable-Knit Sweater",
    "Maison Solène Polo",
    238,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "camel",
        "/images/studio/01_women_sweater__camel.jpg"
      ],
      [
        "ivory",
        "/images/studio/01_women_sweater.jpg"
      ],
      [
        "navy",
        "/images/studio/01_women_sweater__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/01_women_sweater__burgundy.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-08",
    8,
    "Bordeaux Four-Ply Cashmere Cable Sweater",
    "Solène Collection",
    265,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "burgundy",
        "/images/studio/01_women_sweater__burgundy.jpg"
      ],
      [
        "ivory",
        "/images/studio/01_women_sweater.jpg"
      ],
      [
        "navy",
        "/images/studio/01_women_sweater__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/01_women_sweater__camel.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Evening",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-09",
    9,
    "Atelier Taupe Braided Cashmere Knit Sweater",
    "Solène Atelier",
    245,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "taupe",
        "/images/studio/01_women_sweater__taupe.jpg"
      ],
      [
        "ivory",
        "/images/studio/01_women_sweater.jpg"
      ],
      [
        "navy",
        "/images/studio/01_women_sweater__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/01_women_sweater__camel.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-10",
    10,
    "Stone Olive Scottish Cashmere Cable Sweater",
    "Maison Solène Polo",
    235,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "olive",
        "/images/studio/01_women_sweater__olive.jpg"
      ],
      [
        "ivory",
        "/images/studio/01_women_sweater.jpg"
      ],
      [
        "navy",
        "/images/studio/01_women_sweater__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/01_women_sweater__camel.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Weekend Resort",
    ""
  ],
  [
    "women-slot-11",
    11,
    "Atelier Camel Belted Gabardine Trench Coat",
    "Solène Collection",
    945,
    0,
    "women",
    "jackets",
    "apparel",
    [
      [
        "camel",
        "/images/studio/02_outerwear_trench.jpg"
      ],
      [
        "khaki",
        "/images/studio/02_outerwear_trench__khaki.jpg"
      ],
      [
        "navy",
        "/images/studio/02_outerwear_trench__navy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/02_outerwear_trench__obsidian.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-12",
    12,
    "Water-Repellent Heritage Khaki Trench Coat",
    "Solène Atelier",
    895,
    0,
    "women",
    "jackets",
    "apparel",
    [
      [
        "khaki",
        "/images/studio/02_outerwear_trench__khaki.jpg"
      ],
      [
        "camel",
        "/images/studio/02_outerwear_trench.jpg"
      ],
      [
        "navy",
        "/images/studio/02_outerwear_trench__navy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/02_outerwear_trench__obsidian.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-13",
    13,
    "Midnight Navy Double-Breasted Trench Coat",
    "Solène Collection",
    965,
    0,
    "women",
    "jackets",
    "apparel",
    [
      [
        "navy",
        "/images/studio/02_outerwear_trench__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/02_outerwear_trench.jpg"
      ],
      [
        "khaki",
        "/images/studio/02_outerwear_trench__khaki.jpg"
      ],
      [
        "obsidian",
        "/images/studio/02_outerwear_trench__obsidian.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "women-slot-14",
    14,
    "Obsidian Storm-Flap Gabardine Trench Coat",
    "Solène Atelier",
    925,
    0,
    "women",
    "jackets",
    "apparel",
    [
      [
        "obsidian",
        "/images/studio/02_outerwear_trench__obsidian.jpg"
      ],
      [
        "camel",
        "/images/studio/02_outerwear_trench.jpg"
      ],
      [
        "khaki",
        "/images/studio/02_outerwear_trench__khaki.jpg"
      ],
      [
        "navy",
        "/images/studio/02_outerwear_trench__navy.jpg"
      ]
    ],
    "Organic Cotton",
    "Evening",
    ""
  ],
  [
    "women-slot-15",
    15,
    "Skinny Fit Stretch Cotton Mesh Polo",
    "Maison Solène Polo",
    125,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/studio/10_women_polo.jpg"
      ],
      [
        "navy",
        "/images/studio/10_women_polo__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/10_women_polo__burgundy.jpg"
      ],
      [
        "olive",
        "/images/studio/10_women_polo__olive.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "TRENDING"
  ],
  [
    "women-slot-16",
    16,
    "Midnight Navy Signature MS Mesh Polo",
    "Maison Solène Polo",
    128,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "navy",
        "/images/studio/10_women_polo__navy.jpg"
      ],
      [
        "ivory",
        "/images/studio/10_women_polo.jpg"
      ],
      [
        "burgundy",
        "/images/studio/10_women_polo__burgundy.jpg"
      ],
      [
        "olive",
        "/images/studio/10_women_polo__olive.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-17",
    17,
    "Bordeaux Mercerized Piqué Crest Polo",
    "Maison Solène Polo",
    135,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "burgundy",
        "/images/studio/10_women_polo__burgundy.jpg"
      ],
      [
        "ivory",
        "/images/studio/10_women_polo.jpg"
      ],
      [
        "navy",
        "/images/studio/10_women_polo__navy.jpg"
      ],
      [
        "olive",
        "/images/studio/10_women_polo__olive.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-18",
    18,
    "Stone Olive Tailored Stretch Piqué Polo",
    "Maison Solène Polo",
    128,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "olive",
        "/images/studio/10_women_polo__olive.jpg"
      ],
      [
        "ivory",
        "/images/studio/10_women_polo.jpg"
      ],
      [
        "navy",
        "/images/studio/10_women_polo__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/10_women_polo__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "women-slot-19",
    19,
    "Obsidian Slim Fit Cotton Mesh Polo",
    "Maison Solène Polo",
    125,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/studio/10_women_polo__obsidian.jpg"
      ],
      [
        "ivory",
        "/images/studio/10_women_polo.jpg"
      ],
      [
        "navy",
        "/images/studio/10_women_polo__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/10_women_polo__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-20",
    20,
    "Relaxed Fit Striped Cotton Oxford Shirt",
    "Maison Solène Polo",
    168,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "ivory",
        "/images/studio/11_women_shirt.jpg"
      ],
      [
        "navy",
        "/images/studio/11_women_shirt__navy.jpg"
      ],
      [
        "taupe",
        "/images/studio/11_women_shirt__taupe.jpg"
      ],
      [
        "khaki",
        "/images/studio/11_women_shirt__khaki.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-21",
    21,
    "Midnight Navy Washed Oxford Button-Down",
    "Solène Atelier",
    178,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "navy",
        "/images/studio/11_women_shirt__navy.jpg"
      ],
      [
        "ivory",
        "/images/studio/11_women_shirt.jpg"
      ],
      [
        "taupe",
        "/images/studio/11_women_shirt__taupe.jpg"
      ],
      [
        "khaki",
        "/images/studio/11_women_shirt__khaki.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-22",
    22,
    "Atelier Taupe Tailored Poplin Oxford Shirt",
    "Solène Atelier",
    175,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "taupe",
        "/images/studio/11_women_shirt__taupe.jpg"
      ],
      [
        "ivory",
        "/images/studio/11_women_shirt.jpg"
      ],
      [
        "navy",
        "/images/studio/11_women_shirt__navy.jpg"
      ],
      [
        "khaki",
        "/images/studio/11_women_shirt__khaki.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-23",
    23,
    "Heritage Khaki Combed Cotton Oxford Shirt",
    "Maison Solène Polo",
    168,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "khaki",
        "/images/studio/11_women_shirt__khaki.jpg"
      ],
      [
        "ivory",
        "/images/studio/11_women_shirt.jpg"
      ],
      [
        "navy",
        "/images/studio/11_women_shirt__navy.jpg"
      ],
      [
        "taupe",
        "/images/studio/11_women_shirt__taupe.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "women-slot-24",
    24,
    "Bordeaux Knife-Pleated Evening Midi Dress",
    "Solène Collection",
    625,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "burgundy",
        "/images/studio/12_women_dress__burgundy.jpg"
      ],
      [
        "navy",
        "/images/studio/12_women_dress.jpg"
      ],
      [
        "obsidian",
        "/images/studio/12_women_dress__obsidian.jpg"
      ],
      [
        "olive",
        "/images/studio/12_women_dress__olive.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-25",
    25,
    "Obsidian Belted Atelier Silk-Wool Dress",
    "Solène Collection",
    615,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "obsidian",
        "/images/studio/12_women_dress__obsidian.jpg"
      ],
      [
        "navy",
        "/images/studio/12_women_dress.jpg"
      ],
      [
        "burgundy",
        "/images/studio/12_women_dress__burgundy.jpg"
      ],
      [
        "olive",
        "/images/studio/12_women_dress__olive.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-26",
    26,
    "Stone Olive Pleated Tailored Midi Dress",
    "Solène Atelier",
    585,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "olive",
        "/images/studio/12_women_dress__olive.jpg"
      ],
      [
        "navy",
        "/images/studio/12_women_dress.jpg"
      ],
      [
        "burgundy",
        "/images/studio/12_women_dress__burgundy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/12_women_dress__obsidian.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-27",
    27,
    "Midnight Navy Double-Breasted Wool Blazer",
    "Solène Collection",
    745,
    0,
    "women",
    "blazers",
    "apparel",
    [
      [
        "navy",
        "/images/studio/13_women_blazer__navy.jpg"
      ],
      [
        "taupe",
        "/images/studio/13_women_blazer.jpg"
      ],
      [
        "obsidian",
        "/images/studio/13_women_blazer__obsidian.jpg"
      ],
      [
        "camel",
        "/images/studio/13_women_blazer__camel.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-28",
    28,
    "Obsidian Peak-Lapel Tailored Wool Blazer",
    "Solène Collection",
    725,
    0,
    "women",
    "blazers",
    "apparel",
    [
      [
        "obsidian",
        "/images/studio/13_women_blazer__obsidian.jpg"
      ],
      [
        "taupe",
        "/images/studio/13_women_blazer.jpg"
      ],
      [
        "navy",
        "/images/studio/13_women_blazer__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/13_women_blazer__camel.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-29",
    29,
    "Warm Camel Herringbone Brass-Button Blazer",
    "Solène Atelier",
    715,
    0,
    "women",
    "blazers",
    "apparel",
    [
      [
        "camel",
        "/images/studio/13_women_blazer__camel.jpg"
      ],
      [
        "taupe",
        "/images/studio/13_women_blazer.jpg"
      ],
      [
        "navy",
        "/images/studio/13_women_blazer__navy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/13_women_blazer__obsidian.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-30",
    30,
    "Cashmere-Blend Crest Zip Hoodie",
    "Maison Solène Polo",
    248,
    0,
    "women",
    "sweatshirts",
    "apparel",
    [
      [
        "taupe",
        "/images/studio/14_women_sweatshirt.jpg"
      ],
      [
        "ivory",
        "/images/studio/14_women_sweatshirt__ivory.jpg"
      ],
      [
        "navy",
        "/images/studio/14_women_sweatshirt__navy.jpg"
      ],
      [
        "olive",
        "/images/studio/14_women_sweatshirt__olive.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Weekend Resort",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-31",
    31,
    "Cream Ivory Double-Faced Cashmere Zip Hoodie",
    "Solène Atelier",
    258,
    0,
    "women",
    "sweatshirts",
    "apparel",
    [
      [
        "ivory",
        "/images/studio/14_women_sweatshirt__ivory.jpg"
      ],
      [
        "taupe",
        "/images/studio/14_women_sweatshirt.jpg"
      ],
      [
        "navy",
        "/images/studio/14_women_sweatshirt__navy.jpg"
      ],
      [
        "olive",
        "/images/studio/14_women_sweatshirt__olive.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-32",
    32,
    "Midnight Navy Monogram Knit Zip Hoodie",
    "Maison Solène Polo",
    248,
    0,
    "women",
    "sweatshirts",
    "apparel",
    [
      [
        "navy",
        "/images/studio/14_women_sweatshirt__navy.jpg"
      ],
      [
        "taupe",
        "/images/studio/14_women_sweatshirt.jpg"
      ],
      [
        "ivory",
        "/images/studio/14_women_sweatshirt__ivory.jpg"
      ],
      [
        "olive",
        "/images/studio/14_women_sweatshirt__olive.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Weekend Resort",
    ""
  ],
  [
    "women-slot-33",
    33,
    "Stone Olive Brushed Cashmere Zip Hoodie",
    "Maison Solène Polo",
    245,
    0,
    "women",
    "sweatshirts",
    "apparel",
    [
      [
        "olive",
        "/images/studio/14_women_sweatshirt__olive.jpg"
      ],
      [
        "taupe",
        "/images/studio/14_women_sweatshirt.jpg"
      ],
      [
        "ivory",
        "/images/studio/14_women_sweatshirt__ivory.jpg"
      ],
      [
        "navy",
        "/images/studio/14_women_sweatshirt__navy.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Weekend Resort",
    ""
  ],
  [
    "women-slot-34",
    34,
    "Wide-Leg Double-Pleated Wool Crepe Trousers",
    "Solène Atelier",
    365,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "camel",
        "/images/studio/15_women_pants.jpg"
      ],
      [
        "obsidian",
        "/images/studio/15_women_pants__obsidian.jpg"
      ],
      [
        "navy",
        "/images/studio/15_women_pants__navy.jpg"
      ],
      [
        "khaki",
        "/images/studio/15_women_pants__khaki.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-35",
    35,
    "Obsidian Tailored Wide-Leg Crepe Trousers",
    "Solène Collection",
    385,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "obsidian",
        "/images/studio/15_women_pants__obsidian.jpg"
      ],
      [
        "camel",
        "/images/studio/15_women_pants.jpg"
      ],
      [
        "navy",
        "/images/studio/15_women_pants__navy.jpg"
      ],
      [
        "khaki",
        "/images/studio/15_women_pants__khaki.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-36",
    36,
    "Midnight Navy High-Rise Pleated Trousers",
    "Solène Atelier",
    365,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "navy",
        "/images/studio/15_women_pants__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/15_women_pants.jpg"
      ],
      [
        "obsidian",
        "/images/studio/15_women_pants__obsidian.jpg"
      ],
      [
        "khaki",
        "/images/studio/15_women_pants__khaki.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-37",
    37,
    "Heritage Khaki Double-Pleated Wool Trousers",
    "Solène Atelier",
    355,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/studio/15_women_pants__khaki.jpg"
      ],
      [
        "camel",
        "/images/studio/15_women_pants.jpg"
      ],
      [
        "obsidian",
        "/images/studio/15_women_pants__obsidian.jpg"
      ],
      [
        "navy",
        "/images/studio/15_women_pants__navy.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-38",
    38,
    "Pleated Virgin Wool-Silk Midi Skirt",
    "Solène Atelier",
    345,
    0,
    "women",
    "skirts",
    "apparel",
    [
      [
        "burgundy",
        "/images/studio/16_women_skirt.jpg"
      ],
      [
        "navy",
        "/images/studio/16_women_skirt__navy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/16_women_skirt__obsidian.jpg"
      ],
      [
        "camel",
        "/images/studio/16_women_skirt__camel.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-39",
    39,
    "Midnight Navy Sunburst Pleated Midi Skirt",
    "Solène Collection",
    365,
    0,
    "women",
    "skirts",
    "apparel",
    [
      [
        "navy",
        "/images/studio/16_women_skirt__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/16_women_skirt.jpg"
      ],
      [
        "obsidian",
        "/images/studio/16_women_skirt__obsidian.jpg"
      ],
      [
        "camel",
        "/images/studio/16_women_skirt__camel.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-40",
    40,
    "Obsidian Virgin Wool-Silk Accordion Skirt",
    "Solène Collection",
    355,
    0,
    "women",
    "skirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/studio/16_women_skirt__obsidian.jpg"
      ],
      [
        "burgundy",
        "/images/studio/16_women_skirt.jpg"
      ],
      [
        "navy",
        "/images/studio/16_women_skirt__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/16_women_skirt__camel.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-41",
    41,
    "Warm Camel Tailored Pleated Midi Skirt",
    "Solène Atelier",
    345,
    0,
    "women",
    "skirts",
    "apparel",
    [
      [
        "camel",
        "/images/studio/16_women_skirt__camel.jpg"
      ],
      [
        "burgundy",
        "/images/studio/16_women_skirt.jpg"
      ],
      [
        "navy",
        "/images/studio/16_women_skirt__navy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/16_women_skirt__obsidian.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-42",
    42,
    "Saddle Cognac MS Medallion Top-Handle Handbag",
    "Solène Collection",
    1250,
    0,
    "women",
    "bags",
    "one-size",
    [
      [
        "cognac",
        "/images/studio/05_leather_handbag.jpg"
      ],
      [
        "obsidian",
        "/images/studio/05_leather_handbag__obsidian.jpg"
      ],
      [
        "navy",
        "/images/studio/05_leather_handbag__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/05_leather_handbag__burgundy.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-43",
    43,
    "Obsidian Calfskin Structured Top-Handle Bag",
    "Solène Collection",
    1250,
    0,
    "women",
    "bags",
    "one-size",
    [
      [
        "obsidian",
        "/images/studio/05_leather_handbag__obsidian.jpg"
      ],
      [
        "cognac",
        "/images/studio/05_leather_handbag.jpg"
      ],
      [
        "navy",
        "/images/studio/05_leather_handbag__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/05_leather_handbag__burgundy.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Evening",
    "TRENDING"
  ],
  [
    "women-slot-44",
    44,
    "Midnight Navy Italian Calfskin Medallion Bag",
    "Solène Collection",
    1280,
    0,
    "women",
    "bags",
    "one-size",
    [
      [
        "navy",
        "/images/studio/05_leather_handbag__navy.jpg"
      ],
      [
        "cognac",
        "/images/studio/05_leather_handbag.jpg"
      ],
      [
        "obsidian",
        "/images/studio/05_leather_handbag__obsidian.jpg"
      ],
      [
        "burgundy",
        "/images/studio/05_leather_handbag__burgundy.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-45",
    45,
    "Bordeaux Smooth Calfskin Top-Handle Handbag",
    "Solène Collection",
    1265,
    0,
    "women",
    "bags",
    "one-size",
    [
      [
        "burgundy",
        "/images/studio/05_leather_handbag__burgundy.jpg"
      ],
      [
        "cognac",
        "/images/studio/05_leather_handbag.jpg"
      ],
      [
        "obsidian",
        "/images/studio/05_leather_handbag__obsidian.jpg"
      ],
      [
        "navy",
        "/images/studio/05_leather_handbag__navy.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Evening",
    ""
  ],
  [
    "women-slot-46",
    46,
    "Obsidian Burnished Calfskin Chelsea Ankle Boot",
    "Solène Collection",
    595,
    0,
    "women",
    "shoes",
    "shoes",
    [
      [
        "obsidian",
        "/images/studio/18_women_boot.jpg"
      ],
      [
        "cognac",
        "/images/studio/18_women_boot__cognac.jpg"
      ],
      [
        "burgundy",
        "/images/studio/18_women_boot__burgundy.jpg"
      ],
      [
        "taupe",
        "/images/studio/18_women_boot__taupe.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-47",
    47,
    "Saddle Cognac Leather MS-Stud Chelsea Boot",
    "Solène Atelier",
    595,
    0,
    "women",
    "shoes",
    "shoes",
    [
      [
        "cognac",
        "/images/studio/18_women_boot__cognac.jpg"
      ],
      [
        "obsidian",
        "/images/studio/18_women_boot.jpg"
      ],
      [
        "burgundy",
        "/images/studio/18_women_boot__burgundy.jpg"
      ],
      [
        "taupe",
        "/images/studio/18_women_boot__taupe.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-48",
    48,
    "Bordeaux Calfskin Architectural Chelsea Boot",
    "Solène Collection",
    615,
    0,
    "women",
    "shoes",
    "shoes",
    [
      [
        "burgundy",
        "/images/studio/18_women_boot__burgundy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/18_women_boot.jpg"
      ],
      [
        "cognac",
        "/images/studio/18_women_boot__cognac.jpg"
      ],
      [
        "taupe",
        "/images/studio/18_women_boot__taupe.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Evening",
    ""
  ],
  [
    "women-slot-49",
    49,
    "Atelier Taupe Calfskin MS-Bar Penny Loafer",
    "Solène Atelier",
    445,
    0,
    "women",
    "shoes",
    "shoes",
    [
      [
        "taupe",
        "/images/studio/06_leather_loafer__taupe.jpg"
      ],
      [
        "cognac",
        "/images/studio/06_leather_loafer.jpg"
      ],
      [
        "obsidian",
        "/images/studio/06_leather_loafer__obsidian.jpg"
      ],
      [
        "burgundy",
        "/images/studio/06_leather_loafer__burgundy.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "women-slot-50",
    50,
    "Jacquard MS Monogram Silk Twill Scarf & Eyewear Set",
    "Solène Atelier",
    325,
    0,
    "women",
    "accessories",
    "one-size",
    [
      [
        "ivory",
        "/images/studio/17_women_scarf_acc.jpg"
      ]
    ],
    "OEKO-TEX Certified",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-51",
    51,
    "Bordeaux Calfskin MS Plaque Belt & Cardholder",
    "Solène Atelier",
    285,
    0,
    "women",
    "accessories",
    "one-size",
    [
      [
        "burgundy",
        "/images/studio/25_men_belt_wallet__burgundy.jpg"
      ],
      [
        "cognac",
        "/images/studio/25_men_belt_wallet.jpg"
      ],
      [
        "obsidian",
        "/images/studio/25_men_belt_wallet__obsidian.jpg"
      ],
      [
        "navy",
        "/images/studio/25_men_belt_wallet__navy.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-52",
    52,
    "Solène No. 01 Eau de Parfum — 100 ml",
    "Solène Collection",
    185,
    0,
    "women",
    "fragrance",
    "one-size",
    [
      [
        "ivory",
        "/images/studio/08_fragrance_parfum.jpg"
      ]
    ],
    "Grasse Fine Fragrance",
    "Evening",
    "TRENDING"
  ],
  [
    "men-slot-01",
    1,
    "Estate-Rib Cashmere Quarter-Zip Pullover",
    "Maison Solène Polo",
    298,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "navy",
        "/images/studio/19_men_sweater__navy.jpg"
      ],
      [
        "taupe",
        "/images/studio/19_men_sweater.jpg"
      ],
      [
        "burgundy",
        "/images/studio/19_men_sweater__burgundy.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "men-slot-02",
    2,
    "Cream Ivory Classic Fit Piqué Crest Polo",
    "Maison Solène Polo",
    125,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/studio/03_men_polo__ivory.jpg"
      ],
      [
        "navy",
        "/images/studio/03_men_polo.jpg"
      ],
      [
        "olive",
        "/images/studio/03_men_polo__olive.jpg"
      ],
      [
        "burgundy",
        "/images/studio/03_men_polo__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-03",
    3,
    "Custom Slim Fit Stretch Mesh Polo Shirt",
    "Maison Solène Polo",
    125,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "navy",
        "/images/studio/03_men_polo.jpg"
      ],
      [
        "ivory",
        "/images/studio/03_men_polo__ivory.jpg"
      ],
      [
        "olive",
        "/images/studio/03_men_polo__olive.jpg"
      ],
      [
        "burgundy",
        "/images/studio/03_men_polo__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "TRENDING"
  ],
  [
    "men-slot-04",
    4,
    "Stone Olive Mercerized Cotton Mesh Polo",
    "Maison Solène Polo",
    132,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "olive",
        "/images/studio/03_men_polo__olive.jpg"
      ],
      [
        "navy",
        "/images/studio/03_men_polo.jpg"
      ],
      [
        "ivory",
        "/images/studio/03_men_polo__ivory.jpg"
      ],
      [
        "burgundy",
        "/images/studio/03_men_polo__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-05",
    5,
    "Bordeaux Signature Embroidered MS Polo Shirt",
    "Maison Solène Polo",
    135,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "burgundy",
        "/images/studio/03_men_polo__burgundy.jpg"
      ],
      [
        "navy",
        "/images/studio/03_men_polo.jpg"
      ],
      [
        "ivory",
        "/images/studio/03_men_polo__ivory.jpg"
      ],
      [
        "olive",
        "/images/studio/03_men_polo__olive.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-06",
    6,
    "Obsidian Tailored Fit Stretch Mesh Polo",
    "Maison Solène Polo",
    128,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/studio/03_men_polo__obsidian.jpg"
      ],
      [
        "navy",
        "/images/studio/03_men_polo.jpg"
      ],
      [
        "ivory",
        "/images/studio/03_men_polo__ivory.jpg"
      ],
      [
        "olive",
        "/images/studio/03_men_polo__olive.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-07",
    7,
    "Oatmeal Heather Cashmere Quarter-Zip Pullover",
    "Solène Atelier",
    325,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "taupe",
        "/images/studio/19_men_sweater.jpg"
      ],
      [
        "navy",
        "/images/studio/19_men_sweater__navy.jpg"
      ],
      [
        "ivory",
        "/images/studio/19_men_sweater__ivory.jpg"
      ],
      [
        "burgundy",
        "/images/studio/19_men_sweater__burgundy.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-08",
    8,
    "Midnight Navy Estate-Rib Quarter-Zip Sweater",
    "Maison Solène Polo",
    315,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "navy",
        "/images/studio/19_men_sweater__navy.jpg"
      ],
      [
        "taupe",
        "/images/studio/19_men_sweater.jpg"
      ],
      [
        "ivory",
        "/images/studio/19_men_sweater__ivory.jpg"
      ],
      [
        "burgundy",
        "/images/studio/19_men_sweater__burgundy.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-09",
    9,
    "Cream Ivory Ribbed Cashmere Quarter-Zip",
    "Solène Atelier",
    325,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "ivory",
        "/images/studio/19_men_sweater__ivory.jpg"
      ],
      [
        "taupe",
        "/images/studio/19_men_sweater.jpg"
      ],
      [
        "navy",
        "/images/studio/19_men_sweater__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/19_men_sweater__burgundy.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-10",
    10,
    "Bordeaux Four-Ply Merino-Cashmere Quarter-Zip",
    "Solène Atelier",
    335,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "burgundy",
        "/images/studio/19_men_sweater__burgundy.jpg"
      ],
      [
        "taupe",
        "/images/studio/19_men_sweater.jpg"
      ],
      [
        "navy",
        "/images/studio/19_men_sweater__navy.jpg"
      ],
      [
        "ivory",
        "/images/studio/19_men_sweater__ivory.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Evening",
    ""
  ],
  [
    "men-slot-11",
    11,
    "Stone Olive Brushed Estate-Rib Pullover",
    "Maison Solène Polo",
    298,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "olive",
        "/images/studio/19_men_sweater__olive.jpg"
      ],
      [
        "taupe",
        "/images/studio/19_men_sweater.jpg"
      ],
      [
        "navy",
        "/images/studio/19_men_sweater__navy.jpg"
      ],
      [
        "ivory",
        "/images/studio/19_men_sweater__ivory.jpg"
      ]
    ],
    "Responsible Wool",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-12",
    12,
    "Double-Breasted Italian Wool-Cashmere Overcoat",
    "Solène Collection",
    1495,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "camel",
        "/images/studio/20_men_overcoat.jpg"
      ],
      [
        "navy",
        "/images/studio/20_men_overcoat__navy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/20_men_overcoat__obsidian.jpg"
      ],
      [
        "taupe",
        "/images/studio/20_men_overcoat__taupe.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-13",
    13,
    "Midnight Navy Peak-Lapel Cashmere Overcoat",
    "Solène Collection",
    1550,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "navy",
        "/images/studio/20_men_overcoat__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/20_men_overcoat.jpg"
      ],
      [
        "obsidian",
        "/images/studio/20_men_overcoat__obsidian.jpg"
      ],
      [
        "taupe",
        "/images/studio/20_men_overcoat__taupe.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-14",
    14,
    "Obsidian Tailored Italian Wool Overcoat",
    "Solène Collection",
    1525,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "obsidian",
        "/images/studio/20_men_overcoat__obsidian.jpg"
      ],
      [
        "camel",
        "/images/studio/20_men_overcoat.jpg"
      ],
      [
        "navy",
        "/images/studio/20_men_overcoat__navy.jpg"
      ],
      [
        "taupe",
        "/images/studio/20_men_overcoat__taupe.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "men-slot-15",
    15,
    "Atelier Taupe Double-Breasted Wool Overcoat",
    "Solène Atelier",
    1465,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "taupe",
        "/images/studio/20_men_overcoat__taupe.jpg"
      ],
      [
        "camel",
        "/images/studio/20_men_overcoat.jpg"
      ],
      [
        "navy",
        "/images/studio/20_men_overcoat__navy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/20_men_overcoat__obsidian.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-16",
    16,
    "Garment-Dyed Crisp White Oxford Button-Down",
    "Maison Solène Polo",
    155,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/studio/21_men_shirt.jpg"
      ],
      [
        "navy",
        "/images/studio/21_men_shirt__navy.jpg"
      ],
      [
        "khaki",
        "/images/studio/21_men_shirt__khaki.jpg"
      ],
      [
        "taupe",
        "/images/studio/21_men_shirt__taupe.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-17",
    17,
    "Midnight Navy Brushed Cotton Oxford Shirt",
    "Maison Solène Polo",
    162,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "navy",
        "/images/studio/21_men_shirt__navy.jpg"
      ],
      [
        "ivory",
        "/images/studio/21_men_shirt.jpg"
      ],
      [
        "khaki",
        "/images/studio/21_men_shirt__khaki.jpg"
      ],
      [
        "taupe",
        "/images/studio/21_men_shirt__taupe.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-18",
    18,
    "Heritage Khaki Washed Cotton Oxford Shirt",
    "Maison Solène Polo",
    158,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "khaki",
        "/images/studio/21_men_shirt__khaki.jpg"
      ],
      [
        "ivory",
        "/images/studio/21_men_shirt.jpg"
      ],
      [
        "navy",
        "/images/studio/21_men_shirt__navy.jpg"
      ],
      [
        "taupe",
        "/images/studio/21_men_shirt__taupe.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-19",
    19,
    "Atelier Taupe Combed Cotton Dress Oxford",
    "Solène Atelier",
    165,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "taupe",
        "/images/studio/21_men_shirt__taupe.jpg"
      ],
      [
        "ivory",
        "/images/studio/21_men_shirt.jpg"
      ],
      [
        "navy",
        "/images/studio/21_men_shirt__navy.jpg"
      ],
      [
        "khaki",
        "/images/studio/21_men_shirt__khaki.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-20",
    20,
    "Double-Knit Tech Fleece Crest Hoodie",
    "Maison Solène Polo",
    198,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "navy",
        "/images/studio/22_men_hoodie.jpg"
      ],
      [
        "obsidian",
        "/images/studio/22_men_hoodie__obsidian.jpg"
      ],
      [
        "olive",
        "/images/studio/22_men_hoodie__olive.jpg"
      ],
      [
        "burgundy",
        "/images/studio/22_men_hoodie__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "TRENDING"
  ],
  [
    "men-slot-21",
    21,
    "Obsidian Heavyweight Loopback Crest Hoodie",
    "Maison Solène Polo",
    205,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/studio/22_men_hoodie__obsidian.jpg"
      ],
      [
        "navy",
        "/images/studio/22_men_hoodie.jpg"
      ],
      [
        "olive",
        "/images/studio/22_men_hoodie__olive.jpg"
      ],
      [
        "burgundy",
        "/images/studio/22_men_hoodie__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-22",
    22,
    "Stone Olive Double-Knit Monogram Hoodie",
    "Maison Solène Polo",
    198,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "olive",
        "/images/studio/22_men_hoodie__olive.jpg"
      ],
      [
        "navy",
        "/images/studio/22_men_hoodie.jpg"
      ],
      [
        "obsidian",
        "/images/studio/22_men_hoodie__obsidian.jpg"
      ],
      [
        "burgundy",
        "/images/studio/22_men_hoodie__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-23",
    23,
    "Bordeaux Brushed Fleece MS Crest Hoodie",
    "Maison Solène Polo",
    205,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "burgundy",
        "/images/studio/22_men_hoodie__burgundy.jpg"
      ],
      [
        "navy",
        "/images/studio/22_men_hoodie.jpg"
      ],
      [
        "obsidian",
        "/images/studio/22_men_hoodie__obsidian.jpg"
      ],
      [
        "olive",
        "/images/studio/22_men_hoodie__olive.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-24",
    24,
    "Midnight Navy Super 150s Tuxedo Suit Jacket",
    "Solène Collection",
    1695,
    0,
    "men",
    "tailoring",
    "apparel",
    [
      [
        "navy",
        "/images/studio/23_men_suit.jpg"
      ],
      [
        "obsidian",
        "/images/studio/23_men_suit__obsidian.jpg"
      ],
      [
        "taupe",
        "/images/studio/23_men_suit__taupe.jpg"
      ],
      [
        "burgundy",
        "/images/studio/23_men_suit__burgundy.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-25",
    25,
    "Obsidian Satin-Lapel Black-Tie Tuxedo Jacket",
    "Solène Collection",
    1795,
    0,
    "men",
    "tailoring",
    "apparel",
    [
      [
        "obsidian",
        "/images/studio/23_men_suit__obsidian.jpg"
      ],
      [
        "navy",
        "/images/studio/23_men_suit.jpg"
      ],
      [
        "taupe",
        "/images/studio/23_men_suit__taupe.jpg"
      ],
      [
        "burgundy",
        "/images/studio/23_men_suit__burgundy.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    "TRENDING"
  ],
  [
    "men-slot-26",
    26,
    "Atelier Taupe Super 150s Tailored Suit Blazer",
    "Solène Atelier",
    1395,
    0,
    "men",
    "tailoring",
    "apparel",
    [
      [
        "taupe",
        "/images/studio/23_men_suit__taupe.jpg"
      ],
      [
        "navy",
        "/images/studio/23_men_suit.jpg"
      ],
      [
        "obsidian",
        "/images/studio/23_men_suit__obsidian.jpg"
      ],
      [
        "burgundy",
        "/images/studio/23_men_suit__burgundy.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-27",
    27,
    "Stretch Cotton Twill Tailored Chino Pant",
    "Maison Solène Polo",
    175,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/studio/24_men_pants.jpg"
      ],
      [
        "navy",
        "/images/studio/24_men_pants__navy.jpg"
      ],
      [
        "olive",
        "/images/studio/24_men_pants__olive.jpg"
      ],
      [
        "obsidian",
        "/images/studio/24_men_pants__obsidian.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-28",
    28,
    "Midnight Navy Tailored Cotton Twill Chinos",
    "Maison Solène Polo",
    178,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "navy",
        "/images/studio/24_men_pants__navy.jpg"
      ],
      [
        "khaki",
        "/images/studio/24_men_pants.jpg"
      ],
      [
        "olive",
        "/images/studio/24_men_pants__olive.jpg"
      ],
      [
        "obsidian",
        "/images/studio/24_men_pants__obsidian.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-29",
    29,
    "Stone Olive Straight-Leg Stretch Chinos",
    "Maison Solène Polo",
    175,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "olive",
        "/images/studio/24_men_pants__olive.jpg"
      ],
      [
        "khaki",
        "/images/studio/24_men_pants.jpg"
      ],
      [
        "navy",
        "/images/studio/24_men_pants__navy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/24_men_pants__obsidian.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-30",
    30,
    "Obsidian Garment-Washed Dress Chinos",
    "Solène Atelier",
    185,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "obsidian",
        "/images/studio/24_men_pants__obsidian.jpg"
      ],
      [
        "khaki",
        "/images/studio/24_men_pants.jpg"
      ],
      [
        "navy",
        "/images/studio/24_men_pants__navy.jpg"
      ],
      [
        "olive",
        "/images/studio/24_men_pants__olive.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-31",
    31,
    "Burnished Chestnut Calfskin MS Penny Loafer",
    "Solène Collection",
    495,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "cognac",
        "/images/studio/06_leather_loafer.jpg"
      ],
      [
        "obsidian",
        "/images/studio/06_leather_loafer__obsidian.jpg"
      ],
      [
        "burgundy",
        "/images/studio/06_leather_loafer__burgundy.jpg"
      ],
      [
        "taupe",
        "/images/studio/06_leather_loafer__taupe.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-32",
    32,
    "Obsidian Hand-Stitched Calfskin Penny Loafer",
    "Solène Collection",
    495,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "obsidian",
        "/images/studio/06_leather_loafer__obsidian.jpg"
      ],
      [
        "cognac",
        "/images/studio/06_leather_loafer.jpg"
      ],
      [
        "burgundy",
        "/images/studio/06_leather_loafer__burgundy.jpg"
      ],
      [
        "taupe",
        "/images/studio/06_leather_loafer__taupe.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Evening",
    ""
  ],
  [
    "men-slot-33",
    33,
    "Bordeaux Cordovan-Finish MS Penny Loafer",
    "Solène Collection",
    525,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "burgundy",
        "/images/studio/06_leather_loafer__burgundy.jpg"
      ],
      [
        "cognac",
        "/images/studio/06_leather_loafer.jpg"
      ],
      [
        "obsidian",
        "/images/studio/06_leather_loafer__obsidian.jpg"
      ],
      [
        "taupe",
        "/images/studio/06_leather_loafer__taupe.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-34",
    34,
    "Midnight Navy Suede-Trimmed Penny Loafer",
    "Solène Atelier",
    485,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "navy",
        "/images/studio/06_leather_loafer__navy.jpg"
      ],
      [
        "cognac",
        "/images/studio/06_leather_loafer.jpg"
      ],
      [
        "obsidian",
        "/images/studio/06_leather_loafer__obsidian.jpg"
      ],
      [
        "burgundy",
        "/images/studio/06_leather_loafer__burgundy.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-35",
    35,
    "Espresso Calfskin Goodyear-Welted Chelsea Boot",
    "Solène Collection",
    645,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "cognac",
        "/images/studio/26_men_boot.jpg"
      ],
      [
        "obsidian",
        "/images/studio/26_men_boot__obsidian.jpg"
      ],
      [
        "burgundy",
        "/images/studio/26_men_boot__burgundy.jpg"
      ],
      [
        "taupe",
        "/images/studio/26_men_boot__taupe.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-36",
    36,
    "Obsidian Burnished Calfskin Chelsea Dress Boot",
    "Solène Collection",
    645,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "obsidian",
        "/images/studio/26_men_boot__obsidian.jpg"
      ],
      [
        "cognac",
        "/images/studio/26_men_boot.jpg"
      ],
      [
        "burgundy",
        "/images/studio/26_men_boot__burgundy.jpg"
      ],
      [
        "taupe",
        "/images/studio/26_men_boot__taupe.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Evening",
    ""
  ],
  [
    "men-slot-37",
    37,
    "Cognac Calfskin MS Plaque Belt & Cardholder",
    "Solène Atelier",
    295,
    0,
    "men",
    "accessories",
    "one-size",
    [
      [
        "cognac",
        "/images/studio/25_men_belt_wallet.jpg"
      ],
      [
        "obsidian",
        "/images/studio/25_men_belt_wallet__obsidian.jpg"
      ],
      [
        "navy",
        "/images/studio/25_men_belt_wallet__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/25_men_belt_wallet__burgundy.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-38",
    38,
    "Obsidian Smooth Calfskin Brass-Plaque Belt Set",
    "Solène Atelier",
    295,
    0,
    "men",
    "accessories",
    "one-size",
    [
      [
        "obsidian",
        "/images/studio/25_men_belt_wallet__obsidian.jpg"
      ],
      [
        "cognac",
        "/images/studio/25_men_belt_wallet.jpg"
      ],
      [
        "navy",
        "/images/studio/25_men_belt_wallet__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/25_men_belt_wallet__burgundy.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Evening",
    ""
  ],
  [
    "men-slot-39",
    39,
    "Atelier Automatic Dress Watch — 38 mm",
    "Solène Collection",
    2450,
    0,
    "men",
    "watches",
    "one-size",
    [
      [
        "navy",
        "/images/studio/07_fine_watch.jpg"
      ]
    ],
    "Swiss Horology",
    "Evening",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-40",
    40,
    "Solène Pour Homme Eau de Parfum — 100 ml",
    "Solène Collection",
    195,
    0,
    "men",
    "fragrance",
    "one-size",
    [
      [
        "navy",
        "/images/studio/27_men_fragrance.jpg"
      ]
    ],
    "Grasse Fine Fragrance",
    "Evening",
    "NEW ARRIVAL"
  ],
  [
    "kids-baby-slot-01",
    1,
    "Heirloom Cable-Knit Cotton-Cashmere Cardigan",
    "Maison Solène Polo",
    125,
    0,
    "kids-baby",
    "knitwear",
    "kids",
    [
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "ivory",
        "/images/studio/04_kids_knitwear.jpg"
      ],
      [
        "navy",
        "/images/studio/04_kids_knitwear__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/04_kids_knitwear__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "kids-baby-slot-02",
    2,
    "Boys Tipped-Collar Classic Cotton Mesh Polo",
    "Maison Solène Polo",
    68,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "navy",
        "/images/studio/28_kids_boys_polo.jpg"
      ],
      [
        "ivory",
        "/images/studio/28_kids_boys_polo__ivory.jpg"
      ],
      [
        "olive",
        "/images/studio/28_kids_boys_polo__olive.jpg"
      ],
      [
        "burgundy",
        "/images/studio/28_kids_boys_polo__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "TRENDING"
  ],
  [
    "kids-baby-slot-03",
    3,
    "Boys Stone Olive Piqué Crest Polo Shirt",
    "Maison Solène Polo",
    68,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "olive",
        "/images/studio/28_kids_boys_polo__olive.jpg"
      ],
      [
        "navy",
        "/images/studio/28_kids_boys_polo.jpg"
      ],
      [
        "ivory",
        "/images/studio/28_kids_boys_polo__ivory.jpg"
      ],
      [
        "burgundy",
        "/images/studio/28_kids_boys_polo__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "kids-baby-slot-04",
    4,
    "Boys Diamond-Quilted Heritage Barn Jacket",
    "Maison Solène Polo",
    165,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "olive",
        "/images/studio/30_kids_outerwear.jpg"
      ],
      [
        "navy",
        "/images/studio/30_kids_outerwear__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/30_kids_outerwear__camel.jpg"
      ],
      [
        "burgundy",
        "/images/studio/30_kids_outerwear__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "NEW ARRIVAL"
  ],
  [
    "kids-baby-slot-05",
    5,
    "Girls Heritage Cable-Knit Peplum Sweater Dress",
    "Maison Solène Polo",
    135,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "ivory",
        "/images/studio/29_kids_girls_dress.jpg"
      ],
      [
        "navy",
        "/images/studio/29_kids_girls_dress__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/29_kids_girls_dress__burgundy.jpg"
      ],
      [
        "camel",
        "/images/studio/29_kids_girls_dress__camel.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "kids-baby-slot-06",
    6,
    "Girls Midnight Navy Cable Sweater Dress",
    "Maison Solène Polo",
    135,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "navy",
        "/images/studio/29_kids_girls_dress__navy.jpg"
      ],
      [
        "ivory",
        "/images/studio/29_kids_girls_dress.jpg"
      ],
      [
        "burgundy",
        "/images/studio/29_kids_girls_dress__burgundy.jpg"
      ],
      [
        "camel",
        "/images/studio/29_kids_girls_dress__camel.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-07",
    7,
    "Girls Warm Camel Heirloom Knit Dress",
    "Maison Solène Polo",
    138,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "camel",
        "/images/studio/29_kids_girls_dress__camel.jpg"
      ],
      [
        "ivory",
        "/images/studio/29_kids_girls_dress.jpg"
      ],
      [
        "navy",
        "/images/studio/29_kids_girls_dress__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/29_kids_girls_dress__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-08",
    8,
    "Kids Cream Ivory Tipped Interlock Polo",
    "Maison Solène Polo",
    65,
    0,
    "kids-baby",
    "polo-shirts",
    "kids",
    [
      [
        "ivory",
        "/images/studio/28_kids_boys_polo__ivory.jpg"
      ],
      [
        "navy",
        "/images/studio/28_kids_boys_polo.jpg"
      ],
      [
        "olive",
        "/images/studio/28_kids_boys_polo__olive.jpg"
      ],
      [
        "burgundy",
        "/images/studio/28_kids_boys_polo__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "kids-baby-slot-09",
    9,
    "Kids Bordeaux Embroidered MS Crest Polo",
    "Maison Solène Polo",
    68,
    0,
    "kids-baby",
    "polo-shirts",
    "kids",
    [
      [
        "burgundy",
        "/images/studio/28_kids_boys_polo__burgundy.jpg"
      ],
      [
        "navy",
        "/images/studio/28_kids_boys_polo.jpg"
      ],
      [
        "ivory",
        "/images/studio/28_kids_boys_polo__ivory.jpg"
      ],
      [
        "olive",
        "/images/studio/28_kids_boys_polo__olive.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-10",
    10,
    "Heirloom Cable-Knit Cardigan, Beanie & Booties Set",
    "Solène Atelier",
    155,
    0,
    "kids-baby",
    "knitwear",
    "kids",
    [
      [
        "ivory",
        "/images/studio/04_kids_knitwear.jpg"
      ],
      [
        "navy",
        "/images/studio/04_kids_knitwear__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/04_kids_knitwear__camel.jpg"
      ],
      [
        "burgundy",
        "/images/studio/04_kids_knitwear__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "kids-baby-slot-11",
    11,
    "Midnight Navy Kids Cable-Knit Gift Set",
    "Maison Solène Polo",
    155,
    0,
    "kids-baby",
    "knitwear",
    "kids",
    [
      [
        "navy",
        "/images/studio/04_kids_knitwear__navy.jpg"
      ],
      [
        "ivory",
        "/images/studio/04_kids_knitwear.jpg"
      ],
      [
        "camel",
        "/images/studio/04_kids_knitwear__camel.jpg"
      ],
      [
        "burgundy",
        "/images/studio/04_kids_knitwear__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-12",
    12,
    "Warm Camel Heirloom Cable-Knit Cardigan Set",
    "Solène Atelier",
    158,
    0,
    "kids-baby",
    "knitwear",
    "kids",
    [
      [
        "camel",
        "/images/studio/04_kids_knitwear__camel.jpg"
      ],
      [
        "ivory",
        "/images/studio/04_kids_knitwear.jpg"
      ],
      [
        "navy",
        "/images/studio/04_kids_knitwear__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/04_kids_knitwear__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-13",
    13,
    "Kids Midnight Navy Corduroy-Collar Barn Jacket",
    "Maison Solène Polo",
    168,
    0,
    "kids-baby",
    "outerwear",
    "kids",
    [
      [
        "navy",
        "/images/studio/30_kids_outerwear__navy.jpg"
      ],
      [
        "olive",
        "/images/studio/30_kids_outerwear.jpg"
      ],
      [
        "camel",
        "/images/studio/30_kids_outerwear__camel.jpg"
      ],
      [
        "burgundy",
        "/images/studio/30_kids_outerwear__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-14",
    14,
    "Kids Warm Camel Diamond-Quilted Jacket",
    "Maison Solène Polo",
    168,
    0,
    "kids-baby",
    "outerwear",
    "kids",
    [
      [
        "camel",
        "/images/studio/30_kids_outerwear__camel.jpg"
      ],
      [
        "olive",
        "/images/studio/30_kids_outerwear.jpg"
      ],
      [
        "navy",
        "/images/studio/30_kids_outerwear__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/30_kids_outerwear__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "kids-baby-slot-15",
    15,
    "Kids Bordeaux Quilted Heritage Barn Jacket",
    "Maison Solène Polo",
    172,
    0,
    "kids-baby",
    "outerwear",
    "kids",
    [
      [
        "burgundy",
        "/images/studio/30_kids_outerwear__burgundy.jpg"
      ],
      [
        "olive",
        "/images/studio/30_kids_outerwear.jpg"
      ],
      [
        "navy",
        "/images/studio/30_kids_outerwear__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/30_kids_outerwear__camel.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-16",
    16,
    "Baby Heirloom Cashmere Cable-Knit Romper",
    "Solène Atelier",
    145,
    0,
    "kids-baby",
    "baby",
    "one-size",
    [
      [
        "ivory",
        "/images/studio/31_kids_baby_romper.jpg"
      ],
      [
        "khaki",
        "/images/studio/31_kids_baby_romper__khaki.jpg"
      ],
      [
        "taupe",
        "/images/studio/31_kids_baby_romper__taupe.jpg"
      ],
      [
        "navy",
        "/images/studio/31_kids_baby_romper__navy.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "kids-baby-slot-17",
    17,
    "Baby Heritage Khaki Cable-Knit Romper",
    "Solène Atelier",
    145,
    0,
    "kids-baby",
    "baby",
    "one-size",
    [
      [
        "khaki",
        "/images/studio/31_kids_baby_romper__khaki.jpg"
      ],
      [
        "ivory",
        "/images/studio/31_kids_baby_romper.jpg"
      ],
      [
        "taupe",
        "/images/studio/31_kids_baby_romper__taupe.jpg"
      ],
      [
        "navy",
        "/images/studio/31_kids_baby_romper__navy.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-18",
    18,
    "Baby Atelier Taupe Cashmere Cable Romper",
    "Solène Atelier",
    148,
    0,
    "kids-baby",
    "baby",
    "one-size",
    [
      [
        "taupe",
        "/images/studio/31_kids_baby_romper__taupe.jpg"
      ],
      [
        "ivory",
        "/images/studio/31_kids_baby_romper.jpg"
      ],
      [
        "khaki",
        "/images/studio/31_kids_baby_romper__khaki.jpg"
      ],
      [
        "navy",
        "/images/studio/31_kids_baby_romper__navy.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-19",
    19,
    "Kids Bordeaux Cashmere Beanie, Booties & Cardigan Set",
    "Solène Atelier",
    148,
    0,
    "kids-baby",
    "accessories",
    "one-size",
    [
      [
        "burgundy",
        "/images/studio/04_kids_knitwear__burgundy.jpg"
      ],
      [
        "ivory",
        "/images/studio/04_kids_knitwear.jpg"
      ],
      [
        "navy",
        "/images/studio/04_kids_knitwear__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/04_kids_knitwear__camel.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-01",
    1,
    "Herringbone Cashmere Monogram Throw Blanket",
    "Maison Solène Home",
    495,
    0,
    "home",
    "throws-pillows",
    "home",
    [
      [
        "ivory",
        "/images/catalog/home-throws-3965534.jpg"
      ],
      [
        "camel",
        "/images/studio/09_home_gifting.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "home-slot-02",
    2,
    "Scottish Cashmere Monogram Throw & Navy Gift Box",
    "Maison Solène Home",
    545,
    0,
    "home",
    "throws-pillows",
    "home",
    [
      [
        "ivory",
        "/images/studio/09_home_gifting.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "home-slot-03",
    3,
    "600-Thread-Count Italian Sateen Duvet Cover",
    "Maison Solène Home",
    485,
    0,
    "home",
    "bedding",
    "home",
    [
      [
        "ivory",
        "/images/studio/33_home_bedding_1.jpg"
      ]
    ],
    "OEKO-TEX Certified",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "home-slot-04",
    4,
    "Belgian Linen Tailored Bedding Sheet Set",
    "Maison Solène Home",
    425,
    0,
    "home",
    "bedding",
    "home",
    [
      [
        "khaki",
        "/images/studio/33_home_bedding_2.jpg"
      ]
    ],
    "OEKO-TEX Certified",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-05",
    5,
    "Plush Turkish Cotton MS Monogram Bath Towel Bundle",
    "Maison Solène Home",
    220,
    0,
    "home",
    "bath",
    "apparel",
    [
      [
        "ivory",
        "/images/studio/34_home_bath_1.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "home-slot-06",
    6,
    "Spa-Weight Monogrammed Turkish Bath Robe & Towels",
    "Maison Solène Home",
    265,
    0,
    "home",
    "bath",
    "apparel",
    [
      [
        "taupe",
        "/images/studio/34_home_bath_2.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-07",
    7,
    "Jacquard MS Monogram Belgian Linen Tablecloth",
    "Maison Solène Home",
    310,
    0,
    "home",
    "dining",
    "one-size",
    [
      [
        "ivory",
        "/images/studio/35_home_dining_1.jpg"
      ]
    ],
    "OEKO-TEX Certified",
    "Classic Tailoring",
    ""
  ],
  [
    "home-slot-08",
    8,
    "Atelier Dining Linen & Brushed Brass Napkin Ring Set",
    "Maison Solène Home",
    195,
    0,
    "home",
    "dining",
    "one-size",
    [
      [
        "khaki",
        "/images/studio/35_home_dining_2.jpg"
      ]
    ],
    "OEKO-TEX Certified",
    "Classic Tailoring",
    ""
  ],
  [
    "home-slot-09",
    9,
    "Saddle Calfskin Valet Catchall Tray & Leather Box",
    "Maison Solène Home",
    340,
    0,
    "home",
    "decor",
    "one-size",
    [
      [
        "cognac",
        "/images/studio/36_home_decor_2.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "home-slot-10",
    10,
    "Sculpted Ceramic & Brass Atelier Accent Vessel",
    "Maison Solène Home",
    245,
    0,
    "home",
    "decor",
    "one-size",
    [
      [
        "camel",
        "/images/studio/36_home_decor_1.jpg"
      ]
    ],
    "Artisan Ceramic",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-11",
    11,
    "Atelier Brushed Brass & Linen Table Lamp",
    "Maison Solène Home",
    695,
    0,
    "home",
    "lighting",
    "one-size",
    [
      [
        "camel",
        "/images/studio/37_home_lighting_1.jpg"
      ]
    ],
    "Solid Brushed Brass",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "home-slot-12",
    12,
    "Hand-Loomed Herringbone Wool Area Rug",
    "Maison Solène Home",
    1295,
    0,
    "home",
    "rugs",
    "home",
    [
      [
        "taupe",
        "/images/studio/38_home_rug_1.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-13",
    13,
    "Bordered Scottish Wool Woven Salon Rug",
    "Maison Solène Home",
    1450,
    0,
    "home",
    "rugs",
    "home",
    [
      [
        "khaki",
        "/images/studio/38_home_rug_2.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-14",
    14,
    "Atelier Home Room Spray — White Fig & Linen",
    "Maison Solène Home",
    145,
    0,
    "home",
    "fragrance",
    "one-size",
    [
      [
        "camel",
        "/images/studio/39_home_room_fragrance.jpg"
      ]
    ],
    "Grasse Fine Fragrance",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "gifts-slot-01",
    1,
    "Silk Twill Scarf & Signature Navy Gift Box Suite",
    "Solène Atelier",
    365,
    0,
    "gifts",
    "for-her",
    "one-size",
    [
      [
        "navy",
        "/images/studio/41_gift_scarf_box.jpg"
      ]
    ],
    "OEKO-TEX Certified",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "gifts-slot-02",
    2,
    "Atelier Taupe Calfskin Medallion Gift Handbag",
    "Solène Collection",
    1250,
    0,
    "gifts",
    "for-her",
    "one-size",
    [
      [
        "taupe",
        "/images/studio/05_leather_handbag__taupe.jpg"
      ],
      [
        "cognac",
        "/images/studio/05_leather_handbag.jpg"
      ],
      [
        "obsidian",
        "/images/studio/05_leather_handbag__obsidian.jpg"
      ],
      [
        "navy",
        "/images/studio/05_leather_handbag__navy.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "gifts-slot-03",
    3,
    "Heritage Eyewear & MS-Bar Loafer Gift Pairing",
    "Solène Collection",
    785,
    0,
    "gifts",
    "for-him",
    "one-size",
    [
      [
        "cognac",
        "/images/studio/43_gift_eyewear_loafer.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "gifts-slot-04",
    4,
    "Midnight Navy Calfskin Belt & Cardholder Gift Box",
    "Solène Atelier",
    315,
    0,
    "gifts",
    "for-him",
    "one-size",
    [
      [
        "navy",
        "/images/studio/25_men_belt_wallet__navy.jpg"
      ],
      [
        "cognac",
        "/images/studio/25_men_belt_wallet.jpg"
      ],
      [
        "obsidian",
        "/images/studio/25_men_belt_wallet__obsidian.jpg"
      ],
      [
        "burgundy",
        "/images/studio/25_men_belt_wallet__burgundy.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "gifts-slot-05",
    5,
    "Baby Midnight Navy Cashmere Keepsake Romper Box",
    "Solène Atelier",
    165,
    0,
    "gifts",
    "kids-gifts",
    "kids",
    [
      [
        "navy",
        "/images/studio/31_kids_baby_romper__navy.jpg"
      ],
      [
        "ivory",
        "/images/studio/31_kids_baby_romper.jpg"
      ],
      [
        "khaki",
        "/images/studio/31_kids_baby_romper__khaki.jpg"
      ],
      [
        "taupe",
        "/images/studio/31_kids_baby_romper__taupe.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "gifts-slot-06",
    6,
    "Girls Heritage Khaki Cable Dress Keepsake Box",
    "Maison Solène Polo",
    155,
    0,
    "gifts",
    "kids-gifts",
    "kids",
    [
      [
        "khaki",
        "/images/studio/29_kids_girls_dress__khaki.jpg"
      ],
      [
        "ivory",
        "/images/studio/29_kids_girls_dress.jpg"
      ],
      [
        "navy",
        "/images/studio/29_kids_girls_dress__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/29_kids_girls_dress__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-07",
    7,
    "Maison Solène Signature Navy Foil-Stamped Gift Suite",
    "Maison Solène Home",
    425,
    0,
    "gifts",
    "for-home",
    "one-size",
    [
      [
        "navy",
        "/images/studio/44_gift_hero_box.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "gifts-slot-08",
    8,
    "Bordeaux Burnished Calfskin Heritage Boot Gift Edition",
    "Solène Collection",
    665,
    0,
    "gifts",
    "leather-goods",
    "one-size",
    [
      [
        "burgundy",
        "/images/studio/26_men_boot__burgundy.jpg"
      ],
      [
        "cognac",
        "/images/studio/26_men_boot.jpg"
      ],
      [
        "obsidian",
        "/images/studio/26_men_boot__obsidian.jpg"
      ],
      [
        "taupe",
        "/images/studio/26_men_boot__taupe.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "gifts-slot-09",
    9,
    "Atelier Taupe Leather Chelsea Boot Presentation Edition",
    "Solène Atelier",
    615,
    0,
    "gifts",
    "leather-goods",
    "one-size",
    [
      [
        "taupe",
        "/images/studio/18_women_boot__taupe.jpg"
      ],
      [
        "obsidian",
        "/images/studio/18_women_boot.jpg"
      ],
      [
        "cognac",
        "/images/studio/18_women_boot__cognac.jpg"
      ],
      [
        "burgundy",
        "/images/studio/18_women_boot__burgundy.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-10",
    10,
    "Maison Solène Signature Boxed Gift Card — $250",
    "Maison Solène",
    250,
    0,
    "gifts",
    "gift-cards",
    "one-size",
    [
      [
        "navy",
        "/images/studio/40_gift_card_suite.jpg"
      ]
    ],
    "Complimentary Presentation",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "sale-slot-01",
    1,
    "Seasonal Edit: Stone Olive Belted Trench Coat",
    "Solène Atelier",
    625,
    895,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "olive",
        "/images/studio/02_outerwear_trench__olive.jpg"
      ],
      [
        "camel",
        "/images/studio/02_outerwear_trench.jpg"
      ],
      [
        "khaki",
        "/images/studio/02_outerwear_trench__khaki.jpg"
      ],
      [
        "navy",
        "/images/studio/02_outerwear_trench__navy.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-02",
    2,
    "Seasonal Edit: Heritage Khaki Stretch Mesh Polo",
    "Maison Solène Polo",
    88,
    125,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "khaki",
        "/images/studio/10_women_polo__khaki.jpg"
      ],
      [
        "ivory",
        "/images/studio/10_women_polo.jpg"
      ],
      [
        "navy",
        "/images/studio/10_women_polo__navy.jpg"
      ],
      [
        "burgundy",
        "/images/studio/10_women_polo__burgundy.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-03",
    3,
    "Seasonal Edit: Obsidian Cotton Oxford Shirt",
    "Maison Solène Polo",
    118,
    168,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "obsidian",
        "/images/studio/11_women_shirt__obsidian.jpg"
      ],
      [
        "ivory",
        "/images/studio/11_women_shirt.jpg"
      ],
      [
        "navy",
        "/images/studio/11_women_shirt__navy.jpg"
      ],
      [
        "taupe",
        "/images/studio/11_women_shirt__taupe.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-04",
    4,
    "Seasonal Edit: Atelier Taupe Pleated Midi Dress",
    "Solène Collection",
    418,
    598,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "taupe",
        "/images/studio/12_women_dress__taupe.jpg"
      ],
      [
        "navy",
        "/images/studio/12_women_dress.jpg"
      ],
      [
        "burgundy",
        "/images/studio/12_women_dress__burgundy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/12_women_dress__obsidian.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-05",
    5,
    "Seasonal Edit: Bordeaux Herringbone Wool Blazer",
    "Solène Atelier",
    485,
    695,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "burgundy",
        "/images/studio/13_women_blazer__burgundy.jpg"
      ],
      [
        "taupe",
        "/images/studio/13_women_blazer.jpg"
      ],
      [
        "navy",
        "/images/studio/13_women_blazer__navy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/13_women_blazer__obsidian.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-06",
    6,
    "Seasonal Edit: Bordeaux Cashmere Zip Hoodie",
    "Maison Solène Polo",
    174,
    248,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "burgundy",
        "/images/studio/14_women_sweatshirt__burgundy.jpg"
      ],
      [
        "taupe",
        "/images/studio/14_women_sweatshirt.jpg"
      ],
      [
        "ivory",
        "/images/studio/14_women_sweatshirt__ivory.jpg"
      ],
      [
        "navy",
        "/images/studio/14_women_sweatshirt__navy.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Weekend Resort",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-07",
    7,
    "Seasonal Edit: Stone Olive Wide-Leg Wool Trousers",
    "Solène Atelier",
    255,
    365,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "olive",
        "/images/studio/15_women_pants__olive.jpg"
      ],
      [
        "camel",
        "/images/studio/15_women_pants.jpg"
      ],
      [
        "obsidian",
        "/images/studio/15_women_pants__obsidian.jpg"
      ],
      [
        "navy",
        "/images/studio/15_women_pants__navy.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-08",
    8,
    "Seasonal Edit: Stone Olive Pleated Midi Skirt",
    "Solène Atelier",
    242,
    345,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "olive",
        "/images/studio/16_women_skirt__olive.jpg"
      ],
      [
        "burgundy",
        "/images/studio/16_women_skirt.jpg"
      ],
      [
        "navy",
        "/images/studio/16_women_skirt__navy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/16_women_skirt__obsidian.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-09",
    9,
    "Seasonal Edit: Warm Camel Stretch Mesh Polo",
    "Maison Solène Polo",
    88,
    125,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "camel",
        "/images/studio/03_men_polo__camel.jpg"
      ],
      [
        "navy",
        "/images/studio/03_men_polo.jpg"
      ],
      [
        "ivory",
        "/images/studio/03_men_polo__ivory.jpg"
      ],
      [
        "olive",
        "/images/studio/03_men_polo__olive.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-10",
    10,
    "Seasonal Edit: Obsidian Cashmere Quarter-Zip",
    "Solène Atelier",
    228,
    325,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "obsidian",
        "/images/studio/19_men_sweater__obsidian.jpg"
      ],
      [
        "taupe",
        "/images/studio/19_men_sweater.jpg"
      ],
      [
        "navy",
        "/images/studio/19_men_sweater__navy.jpg"
      ],
      [
        "ivory",
        "/images/studio/19_men_sweater__ivory.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-11",
    11,
    "Seasonal Edit: Stone Olive Italian Wool Overcoat",
    "Solène Collection",
    1045,
    1495,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "olive",
        "/images/studio/20_men_overcoat__olive.jpg"
      ],
      [
        "camel",
        "/images/studio/20_men_overcoat.jpg"
      ],
      [
        "navy",
        "/images/studio/20_men_overcoat__navy.jpg"
      ],
      [
        "obsidian",
        "/images/studio/20_men_overcoat__obsidian.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-12",
    12,
    "Seasonal Edit: Stone Olive Cotton Oxford Shirt",
    "Maison Solène Polo",
    108,
    155,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "olive",
        "/images/studio/21_men_shirt__olive.jpg"
      ],
      [
        "ivory",
        "/images/studio/21_men_shirt.jpg"
      ],
      [
        "navy",
        "/images/studio/21_men_shirt__navy.jpg"
      ],
      [
        "khaki",
        "/images/studio/21_men_shirt__khaki.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-13",
    13,
    "Seasonal Edit: Cream Ivory Tech Fleece Hoodie",
    "Maison Solène Polo",
    138,
    198,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "ivory",
        "/images/studio/22_men_hoodie__ivory.jpg"
      ],
      [
        "navy",
        "/images/studio/22_men_hoodie.jpg"
      ],
      [
        "obsidian",
        "/images/studio/22_men_hoodie__obsidian.jpg"
      ],
      [
        "olive",
        "/images/studio/22_men_hoodie__olive.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-14",
    14,
    "Seasonal Edit: Bordeaux Evening Tuxedo Jacket",
    "Solène Collection",
    1185,
    1695,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "burgundy",
        "/images/studio/23_men_suit__burgundy.jpg"
      ],
      [
        "navy",
        "/images/studio/23_men_suit.jpg"
      ],
      [
        "obsidian",
        "/images/studio/23_men_suit__obsidian.jpg"
      ],
      [
        "taupe",
        "/images/studio/23_men_suit__taupe.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-15",
    15,
    "Seasonal Edit: Atelier Taupe Tailored Chinos",
    "Maison Solène Polo",
    122,
    175,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "taupe",
        "/images/studio/24_men_pants__taupe.jpg"
      ],
      [
        "khaki",
        "/images/studio/24_men_pants.jpg"
      ],
      [
        "navy",
        "/images/studio/24_men_pants__navy.jpg"
      ],
      [
        "olive",
        "/images/studio/24_men_pants__olive.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-16",
    16,
    "Seasonal Edit: Boys Warm Camel Mesh Polo",
    "Maison Solène Polo",
    48,
    68,
    "sale",
    "kids-edit",
    "kids",
    [
      [
        "camel",
        "/images/studio/28_kids_boys_polo__camel.jpg"
      ],
      [
        "navy",
        "/images/studio/28_kids_boys_polo.jpg"
      ],
      [
        "ivory",
        "/images/studio/28_kids_boys_polo__ivory.jpg"
      ],
      [
        "olive",
        "/images/studio/28_kids_boys_polo__olive.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-17",
    17,
    "Seasonal Edit: Girls Bordeaux Cable Sweater Dress",
    "Maison Solène Polo",
    95,
    135,
    "sale",
    "kids-edit",
    "kids",
    [
      [
        "burgundy",
        "/images/studio/29_kids_girls_dress__burgundy.jpg"
      ],
      [
        "ivory",
        "/images/studio/29_kids_girls_dress.jpg"
      ],
      [
        "navy",
        "/images/studio/29_kids_girls_dress__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/29_kids_girls_dress__camel.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-18",
    18,
    "Seasonal Edit: Kids Obsidian Quilted Barn Jacket",
    "Maison Solène Polo",
    118,
    168,
    "sale",
    "kids-edit",
    "kids",
    [
      [
        "obsidian",
        "/images/studio/30_kids_outerwear__obsidian.jpg"
      ],
      [
        "olive",
        "/images/studio/30_kids_outerwear.jpg"
      ],
      [
        "navy",
        "/images/studio/30_kids_outerwear__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/30_kids_outerwear__camel.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-19",
    19,
    "Seasonal Edit: Heritage Khaki Kids Cardigan Set",
    "Solène Atelier",
    108,
    155,
    "sale",
    "kids-edit",
    "kids",
    [
      [
        "khaki",
        "/images/studio/04_kids_knitwear__khaki.jpg"
      ],
      [
        "ivory",
        "/images/studio/04_kids_knitwear.jpg"
      ],
      [
        "navy",
        "/images/studio/04_kids_knitwear__navy.jpg"
      ],
      [
        "camel",
        "/images/studio/04_kids_knitwear__camel.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-20",
    20,
    "Seasonal Edit: Atelier Taupe Leather Chelsea Boot",
    "Solène Collection",
    452,
    645,
    "sale",
    "accessories-edit",
    "one-size",
    [
      [
        "taupe",
        "/images/studio/26_men_boot__taupe.jpg"
      ],
      [
        "cognac",
        "/images/studio/26_men_boot.jpg"
      ],
      [
        "obsidian",
        "/images/studio/26_men_boot__obsidian.jpg"
      ],
      [
        "burgundy",
        "/images/studio/26_men_boot__burgundy.jpg"
      ]
    ],
    "LWG Gold Leather",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-21",
    21,
    "Seasonal Edit: Oatmeal Cashmere Fringe Throw",
    "Maison Solène Home",
    348,
    495,
    "sale",
    "home-edit",
    "home",
    [
      [
        "camel",
        "/images/studio/39_home_cashmere_edit.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ]
];

function getOrigin(cert: string, sub: string): string {
  if (sub === 'watches') return 'Crafted in Switzerland';
  if (sub === 'fragrance') return 'Crafted in Grasse, France';
  if (sub === 'gift-cards') return 'Complimentary Express Delivery';
  if (cert.includes('Cashmere')) return 'Crafted in Scotland';
  return 'Crafted in Italy';
}

function getCare(sizePreset: SizePreset, sub: string): string {
  if (sub === 'gift-cards') return 'Redeemable online and at all Maison Solène boutiques.';
  if (sub === 'fragrance') return 'Store upright away from direct sunlight.';
  if (sub === 'watches') return 'Wipe case gently with a soft chamois cloth.';
  if (sizePreset === 'shoes') return 'Brush gently and store in provided dust bags.';
  if (sizePreset === 'one-size') return 'Wipe gently with a soft dry cloth.';
  return 'Hand wash cold or specialist dry clean.';
}

export const CATALOG_521_SEEDS: SeedProduct[] = RAW_521_TUPLES.map((t, idx) => {
  const [
    id,
    slotNumber,
    title,
    collection,
    price,
    orig,
    department,
    subcategory,
    sizePreset,
    colorVariants,
    materialCert,
    styleTag,
    badge,
  ] = t;

  const primaryImage = colorVariants[0][1];
  const isCentered = primaryImage.startsWith('/images/studio/') || primaryImage.startsWith('/images/brand/');
  const imagePosition = isCentered ? 'center center' : 'center 18%';
  const rating = Number((4.8 + ((idx % 3) * 0.1)).toFixed(1));

  return {
    id,
    slotNumber,
    title,
    collection,
    price,
    originalPrice: orig > 0 ? orig : undefined,
    department,
    subcategory,
    sizePreset,
    swatchKeys: colorVariants.map(([key]) => key),
    swatchVariants: colorVariants.map(([key, img]) => ({
      key,
      image: img,
      imagePosition: img.startsWith('/images/studio/') || img.startsWith('/images/brand/') ? 'center center' : 'center 18%',
    })),
    extraColorCount: 0,
    image: primaryImage,
    altImage: primaryImage,
    imagePosition,
    altImagePosition: imagePosition,
    gallery: [
      { src: primaryImage, label: 'Full Studio View', position: imagePosition, scale: 1 },
      { src: primaryImage, label: 'Upper Silhouette & MS Crest', position: 'center 34%', scale: 1.38 },
      { src: primaryImage, label: 'Tailoring & Drape Detail', position: 'center 56%', scale: 1.44 },
      { src: primaryImage, label: 'Fabric & Finish Close-Up', position: 'center 42%', scale: 1.62 },
    ],
    description: `${title} from ${collection}—crafted in ${materialCert.toLowerCase()} with refined ${styleTag.toLowerCase()} proportions and finished with our signature champagne-gold and antique brushed brass MS monogram.`,
    details: [
      `Tailored ${styleTag.toLowerCase()} silhouette from ${collection}.`,
      `Certified ${materialCert} craftsmanship with hand-finished seams.`,
      'Finished with the signature intertwined Maison Solène MS crest.',
      'Complimentary shipping and optional signature navy gift-box presentation.',
    ],
    care: getCare(sizePreset, subcategory),
    origin: getOrigin(materialCert, subcategory),
    badge: badge || undefined,
    materialCert,
    styleTag,
    rating: Math.min(5.0, rating),
    reviews: CATALOG_REVIEWS,
  };
});
