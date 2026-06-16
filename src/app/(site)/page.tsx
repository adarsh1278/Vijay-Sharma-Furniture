import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Heart, CheckCircle } from "lucide-react";
import { productRepository } from "@/lib/products/repository";
import { publicConfig } from "@/lib/config";
import { ProductCard } from "@/components/site/product-card";
import { ReviewsSection } from "@/components/site/reviews-section";
import { ReviewModel } from "@/lib/db/models/review";
import { getSettings } from "@/lib/actions/settings";
import { connectToDatabase } from "@/lib/db/connect";

export const dynamic = "force-dynamic";

const heroImage =
  "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1000&auto=format&fit=crop";

export default async function HomePage() {
  const [featured, settings] = await Promise.all([
    productRepository.listFeatured(),
    getSettings()
  ]);

  // Load reviews from DB
  await connectToDatabase();
  const rawReviews = await ReviewModel.find({ published: true }).sort({ createdAt: -1 }).lean();
  
  const reviews = rawReviews.map((r) => ({
    id: String(r._id),
    name: String(r.name),
    location: String(r.location),
    rating: Number(r.rating),
    comment: String(r.comment),
    createdAt: r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-IN") : ""
  }));

  const showSalePoster = settings.sale_poster_active === "true" && settings.sale_poster_url;

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="shell pt-12 md:pt-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/60 px-4 py-1.5 backdrop-blur-sm">
              <Award size={14} className="text-brass" />
              <span className="text-xs font-semibold text-clay uppercase tracking-wider">
                {publicConfig.experienceYears}+ Years of Trusted Craft
              </span>
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-ink tracking-tight">
              Honest Woodwork. <br />
              <span className="text-brass">Built for Generations.</span>
            </h1>
            
            <p className="text-base sm:text-lg text-bark max-w-md leading-relaxed">
              We make beds, sofas, and dining tables from seasoned Teak (Sagwan) and Indian Sal wood. 
              Get strong joints, beautiful finishes, and fair prices direct from our local workshop.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-ink text-paper px-7 py-4 text-sm font-medium hover:bg-bark transition-all duration-300 shadow-md hover:shadow-lg"
              >
                View Collection
                <ArrowRight size={16} />
              </Link>
              <Link 
                href="/about" 
                className="inline-flex items-center justify-center rounded-full border border-line bg-paper/30 px-6 py-4 text-sm font-medium text-bark hover:bg-paper hover:text-brass transition-all duration-300"
              >
                Our Story
              </Link>
            </div>
          </div>
          
          <div className="relative aspect-[4/3] sm:aspect-[4/5] rounded-2xl overflow-hidden border-2 border-line bg-line/20 shadow-xl group">
            <Image
              src={heroImage}
              alt="Handcrafted solid wood furniture"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Sale Poster Banner (Dynamic settings) */}
      {showSalePoster && (
        <section className="shell">
          <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl border-2 border-line bg-mist shadow-lg group">
            <Image
              src={settings.sale_poster_url}
              alt="Special Sale Advertisement"
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-101"
              priority
            />
          </div>
        </section>
      )}

      {/* Trust Badges / Features */}
      <section className="shell py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="rounded-2xl border border-line bg-paper p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 space-y-4">
            <div className="h-11 w-11 flex items-center justify-center rounded-xl bg-sand text-brass shadow-inner">
              <Heart size={22} />
            </div>
            <h3 className="font-display text-xl sm:text-2xl text-ink font-semibold">Genuine Teak & Sal</h3>
            <p className="text-sm text-bark leading-relaxed">
              We only use real, seasoned hardwood. No cheap plywood or particle boards. It is built to age beautifully and stay strong.
            </p>
          </div>
          
          <div className="rounded-2xl border border-line bg-paper p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 space-y-4">
            <div className="h-11 w-11 flex items-center justify-center rounded-xl bg-sand text-brass shadow-inner">
              <CheckCircle size={22} />
            </div>
            <h3 className="font-display text-xl sm:text-2xl text-ink font-semibold">Traditional Joinery</h3>
            <p className="text-sm text-bark leading-relaxed">
              Every joint is crafted by master carpenters using time-tested methods. This ensures your furniture won't wobble or creak.
            </p>
          </div>
          
          <div className="rounded-2xl border border-line bg-paper p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 space-y-4">
            <div className="h-11 w-11 flex items-center justify-center rounded-xl bg-sand text-brass shadow-inner">
              <Award size={22} />
            </div>
            <h3 className="font-display text-xl sm:text-2xl text-ink font-semibold">Direct Workshop Price</h3>
            <p className="text-sm text-bark leading-relaxed">
              By selling directly from our workbench, we eliminate middlemen markups. You get genuine premium wood at a fair price.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="shell">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-clay font-semibold">Selected Pieces</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl text-ink">Featured Collection</h2>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-bark hover:text-brass transition-colors"
            >
              See full catalog
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Dynamic Reviews Section */}
      <ReviewsSection reviews={reviews} />
    </div>
  );
}
