const namesByCategory = {
  "Shalwar Kameez": [
    "Noor Embroidered Kameez Set",
    "Aangan Festive Kurta Set",
    "Mehfil Cotton Kameez",
    "Zarqa Classic Kurta Pajama",
    "Sahar Premium Eid Edit"
  ],
  "T-Shirts": ["Urban Basic Tee", "Oversized Street Tee", "Classic Crew Tee", "Vintage Wash Tee", "Graphic Drop Tee"],
  Hoodies: [
    "Minimal Pullover Hoodie",
    "Zip-Up Fleece Hoodie",
    "Heavyweight Winter Hoodie",
    "Essential Comfort Hoodie",
    "Athletic Fit Hoodie"
  ],
  Pants: ["Slim Chino Pants", "Relaxed Cargo Pants", "Everyday Jogger Pants", "Formal Taper Pants", "Denim Utility Pants"],
  Shirts: ["Oxford Button Shirt", "Linen Summer Shirt", "Checked Casual Shirt", "Stretch Office Shirt", "Denim Snap Shirt"],
  Jackets: ["Bomber Street Jacket", "Puffer Warm Jacket", "Denim Layer Jacket", "Softshell Travel Jacket", "Varsity College Jacket"]
};

const imageTagsByCategory = {
  "Shalwar Kameez": ["shalwar-kameez", "kurta", "pakistani-fashion"],
  "T-Shirts": ["tshirt", "tee", "streetwear"],
  Hoodies: ["hoodie", "sweatshirt", "streetwear"],
  Pants: ["pants", "trousers", "chinos"],
  Shirts: ["shirt", "button-down", "menswear"],
  Jackets: ["jacket", "outerwear", "bomber-jacket"]
};

const categoryDescriptions = {
  "Shalwar Kameez": "Traditional silhouette with breathable fabric and neat tailoring for daily and festive wear.",
  "T-Shirts": "Soft cotton jersey tee designed for all-day comfort and easy everyday styling.",
  Hoodies: "Warm brushed-fleece hoodie with a relaxed fit for layering and streetwear looks.",
  Pants: "Comfort-focused pants with durable stitching and a clean cut for daily use.",
  Shirts: "Smart casual shirt with a structured collar and polished finish for versatile outfits.",
  Jackets: "Protective outerwear layer built for comfort, warmth, and modern styling."
};

const reviewTemplates = [
  { name: "Ali Khan", rating: 5, comment: "Excellent quality and fit. Worth the price." },
  { name: "Sara Ahmed", rating: 4, comment: "Comfortable fabric and nice stitching." },
  { name: "Usman Tariq", rating: 4, comment: "Good for daily wear, color is accurate." },
  { name: "Ayesha Malik", rating: 5, comment: "Looks premium and feels durable." }
];

const buildImagesForProduct = (category, index) => {
  const tags = imageTagsByCategory[category] || ["fashion", "clothing", "apparel"];
  const tagQuery = encodeURIComponent(tags.join(","));

  if (tags.length < 3) {
    return [
      "https://via.placeholder.com/1200x1200?text=Product+Image",
      "https://via.placeholder.com/1200x1200?text=Product+Image",
      "https://via.placeholder.com/1200x1200?text=Product+Image"
    ];
  }

  const baseLock = 100 + index * 7;
  return [
    `https://loremflickr.com/1200/1200/${tagQuery}?lock=${baseLock}`,
    `https://loremflickr.com/1200/1200/${tagQuery}?lock=${baseLock + 1}`,
    `https://loremflickr.com/1200/1200/${tagQuery}?lock=${baseLock + 2}`
  ];
};

export const buildSampleProducts = () => {
  let idx = 0;

  return Object.entries(namesByCategory).flatMap(([category, names]) =>
    names.map((name, i) => {
      const price = 1000 + ((idx * 313 + i * 127) % 4001);
      const hasDiscount = i % 2 === 0;
      const discountPrice = hasDiscount ? Math.max(1000, Math.round(price * 0.88)) : null;
      const images = buildImagesForProduct(category, idx + i);
      const selectedReviews = reviewTemplates.slice(0, 2 + (i % 3));
      const avgRating =
        selectedReviews.reduce((sum, review) => sum + review.rating, 0) / selectedReviews.length;
      idx += 1;

      return {
        name,
        category,
        price,
        discountPrice,
        images,
        description: `${name}: ${categoryDescriptions[category]}`,
        detailedDescription: `${name} is a ${category.toLowerCase()} piece featuring premium stitching, durable construction, and a balanced fit for everyday wear.`,
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "White", "Navy", "Olive"].slice(0, 2 + (i % 3)),
        countInStock: 8 + i * 3,
        rating: Number(avgRating.toFixed(1)),
        numReviews: selectedReviews.length,
        reviews: selectedReviews,
        isBestSeller: i % 4 === 0,
        isActive: true,
        image: images[0],
        stock: 8 + i * 3,
        createdAt: new Date(Date.now() - i * 86400000)
      };
    })
  );
};
