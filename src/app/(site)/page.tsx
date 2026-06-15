import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, Award, Heart, CheckCircle } from "lucide-react";
import { productRepository } from "@/lib/products/repository";
import { publicConfig } from "@/lib/config";
import { ProductCard } from "@/components/site/product-card";

export const dynamic = "force-dynamic";

const heroImage =
  "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1000&auto=format&fit=crop";

export default async function HomePage() {
  const featured = await productRepository.listFeatured();

  const reviews = [
    {
      name: "Rakesh Sharma",
      location: "Kanpur",
      rating: 5,
      comment: "I bought a custom teak double bed last month. The wood quality is top notch and the work is very clean. Highly recommend!"
    },
    {
      name: "Anjali Gupta",
      location: "Unnao",
      rating: 5,
      comment: "Their Sal wood dining table is beautiful and very heavy. Excellent finish. Worth every rupee."
    },
    {
      name: "Vikram Singh",
      location: "Lucknow",
      rating: 5,
      comment: "Very honest shop owners. They explained the difference between local wood and teak clearly. Delivery was on time."
    }
  ];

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

      {/* Trust Badges / Features */}
      <section className="bg-paper border-y border-line py-16">
        <div className="shell grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="space-y-3 p-4 rounded-xl hover:bg-sand/30 transition-colors duration-350">
            <div className="h-10 w-10 flex items-center justify-center rounded-full bg-sand text-brass">
              <Heart size={20} />
            </div>
            <p className="font-display text-2xl text-ink">Genuine Teak & Sal</p>
            <p className="text-sm text-bark leading-relaxed">
              We only use real, seasoned hardwood. No cheap plywood or particle boards. It is built to age beautifully and stay strong.
            </p>
          </div>
          
          <div className="space-y-3 p-4 rounded-xl hover:bg-sand/30 transition-colors duration-350">
            <div className="h-10 w-10 flex items-center justify-center rounded-full bg-sand text-brass">
              <CheckCircle size={20} />
            </div>
            <p className="font-display text-2xl text-ink">Traditional Joinery</p>
            <p className="text-sm text-bark leading-relaxed">
              Every joint is crafted by master carpenters using time-tested methods. This ensures your furniture won't wobble or creak.
            </p>
          </div>
          
          <div className="space-y-3 p-4 rounded-xl hover:bg-sand/30 transition-colors duration-350 sm:col-span-2 lg:col-span-1">
            <div className="h-10 w-10 flex items-center justify-center rounded-full bg-sand text-brass">
              <Star size={20} />
            </div>
            <p className="font-display text-2xl text-ink">Direct Workshop Price</p>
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

      {/* Customer Reviews Section */}
      <section className="shell">
        <div className="text-center max-w-lg mx-auto mb-12">
          <p className="text-xs uppercase tracking-widest text-clay font-semibold">Testimonials</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl text-ink">What our customers say</h2>
          <p className="mt-4 text-bark text-sm sm:text-base">
            We take pride in our woodwork and service. Here is what some of our happy buyers have shared.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div key={i} className="rounded-2xl border border-line bg-paper p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(review.rating)].map((_, idx) => (
                    <Star key={idx} size={16} className="fill-brass text-brass" />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-bark italic leading-relaxed">
                  "{review.comment}"
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-line/60 flex items-center justify-between">
                <span className="font-semibold text-ink text-sm sm:text-base">{review.name}</span>
                <span className="text-xs text-slate font-medium">{review.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
