function required(name: string, value: string | undefined): string {
  if (typeof window !== "undefined") {
    return value ?? "";
  }
  if (!value || value.length === 0) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const serverConfig = {
  mongodbUri: required("MONGODB_URI", process.env.MONGODB_URI),
  authSecret: required("AUTH_SECRET", process.env.AUTH_SECRET),
  adminEmail: required("ADMIN_EMAIL", process.env.ADMIN_EMAIL),
  adminPassword: required("ADMIN_PASSWORD", process.env.ADMIN_PASSWORD),
  cloudinary: {
    cloudName: required("CLOUDINARY_CLOUD_NAME", process.env.CLOUDINARY_CLOUD_NAME),
    apiKey: required("CLOUDINARY_API_KEY", process.env.CLOUDINARY_API_KEY),
    apiSecret: required("CLOUDINARY_API_SECRET", process.env.CLOUDINARY_API_SECRET)
  }
};

export const publicConfig = {
  shopName: process.env.NEXT_PUBLIC_SHOP_NAME ?? "Vijay Sharma Furniture House",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919999999999",
  cloudinaryCloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "demo",
  tagline: "Solid wood furniture, built to last generations.",
  experienceYears: 30,
  phoneDisplay: "+91 99999 99999",
  email: "hello@vijaysharmafurniture.in",
  address: "Main Road, Furniture Market, Your City"
};
