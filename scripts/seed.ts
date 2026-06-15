import "dotenv/config";
import dns from "dns";
import mongoose from "mongoose";
import { ProductModel } from "../src/lib/db/models/product";
import { CategoryModel } from "../src/lib/db/models/category";

const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "demo";

function demoImage(sample: string) {
  return {
    publicId: sample,
    url: `https://res.cloudinary.com/${cloud}/image/upload/c_fill,w_900,h_900,g_auto/${sample}.jpg`,
    width: 900,
    height: 900
  };
}

const categories = [
  { name: "Beds", slug: "beds", description: "Solid wood beds and frames" },
  { name: "Sofas", slug: "sofas", description: "Hardwood frame sofas" },
  { name: "Tables", slug: "tables", description: "Dining and living tables" },
  { name: "Dressing", slug: "dressing", description: "Dressing units and mirrors" },
  { name: "Storage", slug: "storage", description: "Wardrobes and storage" }
];

const products = [
  {
    name: "Sagwan Classic Platform Bed",
    slug: "sagwan-classic-platform-bed",
    category: "Beds",
    price: 48000,
    currency: "INR",
    shortDescription: "Solid Teak king bed with hand-finished headboard.",
    description:
      "A king-size platform bed carved from seasoned Teak (Sagwan). The headboard is hand-finished to bring out the natural grain, and the frame is joined to last decades.",
    images: [demoImage("samples/landscapes/architecture-signs"), demoImage("samples/landscapes/nature-mountains")],
    properties: [
      { label: "Wood", value: "Teak (Sagwan)" },
      { label: "Size", value: "King 6 x 6.5 ft" },
      { label: "Finish", value: "Natural Matte" },
      { label: "Warranty", value: "10 Years on Frame" }
    ],
    featured: true,
    published: true
  },
  {
    name: "Sal Wood Three-Seater Sofa",
    slug: "sal-wood-three-seater-sofa",
    category: "Sofas",
    price: 36500,
    currency: "INR",
    shortDescription: "Indian Sal frame with firm-density cushioning.",
    description:
      "A three-seater built on an Indian Sal hardwood frame, the kind of structure that holds its shape for years. Cushioning is firm-density foam wrapped for a clean seat line.",
    images: [demoImage("samples/ecommerce/leather-bag-gray"), demoImage("samples/ecommerce/accessories-bag")],
    properties: [
      { label: "Wood", value: "Indian Sal" },
      { label: "Seating", value: "3 Seater" },
      { label: "Cushion", value: "Firm Density Foam" },
      { label: "Warranty", value: "8 Years on Frame" }
    ],
    featured: true,
    published: true
  },
  {
    name: "Teak Six-Seater Dining Table",
    slug: "teak-six-seater-dining-table",
    category: "Tables",
    price: 52000,
    currency: "INR",
    shortDescription: "Full Teak dining set with six matching chairs.",
    description:
      "A six-seater dining table in solid Teak with a thick top that resists warping. Includes six matching chairs joined for everyday family use.",
    images: [demoImage("samples/food/spices"), demoImage("samples/food/fish-vegetables")],
    properties: [
      { label: "Wood", value: "Teak (Sagwan)" },
      { label: "Seating", value: "6 Chairs Included" },
      { label: "Top", value: "25mm Solid Slab" },
      { label: "Warranty", value: "10 Years on Frame" }
    ],
    featured: true,
    published: true
  },
  {
    name: "Sagwan Dressing Unit with Mirror",
    slug: "sagwan-dressing-unit-with-mirror",
    category: "Dressing",
    price: 28500,
    currency: "INR",
    shortDescription: "Teak dresser with framed mirror and drawers.",
    description:
      "A dressing unit in Teak with a framed mirror and smooth-running drawers. Sized for a bedroom corner, with enough storage for daily essentials.",
    images: [demoImage("samples/people/smiling-man")],
    properties: [
      { label: "Wood", value: "Teak (Sagwan)" },
      { label: "Drawers", value: "4 Soft-Close" },
      { label: "Mirror", value: "Framed, Included" },
      { label: "Warranty", value: "8 Years on Frame" }
    ],
    featured: false,
    published: true
  },
  {
    name: "Custom Wooden Wardrobe",
    slug: "custom-wooden-wardrobe",
    category: "Storage",
    price: 64000,
    currency: "INR",
    shortDescription: "Made-to-measure wardrobe in Teak or Sal.",
    description:
      "A made-to-measure wardrobe built to your wall and your storage needs. Choose Teak or Indian Sal, the number of shutters, and the internal layout.",
    images: [demoImage("samples/landscapes/beach-boat")],
    properties: [
      { label: "Wood", value: "Teak or Indian Sal" },
      { label: "Build", value: "Made to Measure" },
      { label: "Shutters", value: "2 to 4" },
      { label: "Warranty", value: "8 Years on Frame" }
    ],
    featured: false,
    published: true
  }
];

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not set. Add it to your .env file before seeding.");
  }

  try {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
  } catch (e) {
    console.warn("Failed to set DNS servers:", e);
  }

  await mongoose.connect(uri);
  console.log("Connected to MongoDB");

  await CategoryModel.deleteMany({});
  await CategoryModel.insertMany(categories);
  console.log(`Inserted ${categories.length} categories`);

  await ProductModel.deleteMany({});
  await ProductModel.insertMany(products);
  console.log(`Inserted ${products.length} products`);

  await mongoose.disconnect();
  console.log("Done. Disconnected.");
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
