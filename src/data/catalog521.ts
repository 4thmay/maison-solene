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
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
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
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "cognac",
        "/images/catalog/women-coats-14436103.jpg"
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
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-dresses-41416072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-dresses-8011893.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-04",
    4,
    "Diamond-Quilted Equestrian Vest",
    "Solène Collection",
    348,
    0,
    "women",
    "jackets",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "cognac",
        "/images/catalog/women-coats-14436103.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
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
        "ivory",
        "/images/catalog/women-blazers-18054143.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-blazers-19673472.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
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
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-07",
    7,
    "Skinny Fit Stretch Cotton Mesh Polo",
    "Maison Solène Polo",
    118,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-polo-19393057.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-polo-32814702.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-polo-7648304.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-08",
    8,
    "Classic Fit Piqué Crest Polo",
    "Solène Atelier",
    148,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-polo-32814702.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-polo-7648304.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-polo-19393057.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "women-slot-09",
    9,
    "Ribbed Merino-Silk Knit Polo",
    "Maison Solène Polo",
    178,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-polo-7648304.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-polo-19393057.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-polo-32814702.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-10",
    10,
    "Atelier Pure Cashmere Crewneck",
    "Maison Solène",
    298,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-11",
    11,
    "Scottish Four-Ply Cashmere Turtleneck",
    "Maison Solène Polo",
    328,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-12",
    12,
    "Relaxed Fit Striped Cotton Oxford Shirt",
    "Maison Solène Polo",
    188,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-shirts-4945036.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-shirts-7682241.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-shirts-30809030.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-13",
    13,
    "Mulberry Silk Charmeuse Tie-Neck Blouse",
    "Solène Collection",
    218,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/women-shirts-7682241.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-shirts-30809030.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-shirts-4945036.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-14",
    14,
    "Belgian Linen Camp-Collar Shirt",
    "Maison Solène",
    248,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-shirts-30809030.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-shirts-4945036.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-shirts-7682241.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-15",
    15,
    "Silk-Cady Draped Column Evening Gown",
    "Solène Atelier",
    528,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-dresses-41416072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-dresses-8011893.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    "TRENDING"
  ],
  [
    "women-slot-16",
    16,
    "Cashmere-Blend Belted Shirtdress",
    "Maison Solène Polo",
    558,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/women-dresses-8011893.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-dresses-41416072.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-17",
    17,
    "Double-Faced Camel Cashmere Chalet Coat",
    "Maison Solène",
    855,
    0,
    "women",
    "jackets",
    "apparel",
    [
      [
        "cognac",
        "/images/catalog/women-coats-14436103.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-18",
    18,
    "Double-Breasted Navy Barathea Blazer",
    "Solène Collection",
    675,
    0,
    "women",
    "blazers",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-blazers-19673472.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-blazers-18054143.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-19",
    19,
    "Cashmere-Blend Crest Zip Hoodie",
    "Maison Solène Polo",
    195,
    0,
    "women",
    "sweatshirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-loungewear-7480089.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-loungewear-5734213.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "women-slot-20",
    20,
    "Fleece-Back Monogram Crewneck Sweatshirt",
    "Maison Solène",
    225,
    0,
    "women",
    "sweatshirts",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-loungewear-5734213.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-loungewear-7480089.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-21",
    21,
    "Wide-Leg Double-Pleated Wool Crepe Trousers",
    "Solène Collection",
    295,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-bottoms-31400265.jpg"
      ],
      [
        "olive",
        "/images/catalog/women-bottoms-18532851.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-22",
    22,
    "High-Rise Heritage Straight Selvedge Jeans",
    "Maison Solène Polo",
    325,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "olive",
        "/images/catalog/women-bottoms-18532851.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-bottoms-31400265.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "women-slot-23",
    23,
    "Pleated Virgin Wool-Silk Midi Skirt",
    "Solène Collection",
    345,
    0,
    "women",
    "skirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-bottoms-18399942.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-24",
    24,
    "Atelier Grained Calfskin East-West Tote",
    "Solène Atelier",
    1010,
    0,
    "women",
    "bags",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-25",
    25,
    "Sand Suede MS-Bar Penny Loafer",
    "Maison Solène",
    545,
    0,
    "women",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-26",
    26,
    "Jacquard MS Monogram Silk Twill Scarf",
    "Maison Solène",
    245,
    0,
    "women",
    "accessories",
    "one-size",
    [
      [
        "ivory",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-27",
    27,
    "Solène Atelier Eau de Parfum — 100 ml",
    "Solène Collection",
    175,
    0,
    "women",
    "fragrance",
    "one-size",
    [
      [
        "camel",
        "/images/catalog/men-perfume-12402366.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ]
    ],
    "Botanical Essence",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-28",
    28,
    "Solène Rose & Cashmere Discovery Coffret",
    "Solène Atelier",
    205,
    0,
    "women",
    "fragrance",
    "one-size",
    [
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-perfume-12402366.jpg"
      ]
    ],
    "Botanical Essence",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-29",
    29,
    "Cashmere-Blend Long-Sleeve Polo",
    "Solène Atelier",
    208,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-polo-19393057.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-polo-32814702.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-polo-7648304.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "women-slot-30",
    30,
    "Tipped Collar Interlock Polo",
    "Maison Solène Polo",
    133,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-polo-32814702.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-polo-7648304.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-polo-19393057.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-31",
    31,
    "Relaxed Linen-Cotton Polo Shirt",
    "Solène Atelier",
    163,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-polo-7648304.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-polo-19393057.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-polo-32814702.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-32",
    32,
    "Relaxed Fisherman Cable Cardigan",
    "Solène Atelier",
    358,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-33",
    33,
    "Ribbed Cashmere Funnel-Neck Pullover",
    "Maison Solène",
    283,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-34",
    34,
    "Button-Shoulder Nautical Merino Sweater",
    "Maison Solène Polo",
    313,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-35",
    35,
    "Crisp Italian Poplin Tailored Shirt",
    "Maison Solène Polo",
    278,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-shirts-4945036.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-shirts-7682241.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-shirts-30809030.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-36",
    36,
    "French-Cuff Silk Georgette Blouse",
    "Solène Collection",
    203,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/women-shirts-7682241.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-shirts-30809030.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-shirts-4945036.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "women-slot-37",
    37,
    "Garment-Dyed Classic Oxford Button-Down",
    "Maison Solène",
    233,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-shirts-30809030.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-shirts-4945036.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-shirts-7682241.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-38",
    38,
    "Tailored Navy Wool Crepe Sheath Dress",
    "Solène Collection",
    588,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-dresses-41416072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-dresses-8011893.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-39",
    39,
    "Off-Shoulder Velvet Cocktail Midi Dress",
    "Solène Atelier",
    513,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-dresses-41416072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-dresses-8011893.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-40",
    40,
    "Knife-Pleated Mulberry Silk Day Dress",
    "Maison Solène Polo",
    543,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/women-dresses-8011893.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-dresses-41416072.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-41",
    41,
    "Belted Alpaca-Wool Wrap Overcoat",
    "Solène Atelier",
    885,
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
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "cognac",
        "/images/catalog/women-coats-14436103.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-42",
    42,
    "Water-Repellent Raglan Storm Trench",
    "Solène Collection",
    810,
    0,
    "women",
    "jackets",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "cognac",
        "/images/catalog/women-coats-14436103.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-43",
    43,
    "Cropped Quilted Countryside Barn Jacket",
    "Maison Solène",
    840,
    0,
    "women",
    "jackets",
    "apparel",
    [
      [
        "cognac",
        "/images/catalog/women-coats-14436103.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "women-slot-44",
    44,
    "Ivory Virgin Wool Peak-Lapel Blazer",
    "Solène Atelier",
    705,
    0,
    "women",
    "blazers",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-blazers-18054143.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-blazers-19673472.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-45",
    45,
    "Charcoal Chalk-Stripe Wool Suit Jacket",
    "Solène Collection",
    735,
    0,
    "women",
    "blazers",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-blazers-19673472.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-blazers-18054143.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-46",
    46,
    "Oversized French Terry Lounge Hoodie",
    "Maison Solène Polo",
    255,
    0,
    "women",
    "sweatshirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-loungewear-7480089.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-loungewear-5734213.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "women-slot-47",
    47,
    "Double-Knit Half-Zip Resort Pullover",
    "Maison Solène",
    285,
    0,
    "women",
    "sweatshirts",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-loungewear-5734213.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-loungewear-7480089.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-48",
    48,
    "Tailored Italian Flannel Cigarette Pants",
    "Solène Atelier",
    355,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-bottoms-31400265.jpg"
      ],
      [
        "olive",
        "/images/catalog/women-bottoms-18532851.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-49",
    49,
    "Belted Paperbag-Waist Linen Trousers",
    "Solène Collection",
    385,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "olive",
        "/images/catalog/women-bottoms-18532851.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-bottoms-31400265.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-50",
    50,
    "Bias-Cut Mulberry Silk Satin Midi Skirt",
    "Solène Collection",
    405,
    0,
    "women",
    "skirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-bottoms-18399942.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    "TRENDING"
  ],
  [
    "women-slot-51",
    51,
    "Solène Mini Turn-Lock Crossbody Bag",
    "Solène Collection",
    1040,
    0,
    "women",
    "bags",
    "one-size",
    [
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-52",
    52,
    "Saddle-Stitched Calfskin Shoulder Bag",
    "Solène Atelier",
    1070,
    0,
    "women",
    "bags",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-53",
    53,
    "Cognac Calfskin Equestrian Riding Boot",
    "Solène Atelier",
    575,
    0,
    "women",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-54",
    54,
    "Scottish Cashmere Fringed Winter Stole",
    "Solène Collection",
    335,
    0,
    "women",
    "accessories",
    "one-size",
    [
      [
        "ivory",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-55",
    55,
    "Solène Iris Blanc Extrait — 50 ml",
    "Solène Collection",
    235,
    0,
    "women",
    "fragrance",
    "one-size",
    [
      [
        "camel",
        "/images/catalog/men-perfume-12402366.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ]
    ],
    "Botanical Essence",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-56",
    56,
    "Solène Bergamot & Amber Body Oil",
    "Solène Atelier",
    265,
    0,
    "women",
    "fragrance",
    "one-size",
    [
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-perfume-12402366.jpg"
      ]
    ],
    "Botanical Essence",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-57",
    57,
    "Sleeveless Heritage Piqué Polo",
    "Maison Solène Polo",
    193,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-polo-19393057.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-polo-32814702.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-polo-7648304.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "women-slot-58",
    58,
    "Cable-Knit Cashmere Polo Top",
    "Solène Atelier",
    118,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-polo-32814702.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-polo-7648304.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-polo-19393057.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-59",
    59,
    "Cropped Ribbed Studio Polo",
    "Maison Solène Polo",
    148,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-polo-7648304.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-polo-19393057.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-polo-32814702.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-60",
    60,
    "Chunky Brioche-Stitch Cashmere Knit",
    "Solène Atelier",
    343,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-61",
    61,
    "Fine-Gauge Silk-Cashmere Twinset",
    "Maison Solène",
    268,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-62",
    62,
    "Saddle-Shoulder Shetland Wool Crewneck",
    "Maison Solène Polo",
    298,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-63",
    63,
    "Pleated-Bib Evening Tuxedo Shirt",
    "Maison Solène Polo",
    263,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-shirts-4945036.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-shirts-7682241.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-shirts-30809030.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-64",
    64,
    "Oversized Resort Linen Tunic Shirt",
    "Solène Collection",
    188,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/women-shirts-7682241.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-shirts-30809030.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-shirts-4945036.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "women-slot-65",
    65,
    "Pintuck Organic Cotton Voile Blouse",
    "Maison Solène",
    218,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-shirts-30809030.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-shirts-4945036.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-shirts-7682241.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-66",
    66,
    "Cable-Knit Cashmere Turtleneck Dress",
    "Solène Collection",
    573,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-dresses-41416072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-dresses-8011893.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-67",
    67,
    "Double-Breasted Blazer Mini Dress",
    "Solène Atelier",
    498,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-dresses-41416072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-dresses-8011893.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-68",
    68,
    "Linen-Silk Belted Resort Midi Dress",
    "Maison Solène Polo",
    528,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/women-dresses-8011893.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-dresses-41416072.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-69",
    69,
    "Italian Virgin Wool Chesterfield Coat",
    "Solène Atelier",
    870,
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
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "cognac",
        "/images/catalog/women-coats-14436103.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-70",
    70,
    "Shearling-Collar Suede Aviator Jacket",
    "Solène Collection",
    795,
    0,
    "women",
    "jackets",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "cognac",
        "/images/catalog/women-coats-14436103.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-71",
    71,
    "Longline Cashmere-Blend Car Coat",
    "Maison Solène",
    825,
    0,
    "women",
    "jackets",
    "apparel",
    [
      [
        "cognac",
        "/images/catalog/women-coats-14436103.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "women-slot-72",
    72,
    "Belgian Linen Relaxed Double-Breasted Blazer",
    "Solène Atelier",
    660,
    0,
    "women",
    "blazers",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-blazers-18054143.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-blazers-19673472.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-73",
    73,
    "Velvet Evening Tuxedo Dinner Jacket",
    "Solène Collection",
    690,
    0,
    "women",
    "blazers",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-blazers-19673472.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-blazers-18054143.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-74",
    74,
    "Brushed Cotton-Cashmere Track Sweatshirt",
    "Maison Solène Polo",
    210,
    0,
    "women",
    "sweatshirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-loungewear-7480089.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-loungewear-5734213.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-75",
    75,
    "Relaxed Raglan Heritage Fleece Crewneck",
    "Maison Solène",
    240,
    0,
    "women",
    "sweatshirts",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-loungewear-5734213.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-loungewear-7480089.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "women-slot-76",
    76,
    "Stretch Cotton Twill Slim Ankle Chinos",
    "Maison Solène Polo",
    310,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-bottoms-31400265.jpg"
      ],
      [
        "olive",
        "/images/catalog/women-bottoms-18532851.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-77",
    77,
    "Ivory Wool-Silk Palazzo Evening Pants",
    "Solène Atelier",
    340,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "olive",
        "/images/catalog/women-bottoms-18532851.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-bottoms-31400265.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-78",
    78,
    "Herringbone Wool Wrap Mini Skirt",
    "Solène Collection",
    360,
    0,
    "women",
    "skirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-bottoms-18399942.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    "TRENDING"
  ],
  [
    "women-slot-79",
    79,
    "Structured Suede Top-Handle Satchel",
    "Solène Collection",
    995,
    0,
    "women",
    "bags",
    "one-size",
    [
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-80",
    80,
    "Canvas & Bridle Leather Weekender Tote",
    "Solène Atelier",
    1025,
    0,
    "women",
    "bags",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-81",
    81,
    "Bordeaux Suede Pointed-Toe Atelier Pump",
    "Solène Collection",
    605,
    0,
    "women",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-82",
    82,
    "Silk-Lined Lambskin Driving Gloves",
    "Maison Solène",
    320,
    0,
    "women",
    "accessories",
    "one-size",
    [
      [
        "ivory",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-83",
    83,
    "Striped Côte d’Azur Mesh Polo",
    "Solène Atelier",
    178,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-polo-19393057.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-polo-32814702.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-polo-7648304.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-84",
    84,
    "Open-Placket Silk-Cotton Polo",
    "Maison Solène Polo",
    208,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-polo-32814702.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-polo-7648304.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-polo-19393057.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-85",
    85,
    "Heathered Fine-Gauge Knit Polo",
    "Solène Atelier",
    133,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-polo-7648304.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-polo-19393057.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-polo-32814702.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "women-slot-86",
    86,
    "Belted Cashmere Wrap Cardigan",
    "Solène Atelier",
    328,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-87",
    87,
    "Mock-Neck Ribbed Merino Sweater",
    "Maison Solène",
    358,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-88",
    88,
    "Cropped Cable-Knit Bolero Cardigan",
    "Maison Solène Polo",
    283,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-89",
    89,
    "Brushed Cotton Twill Safari Shirt",
    "Maison Solène Polo",
    248,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-shirts-4945036.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-shirts-7682241.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-shirts-30809030.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-90",
    90,
    "Mandarin-Collar Heavy Silk Shirt",
    "Solène Collection",
    278,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/women-shirts-7682241.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-shirts-30809030.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-shirts-4945036.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-91",
    91,
    "Contrast-Stitch Chambray Atelier Shirt",
    "Maison Solène",
    203,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-shirts-30809030.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-shirts-4945036.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-shirts-7682241.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-92",
    92,
    "Satin Bias-Cut Evening Slip Dress",
    "Solène Collection",
    558,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-dresses-41416072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-dresses-8011893.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    "TRENDING"
  ],
  [
    "women-slot-93",
    93,
    "Cotton Piqué Heritage Polo Dress",
    "Solène Atelier",
    588,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-dresses-41416072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-dresses-8011893.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-94",
    94,
    "Sleeveless Structured Wool A-Line Dress",
    "Maison Solène Polo",
    513,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/women-dresses-8011893.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-dresses-41416072.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-95",
    95,
    "Down-Filled Matte-Shell Alpine Parka",
    "Solène Atelier",
    855,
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
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "cognac",
        "/images/catalog/women-coats-14436103.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-96",
    96,
    "Single-Breasted Houndstooth Wool Coat",
    "Solène Collection",
    885,
    0,
    "women",
    "jackets",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "cognac",
        "/images/catalog/women-coats-14436103.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-97",
    97,
    "Waxed Cotton Belted Field Jacket",
    "Maison Solène",
    810,
    0,
    "women",
    "jackets",
    "apparel",
    [
      [
        "cognac",
        "/images/catalog/women-coats-14436103.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-98",
    98,
    "Camel Cashmere-Blend Single-Breasted Blazer",
    "Solène Atelier",
    720,
    0,
    "women",
    "blazers",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-blazers-18054143.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-blazers-19673472.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-99",
    99,
    "Houndstooth Italian Tweed Riding Jacket",
    "Solène Collection",
    645,
    0,
    "women",
    "blazers",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-blazers-19673472.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-blazers-18054143.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "women-slot-100",
    100,
    "Rib-Trimmed Travel Cashmere Hoodie",
    "Maison Solène Polo",
    270,
    0,
    "women",
    "sweatshirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-loungewear-7480089.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-loungewear-5734213.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "women-slot-101",
    101,
    "Quarter-Zip Interlock Club Sweatshirt",
    "Maison Solène",
    195,
    0,
    "women",
    "sweatshirts",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-loungewear-5734213.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-loungewear-7480089.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-102",
    102,
    "Dark Indigo Japanese Selvedge Bootcut Jeans",
    "Solène Collection",
    370,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-bottoms-31400265.jpg"
      ],
      [
        "olive",
        "/images/catalog/women-bottoms-18532851.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-103",
    103,
    "Relaxed Cashmere-Blend Lounge Joggers",
    "Maison Solène Polo",
    295,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "olive",
        "/images/catalog/women-bottoms-18532851.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-bottoms-31400265.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-104",
    104,
    "Rib-Knit Cashmere Column Midi Skirt",
    "Solène Collection",
    420,
    0,
    "women",
    "skirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-bottoms-18399942.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-105",
    105,
    "Evening Box Clutch with Brushed Brass Clasp",
    "Solène Collection",
    1055,
    0,
    "women",
    "bags",
    "one-size",
    [
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-106",
    106,
    "Supple Pebbled Calfskin Bucket Bag",
    "Solène Atelier",
    980,
    0,
    "women",
    "bags",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "women-slot-107",
    107,
    "Polished Black Calfskin Driving Moccasin",
    "Maison Solène",
    635,
    0,
    "women",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-108",
    108,
    "Rib-Knit Cashmere Beanie & Scarf Duo",
    "Solène Collection",
    305,
    0,
    "women",
    "accessories",
    "one-size",
    [
      [
        "ivory",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-109",
    109,
    "Contrast-Trimmed Tennis Crest Polo",
    "Maison Solène Polo",
    163,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-polo-19393057.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-polo-32814702.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-polo-7648304.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-110",
    110,
    "Atelier Two-Ply Cashmere Polo",
    "Solène Atelier",
    193,
    0,
    "women",
    "polo-shirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-polo-32814702.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-polo-7648304.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-polo-19393057.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-111",
    111,
    "Oversized Chalet Cashmere Tunic",
    "Solène Atelier",
    313,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-112",
    112,
    "Pointelle Cotton-Cashmere Crewneck",
    "Maison Solène",
    343,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-113",
    113,
    "Brushed Mohair-Silk Blend Sweater",
    "Maison Solène Polo",
    268,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "women-slot-114",
    114,
    "Satin-Back Crepe Draped Blouse",
    "Maison Solène Polo",
    233,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-shirts-4945036.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-shirts-7682241.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-shirts-30809030.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-115",
    115,
    "Monogram-Pocket Crisp Poplin Shirt",
    "Solène Collection",
    263,
    0,
    "women",
    "shirts-blouses",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/women-shirts-7682241.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-shirts-30809030.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-shirts-4945036.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-116",
    116,
    "Draped Jersey Asymmetric Column Dress",
    "Solène Collection",
    543,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-dresses-41416072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-dresses-8011893.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-117",
    117,
    "Pleated Chiffon Atelier Dinner Dress",
    "Solène Atelier",
    573,
    0,
    "women",
    "dresses",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-dresses-41416072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/women-dresses-8011893.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-118",
    118,
    "Sculpted Cape-Sleeve Wool Overcoat",
    "Solène Atelier",
    840,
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
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "cognac",
        "/images/catalog/women-coats-14436103.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-119",
    119,
    "Reversible Double-Faced Cashmere Coat",
    "Solène Collection",
    870,
    0,
    "women",
    "jackets",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "cognac",
        "/images/catalog/women-coats-14436103.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-120",
    120,
    "Crisp Ivory Crepe Collarless Jacket",
    "Solène Atelier",
    675,
    0,
    "women",
    "blazers",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-blazers-18054143.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-blazers-19673472.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "women-slot-121",
    121,
    "Tailored Gabardine Crest-Button Blazer",
    "Solène Collection",
    705,
    0,
    "women",
    "blazers",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/women-blazers-19673472.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-blazers-18054143.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-122",
    122,
    "Soft-Washed Garment-Dyed Sweatshirt",
    "Maison Solène Polo",
    225,
    0,
    "women",
    "sweatshirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-loungewear-7480089.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-loungewear-5734213.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "women-slot-123",
    123,
    "Atelier Cropped Zip-Front Lounge Jacket",
    "Maison Solène",
    255,
    0,
    "women",
    "sweatshirts",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-loungewear-5734213.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-loungewear-7480089.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "women-slot-124",
    124,
    "High-Waist Cavalry Twill Riding Pants",
    "Solène Atelier",
    325,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-bottoms-31400265.jpg"
      ],
      [
        "olive",
        "/images/catalog/women-bottoms-18532851.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-125",
    125,
    "Ecru Raw-Edge Straight Cotton Jeans",
    "Solène Collection",
    355,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "olive",
        "/images/catalog/women-bottoms-18532851.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-bottoms-31400265.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-126",
    126,
    "Quilted Lambskin Chain-Strap Shoulder Bag",
    "Solène Collection",
    1010,
    0,
    "women",
    "bags",
    "one-size",
    [
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-127",
    127,
    "Monogram-Embossed Leather Document Portfolio",
    "Solène Atelier",
    1040,
    0,
    "women",
    "bags",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "women-slot-128",
    128,
    "Ankle-Strap Satin Evening Sandal",
    "Solène Atelier",
    560,
    0,
    "women",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-129",
    129,
    "Heirloom Argyle Merino Pullover",
    "Solène Atelier",
    298,
    0,
    "women",
    "sweaters",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/women-knit-6073526.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-knit-6995900.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-130",
    130,
    "Fluid Double-Faced Satin Evening Trousers",
    "Maison Solène Polo",
    385,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-bottoms-31400265.jpg"
      ],
      [
        "olive",
        "/images/catalog/women-bottoms-18532851.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-131",
    131,
    "Cropped Tailored Pinstripe Wool Trousers",
    "Solène Atelier",
    310,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "olive",
        "/images/catalog/women-bottoms-18532851.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-bottoms-31400265.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-132",
    132,
    "Camel Cashmere-Blend Pencil Skirt",
    "Solène Atelier",
    375,
    0,
    "women",
    "skirts",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-bottoms-18399942.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-133",
    133,
    "Shearling-Lined Suede Chalet Boot",
    "Solène Collection",
    590,
    0,
    "women",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-134",
    134,
    "Tortoiseshell Acetate MS Temple Sunglasses",
    "Solène Collection",
    275,
    0,
    "women",
    "accessories",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "ivory",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "women-slot-135",
    135,
    "Corduroy High-Rise Wide-Leg Pants",
    "Solène Collection",
    340,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-bottoms-31400265.jpg"
      ],
      [
        "olive",
        "/images/catalog/women-bottoms-18532851.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-136",
    136,
    "Classic Pleated Khaki Gabardine Trousers",
    "Maison Solène Polo",
    370,
    0,
    "women",
    "pants",
    "apparel",
    [
      [
        "olive",
        "/images/catalog/women-bottoms-18532851.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-bottoms-31400265.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-137",
    137,
    "A-Line Organic Cotton Gabardine Skirt",
    "Solène Atelier",
    435,
    0,
    "women",
    "skirts",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-bottoms-18399942.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-138",
    138,
    "Pointed-Toe Nappa Leather Ballet Flat",
    "Maison Solène",
    620,
    0,
    "women",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-139",
    139,
    "Brushed Brass MS Chain-Link Bracelet",
    "Maison Solène",
    260,
    0,
    "women",
    "accessories",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "ivory",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-140",
    140,
    "Knife-Pleated Obsidian Crepe Maxi Skirt",
    "Solène Atelier",
    390,
    0,
    "women",
    "skirts",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-bottoms-18399942.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-141",
    141,
    "Stacked-Heel Burnished Chelsea Boot",
    "Solène Atelier",
    545,
    0,
    "women",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "women-slot-142",
    142,
    "Cat-Eye Havana Bio-Acetate Sunglasses",
    "Solène Collection",
    245,
    0,
    "women",
    "accessories",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "ivory",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-143",
    143,
    "Tailored Belted Linen Midi Skirt",
    "Solène Atelier",
    345,
    0,
    "women",
    "skirts",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/women-bottoms-18399942.jpg"
      ]
    ],
    "Responsible Wool",
    "Evening",
    ""
  ],
  [
    "women-slot-144",
    144,
    "Two-Tone Canvas & Calfskin Espadrille",
    "Solène Collection",
    575,
    0,
    "women",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-145",
    145,
    "Slingback Kitten-Heel Calfskin Pump",
    "Maison Solène",
    605,
    0,
    "women",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "women-slot-146",
    146,
    "Cognac Calfskin MS Engraved Belt",
    "Maison Solène",
    305,
    0,
    "women",
    "accessories",
    "one-size",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "ivory",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "women-slot-147",
    147,
    "Slim Calfskin Reversible Dress Belt",
    "Solène Collection",
    290,
    0,
    "women",
    "accessories",
    "one-size",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "ivory",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "women-slot-148",
    148,
    "Grained Leather Zip Cardholder",
    "Maison Solène",
    275,
    0,
    "women",
    "accessories",
    "one-size",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "ivory",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "men-slot-01",
    1,
    "Estate-Rib Cashmere Quarter-Zip Pullover",
    "Solène Atelier",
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
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "men-slot-02",
    2,
    "Double-Breasted Italian Wool-Cashmere Overcoat",
    "Solène Atelier",
    1390,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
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
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-04",
    4,
    "Midnight Navy Super 150s Tuxedo Suit",
    "Solène Atelier",
    1295,
    0,
    "men",
    "tailoring",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-suit-15442084.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-suit-35466546.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-suit-36521175.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-05",
    5,
    "Classic Fit Soft Interlock Polo Shirt",
    "Solène Atelier",
    155,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-06",
    6,
    "Heavyweight Striped Heritage Rugby Shirt",
    "Maison Solène Polo",
    185,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-07",
    7,
    "Cable-Knit Scottish Cashmere Crewneck",
    "Maison Solène",
    328,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-08",
    8,
    "Shawl-Collar Merino Cable Cardigan",
    "Maison Solène Polo",
    358,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "men-slot-09",
    9,
    "Water-Repellent Gabardine Raglan Trench",
    "Solène Collection",
    925,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-10",
    10,
    "Diamond-Quilted Countryside Field Jacket",
    "Maison Solène",
    955,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-11",
    11,
    "Garment-Dyed Oxford Button-Down Shirt",
    "Maison Solène Polo",
    175,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-12",
    12,
    "Italian Poplin Spread-Collar Dress Shirt",
    "Solène Atelier",
    205,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-13",
    13,
    "Brushed Cotton-Twill Overshirt Jacket",
    "Maison Solène",
    235,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-14",
    14,
    "Double-Knit Tech Fleece Crest Hoodie",
    "Maison Solène Polo",
    198,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-hoodie-8830421.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-15",
    15,
    "Loopback Cotton-Cashmere Crewneck Sweatshirt",
    "Maison Solène",
    228,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-hoodie-8830421.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "TRENDING"
  ],
  [
    "men-slot-16",
    16,
    "Italian Barathea Double-Breasted Naval Blazer",
    "Solène Collection",
    1325,
    0,
    "men",
    "tailoring",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-suit-35466546.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-suit-36521175.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-suit-15442084.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-17",
    17,
    "Charcoal Flannel Chalk-Stripe Two-Piece Suit",
    "Solène Atelier",
    1355,
    0,
    "men",
    "tailoring",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-suit-36521175.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-suit-15442084.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-suit-35466546.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-18",
    18,
    "Stretch Cotton Twill Tailored Chino Pant",
    "Maison Solène Polo",
    245,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-19",
    19,
    "Italian Flannel Single-Pleat Dress Trousers",
    "Solène Atelier",
    275,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-20",
    20,
    "Calfskin Chelsea Dress Boot",
    "Solène Atelier",
    545,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "cognac",
        "/images/catalog/men-chinos-36553725.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-21",
    21,
    "Cognac Calfskin MS Plaque Belt",
    "Maison Solène",
    225,
    0,
    "men",
    "accessories",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-22",
    22,
    "Tortoiseshell Acetate Heritage Sunglasses",
    "Maison Solène",
    285,
    0,
    "men",
    "accessories",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-23",
    23,
    "Atelier Automatic Dress Watch — 39 mm",
    "Solène Atelier",
    2650,
    0,
    "men",
    "watches",
    "one-size",
    [
      [
        "cognac",
        "/images/catalog/men-watch-39640543.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-watch-29627442.jpg"
      ]
    ],
    "Swiss Caliber",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-24",
    24,
    "Stirrup Heritage Chronograph Watch — 41 mm",
    "Solène Collection",
    2680,
    0,
    "men",
    "watches",
    "one-size",
    [
      [
        "obsidian",
        "/images/catalog/men-watch-29627442.jpg"
      ],
      [
        "cognac",
        "/images/catalog/men-watch-39640543.jpg"
      ]
    ],
    "Swiss Caliber",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-25",
    25,
    "Solène Pour Homme Eau de Parfum — 100 ml",
    "Solène Collection",
    195,
    0,
    "men",
    "fragrance",
    "one-size",
    [
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-perfume-12402366.jpg"
      ]
    ],
    "Botanical Essence",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-26",
    26,
    "Solène Vetiver & Leather Parfum — 75 ml",
    "Solène Atelier",
    225,
    0,
    "men",
    "fragrance",
    "one-size",
    [
      [
        "camel",
        "/images/catalog/men-perfume-12402366.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ]
    ],
    "Botanical Essence",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-27",
    27,
    "Fine-Gauge Cashmere Long-Sleeve Knit Polo",
    "Solène Atelier",
    215,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-28",
    28,
    "Tipped-Collar Ribbed Cotton Knit Polo",
    "Maison Solène Polo",
    140,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-29",
    29,
    "Tailored Fit Mercerized Piqué Polo",
    "Solène Atelier",
    170,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-30",
    30,
    "Extra-Fine Merino Mock-Neck Sweater",
    "Solène Atelier",
    388,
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
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-31",
    31,
    "Half-Zip Fisherman Rib Wool Pullover",
    "Maison Solène",
    313,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-32",
    32,
    "Two-Ply Cashmere V-Neck Vest",
    "Maison Solène Polo",
    343,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-33",
    33,
    "Single-Breasted Camel Cashmere Topcoat",
    "Solène Atelier",
    985,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-34",
    34,
    "Suede Blouson Bomber Jacket",
    "Solène Collection",
    910,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-35",
    35,
    "Waxed Cotton Heritage Barn Coat",
    "Maison Solène",
    940,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-36",
    36,
    "Classic Fit Bengal-Stripe Oxford Shirt",
    "Maison Solène Polo",
    265,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-37",
    37,
    "Belgian Linen Relaxed Resort Shirt",
    "Solène Atelier",
    190,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-38",
    38,
    "Two-Ply Royal Twill Formal Dress Shirt",
    "Maison Solène",
    220,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-39",
    39,
    "Cashmere-Blend Full-Zip Track Jacket",
    "Maison Solène Polo",
    258,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-hoodie-8830421.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-40",
    40,
    "Heavyweight French Terry Pullover Hoodie",
    "Maison Solène",
    288,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-hoodie-8830421.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-41",
    41,
    "Oatmeal Herringbone Unstructured Sport Coat",
    "Solène Collection",
    1385,
    0,
    "men",
    "tailoring",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-suit-15442084.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-suit-35466546.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-suit-36521175.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-42",
    42,
    "Super 130s Navy Twill Single-Breasted Suit",
    "Solène Atelier",
    1310,
    0,
    "men",
    "tailoring",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-suit-35466546.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-suit-36521175.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-suit-15442084.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-43",
    43,
    "Camel Cashmere-Silk Tailored Sport Jacket",
    "Solène Collection",
    1340,
    0,
    "men",
    "tailoring",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-suit-36521175.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-suit-15442084.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-suit-35466546.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-44",
    44,
    "Selvedge Indigo Heritage Straight Jeans",
    "Maison Solène",
    305,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-45",
    45,
    "Double-Pleated Cavalry Twill Trousers",
    "Maison Solène Polo",
    335,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-46",
    46,
    "Goodyear-Welted Cap-Toe Oxford Shoe",
    "Solène Collection",
    605,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "cognac",
        "/images/catalog/men-chinos-36553725.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-47",
    47,
    "Seven-Fold Como Silk Grenadine Tie",
    "Solène Atelier",
    315,
    0,
    "men",
    "accessories",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-48",
    48,
    "Scottish Cashmere Ribbed Winter Scarf",
    "Solène Atelier",
    270,
    0,
    "men",
    "accessories",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-49",
    49,
    "Classic Dual-Time GMT Calfskin Watch",
    "Solène Atelier",
    2710,
    0,
    "men",
    "watches",
    "one-size",
    [
      [
        "cognac",
        "/images/catalog/men-watch-39640543.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-watch-29627442.jpg"
      ]
    ],
    "Swiss Caliber",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-50",
    50,
    "Ultra-Thin Champagne-Dial Dress Watch",
    "Solène Collection",
    2740,
    0,
    "men",
    "watches",
    "one-size",
    [
      [
        "obsidian",
        "/images/catalog/men-watch-29627442.jpg"
      ],
      [
        "cognac",
        "/images/catalog/men-watch-39640543.jpg"
      ]
    ],
    "Swiss Caliber",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "men-slot-51",
    51,
    "Solène Cedar & Bergamot Cologne — 100 ml",
    "Solène Collection",
    255,
    0,
    "men",
    "fragrance",
    "one-size",
    [
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-perfume-12402366.jpg"
      ]
    ],
    "Botanical Essence",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-52",
    52,
    "Solène Oud & Amber Reserve Extrait",
    "Solène Atelier",
    285,
    0,
    "men",
    "fragrance",
    "one-size",
    [
      [
        "camel",
        "/images/catalog/men-perfume-12402366.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ]
    ],
    "Botanical Essence",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-53",
    53,
    "Open-Collar Linen-Cotton Resort Polo",
    "Maison Solène Polo",
    200,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-54",
    54,
    "Garment-Dyed Vintage Wash Mesh Polo",
    "Solène Atelier",
    125,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-55",
    55,
    "Contrast-Placket Yacht Club Polo",
    "Maison Solène Polo",
    155,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-56",
    56,
    "Waffle-Knit Shetland Wool Crewneck",
    "Solène Atelier",
    373,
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
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-57",
    57,
    "Full-Zip Cashmere-Blend Track Cardigan",
    "Maison Solène",
    298,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "men-slot-58",
    58,
    "Textured Donegal Wool Turtleneck",
    "Maison Solène Polo",
    328,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-59",
    59,
    "Shearling-Lined Aviator Flight Jacket",
    "Solène Atelier",
    970,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-60",
    60,
    "Unstructured Wool-Cashmere Car Coat",
    "Solène Collection",
    895,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-61",
    61,
    "Down-Filled Matte-Nylon Alpine Parka",
    "Maison Solène",
    925,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-62",
    62,
    "Japanese Selvedge Chambray Work Shirt",
    "Maison Solène Polo",
    250,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-63",
    63,
    "Piqué-Front Evening Tuxedo Shirt",
    "Solène Atelier",
    175,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-64",
    64,
    "Soft-Brushed Tartan Flannel Shirt",
    "Maison Solène",
    205,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-65",
    65,
    "Garment-Dyed Vintage Raglan Sweatshirt",
    "Maison Solène Polo",
    213,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-hoodie-8830421.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-66",
    66,
    "Quarter-Zip Brushed Fleece Pullover",
    "Maison Solène",
    243,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-hoodie-8830421.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-67",
    67,
    "Houndstooth Italian Tweed Club Blazer",
    "Solène Atelier",
    1370,
    0,
    "men",
    "tailoring",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-suit-15442084.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-suit-35466546.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-suit-36521175.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-68",
    68,
    "Ivory Silk-Linen Summer Dinner Jacket",
    "Solène Collection",
    1295,
    0,
    "men",
    "tailoring",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-suit-35466546.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-suit-36521175.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-suit-15442084.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-69",
    69,
    "Glen-Plaid Virgin Wool Three-Piece Suit",
    "Solène Atelier",
    1325,
    0,
    "men",
    "tailoring",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-suit-36521175.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-suit-15442084.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-suit-35466546.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-70",
    70,
    "Garment-Dyed Slim-Fit Five-Pocket Corduroys",
    "Solène Atelier",
    260,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-71",
    71,
    "Belgian Linen Drawstring Resort Trousers",
    "Maison Solène",
    290,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-72",
    72,
    "Heritage Sand Suede MS-Bar Loafer",
    "Maison Solène",
    560,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "cognac",
        "/images/catalog/men-chinos-36553725.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-73",
    73,
    "Full-Grain Leather Bifold Billfold Wallet",
    "Maison Solène",
    300,
    0,
    "men",
    "accessories",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-74",
    74,
    "Cashmere-Lined Deerskin Dress Gloves",
    "Maison Solène",
    255,
    0,
    "men",
    "accessories",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-75",
    75,
    "Brushed Steel Regatta Diver Watch — 40 mm",
    "Solène Atelier",
    2665,
    0,
    "men",
    "watches",
    "one-size",
    [
      [
        "cognac",
        "/images/catalog/men-watch-39640543.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-watch-29627442.jpg"
      ]
    ],
    "Swiss Caliber",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-76",
    76,
    "Rose-Gold Bezel Moonphase Timepiece",
    "Solène Collection",
    2695,
    0,
    "men",
    "watches",
    "one-size",
    [
      [
        "obsidian",
        "/images/catalog/men-watch-29627442.jpg"
      ],
      [
        "cognac",
        "/images/catalog/men-watch-39640543.jpg"
      ]
    ],
    "Swiss Caliber",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-77",
    77,
    "Pour Homme Travel Atomizer Trio",
    "Solène Collection",
    210,
    0,
    "men",
    "fragrance",
    "one-size",
    [
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-perfume-12402366.jpg"
      ]
    ],
    "Botanical Essence",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-78",
    78,
    "Solène Citrus & Cypress Aftershave Balm",
    "Solène Atelier",
    240,
    0,
    "men",
    "fragrance",
    "one-size",
    [
      [
        "camel",
        "/images/catalog/men-perfume-12402366.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ]
    ],
    "Botanical Essence",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-79",
    79,
    "Short-Sleeve Silk-Cotton Sweater Polo",
    "Solène Atelier",
    185,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-80",
    80,
    "Long-Sleeve Cotton Piqué Crest Polo",
    "Maison Solène Polo",
    215,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-81",
    81,
    "Breathable Performance Golf Mesh Polo",
    "Solène Atelier",
    140,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-82",
    82,
    "Suede-Trimmed Quarter-Zip Cotton Pullover",
    "Solène Atelier",
    358,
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
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-83",
    83,
    "Silk-Cashmere Lightweight Summer Crewneck",
    "Maison Solène",
    388,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-84",
    84,
    "Double-Breasted Knitted Blazer Cardigan",
    "Maison Solène Polo",
    313,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-85",
    85,
    "Houndstooth Melton Wool Peacoat",
    "Solène Atelier",
    955,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-86",
    86,
    "Reversible Cashmere-Silk Travel Jacket",
    "Solène Collection",
    985,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-87",
    87,
    "Brushed Twill Safari Utility Jacket",
    "Maison Solène",
    910,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-88",
    88,
    "Micro-Check Non-Iron Poplin Shirt",
    "Maison Solène Polo",
    235,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-89",
    89,
    "Camp-Collar Silk-Linen Summer Shirt",
    "Solène Atelier",
    265,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-90",
    90,
    "Heavyweight Corduroy Overshirt",
    "Maison Solène",
    190,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-91",
    91,
    "Mock-Neck Double-Faced Travel Sweatshirt",
    "Maison Solène Polo",
    273,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-hoodie-8830421.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-92",
    92,
    "Suede-Trimmed Interlock Zip Hoodie",
    "Maison Solène",
    198,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-hoodie-8830421.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "TRENDING"
  ],
  [
    "men-slot-93",
    93,
    "Midnight Velvet Peak-Lapel Smoking Jacket",
    "Solène Collection",
    1355,
    0,
    "men",
    "tailoring",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-suit-15442084.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-suit-35466546.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-suit-36521175.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-94",
    94,
    "Unlined Travel-Wool Hopsack Blazer",
    "Solène Atelier",
    1385,
    0,
    "men",
    "tailoring",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-suit-35466546.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-suit-36521175.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-suit-15442084.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-95",
    95,
    "Black Barathea Formal Shawl-Collar Tuxedo",
    "Solène Collection",
    1310,
    0,
    "men",
    "tailoring",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-suit-36521175.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-suit-15442084.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-suit-35466546.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-96",
    96,
    "Super 130s Tropical Wool Formal Trousers",
    "Maison Solène Polo",
    320,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-97",
    97,
    "Ecru Japanese Selvedge Denim Jeans",
    "Solène Atelier",
    245,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-98",
    98,
    "Pebbled-Grain Countryside Brogue Boot",
    "Solène Atelier",
    620,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "cognac",
        "/images/catalog/men-chinos-36553725.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-99",
    99,
    "Hand-Rolled Silk Jacquard Pocket Square",
    "Solène Atelier",
    285,
    0,
    "men",
    "accessories",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-100",
    100,
    "Canvas & Saddle Leather Dopp Kit",
    "Solène Atelier",
    240,
    0,
    "men",
    "accessories",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-101",
    101,
    "Waffle-Knit Textured Lounge Polo",
    "Maison Solène Polo",
    170,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-102",
    102,
    "Heathered Merino-Silk Johnny Collar Polo",
    "Solène Atelier",
    200,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-103",
    103,
    "Double-Mercerized Evening Black Polo",
    "Maison Solène Polo",
    125,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-104",
    104,
    "Fair Isle Alpine Lambswool Sweater",
    "Solène Atelier",
    343,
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
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-105",
    105,
    "Ribbed Sea-Island Cotton Crewneck",
    "Maison Solène",
    373,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-106",
    106,
    "Brushed Alpaca Relaxed Cardigan",
    "Maison Solène Polo",
    298,
    0,
    "men",
    "sweaters",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "men-slot-107",
    107,
    "Storm-System Loro Wool Raincoat",
    "Solène Atelier",
    940,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-108",
    108,
    "Leather-Trimmed Corduroy Chore Coat",
    "Solène Collection",
    970,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-109",
    109,
    "Belted Alpaca-Wool Polo Overcoat",
    "Maison Solène",
    895,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-110",
    110,
    "Point-Collar Sea-Island Cotton Shirt",
    "Maison Solène Polo",
    220,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-111",
    111,
    "Tonal Herringbone Dress Shirt",
    "Solène Atelier",
    250,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-112",
    112,
    "Short-Sleeve Garment-Dyed Linen Shirt",
    "Maison Solène",
    175,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-113",
    113,
    "Striped Heritage Fleece Rugby Sweatshirt",
    "Maison Solène Polo",
    228,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-hoodie-8830421.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    "TRENDING"
  ],
  [
    "men-slot-114",
    114,
    "Relaxed Waffle-Knit Lounge Crewneck",
    "Maison Solène",
    258,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-hoodie-8830421.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-115",
    115,
    "Brushed Moleskin Countryside Trousers",
    "Maison Solène",
    275,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-116",
    116,
    "Cashmere-Blend Tailored Travel Joggers",
    "Maison Solène Polo",
    305,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-117",
    117,
    "Minimalist Italian Calfskin Low Sneaker",
    "Solène Collection",
    575,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "cognac",
        "/images/catalog/men-chinos-36553725.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-118",
    118,
    "Color-Blocked Regatta Rugby Shirt",
    "Solène Atelier",
    155,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-119",
    119,
    "Micro-Stripe Italian Jersey Polo",
    "Maison Solène Polo",
    185,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-120",
    120,
    "Atelier Two-Ply Cashmere Polo Shirt",
    "Solène Atelier",
    215,
    0,
    "men",
    "polo-shirts",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-polo-8422386.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-polo-8058966.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-121",
    121,
    "Heirloom Flag-Stitch Merino Pullover",
    "Solène Atelier",
    328,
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
        "obsidian",
        "/images/catalog/men-knitwear-11805711.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-knitwear-3938465.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "men-slot-122",
    122,
    "Lightweight Packable Nylon Windbreaker",
    "Solène Atelier",
    925,
    0,
    "men",
    "coats-jackets",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-overcoat-24838994.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-overcoat-1643025.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-123",
    123,
    "French-Cuff White Marcella Evening Shirt",
    "Maison Solène Polo",
    205,
    0,
    "men",
    "shirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-shirts-37825460.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-shirts-9587148.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-shirts-35406700.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-124",
    124,
    "Thermal-Lined Full-Zip Coastal Hoodie",
    "Maison Solène Polo",
    288,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-hoodie-8830421.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-125",
    125,
    "Atelier Monogrammed Cashmere Hoodie",
    "Maison Solène",
    213,
    0,
    "men",
    "sweatshirts",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-hoodie-8830421.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ]
    ],
    "Organic Cotton",
    "Weekend Resort",
    ""
  ],
  [
    "men-slot-126",
    126,
    "Classic Fit Pleated Khaki Chinos",
    "Solène Atelier",
    335,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-127",
    127,
    "Black Garment-Dyed Straight Jeans",
    "Maison Solène",
    260,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-128",
    128,
    "Lug-Sole Weatherproof Suede Chukka Boot",
    "Maison Solène",
    635,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "cognac",
        "/images/catalog/men-chinos-36553725.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-129",
    129,
    "Side-Tab Linen-Silk Tailored Trousers",
    "Maison Solène Polo",
    290,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-130",
    130,
    "Washed Utility Twill Cargo Pants",
    "Solène Atelier",
    320,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-131",
    131,
    "Grained Calfskin Eight-Slot Cardholder",
    "Solène Atelier",
    255,
    0,
    "men",
    "accessories",
    "one-size",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-132",
    132,
    "Pinstripe Flannel Double-Pleat Trousers",
    "Maison Solène",
    245,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ],
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-133",
    133,
    "Tailored Stretch-Gabardine Golf Trousers",
    "Maison Solène Polo",
    275,
    0,
    "men",
    "pants",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/men-chinos-9464625.jpg"
      ],
      [
        "khaki",
        "/images/catalog/men-chinos-36553725.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-134",
    134,
    "Reversible Dress Calfskin Buckle Belt",
    "Maison Solène",
    240,
    0,
    "men",
    "accessories",
    "one-size",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-135",
    135,
    "Unlined Suede Driving Moccasin",
    "Maison Solène",
    575,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "cognac",
        "/images/catalog/men-chinos-36553725.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-136",
    136,
    "Brushed Brass MS Engraved Tie Bar",
    "Solène Atelier",
    225,
    0,
    "men",
    "accessories",
    "one-size",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-137",
    137,
    "Burnished Cognac Double-Monk Strap",
    "Solène Atelier",
    635,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "cognac",
        "/images/catalog/men-chinos-36553725.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "men-slot-138",
    138,
    "Woven Elastic & Bridle Leather Belt",
    "Maison Solène",
    315,
    0,
    "men",
    "accessories",
    "one-size",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-139",
    139,
    "Hand-Sewn Leather Boat Shoe",
    "Solène Collection",
    590,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "cognac",
        "/images/catalog/men-chinos-36553725.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-140",
    140,
    "Patent Leather Formal Evening Slipper",
    "Maison Solène",
    545,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "cognac",
        "/images/catalog/men-chinos-36553725.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "men-slot-141",
    141,
    "Tassel-Front Suede Dress Loafer",
    "Solène Atelier",
    605,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "cognac",
        "/images/catalog/men-chinos-36553725.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "men-slot-142",
    142,
    "Velvet Monogrammed Evening Loafer",
    "Solène Collection",
    560,
    0,
    "men",
    "shoes",
    "shoes",
    [
      [
        "cognac",
        "/images/catalog/men-chinos-36553725.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-01",
    1,
    "Heirloom Cable-Knit Cotton-Cashmere Cardigan",
    "Maison Solène",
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
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "kids-baby-slot-02",
    2,
    "Boys Classic Cotton Mesh Polo Shirt",
    "Maison Solène Polo",
    92,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "kids-baby-slot-03",
    3,
    "Girls Cable-Knit Peplum Cotton Cardigan",
    "Maison Solène Polo",
    105,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-girls-5561135.jpg"
      ],
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-04",
    4,
    "Boys Estate-Rib Quarter-Zip Pullover",
    "Solène Atelier",
    122,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "olive",
        "/images/catalog/kids-boys-7848423.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-05",
    5,
    "Boys Tailored Twill Chino Trousers",
    "Maison Solène",
    152,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "olive",
        "/images/catalog/kids-boys-7848423.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-06",
    6,
    "Boys Naval Brass-Button Wool Blazer",
    "Maison Solène Polo",
    182,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "olive",
        "/images/catalog/kids-boys-7848423.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-07",
    7,
    "Girls Pleated Navy Velour Party Dress",
    "Solène Collection",
    135,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-girls-5561135.jpg"
      ],
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-08",
    8,
    "Girls Stretch Piqué Ruffle-Collar Polo",
    "Solène Atelier",
    165,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "kids-baby-slot-09",
    9,
    "Baby Heirloom Cashmere Cable Romper",
    "Solène Atelier",
    135,
    0,
    "kids-baby",
    "baby",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-baby-30654879.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-10",
    10,
    "Baby Organic Cotton Layette 4-Piece Gift Set",
    "Maison Solène",
    165,
    0,
    "kids-baby",
    "baby",
    "one-size",
    [
      [
        "khaki",
        "/images/catalog/kids-baby-30654879.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-11",
    11,
    "Baby Monogrammed Cashmere Receiving Blanket",
    "Solène Atelier",
    195,
    0,
    "kids-baby",
    "baby",
    "one-size",
    [
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-baby-30654879.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "kids-baby-slot-12",
    12,
    "Kids Cashmere Pom-Pom Beanie & Mittens Set",
    "Maison Solène",
    72,
    0,
    "kids-baby",
    "accessories",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Weekend Resort",
    ""
  ],
  [
    "kids-baby-slot-13",
    13,
    "Kids Bridle Leather MS Buckle Belt",
    "Maison Solène Polo",
    102,
    0,
    "kids-baby",
    "accessories",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Weekend Resort",
    ""
  ],
  [
    "kids-baby-slot-14",
    14,
    "Boys Striped Heritage Rugby Shirt",
    "Solène Atelier",
    107,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-15",
    15,
    "Boys Brushed Oxford Button-Down Shirt",
    "Maison Solène",
    137,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "olive",
        "/images/catalog/kids-boys-7848423.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "kids-baby-slot-16",
    16,
    "Boys Cable-Knit Cotton Crewneck Sweater",
    "Maison Solène Polo",
    167,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "olive",
        "/images/catalog/kids-boys-7848423.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-17",
    17,
    "Boys Diamond-Quilted Countryside Jacket",
    "Solène Atelier",
    92,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "olive",
        "/images/catalog/kids-boys-7848423.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-18",
    18,
    "Girls Belted Gabardine Mini Trench Coat",
    "Maison Solène Polo",
    195,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-girls-5561135.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-19",
    19,
    "Girls Cashmere-Blend Turtleneck Sweater",
    "Solène Collection",
    120,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-girls-5561135.jpg"
      ],
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-20",
    20,
    "Girls Tartan Wool Pleated Skirt",
    "Solène Atelier",
    150,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-girls-5561135.jpg"
      ],
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "kids-baby-slot-21",
    21,
    "Girls Eyelet Organic Cotton Blouse",
    "Maison Solène Polo",
    180,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-22",
    22,
    "Baby Cable-Knit Hooded Bunting Suit",
    "Maison Solène",
    225,
    0,
    "kids-baby",
    "baby",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-baby-30654879.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "kids-baby-slot-23",
    23,
    "Baby Embroidered Piqué Polo Bodysuit",
    "Solène Atelier",
    150,
    0,
    "kids-baby",
    "baby",
    "one-size",
    [
      [
        "khaki",
        "/images/catalog/kids-baby-30654879.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-24",
    24,
    "Baby Soft Merino Booties & Beanie Box",
    "Maison Solène",
    180,
    0,
    "kids-baby",
    "baby",
    "one-size",
    [
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-baby-30654879.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-25",
    25,
    "Kids Ribbed Merino Fringe Scarf",
    "Maison Solène",
    132,
    0,
    "kids-baby",
    "accessories",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Weekend Resort",
    ""
  ],
  [
    "kids-baby-slot-26",
    26,
    "Kids Canvas & Leather Heritage Backpack",
    "Maison Solène Polo",
    162,
    0,
    "kids-baby",
    "accessories",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Weekend Resort",
    ""
  ],
  [
    "kids-baby-slot-27",
    27,
    "Boys Double-Knit Fleece Crest Hoodie",
    "Maison Solène",
    122,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-28",
    28,
    "Boys Straight-Leg Indigo Denim Jeans",
    "Maison Solène Polo",
    152,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "olive",
        "/images/catalog/kids-boys-7848423.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-29",
    29,
    "Boys Merino V-Neck School Vest",
    "Solène Atelier",
    182,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "olive",
        "/images/catalog/kids-boys-7848423.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "kids-baby-slot-30",
    30,
    "Boys Tartan Poplin Holiday Shirt",
    "Maison Solène",
    107,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "olive",
        "/images/catalog/kids-boys-7848423.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-31",
    31,
    "Girls Quilted Barn Riding Vest",
    "Solène Collection",
    105,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-girls-5561135.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-32",
    32,
    "Girls Knit Polo Fit-and-Flare Dress",
    "Solène Atelier",
    135,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-girls-5561135.jpg"
      ],
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-33",
    33,
    "Girls Velvet Bow-Sash Holiday Gown",
    "Maison Solène Polo",
    165,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-girls-5561135.jpg"
      ],
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-34",
    34,
    "Girls Tailored Wool-Blend Pea Coat",
    "Solène Collection",
    195,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-35",
    35,
    "Baby Scalloped Cotton Knit Cardigan",
    "Solène Atelier",
    210,
    0,
    "kids-baby",
    "baby",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-baby-30654879.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-36",
    36,
    "Baby Velvet-Trimmed Holiday Footie",
    "Maison Solène",
    135,
    0,
    "kids-baby",
    "baby",
    "one-size",
    [
      [
        "khaki",
        "/images/catalog/kids-baby-30654879.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "kids-baby-slot-37",
    37,
    "Baby Heirloom Cashmere Christening Blanket",
    "Solène Atelier",
    165,
    0,
    "kids-baby",
    "baby",
    "one-size",
    [
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-baby-30654879.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-38",
    38,
    "Kids Cotton Twill Crest Baseball Cap",
    "Maison Solène",
    87,
    0,
    "kids-baby",
    "accessories",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Weekend Resort",
    "NEW ARRIVAL"
  ],
  [
    "kids-baby-slot-39",
    39,
    "Kids Silk-Blend Holiday Bow Tie",
    "Maison Solène Polo",
    117,
    0,
    "kids-baby",
    "accessories",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Weekend Resort",
    ""
  ],
  [
    "kids-baby-slot-40",
    40,
    "Boys Wool-Blend Toggle Duffle Coat",
    "Maison Solène Polo",
    137,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-41",
    41,
    "Boys Stretch-Cotton Dress Shorts",
    "Solène Atelier",
    167,
    0,
    "kids-baby",
    "boys",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "olive",
        "/images/catalog/kids-boys-7848423.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-42",
    42,
    "Girls Ribbed Lounge Hoodie & Jogger Set",
    "Solène Atelier",
    120,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-girls-5561135.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-43",
    43,
    "Girls Smocked Floral Cotton Day Dress",
    "Maison Solène Polo",
    150,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-girls-5561135.jpg"
      ],
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "kids-baby-slot-44",
    44,
    "Girls Herringbone Tweed School Blazer",
    "Solène Collection",
    180,
    0,
    "kids-baby",
    "girls",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-girls-5561135.jpg"
      ],
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-45",
    45,
    "Kids Tipped-Collar Soft Interlock Polo",
    "Maison Solène Polo",
    128,
    0,
    "kids-baby",
    "polo-shirts",
    "kids",
    [
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-46",
    46,
    "Kids Shawl-Collar Merino Cardigan",
    "Solène Atelier",
    215,
    0,
    "kids-baby",
    "knitwear",
    "kids",
    [
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-47",
    47,
    "Baby Organic Cotton Muslin Swaddle Trio",
    "Maison Solène",
    195,
    0,
    "kids-baby",
    "baby",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-baby-30654879.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "kids-baby-slot-48",
    48,
    "Kids Long-Sleeve Piqué Crest Polo",
    "Maison Solène Polo",
    68,
    0,
    "kids-baby",
    "polo-shirts",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-49",
    49,
    "Kids Striped Heritage Rugby Polo",
    "Maison Solène Polo",
    98,
    0,
    "kids-baby",
    "polo-shirts",
    "kids",
    [
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-50",
    50,
    "Kids Garment-Dyed Vintage Wash Polo",
    "Maison Solène Polo",
    113,
    0,
    "kids-baby",
    "polo-shirts",
    "kids",
    [
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "kids-baby-slot-51",
    51,
    "Kids Pure Cashmere Crewneck Sweater",
    "Solène Atelier",
    155,
    0,
    "kids-baby",
    "knitwear",
    "kids",
    [
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-52",
    52,
    "Kids Scallop-Trimmed Cotton Cardigan",
    "Solène Atelier",
    125,
    0,
    "kids-baby",
    "knitwear",
    "kids",
    [
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-53",
    53,
    "Kids Diamond-Quilted Barn Jacket",
    "Solène Atelier",
    185,
    0,
    "kids-baby",
    "outerwear",
    "kids",
    [
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ]
    ],
    "Responsible Wool",
    "Weekend Resort",
    ""
  ],
  [
    "kids-baby-slot-54",
    54,
    "Kids Classic Short-Sleeve Mesh Polo",
    "Maison Solène Polo",
    158,
    0,
    "kids-baby",
    "polo-shirts",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-55",
    55,
    "Kids Color-Blocked Regatta Polo Shirt",
    "Maison Solène Polo",
    83,
    0,
    "kids-baby",
    "polo-shirts",
    "kids",
    [
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-56",
    56,
    "Kids Embroidered Monogram Golf Polo",
    "Maison Solène Polo",
    98,
    0,
    "kids-baby",
    "polo-shirts",
    "kids",
    [
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "kids-baby-slot-57",
    57,
    "Kids Fair Isle Alpine Wool Sweater",
    "Solène Atelier",
    170,
    0,
    "kids-baby",
    "knitwear",
    "kids",
    [
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "kids-baby-slot-58",
    58,
    "Kids Down-Filled Alpine Hooded Parka",
    "Maison Solène",
    275,
    0,
    "kids-baby",
    "outerwear",
    "kids",
    [
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ]
    ],
    "Responsible Wool",
    "Weekend Resort",
    ""
  ],
  [
    "kids-baby-slot-59",
    59,
    "Kids Cashmere-Cotton Knit Polo Sweater",
    "Maison Solène Polo",
    143,
    0,
    "kids-baby",
    "polo-shirts",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-60",
    60,
    "Kids Performance Tennis Crest Polo",
    "Maison Solène Polo",
    68,
    0,
    "kids-baby",
    "polo-shirts",
    "kids",
    [
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-61",
    61,
    "Kids Organic Cotton Jersey Polo",
    "Maison Solène Polo",
    83,
    0,
    "kids-baby",
    "polo-shirts",
    "kids",
    [
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    ""
  ],
  [
    "kids-baby-slot-62",
    62,
    "Kids Brioche-Knit Winter Jumper",
    "Solène Atelier",
    185,
    0,
    "kids-baby",
    "knitwear",
    "kids",
    [
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-63",
    63,
    "Kids Corduroy-Collar Waxed Field Jacket",
    "Solène Atelier",
    260,
    0,
    "kids-baby",
    "outerwear",
    "kids",
    [
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ]
    ],
    "Responsible Wool",
    "Weekend Resort",
    ""
  ],
  [
    "kids-baby-slot-64",
    64,
    "Kids Contrast-Placket Navy Polo",
    "Maison Solène Polo",
    128,
    0,
    "kids-baby",
    "polo-shirts",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "kids-baby-slot-65",
    65,
    "Kids Holiday Tartan-Trimmed Polo",
    "Maison Solène Polo",
    158,
    0,
    "kids-baby",
    "polo-shirts",
    "kids",
    [
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ]
    ],
    "Organic Cotton",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "kids-baby-slot-66",
    66,
    "Kids Fisherman Rib Turtleneck",
    "Maison Solène",
    185,
    0,
    "kids-baby",
    "knitwear",
    "kids",
    [
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-67",
    67,
    "Kids Wool-Blend Toggle Duffle Coat",
    "Maison Solène",
    215,
    0,
    "kids-baby",
    "outerwear",
    "kids",
    [
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ]
    ],
    "Responsible Wool",
    "Weekend Resort",
    ""
  ],
  [
    "kids-baby-slot-68",
    68,
    "Kids Quarter-Zip Ribbed Knit Pullover",
    "Maison Solène",
    140,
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
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-69",
    69,
    "Kids Button-Shoulder Nautical Sweater",
    "Maison Solène",
    200,
    0,
    "kids-baby",
    "knitwear",
    "kids",
    [
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ],
      [
        "navy",
        "/images/catalog/kids-girls-5606021.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-70",
    70,
    "Kids Water-Repellent Storm Trench",
    "Solène Atelier",
    245,
    0,
    "kids-baby",
    "outerwear",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ]
    ],
    "Responsible Wool",
    "Weekend Resort",
    ""
  ],
  [
    "kids-baby-slot-71",
    71,
    "Kids Reversible Fleece & Nylon Vest",
    "Solène Atelier",
    200,
    0,
    "kids-baby",
    "outerwear",
    "kids",
    [
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ]
    ],
    "Responsible Wool",
    "Weekend Resort",
    "TRENDING"
  ],
  [
    "kids-baby-slot-72",
    72,
    "Kids Fine-Gauge V-Neck Sweater",
    "Maison Solène",
    155,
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
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-boys-6261906.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "kids-baby-slot-73",
    73,
    "Kids Double-Breasted Melton Peacoat",
    "Maison Solène",
    230,
    0,
    "kids-baby",
    "outerwear",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ]
    ],
    "Responsible Wool",
    "Weekend Resort",
    ""
  ],
  [
    "kids-baby-slot-74",
    74,
    "Kids Packable Quilted Travel Jacket",
    "Maison Solène",
    185,
    0,
    "kids-baby",
    "outerwear",
    "kids",
    [
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "camel",
        "/images/catalog/kids-girls-6349544.jpg"
      ]
    ],
    "Responsible Wool",
    "Weekend Resort",
    "NEW ARRIVAL"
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
        "taupe",
        "/images/catalog/home-throws-37023127.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-throws-5603255.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "home-slot-02",
    2,
    "600-Thread-Count Italian Sateen Duvet Cover",
    "Maison Solène Home",
    465,
    0,
    "home",
    "bedding",
    "home",
    [
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-bedding-27553254.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "home-slot-03",
    3,
    "Cable-Knit Pure Cashmere Sofa Throw",
    "Maison Solène Home",
    395,
    0,
    "home",
    "throws-pillows",
    "home",
    [
      [
        "taupe",
        "/images/catalog/home-throws-37023127.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-throws-5603255.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-throws-3965534.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-04",
    4,
    "Belgian Linen MS Monogram Cushion Pair",
    "Maison Solène Home",
    425,
    0,
    "home",
    "throws-pillows",
    "home",
    [
      [
        "khaki",
        "/images/catalog/home-throws-5603255.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-throws-3965534.jpg"
      ],
      [
        "taupe",
        "/images/catalog/home-throws-37023127.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-05",
    5,
    "Herringbone Cashmere-Wool Bed Blanket",
    "Maison Solène Home",
    495,
    0,
    "home",
    "bedding",
    "home",
    [
      [
        "khaki",
        "/images/catalog/home-bedding-27553254.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-06",
    6,
    "Plush Turkish Cotton MS Monogram Bath Robe",
    "Maison Solène Home",
    215,
    0,
    "home",
    "bath",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/home-bath-22598409.jpg"
      ],
      [
        "taupe",
        "/images/catalog/home-bath-7691101.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-07",
    7,
    "Atelier 6-Piece Monogrammed Bath Towel Bundle",
    "Maison Solène Home",
    245,
    0,
    "home",
    "bath",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/home-bath-7691101.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-bath-22598409.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-08",
    8,
    "Jacquard MS Monogram Linen Tablecloth",
    "Maison Solène Home",
    245,
    0,
    "home",
    "dining",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/home-dining-39965660.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-dining-14320923.jpg"
      ]
    ],
    "Artisan Brass",
    "Evening",
    "TRENDING"
  ],
  [
    "home-slot-09",
    9,
    "Brushed Brass MS Napkin Ring Set of 4",
    "Maison Solène Home",
    275,
    0,
    "home",
    "dining",
    "one-size",
    [
      [
        "khaki",
        "/images/catalog/home-dining-14320923.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-dining-39965660.jpg"
      ]
    ],
    "Artisan Brass",
    "Evening",
    ""
  ],
  [
    "home-slot-10",
    10,
    "Saddle Calfskin Valet Catchall Tray",
    "Maison Solène Home",
    295,
    0,
    "home",
    "decor",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "camel",
        "/images/catalog/home-decor-8085960.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-11",
    11,
    "Lacquered Navy MS Keepsake Jewelry Box",
    "Maison Solène Home",
    325,
    0,
    "home",
    "decor",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "camel",
        "/images/catalog/home-decor-8085960.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "home-slot-12",
    12,
    "Brushed Brass & Leather Picture Frame 5×7",
    "Maison Solène Home",
    355,
    0,
    "home",
    "decor",
    "one-size",
    [
      [
        "camel",
        "/images/catalog/home-decor-8085960.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-13",
    13,
    "Atelier Brushed Brass Table Lamp",
    "Maison Solène Home",
    485,
    0,
    "home",
    "lighting",
    "one-size",
    [
      [
        "camel",
        "/images/catalog/home-decor-32168981.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-decor-8085960.jpg"
      ]
    ],
    "Artisan Brass",
    "Classic Tailoring",
    ""
  ],
  [
    "home-slot-14",
    14,
    "Atelier Reed Diffuser — White Fig & Linen",
    "Maison Solène Home",
    140,
    0,
    "home",
    "fragrance",
    "one-size",
    [
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-decor-8085960.jpg"
      ]
    ],
    "Botanical Essence",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-15",
    15,
    "Double-Faced Wool-Cashmere Chalet Blanket",
    "Maison Solène Home",
    455,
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
        "taupe",
        "/images/catalog/home-throws-37023127.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-throws-5603255.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "home-slot-16",
    16,
    "Velvet-Piped Bouclé Lumbar Pillow",
    "Maison Solène Home",
    380,
    0,
    "home",
    "throws-pillows",
    "home",
    [
      [
        "taupe",
        "/images/catalog/home-throws-37023127.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-throws-5603255.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-throws-3965534.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-17",
    17,
    "Scottish Tartan Lambswool Fringed Throw",
    "Maison Solène Home",
    410,
    0,
    "home",
    "throws-pillows",
    "home",
    [
      [
        "khaki",
        "/images/catalog/home-throws-5603255.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-throws-3965534.jpg"
      ],
      [
        "taupe",
        "/images/catalog/home-throws-37023127.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-18",
    18,
    "Italian Sateen Monogram Sheet Set",
    "Maison Solène Home",
    525,
    0,
    "home",
    "bedding",
    "home",
    [
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-bedding-27553254.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-19",
    19,
    "Washed Belgian Flax Linen Duvet Cover",
    "Maison Solène Home",
    555,
    0,
    "home",
    "bedding",
    "home",
    [
      [
        "khaki",
        "/images/catalog/home-bedding-27553254.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-20",
    20,
    "Waffle-Weave Cashmere-Blend Spa Robe",
    "Maison Solène Home",
    275,
    0,
    "home",
    "bath",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/home-bath-22598409.jpg"
      ],
      [
        "taupe",
        "/images/catalog/home-bath-7691101.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "home-slot-21",
    21,
    "Zero-Twist Organic Cotton Bath Sheet Pair",
    "Maison Solène Home",
    305,
    0,
    "home",
    "bath",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/home-bath-7691101.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-bath-22598409.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-22",
    22,
    "Hemstitched Belgian Linen Dinner Napkins (Set of 6)",
    "Maison Solène Home",
    305,
    0,
    "home",
    "dining",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/home-dining-39965660.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-dining-14320923.jpg"
      ]
    ],
    "Artisan Brass",
    "Evening",
    "TRENDING"
  ],
  [
    "home-slot-23",
    23,
    "Cut-Crystal Old-Fashioned Tumbler Set of 4",
    "Maison Solène Home",
    335,
    0,
    "home",
    "dining",
    "one-size",
    [
      [
        "khaki",
        "/images/catalog/home-dining-14320923.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-dining-39965660.jpg"
      ]
    ],
    "Artisan Brass",
    "Evening",
    ""
  ],
  [
    "home-slot-24",
    24,
    "Calfskin-Bound Atelier Guest Book",
    "Maison Solène Home",
    385,
    0,
    "home",
    "decor",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "camel",
        "/images/catalog/home-decor-8085960.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-25",
    25,
    "Travertine Marble Sculptural Bookends",
    "Maison Solène Home",
    310,
    0,
    "home",
    "decor",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "camel",
        "/images/catalog/home-decor-8085960.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-26",
    26,
    "Saddle-Stitched Leather Magazine Basket",
    "Maison Solène Home",
    340,
    0,
    "home",
    "decor",
    "one-size",
    [
      [
        "camel",
        "/images/catalog/home-decor-8085960.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-27",
    27,
    "Amber Glass & Linen Bedside Lamp",
    "Maison Solène Home",
    545,
    0,
    "home",
    "lighting",
    "one-size",
    [
      [
        "camel",
        "/images/catalog/home-decor-32168981.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-decor-8085960.jpg"
      ]
    ],
    "Artisan Brass",
    "Classic Tailoring",
    ""
  ],
  [
    "home-slot-28",
    28,
    "Botanical Linen & Cashmere Room Mist",
    "Maison Solène Home",
    200,
    0,
    "home",
    "fragrance",
    "one-size",
    [
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-decor-8085960.jpg"
      ]
    ],
    "Botanical Essence",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-29",
    29,
    "Silk Jacquard Damask Accent Cushion",
    "Maison Solène Home",
    440,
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
        "taupe",
        "/images/catalog/home-throws-37023127.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-throws-5603255.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "home-slot-30",
    30,
    "Hand-Woven Mohair Lounge Throw",
    "Maison Solène Home",
    365,
    0,
    "home",
    "throws-pillows",
    "home",
    [
      [
        "taupe",
        "/images/catalog/home-throws-37023127.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-throws-5603255.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-throws-3965534.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-31",
    31,
    "Tonal Herringbone Wool Bolster Pillow",
    "Maison Solène Home",
    395,
    0,
    "home",
    "throws-pillows",
    "home",
    [
      [
        "khaki",
        "/images/catalog/home-throws-5603255.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-throws-3965534.jpg"
      ],
      [
        "taupe",
        "/images/catalog/home-throws-37023127.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-32",
    32,
    "Satin-Stitched Percale Euro Sham Pair",
    "Maison Solène Home",
    480,
    0,
    "home",
    "bedding",
    "home",
    [
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-bedding-27553254.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-33",
    33,
    "Quilted Cotton-Velvet Bed Coverlet",
    "Maison Solène Home",
    510,
    0,
    "home",
    "bedding",
    "home",
    [
      [
        "khaki",
        "/images/catalog/home-bedding-27553254.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-34",
    34,
    "Velour-Trimmed Hotel Bath Mat",
    "Maison Solène Home",
    230,
    0,
    "home",
    "bath",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/home-bath-22598409.jpg"
      ],
      [
        "taupe",
        "/images/catalog/home-bath-7691101.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-35",
    35,
    "Ribbed Aegean Cotton Hand Towel Trio",
    "Maison Solène Home",
    260,
    0,
    "home",
    "bath",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/home-bath-7691101.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-bath-22598409.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-36",
    36,
    "Stoneware Glazed Dinner Plate Set of 4",
    "Maison Solène Home",
    260,
    0,
    "home",
    "dining",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/home-dining-39965660.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-dining-14320923.jpg"
      ]
    ],
    "Artisan Brass",
    "Evening",
    "TRENDING"
  ],
  [
    "home-slot-37",
    37,
    "Saddle Leather & Brass Ice Bucket",
    "Maison Solène Home",
    290,
    0,
    "home",
    "dining",
    "one-size",
    [
      [
        "khaki",
        "/images/catalog/home-dining-14320923.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-dining-39965660.jpg"
      ]
    ],
    "Artisan Brass",
    "Evening",
    ""
  ],
  [
    "home-slot-38",
    38,
    "Walnut & Brass Backgammon Travel Set",
    "Maison Solène Home",
    370,
    0,
    "home",
    "decor",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "camel",
        "/images/catalog/home-decor-8085960.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "home-slot-39",
    39,
    "Engraved Brass Desktop Paperweight",
    "Maison Solène Home",
    295,
    0,
    "home",
    "decor",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "camel",
        "/images/catalog/home-decor-8085960.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-40",
    40,
    "Fluted Crystal & Brass Hurricane Candle Holder",
    "Maison Solène Home",
    515,
    0,
    "home",
    "lighting",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/home-decor-8085960.jpg"
      ],
      [
        "camel",
        "/images/catalog/home-decor-32168981.jpg"
      ]
    ],
    "Artisan Brass",
    "Classic Tailoring",
    ""
  ],
  [
    "home-slot-41",
    41,
    "Pleated Silk-Shade Library Desk Lamp",
    "Maison Solène Home",
    500,
    0,
    "home",
    "lighting",
    "one-size",
    [
      [
        "camel",
        "/images/catalog/home-decor-32168981.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-decor-8085960.jpg"
      ]
    ],
    "Artisan Brass",
    "Classic Tailoring",
    ""
  ],
  [
    "home-slot-42",
    42,
    "Suede-Trimmed Alpaca Sofa Blanket",
    "Maison Solène Home",
    425,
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
        "taupe",
        "/images/catalog/home-throws-37023127.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-throws-5603255.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-43",
    43,
    "Organic Cotton Waffle Matelassé Blanket",
    "Maison Solène Home",
    540,
    0,
    "home",
    "bedding",
    "home",
    [
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-bedding-27553254.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "home-slot-44",
    44,
    "Hemstitched Linen Flat & Fitted Sheet Set",
    "Maison Solène Home",
    465,
    0,
    "home",
    "bedding",
    "home",
    [
      [
        "khaki",
        "/images/catalog/home-bedding-27553254.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-45",
    45,
    "Linen-Terry Lightweight Resort Kimono Robe",
    "Maison Solène Home",
    290,
    0,
    "home",
    "bath",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/home-bath-22598409.jpg"
      ],
      [
        "taupe",
        "/images/catalog/home-bath-7691101.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-46",
    46,
    "Embossed Stoneware Soap Dispenser & Tray",
    "Maison Solène Home",
    215,
    0,
    "home",
    "bath",
    "apparel",
    [
      [
        "taupe",
        "/images/catalog/home-bath-7691101.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-bath-22598409.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-47",
    47,
    "Woven Natural Linen Fringed Placemat Set",
    "Maison Solène Home",
    320,
    0,
    "home",
    "dining",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/home-dining-39965660.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-dining-14320923.jpg"
      ]
    ],
    "Artisan Brass",
    "Evening",
    "NEW ARRIVAL"
  ],
  [
    "home-slot-48",
    48,
    "Engraved Silver-Plated Cocktail Shaker",
    "Maison Solène Home",
    245,
    0,
    "home",
    "dining",
    "one-size",
    [
      [
        "khaki",
        "/images/catalog/home-dining-14320923.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-dining-39965660.jpg"
      ]
    ],
    "Artisan Brass",
    "Evening",
    ""
  ],
  [
    "home-slot-49",
    49,
    "Sculptural Antique Brass Pillar Sconce",
    "Maison Solène Home",
    575,
    0,
    "home",
    "lighting",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/home-decor-8085960.jpg"
      ],
      [
        "camel",
        "/images/catalog/home-decor-32168981.jpg"
      ]
    ],
    "Artisan Brass",
    "Classic Tailoring",
    ""
  ],
  [
    "home-slot-50",
    50,
    "Hand-Loomed Herringbone Wool Area Rug",
    "Maison Solène Home",
    895,
    0,
    "home",
    "rugs",
    "home",
    [
      [
        "taupe",
        "/images/catalog/home-throws-37023127.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-throws-5603255.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "home-slot-51",
    51,
    "Braided Natural Jute & Cotton Border Rug",
    "Maison Solène Home",
    925,
    0,
    "home",
    "rugs",
    "home",
    [
      [
        "khaki",
        "/images/catalog/home-throws-5603255.jpg"
      ],
      [
        "taupe",
        "/images/catalog/home-throws-37023127.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-52",
    52,
    "Embroidered MS Standard Pillowcase Pair",
    "Maison Solène Home",
    495,
    0,
    "home",
    "bedding",
    "home",
    [
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-bedding-27553254.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-53",
    53,
    "Down-Alternative Luxury Quilted Bed Pad",
    "Maison Solène Home",
    525,
    0,
    "home",
    "bedding",
    "home",
    [
      [
        "khaki",
        "/images/catalog/home-bedding-27553254.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-54",
    54,
    "Ivory Hand-Knotted Moroccan Wool Rug",
    "Maison Solène Home",
    955,
    0,
    "home",
    "rugs",
    "home",
    [
      [
        "taupe",
        "/images/catalog/home-throws-37023127.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-throws-5603255.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-55",
    55,
    "Flatweave Belgian Linen & Wool Runner",
    "Maison Solène Home",
    985,
    0,
    "home",
    "rugs",
    "home",
    [
      [
        "khaki",
        "/images/catalog/home-throws-5603255.jpg"
      ],
      [
        "taupe",
        "/images/catalog/home-throws-37023127.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    ""
  ],
  [
    "home-slot-56",
    56,
    "No. 01 Cedar & Cashmere Scented Candle",
    "Maison Solène Home",
    110,
    0,
    "home",
    "fragrance",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/home-decor-8085960.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ]
    ],
    "Botanical Essence",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "home-slot-57",
    57,
    "Sculpted High-Low Stone Tone Wool Rug",
    "Maison Solène Home",
    910,
    0,
    "home",
    "rugs",
    "home",
    [
      [
        "taupe",
        "/images/catalog/home-throws-37023127.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-throws-5603255.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "home-slot-58",
    58,
    "No. 02 Smoked Amber Three-Wick Candle",
    "Maison Solène Home",
    170,
    0,
    "home",
    "fragrance",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/home-decor-8085960.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ]
    ],
    "Botanical Essence",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-01",
    1,
    "Silk Twill Scarf & Cashmere Glove Gift Set",
    "Maison Solène",
    365,
    0,
    "gifts",
    "for-her",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "gifts-slot-02",
    2,
    "Estate-Rib Quarter-Zip & Merino Scarf Box",
    "Maison Solène Polo",
    345,
    0,
    "gifts",
    "for-him",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-watch-39640543.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "gifts-slot-03",
    3,
    "Solène Atelier Eau de Parfum Gift Suite",
    "Solène Atelier",
    395,
    0,
    "gifts",
    "for-her",
    "one-size",
    [
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-04",
    4,
    "Cashmere Cable Sweater & Silk Pouch Bundle",
    "Solène Collection",
    425,
    0,
    "gifts",
    "for-her",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-05",
    5,
    "Turn-Lock Mini Crossbody Boxed Edition",
    "Maison Solène",
    455,
    0,
    "gifts",
    "for-her",
    "one-size",
    [
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-06",
    6,
    "Brushed Brass MS Cufflinks & Silk Tie Set",
    "Solène Atelier",
    375,
    0,
    "gifts",
    "for-him",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-watch-39640543.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "gifts-slot-07",
    7,
    "Pour Homme Fragrance & Leather Atomizer Set",
    "Solène Collection",
    405,
    0,
    "gifts",
    "for-him",
    "one-size",
    [
      [
        "camel",
        "/images/catalog/men-watch-39640543.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "gifts-slot-08",
    8,
    "Saddle Leather Belt & Cardholder Boxed Duo",
    "Maison Solène Polo",
    435,
    0,
    "gifts",
    "for-him",
    "one-size",
    [
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "gifts-slot-09",
    9,
    "Heirloom Kids Cardigan & Blanket Keepsake Box",
    "Maison Solène",
    175,
    0,
    "gifts",
    "kids-gifts",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-10",
    10,
    "Newborn Cashmere Welcome Home Suite",
    "Solène Atelier",
    205,
    0,
    "gifts",
    "kids-gifts",
    "kids",
    [
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-11",
    11,
    "Kids Polo & Beanie Holiday Gift Duo",
    "Maison Solène Polo",
    235,
    0,
    "gifts",
    "kids-gifts",
    "kids",
    [
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "gifts-slot-12",
    12,
    "Cashmere Throw & Scented Candle Hostess Suite",
    "Maison Solène Home",
    385,
    0,
    "gifts",
    "for-home",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/home-throws-3965534.jpg"
      ],
      [
        "camel",
        "/images/catalog/home-decor-8085960.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-dining-39965660.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-13",
    13,
    "Linen Napkins & Brass MS Ring Entertaining Set",
    "Maison Solène Home",
    415,
    0,
    "gifts",
    "for-home",
    "one-size",
    [
      [
        "camel",
        "/images/catalog/home-decor-8085960.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-dining-39965660.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-throws-3965534.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-14",
    14,
    "Atelier Spa Robe & Diffuser Sanctuary Box",
    "Maison Solène Home",
    445,
    0,
    "gifts",
    "for-home",
    "one-size",
    [
      [
        "khaki",
        "/images/catalog/home-dining-39965660.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-throws-3965534.jpg"
      ],
      [
        "camel",
        "/images/catalog/home-decor-8085960.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-15",
    15,
    "Grained Calfskin Eight-Slot Cardholder Box",
    "Maison Solène",
    385,
    0,
    "gifts",
    "leather-goods",
    "one-size",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "gifts-slot-16",
    16,
    "Monogrammed Cashmere Travel Wrap Suite",
    "Solène Atelier",
    380,
    0,
    "gifts",
    "for-her",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-17",
    17,
    "Tortoiseshell Sunglasses & Leather Case Gift",
    "Solène Collection",
    410,
    0,
    "gifts",
    "for-her",
    "one-size",
    [
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-18",
    18,
    "Como Silk Pajama & Eye Mask Coffret",
    "Maison Solène",
    440,
    0,
    "gifts",
    "for-her",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-19",
    19,
    "Antique Brass MS Charm Bracelet Box",
    "Solène Atelier",
    365,
    0,
    "gifts",
    "for-her",
    "one-size",
    [
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-20",
    20,
    "Scottish Cashmere Beanie & Gloves Suite",
    "Solène Atelier",
    360,
    0,
    "gifts",
    "for-him",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-watch-39640543.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "gifts-slot-21",
    21,
    "Atelier Automatic Watch Collector Box",
    "Solène Collection",
    390,
    0,
    "gifts",
    "for-him",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-watch-39640543.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "gifts-slot-22",
    22,
    "Calfskin Travel Dopp Kit & Grooming Set",
    "Maison Solène Polo",
    420,
    0,
    "gifts",
    "for-him",
    "one-size",
    [
      [
        "camel",
        "/images/catalog/men-watch-39640543.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "gifts-slot-23",
    23,
    "Monogrammed Cotton Mesh Polo Twin-Pack",
    "Solène Atelier",
    345,
    0,
    "gifts",
    "for-him",
    "one-size",
    [
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "gifts-slot-24",
    24,
    "Baby Monogrammed Layette Trunk Box",
    "Maison Solène",
    265,
    0,
    "gifts",
    "kids-gifts",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-25",
    25,
    "Siblings Matching Cable Sweater Gift Pair",
    "Solène Atelier",
    190,
    0,
    "gifts",
    "kids-gifts",
    "kids",
    [
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-26",
    26,
    "Baby Cashmere Booties & Stuffed Bear Box",
    "Maison Solène Polo",
    220,
    0,
    "gifts",
    "kids-gifts",
    "kids",
    [
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-27",
    27,
    "Crystal Hurricane & Beeswax Pillar Duo",
    "Maison Solène Home",
    475,
    0,
    "gifts",
    "for-home",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/home-throws-3965534.jpg"
      ],
      [
        "camel",
        "/images/catalog/home-decor-8085960.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-dining-39965660.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-28",
    28,
    "Calfskin Coaster Set & Brass Bar Tools",
    "Maison Solène Home",
    400,
    0,
    "gifts",
    "for-home",
    "one-size",
    [
      [
        "camel",
        "/images/catalog/home-decor-8085960.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-dining-39965660.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-throws-3965534.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-29",
    29,
    "Signature Candle Trio in Navy Coffret",
    "Maison Solène Home",
    430,
    0,
    "gifts",
    "for-home",
    "one-size",
    [
      [
        "khaki",
        "/images/catalog/home-dining-39965660.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-throws-3965534.jpg"
      ],
      [
        "camel",
        "/images/catalog/home-decor-8085960.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "gifts-slot-30",
    30,
    "Full-Grain Calfskin Travel Jewelry Case",
    "Solène Atelier",
    370,
    0,
    "gifts",
    "leather-goods",
    "one-size",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-31",
    31,
    "Pure Cashmere Hat, Scarf & Mittens Box",
    "Solène Collection",
    395,
    0,
    "gifts",
    "for-her",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-32",
    32,
    "Signature Navy Boxed Silk Carré Duo",
    "Maison Solène",
    425,
    0,
    "gifts",
    "for-her",
    "one-size",
    [
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-33",
    33,
    "Cashmere Lounge Robe & Slippers Suite",
    "Solène Atelier",
    455,
    0,
    "gifts",
    "for-her",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-34",
    34,
    "Atelier Rose & Iris Fragrance Gift Set",
    "Solène Collection",
    380,
    0,
    "gifts",
    "for-her",
    "one-size",
    [
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-35",
    35,
    "Seven-Fold Silk Tie & Pocket Square Box",
    "Solène Collection",
    375,
    0,
    "gifts",
    "for-him",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-watch-39640543.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "gifts-slot-36",
    36,
    "Crystal Whiskey Decanter & Tumbler Gift",
    "Maison Solène Polo",
    405,
    0,
    "gifts",
    "for-him",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-watch-39640543.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "TRENDING"
  ],
  [
    "gifts-slot-37",
    37,
    "Suede Driving Loafer & Cedar Shoe Tree Set",
    "Solène Atelier",
    435,
    0,
    "gifts",
    "for-him",
    "one-size",
    [
      [
        "camel",
        "/images/catalog/men-watch-39640543.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    ""
  ],
  [
    "gifts-slot-38",
    38,
    "Brushed Brass Valet Tray & Key Fob Gift",
    "Solène Collection",
    360,
    0,
    "gifts",
    "for-him",
    "one-size",
    [
      [
        "obsidian",
        "/images/catalog/men-perfume-10897663.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Classic Tailoring",
    "NEW ARRIVAL"
  ],
  [
    "gifts-slot-39",
    39,
    "Kids Embroidered Bath Robe & Hooded Towel",
    "Maison Solène",
    250,
    0,
    "gifts",
    "kids-gifts",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-40",
    40,
    "Heirloom First-Year Keepsake Memory Box",
    "Solène Atelier",
    175,
    0,
    "gifts",
    "kids-gifts",
    "kids",
    [
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "taupe",
        "/images/catalog/kids-baby-19314759.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-baby-19809649.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-41",
    41,
    "Italian Sateen Pillowcase & Room Mist Gift",
    "Maison Solène Home",
    460,
    0,
    "gifts",
    "for-home",
    "one-size",
    [
      [
        "ivory",
        "/images/catalog/home-throws-3965534.jpg"
      ],
      [
        "camel",
        "/images/catalog/home-decor-8085960.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-dining-39965660.jpg"
      ]
    ],
    "Traceable Cashmere",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-42",
    42,
    "Cognac Calfskin Passport Holder & Luggage Tag",
    "Maison Solène",
    325,
    0,
    "gifts",
    "leather-goods",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-43",
    43,
    "Pebbled Calfskin Zip-Around Watch Roll",
    "Solène Atelier",
    355,
    0,
    "gifts",
    "leather-goods",
    "one-size",
    [
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "gifts-slot-44",
    44,
    "Maison Solène Digital E-Gift Card — $100",
    "Maison Solène",
    100,
    0,
    "gifts",
    "gift-cards",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "Atelier Service",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-45",
    45,
    "Saddle-Stitched Leather AirPods & Key Case",
    "Solène Atelier",
    415,
    0,
    "gifts",
    "leather-goods",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-46",
    46,
    "Bridle Leather Plaque Belt Presentation Box",
    "Maison Solène",
    340,
    0,
    "gifts",
    "leather-goods",
    "one-size",
    [
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-47",
    47,
    "Maison Solène Digital E-Gift Card — $250",
    "Maison Solène",
    250,
    0,
    "gifts",
    "gift-cards",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "Atelier Service",
    "Quiet Luxury",
    "NEW ARRIVAL"
  ],
  [
    "gifts-slot-48",
    48,
    "Embossed Leather Desk Mat & Pen Sleeve",
    "Maison Solène",
    400,
    0,
    "gifts",
    "leather-goods",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-49",
    49,
    "Supple Calfskin Zip Folio & Notebook Set",
    "Solène Atelier",
    325,
    0,
    "gifts",
    "leather-goods",
    "one-size",
    [
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    ""
  ],
  [
    "gifts-slot-50",
    50,
    "Maison Solène Signature Boxed Physical Gift Card — $500",
    "Maison Solène",
    500,
    0,
    "gifts",
    "gift-cards",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "Atelier Service",
    "Quiet Luxury",
    "TRENDING"
  ],
  [
    "gifts-slot-51",
    51,
    "Maison Solène Bespoke Atelier Gift Certificate — $1,000",
    "Maison Solène",
    1000,
    0,
    "gifts",
    "gift-cards",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "Atelier Service",
    "Quiet Luxury",
    ""
  ],
  [
    "sale-slot-01",
    1,
    "Seasonal Edit: Belted Pleated Silk-Wool Midi Dress",
    "Solène Atelier",
    385,
    530,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-02",
    2,
    "Seasonal Edit: Custom Slim Fit Stretch Mesh Polo",
    "Maison Solène Polo",
    345,
    475,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-03",
    3,
    "Seasonal Edit: Cashmere-Blend Long-Sleeve Knit Polo",
    "Solène Collection",
    415,
    575,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-04",
    4,
    "Seasonal Edit: Diamond-Quilted Equestrian Vest",
    "Maison Solène Polo",
    445,
    615,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-05",
    5,
    "Seasonal Edit: Double-Faced Camel Cashmere Coat",
    "Solène Atelier",
    475,
    655,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-06",
    6,
    "Seasonal Edit: Double-Knit Tech Fleece Hoodie",
    "Solène Atelier",
    375,
    520,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-07",
    7,
    "Seasonal Edit: Italian Flannel Single-Pleat Trousers",
    "Solène Collection",
    405,
    560,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-08",
    8,
    "Seasonal Edit: Estate-Rib Cashmere Quarter-Zip",
    "Maison Solène Polo",
    435,
    600,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-09",
    9,
    "Seasonal Edit: Heirloom Cable-Knit Cardigan",
    "Maison Solène",
    98,
    135,
    "sale",
    "kids-edit",
    "kids",
    [
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-10",
    10,
    "Seasonal Edit: Kids Classic Cotton Mesh Polo",
    "Maison Solène Polo",
    128,
    175,
    "sale",
    "kids-edit",
    "kids",
    [
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-11",
    11,
    "Seasonal Edit: Kids Diamond-Quilted Barn Jacket",
    "Solène Atelier",
    158,
    220,
    "sale",
    "kids-edit",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-12",
    12,
    "Seasonal Edit: Solène Turn-Lock Calfskin Handbag",
    "Solène Collection",
    315,
    435,
    "sale",
    "accessories-edit",
    "one-size",
    [
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-13",
    13,
    "Seasonal Edit: Sand Suede MS-Bar Penny Loafer",
    "Maison Solène",
    345,
    475,
    "sale",
    "accessories-edit",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-14",
    14,
    "Seasonal Edit: Jacquard MS Silk Twill Scarf",
    "Solène Collection",
    375,
    520,
    "sale",
    "accessories-edit",
    "one-size",
    [
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-15",
    15,
    "Seasonal Edit: Cognac Calfskin MS Plaque Belt",
    "Maison Solène",
    405,
    560,
    "sale",
    "accessories-edit",
    "one-size",
    [
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ],
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-16",
    16,
    "Seasonal Edit: 600-TC Italian Sateen Duvet Cover",
    "Maison Solène Home",
    275,
    380,
    "sale",
    "home-edit",
    "home",
    [
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-throws-3965534.jpg"
      ],
      [
        "taupe",
        "/images/catalog/home-bath-22598409.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-17",
    17,
    "Seasonal Edit: Plush Turkish Cotton Bath Robe",
    "Maison Solène Home",
    305,
    420,
    "sale",
    "home-edit",
    "home",
    [
      [
        "khaki",
        "/images/catalog/home-throws-3965534.jpg"
      ],
      [
        "taupe",
        "/images/catalog/home-bath-22598409.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-18",
    18,
    "Seasonal Edit: Herringbone Cashmere Throw Blanket",
    "Maison Solène Home",
    335,
    460,
    "sale",
    "home-edit",
    "home",
    [
      [
        "taupe",
        "/images/catalog/home-bath-22598409.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-throws-3965534.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-19",
    19,
    "Seasonal Edit: Heritage Double-Breasted Trench Coat",
    "Solène Collection",
    400,
    550,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-20",
    20,
    "Seasonal Edit: Cable-Knit Wool-Cashmere V-Neck",
    "Maison Solène Polo",
    430,
    595,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-21",
    21,
    "Seasonal Edit: Oatmeal Herringbone Wool Blazer",
    "Solène Atelier",
    460,
    635,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-22",
    22,
    "Seasonal Edit: Mulberry Silk Charmeuse Blouse",
    "Solène Collection",
    385,
    530,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-23",
    23,
    "Seasonal Edit: Double-Breasted Wool-Cashmere Overcoat",
    "Solène Atelier",
    360,
    495,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-24",
    24,
    "Seasonal Edit: Oatmeal Herringbone Tailored Blazer",
    "Solène Collection",
    390,
    540,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-25",
    25,
    "Seasonal Edit: Garment-Dyed Oxford Button-Down",
    "Maison Solène Polo",
    420,
    580,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-26",
    26,
    "Seasonal Edit: Cable-Knit Scottish Cashmere Crewneck",
    "Solène Atelier",
    345,
    475,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-27",
    27,
    "Seasonal Edit: Boys Estate-Rib Quarter-Zip",
    "Maison Solène",
    188,
    260,
    "sale",
    "kids-edit",
    "kids",
    [
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-28",
    28,
    "Seasonal Edit: Girls Pleated Velour Party Dress",
    "Maison Solène Polo",
    113,
    155,
    "sale",
    "kids-edit",
    "kids",
    [
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-29",
    29,
    "Seasonal Edit: Kids Pure Cashmere Crewneck",
    "Solène Atelier",
    143,
    195,
    "sale",
    "kids-edit",
    "kids",
    [
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-30",
    30,
    "Seasonal Edit: Tortoiseshell Acetate Sunglasses",
    "Solène Collection",
    330,
    455,
    "sale",
    "accessories-edit",
    "one-size",
    [
      [
        "taupe",
        "/images/brand/accessory-handbag-clasp.jpg"
      ],
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-31",
    31,
    "Seasonal Edit: Calfskin Chelsea Dress Boot",
    "Maison Solène",
    360,
    495,
    "sale",
    "accessories-edit",
    "one-size",
    [
      [
        "cognac",
        "/images/brand/accessory-leather-goods.jpg"
      ],
      [
        "khaki",
        "/images/brand/accessory-eyewear-loafer.jpg"
      ],
      [
        "navy",
        "/images/brand/accessory-scarf-giftbox.jpg"
      ]
    ],
    "LWG Leather",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-32",
    32,
    "Seasonal Edit: Belgian Linen Monogram Cushions",
    "Maison Solène Home",
    365,
    505,
    "sale",
    "home-edit",
    "home",
    [
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-throws-3965534.jpg"
      ],
      [
        "taupe",
        "/images/catalog/home-bath-22598409.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-33",
    33,
    "Seasonal Edit: Jacquard Linen Tablecloth",
    "Maison Solène Home",
    290,
    400,
    "sale",
    "home-edit",
    "home",
    [
      [
        "khaki",
        "/images/catalog/home-throws-3965534.jpg"
      ],
      [
        "taupe",
        "/images/catalog/home-bath-22598409.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-34",
    34,
    "Seasonal Edit: Hand-Loomed Herringbone Wool Rug",
    "Maison Solène Home",
    320,
    440,
    "sale",
    "home-edit",
    "home",
    [
      [
        "taupe",
        "/images/catalog/home-bath-22598409.jpg"
      ],
      [
        "ivory",
        "/images/catalog/home-bedding-30618181.jpg"
      ],
      [
        "khaki",
        "/images/catalog/home-throws-3965534.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-35",
    35,
    "Seasonal Edit: Wide-Leg Wool Crepe Trousers",
    "Maison Solène Polo",
    415,
    575,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-36",
    36,
    "Seasonal Edit: Pleated Wool-Silk Midi Skirt",
    "Solène Atelier",
    445,
    615,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-37",
    37,
    "Seasonal Edit: Cashmere-Blend Crest Zip Hoodie",
    "Solène Collection",
    475,
    655,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-38",
    38,
    "Seasonal Edit: Relaxed Striped Cotton Oxford Shirt",
    "Maison Solène Polo",
    400,
    550,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ],
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-39",
    39,
    "Seasonal Edit: Water-Repellent Gabardine Trench",
    "Solène Collection",
    375,
    520,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-40",
    40,
    "Seasonal Edit: Diamond-Quilted Field Jacket",
    "Maison Solène Polo",
    405,
    560,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-41",
    41,
    "Seasonal Edit: Heavyweight Striped Rugby Shirt",
    "Solène Atelier",
    435,
    600,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-42",
    42,
    "Seasonal Edit: Selvedge Indigo Straight Jeans",
    "Solène Collection",
    360,
    495,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ],
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-43",
    43,
    "Seasonal Edit: Kids Wool-Blend Toggle Duffle Coat",
    "Maison Solène",
    173,
    240,
    "sale",
    "kids-edit",
    "kids",
    [
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ],
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-44",
    44,
    "Seasonal Edit: Baby Cashmere Cable Romper",
    "Maison Solène Polo",
    98,
    135,
    "sale",
    "kids-edit",
    "kids",
    [
      [
        "cognac",
        "/images/catalog/kids-boys-7849072.jpg"
      ],
      [
        "ivory",
        "/images/catalog/kids-boys-5211476.jpg"
      ],
      [
        "khaki",
        "/images/catalog/kids-girls-7671085.jpg"
      ]
    ],
    "Organic Cotton",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-45",
    45,
    "Seasonal Edit: Silk-Cady Column Evening Gown",
    "Solène Atelier",
    430,
    595,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/women-dresses-40823236.jpg"
      ],
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-46",
    46,
    "Seasonal Edit: Double-Breasted Barathea Blazer",
    "Solène Collection",
    460,
    635,
    "sale",
    "women-edit",
    "apparel",
    [
      [
        "khaki",
        "/images/catalog/women-coats-4456728.jpg"
      ],
      [
        "ivory",
        "/images/catalog/women-knit-8856114.jpg"
      ],
      [
        "camel",
        "/images/catalog/women-coats-14330778.jpg"
      ]
    ],
    "Responsible Wool",
    "Quiet Luxury",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-47",
    47,
    "Seasonal Edit: Super 130s Navy Tailored Suit",
    "Maison Solène Polo",
    390,
    540,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "navy",
        "/images/catalog/men-polo-38010898.jpg"
      ],
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ],
  [
    "sale-slot-48",
    48,
    "Seasonal Edit: Shawl-Collar Merino Cardigan",
    "Solène Atelier",
    420,
    580,
    "sale",
    "men-edit",
    "apparel",
    [
      [
        "camel",
        "/images/catalog/men-overcoat-14805265.jpg"
      ],
      [
        "obsidian",
        "/images/catalog/men-hoodie-6311502.jpg"
      ],
      [
        "ivory",
        "/images/catalog/men-knitwear-36510855.jpg"
      ]
    ],
    "Responsible Wool",
    "Classic Tailoring",
    "SEASONAL EDIT"
  ]
];

function getOrigin(cert: string, sub: string): string {
  if (sub === 'watches') return 'Crafted in Switzerland';
  if (sub === 'fragrance') return 'Crafted in Grasse, France';
  if (sub === 'gift-cards') return 'Complimentary Express Delivery';
  if (cert === 'Traceable Cashmere') return 'Crafted in Scotland';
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
  const isBrandCloseUp = primaryImage.startsWith('/images/brand/');
  const imagePosition = isBrandCloseUp ? 'center center' : 'center 18%';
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
      imagePosition: img.startsWith('/images/brand/') ? 'center center' : 'center 18%',
    })),
    extraColorCount: 0,
    image: primaryImage,
    altImage: primaryImage,
    imagePosition,
    altImagePosition: imagePosition,
    gallery: [
      { src: primaryImage, label: 'Full Editorial View', position: imagePosition, scale: 1 },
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
